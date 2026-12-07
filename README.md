# Peak Readiness Playbook

**Application en ligne : https://womanintech-spec.github.io/peak-readiness-playbook/** · [Lire le playbook](docs/PLAYBOOK.md) · [Checklist sécurité](docs/SECURITY-CHECKLIST.md)

Un playbook complet et une application de pilotage pour préparer une équipe plateforme (Platform, DevOps, SRE) à un pic de charge de type Black Friday et Cyber Monday : de la prévision de capacité six mois avant jusqu'au retex quatre semaines après, avec une checklist sécurité exhaustive.

Construit à partir d'une expérience réelle de Head of Platform pendant un pic de fin d'année (SaaS de gestion de commandes pour le retail, Kubernetes sur Google Cloud, observabilité Datadog, ancien hébergeur encore actif), puis consolidé par une recherche documentaire sur les pratiques publiées par Google SRE, Google Cloud, Shopify, Zalando, Meta, PagerDuty, incident.io, Cloudflare, OWASP, Verizon DBIR et d'autres. Toutes les données d'exemple sont fictives.

![La veille du jour](docs/img/veille.png)

## Ce que contient le dépôt

| Élément | Rôle |
|---|---|
| [docs/PLAYBOOK.md](docs/PLAYBOOK.md) | Le playbook : pourquoi le pic commence en octobre, une chronologie de T-6 mois à T+4 semaines, et des checklists par domaine. Chaque recommandation est marquée **[S]** (sourcée, avec lien) ou **[I]** (inférence). |
| [docs/SECURITY-CHECKLIST.md](docs/SECURITY-CHECKLIST.md) | La checklist sécurité seule : 78 contrôles en 6 phases (DDoS, bots, rate limiting, WAF, accès et break-glass, secrets, certificats, sauvegardes et restaurations testées, CVE pendant le gel, fraude, incident chez un partenaire, journalisation et RGPD). |
| `src/` | Une application web sans framework, en 4 vues : la veille du jour, le tableau de relève, les checklists et la chronologie. |
| [.github/ISSUE_TEMPLATE/peak-readiness.md](.github/ISSUE_TEMPLATE/peak-readiness.md) | Un modèle d'issue GitHub qui contient les 167 actions en cases à cocher, pour suivre la préparation directement dans un dépôt. |
| `tools/extract.py` | Régénère l'application, la checklist sécurité et le modèle d'issue à partir du playbook. Le playbook reste la seule source de vérité. |

## Les 10 domaines couverts

| Code | Domaine | Actions |
|---|---|---|
| C | Capacité : prévision en ressources, réservations, pods de réserve, quotas, IP et NAT | 13 |
| L | Tests de charge et game days, le dernier en plein jour | 12 |
| G | Gel des changements par paliers, piloté par le risque, et readiness | 11 |
| R | Runbooks pré-approuvés et kill switches chronométrés | 9 |
| O | Observabilité : alertes sur les symptômes, burn rate, survie à une panne de l'outil d'observabilité | 11 |
| A | Astreinte, war room et tableau de relève quotidien | 8 |
| M | Communication : clients, dirigeants, page de statut | 7 |
| F | FinOps et fournisseurs : payer le pic, pas l'année | 9 |
| S | Sécurité, de T-6 mois à début janvier | 78 |
| X | Retex : transformer un week-end en programme | 9 |

## L'application

**Veille du jour.** Ce qui est rouge, ce qu'il faut garder à l'œil, ce qui attend un go, sur un seul écran. Les cases se remettent à zéro chaque jour. Le contenu vient de `src/veille.config.js` : à remplir chaque matin, à la main ou par un script qui lit l'observabilité, la messagerie et les tickets.

**Tableau de relève.** Les 10 rubriques à remplir à chaque passation (matin, soir), enregistrées par jour, exportables en Markdown pour le canal de la war room.

**Checklists.** Les 167 actions, filtrables par domaine, rôle, état et mot-clé, avec leur responsable, leur échéance et leurs sources. Deux jauges suivent l'avancement global et l'avancement sécurité. La progression s'exporte en JSON.

**Chronologie.** Les jalons de T-6 mois à T+4 semaines et les rôles.

![Les checklists](docs/img/checklists.png)

## Démarrer

1. **Voir l'application** : ouvre `src/index.html` dans un navigateur (double-clic, aucune installation).
2. **La publier** : pousse le dépôt sur GitHub, puis dans *Settings > Pages*, choisis la branche `main` et le dossier `/src`.
3. **Suivre une vraie préparation** : crée une issue à partir du modèle « Préparation d'un pic de charge », ou utilise l'onglet Checklists.
4. **Adapter le playbook** : modifie `docs/PLAYBOOK.md` (en gardant le format des tableaux), puis lance `python3 tools/extract.py`.
5. **Adapter la veille** : remplace les exemples de `src/veille.config.js` par tes monitors, changements, tableaux de bord et canaux.

## Les idées fortes

1. **Le pic sécurité est plus long que le pic opérationnel.** Les prises de contrôle de compte montent dès octobre, les bots culminent avant le Black Friday, les campagnes DDoS peuvent démarrer fin décembre, les rétrofacturations courent jusqu'en janvier.
2. **La capacité se prouve, elle ne s'espère pas.** Prévoir en ressources (CPU, mémoire) plutôt qu'en requêtes, réserver tôt, tester trois à cinq fois en montant jusqu'au p99 de la prévision, avec des parcours authentifiés.
3. **Geler selon le risque, pas en bloc.** Un gel sélectif livre plus de changements avec moins de pannes, à condition d'avoir une voie d'exception écrite, y compris pour les failles critiques.
4. **Préparer la décision, pas seulement l'outil.** Kill switches pré-approuvés par le métier, rôles de war room nommés, tableau de relève à chaque passation, journal des décisions.
5. **Payer le pic, pas l'année.** Planchers relevés puis redescendus sur mesure, réservations datées, engagements achetés après le rightsizing, quotas de logs surveillés.

## Limites

Le playbook indique ce que les sources ne disent pas : aucun seuil d'arrêt chiffré publié pour les tests de charge, des chiffres de bots qui viennent tous d'éditeurs, peu de sources sur la cohabitation avec un ancien hébergeur. Certaines références normatives (PCI DSS, OWASP, guides de durcissement) sont marquées « non revérifié » : relis-les avant de t'en servir comme exigence.

## Sécurité

**[Rapport d'audit de sécurité (PDF)](docs/securite/audit-securite-2026-12.pdf)**, décembre 2026 : audit en boîte blanche de ce projet et de son projet jumeau, de la cartographie de la surface d'attaque jusqu'au contre-test des corrections.

- 0 vulnérabilité critique ou haute, 0 injection XSS aboutie sur 13 tentatives.
- 10 constats (1 moyen, 5 faibles, 4 informatifs), dont 6 corrigés ou atténués : revalidation du stockage navigateur, CSP, actions GitHub épinglées par empreinte, permissions CI au plus juste, branche principale protégée.
- Une section décrit la démarche pour une version avec serveur, cloud et Kubernetes.

## Licence

© 2026 Barbara Teslar, seule propriétaire de ce projet.

- **Code** (`src/app.js`, `src/index.html`, `src/veille.config.js`, `tools/`, `.github/workflows/`) : [PolyForm Noncommercial 1.0.0](LICENSE). Usage non commercial autorisé (personnel, étude, recherche, enseignement) ; tout usage commercial demande une licence commerciale.
- **Contenu** (le dossier `docs/` : playbook, checklist sécurité, captures ; et sa copie dans `src/data.js` et `.github/ISSUE_TEMPLATE/`) : [CC BY-NC-ND 4.0](docs/LICENSE-CC-BY-NC-ND-4.0.md). Partage autorisé en citant l'autrice, sans usage commercial ni version modifiée.
- **Licence commerciale** : sur demande, [contact via GitHub](https://github.com/WomaninTech-spec).

Les sources citées restent la propriété de leurs auteurs ; le cadre de la FinOps Foundation, cité en F2, est attribué à celle-ci.
