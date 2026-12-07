"""Génère les données de l'application et le modèle d'issue GitHub à partir de docs/PLAYBOOK.md.

Le playbook reste la seule source de vérité : modifie-le, puis relance
    python3 tools/extract.py
Sorties :
    src/data.js                                   checklists, chronologie, rôles, tableau de relève
    docs/SECURITY-CHECKLIST.md                    la checklist sécurité seule
    .github/ISSUE_TEMPLATE/peak-readiness.md      une issue GitHub avec toutes les cases à cocher
"""
import json, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
md = (root / "docs" / "PLAYBOOK.md").read_text(encoding="utf-8")
LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)]+)\)")

def cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]

def strip_md(s):
    s = LINK.sub(r"\1", s)
    return re.sub(r"\*\*|`", "", s).strip()

def links(s):
    return [{"label": l, "url": u} for l, u in LINK.findall(s)]

lines = md.splitlines()
h2 = h3 = ""
items, timeline, roles, board = [], [], [], []
i = 0
while i < len(lines):
    ln = lines[i]
    if ln.startswith("## "): h2, h3 = ln[3:].strip(), ""
    elif ln.startswith("### "): h3 = ln[4:].strip()
    if ln.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|$", lines[i + 1].strip()):
        head = cells(ln); i += 2; rows = []
        while i < len(lines) and lines[i].startswith("|"):
            rows.append(cells(lines[i])); i += 1
        H = [strip_md(h) for h in head]
        if H[:2] == ["#", "Action"] or H[:2] == ["#", "Contrôle"]:
            sec = H[1] == "Contrôle"
            for r in rows:
                r += [""] * (5 - len(r))
                base = r[4]
                items.append({
                    "id": strip_md(r[0]), "text": strip_md(r[1]),
                    "domain": "Sécurité" if sec else h2,
                    "phase": h3 if sec else "",
                    "subdomain": strip_md(r[2]) if sec else "",
                    "owner": strip_md(r[3] if sec else r[2]),
                    "when": "" if sec else strip_md(r[3]),
                    "basis": "S" if "[S" in base else ("I" if "[I]" in base else ""),
                    "sources": links(base)})
        elif H[:2] == ["Période", "Ce qui doit être fait"]:
            timeline = [{"period": strip_md(r[0]), "todo": strip_md(r[1]), "milestones": strip_md(r[2]) if len(r) > 2 else ""} for r in rows]
        elif H[:2] == ["Code", "Rôle"]:
            roles = [{"code": strip_md(r[0]), "role": strip_md(r[1])} for r in rows]
        elif H[:2] == ["Rubrique", "Contenu attendu"]:
            board = [{"section": strip_md(r[0]), "content": strip_md(r[1])} for r in rows]
        continue
    i += 1

(root / "src" / "data.js").write_text(
    "/* Généré par tools/extract.py à partir de docs/PLAYBOOK.md. Ne pas modifier à la main. */\n"
    "window.PLAYBOOK = " + json.dumps({"items": items, "timeline": timeline, "roles": roles, "board": board}, ensure_ascii=False, indent=1) + ";\n",
    encoding="utf-8")

# Checklist sécurité seule
start = md.index("## La checklist sécurité")
end = md.index("\n## ", start + 5)
(root / "docs" / "SECURITY-CHECKLIST.md").write_text(
    "# Checklist sécurité pour un pic de charge\n\n> Extrait de [PLAYBOOK.md](PLAYBOOK.md). [S] = fait sourcé, [I] = inférence.\n\n"
    + md[start:end].split("\n", 1)[1].strip() + "\n", encoding="utf-8")

# Modèle d'issue GitHub
out = ["---", "name: Préparation d'un pic de charge", "about: Suivre toutes les actions du playbook, de T-6 mois à T+4 semaines",
       "title: \"Préparation du pic [ANNÉE]\"", "labels: peak-readiness", "---", "",
       "Rôles : " + ", ".join(r["code"] + " = " + r["role"] for r in roles), ""]
cur = None
for it in items:
    key = it["domain"] + (" · " + it["phase"] if it["phase"] else "")
    if key != cur:
        out += ["", "### " + key, ""]; cur = key
    meta = " · ".join(x for x in [it["owner"], it["when"]] if x)
    out.append("- [ ] **" + it["id"] + "** " + it["text"] + (" _(" + meta + ")_" if meta else ""))
(root / ".github" / "ISSUE_TEMPLATE" / "peak-readiness.md").write_text("\n".join(out) + "\n", encoding="utf-8")

from collections import Counter
print(len(items), "actions ;", dict(Counter(x["domain"] for x in items)))
print(len(timeline), "périodes ;", len(roles), "rôles ;", len(board), "rubriques de relève")
