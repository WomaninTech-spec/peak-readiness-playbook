/*
 * Peak Readiness Playbook : application
 * Quatre vues : Veille du jour, Tableau de relève, Checklists, Chronologie.
 * Données : window.PLAYBOOK (généré depuis docs/PLAYBOOK.md) et window.VEILLE (configuration).
 * Progression enregistrée dans le navigateur (localStorage), protégée par try/catch.
 */
(function () {
  "use strict";
  const P = window.PLAYBOOK, V = window.VEILLE;
  const $ = s => document.querySelector(s);
  const today = new Date().toISOString().slice(0, 10);

  function el(tag, props, ...kids) {
    const n = document.createElement(tag);
    if (props) for (const k in props) {
      const v = props[k]; if (v == null || v === false) continue;
      if (k === "class") n.className = v; else if (k === "text") n.textContent = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids) if (c != null) n.append(c.nodeType ? c : document.createTextNode(String(c)));
    return n;
  }
  const safe = u => typeof u === "string" && /^https:\/\//.test(u) ? u : null;
  // Stockage partagé par tous les sites de la même origine : on n'accepte qu'un objet simple.
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" && !Array.isArray(v) ? v : d; } catch (_) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
  const link = (label, url, cls) => safe(url) ? el("a", { href: url, target: "_blank", rel: "noopener", class: cls, text: label }) : el("span", { class: cls, text: label });

  /* ---------- onglets ---------- */
  const tabs = [["veille", "Veille du jour"], ["releve", "Tableau de relève"], ["checklists", "Checklists"], ["chrono", "Chronologie"]];
  function route() {
    const w = location.hash.slice(1), h = tabs.some(([id]) => id === w) ? w : "veille";
    document.querySelectorAll("nav.tabs a").forEach(a => a.setAttribute("aria-current", a.dataset.v === h ? "page" : "false"));
    document.querySelectorAll("main > section.view").forEach(s => s.hidden = s.id !== h);
  }
  $("nav.tabs").append(...tabs.map(([id, t]) => el("a", { href: "#" + id, "data-v": id, text: t })));
  window.addEventListener("hashchange", route);

  /* ---------- veille du jour ---------- */
  function renderVeille() {
    const root = $("#veille"), key = "veille-" + today;
    let st = load(key, {});
    root.append(el("h2", { class: "big", text: V.title }), el("p", { class: "lead", text: V.snapshot }));
    root.append(el("div", { class: "counts" }, ...V.counters.map(c => el("div", { class: c.tone === "red" ? "red" : "" }, el("b", { text: c.value }), el("span", { text: c.label })))));
    const boxes = [];
    for (const s of V.sections) {
      const sec = el("section", { class: "board" }, el("header", null, el("h3", { text: s.title }), el("span", { class: "hint", text: s.hint || "" })));
      s.rows.forEach((r, i) => {
        const id = s.id + "-" + i;
        const cb = el("input", { type: "checkbox", id: "cb-" + id, "aria-label": "Fait : " + r.title });
        const row = el("div", { class: "row" }, cb, el("span", { class: "st " + r.status }, el("i"), r.label),
          el("div", { class: "t" }, link(r.title, r.url), el("small", { text: r.detail || "" })), el("div", { class: "why", text: r.why || "" }));
        const paint = () => row.classList.toggle("done", cb.checked);
        cb.checked = !!st[id]; paint();
        cb.addEventListener("change", () => { st[id] = cb.checked; paint(); save(key, st); });
        boxes.push([cb, paint]); sec.append(row);
      });
      root.append(sec);
    }
    const list = o => el("section", { class: "board" }, el("header", null, el("h3", { text: o.title }), el("span", { class: "hint", text: o.hint || "" })),
      el("ul", { class: "links" }, ...o.items.map(x => el("li", null, link(x.label, x.url), el("span", { text: x.note || "" })))));
    root.append(el("div", { class: "cols" }, list(V.watch), list(V.links)));
    root.append(el("p", { class: "foot" }, "Les statuts sont figés au moment du relevé : ouvre le lien pour l'état en direct. ",
      el("button", { type: "button", text: "Décocher tout", onclick: () => { st = {}; save(key, st); boxes.forEach(([b, p]) => { b.checked = false; p(); }); } })));
  }

  /* ---------- tableau de relève (rempli à chaque passation) ---------- */
  function renderReleve() {
    const root = $("#releve");
    const shiftSel = el("select", { "aria-label": "Passation" }, el("option", { value: "matin", text: "Passation du matin" }), el("option", { value: "soir", text: "Passation du soir" }));
    shiftSel.value = new Date().getHours() < 14 ? "matin" : "soir";
    const body = el("div", { class: "releve" });
    function draw() {
      const key = "releve-" + today + "-" + shiftSel.value, st = load(key, {});
      body.replaceChildren(...P.board.map((b, i) => {
        const ta = el("textarea", { rows: "3", "aria-label": b.section, placeholder: b.content });
        ta.value = st[i] || "";
        ta.addEventListener("input", () => { st[i] = ta.value; save(key, st); });
        return el("div", { class: "rub" }, el("label", null, el("strong", { text: b.section }), el("span", { class: "hint", text: b.content })), ta);
      }));
    }
    shiftSel.addEventListener("change", draw);
    const exportBtn = el("button", { type: "button", text: "Copier en Markdown", onclick: async () => {
      const st = load("releve-" + today + "-" + shiftSel.value, {});
      const md = "## Relève " + today + " (" + shiftSel.value + ")\n\n" + P.board.map((b, i) => "### " + b.section + "\n" + (st[i] || "aucun")).join("\n\n");
      try { await navigator.clipboard.writeText(md); exportBtn.textContent = "Copié"; } catch (_) { exportBtn.textContent = "Copie impossible"; }
      setTimeout(() => exportBtn.textContent = "Copier en Markdown", 1500);
    }});
    root.append(el("h2", { class: "big", text: "Tableau de relève" }),
      el("p", { class: "lead", text: "À remplir à chaque passation (par exemple 8 h et 20 h). On écrit « aucun » plutôt que de laisser un champ vide. Enregistré dans ce navigateur, par jour et par passation." }),
      el("div", { class: "toolbar" }, shiftSel, exportBtn), body);
    draw();
  }

  /* ---------- checklists ---------- */
  const DOMAINS = { C: "Capacité", L: "Tests de charge", G: "Gel et readiness", R: "Runbooks", O: "Observabilité", A: "Astreinte et war room", M: "Communication", F: "FinOps et fournisseurs", S: "Sécurité", X: "Retex" };
  const dom = it => DOMAINS[it.id.replace(/\d+$/, "")] || it.domain;
  function renderChecklists() {
    const root = $("#checklists"), key = "checklists";
    let st = load(key, {});
    const owners = [...new Set(P.items.flatMap(i => i.owner.split(/[\s+,/]+/).filter(x => /^[A-Z]{2,4}$/.test(x))))].sort();
    const fDom = el("select", { "aria-label": "Domaine" }, el("option", { value: "", text: "Tous les domaines" }), ...Object.values(DOMAINS).map(d => el("option", { value: d, text: d })));
    const fOwn = el("select", { "aria-label": "Rôle" }, el("option", { value: "", text: "Tous les rôles" }), ...owners.map(o => el("option", { value: o, text: o + " · " + ((P.roles.find(r => r.code === o) || {}).role || "") })));
    const fState = el("select", { "aria-label": "État" }, el("option", { value: "", text: "Tout" }), el("option", { value: "todo", text: "À faire" }), el("option", { value: "done", text: "Fait" }));
    const q = el("input", { type: "search", placeholder: "Rechercher…", "aria-label": "Rechercher" });
    const prog = el("div", { class: "progress" }), list = el("div");
    function draw() {
      const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      const shown = P.items.filter(it => (!fDom.value || dom(it) === fDom.value) && (!fOwn.value || it.owner.includes(fOwn.value))
        && (!fState.value || (fState.value === "done") === !!st[it.id]) && words.every(w => (it.id + " " + it.text + " " + it.owner + " " + it.subdomain).toLowerCase().includes(w)));
      const groups = {};
      for (const it of shown) (groups[dom(it) + (it.phase ? " · " + it.phase : "")] ||= []).push(it);
      list.replaceChildren(...Object.entries(groups).map(([g, its]) => {
        const done = its.filter(i => st[i.id]).length;
        return el("section", { class: "board" }, el("header", null, el("h3", { text: g }), el("span", { class: "hint", text: done + " / " + its.length })),
          ...its.map(it => {
            const cb = el("input", { type: "checkbox", "aria-label": "Fait : " + it.id });
            cb.checked = !!st[it.id];
            const row = el("div", { class: "row item" + (cb.checked ? " done" : "") }, cb, el("span", { class: "code", text: it.id }),
              el("div", { class: "t" }, el("span", { text: it.text }),
                el("small", null, [it.subdomain, it.owner, it.when].filter(Boolean).join(" · "), " ", el("span", { class: "tag " + it.basis, text: it.basis === "S" ? "sourcé" : it.basis === "I" ? "inférence" : "" }))),
              el("div", { class: "src" }, ...it.sources.slice(0, 3).map(s => link(s.label, s.url))));
            cb.addEventListener("change", () => { if (cb.checked) st[it.id] = today; else delete st[it.id]; save(key, st); draw(); });
            return row;
          }));
      }));
      if (!shown.length) list.replaceChildren(el("p", { class: "hint", text: "Aucune action ne correspond aux filtres." }));
      const all = P.items.length, d = P.items.filter(i => st[i.id]).length;
      const sec = P.items.filter(i => i.id.startsWith("S")), sd = sec.filter(i => st[i.id]).length;
      prog.replaceChildren(
        el("div", null, el("b", { text: Math.round(d / all * 100) + " %" }), el("span", { text: d + " / " + all + " actions" }), el("meter", { min: "0", max: String(all), value: String(d) })),
        el("div", null, el("b", { text: Math.round(sd / sec.length * 100) + " %" }), el("span", { text: "sécurité · " + sd + " / " + sec.length }), el("meter", { min: "0", max: String(sec.length), value: String(sd) })));
    }
    [fDom, fOwn, fState].forEach(s => s.addEventListener("change", draw)); q.addEventListener("input", draw);
    const exp = el("button", { type: "button", text: "Exporter la progression", onclick: () => {
      const blob = new Blob([JSON.stringify({ exported: new Date().toISOString(), done: st }, null, 1)], { type: "application/json" });
      const a = el("a", { href: URL.createObjectURL(blob), download: "progression-pic-" + today + ".json" }); document.body.append(a); a.click(); a.remove();
    }});
    root.append(el("h2", { class: "big", text: "Checklists du pic" }),
      el("p", { class: "lead", text: P.items.length + " actions tirées du playbook, de T-6 mois à T+4 semaines, dont " + P.items.filter(i => i.id.startsWith("S")).length + " contrôles de sécurité. Chaque action a un rôle responsable, une échéance et ses sources." }),
      prog, el("div", { class: "toolbar" }, fDom, fOwn, fState, q, exp), list);
    draw();
  }

  /* ---------- chronologie et rôles ---------- */
  function renderChrono() {
    $("#chrono").append(el("h2", { class: "big", text: "Chronologie" }), el("p", { class: "lead", text: "T est le jour du Black Friday, CM le Cyber Monday." }),
      el("ol", { class: "timeline" }, ...P.timeline.map(t => el("li", null, el("b", { text: t.period }), el("p", { text: t.todo }), t.milestones ? el("small", { text: t.milestones }) : null))),
      el("h3", { text: "Rôles" }),
      el("dl", { class: "roles" }, ...P.roles.flatMap(r => [el("dt", { text: r.code }), el("dd", { text: r.role })])));
  }

  renderVeille(); renderReleve(); renderChecklists(); renderChrono(); route();
  $("#today").textContent = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
})();
