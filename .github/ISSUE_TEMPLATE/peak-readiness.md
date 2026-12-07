---
name: Préparation d'un pic de charge
about: Suivre toutes les actions du playbook, de T-6 mois à T+4 semaines
title: "Préparation du pic [ANNÉE]"
labels: peak-readiness
---

Rôles : PF = Responsable plateforme (Platform lead), pilote du programme pic, SRE = Ingénieur SRE / DevOps de l'équipe plateforme, SEC = Ingénieur sécurité ou RSSI, EM = Engineering manager (approbations, staffing), IC = Incident commander de la rotation pic, COM = Responsable communication incident, CS = Liaison customer success / support, DATA = DBA / responsable données, FIN = FinOps, BIZ = Owner métier / produit (pré-approbation des dégradations), PAY = Référent paiement et fraude (lien PSP)


### Prévoir la capacité en ressources, pas en espoir

- [ ] **C1** Obtenir la prévision métier (commandes/min, checkouts/min, top tenants, calendrier des campagnes marchands) en scénarios p50/p90/p99 _(PF + BIZ · T-6 mois)_
- [ ] **C2** Convertir la prévision en cœurs et mémoire par service via des ratios mesurés (traces Datadog APM, trafic étiqueté par source) _(SRE · T-6 à T-5 mois)_
- [ ] **C3** Fixer la cible : max(1,5 x pic N-1 ; p99 prévision), plus N+1 par zone _(PF · T-5 mois)_
- [ ] **C4** Auditer plages IP pods/services, nombre de nœuds possible, limites de nœuds par LB, cluster régional _(SRE · T-5 mois)_
- [ ] **C5** Auditer Cloud NAT : IP, allocation dynamique, ports max par VM, alerte sur nat/dropped_sent_packets_count _(SRE · T-5 mois)_
- [ ] **C6** Demander les hausses de quotas (tout quota > 80 %) et les réservations futures pour les familles de machines utilisées _(PF + FIN · T-5 à T-4 mois)_
- [ ] **C7** Vérifier pools de connexions vs max connexions des bases, partitions Kafka vs consommateurs, clés chaudes Redis _(DATA + SRE · T-4 mois)_
- [ ] **C8** Activer NodeLocal DNSCache, auditer la latence des webhooks d'admission _(SRE · T-3 mois)_
- [ ] **C9** Obtenir par écrit les limites de débit des tiers (PSP, fraude, transporteurs, taxes, emailing) _(PF + PAY · T-3 mois)_
- [ ] **C10** Écrire en code les planchers du jour J : minReplicas, minimum de nœuds, pods de réserve à -10 _(SRE · T-2 sem)_
- [ ] **C11** Relever les planchers, chauffer les caches, revérifier les quotas _(SRE · T-1 sem)_
- [ ] **C12** Sortir les charges critiques des nœuds Spot (taints), garder Spot pour le batch avec repli on-demand _(SRE · T-1 sem)_
- [ ] **C13** Prévoir la capacité de l'ancien hébergeur : plafonds, délais de commande, contact _(PF · T-5 mois)_

### Trois à cinq tests de charge, le dernier en plein jour

- [ ] **L1** Écrire le plan de tests : 3 à 5 tests espacés de 2 à 4 semaines, cibles croissantes (N-1, p90, p99 / 1,5 x) _(PF · T-6 mois)_
- [ ] **L2** Outiller le trafic de test : en-tête de marquage, tenant et produits synthétiques, commandes jamais expédiées ni capturées, accord ou bouchons PSP _(SRE + DATA · T-5 mois)_
- [ ] **L3** Inclure les parcours authentifiés (login, checkout connecté, API B2B avec clé) _(SRE · Dès le test 1)_
- [ ] **L4** Écrire les critères d'arrêt (seuils k6 ou burn rate SLO) et nommer la personne qui peut arrêter _(PF · Avant chaque test)_
- [ ] **L5** Prévenir Google Cloud, le CDN et les tiers avant chaque test en production _(PF · Avant chaque test)_
- [ ] **L6** Test 1 : ligne de base contre le pic N-1 _(SRE · T-5 à T-4 mois)_
- [ ] **L7** Test 2 : p90 de la prévision, ancien hébergeur inclus _(SRE · T-3 mois)_
- [ ] **L8** Test 3 : p99 ou 1,5 x N-1, WAF et rate limiting actifs _(SRE + SEC · T-6 à T-4 sem)_
- [ ] **L9** Game days : panne PSP, latence transporteur, perte de cache, saturation base, perte d'une zone, panne Datadog _(SRE + IC · T-6 à T-4 sem)_
- [ ] **L10** Test de reprise (DR) avec RPO/RTO mesurés _(SRE + DATA · T-3 à T-1 mois)_
- [ ] **L11** Répétition générale en heures ouvrées, toutes les astreintes présentes _(PF + IC · T-2 sem)_
- [ ] **L12** Retirer listes blanches et exceptions de test _(SEC · Après chaque test)_

### Un gel par paliers, piloté par le risque

- [ ] **G1** Rédiger et faire signer la politique de gel à 3 paliers, avec dates, périmètre, matrice d'approbation et suppléants _(PF + EM · T-10 sem)_
- [ ] **G2** Inclure dans la politique la voie d'exception CVE critique (voir sécurité) _(SEC + EM · T-10 sem)_
- [ ] **G3** Faire valider par BIZ le verrouillage des dates et offres promo avant le gel _(BIZ · T-4 sem)_
- [ ] **G4** Monter la matrice de readiness : un service par ligne, statut vert/orange/rouge, preuve liée, owner _(PF · T-8 sem)_
- [ ] **G5** Revue de readiness par service tier 1 (dépendances, SLO, capacité, runbooks, astreinte, rollback testé, DR) _(SRE + EM · T-6 à T-4 sem)_
- [ ] **G6** Tenir le registre des dépendances : flux, criticité dure/molle, SLA, contact, page de statut, gel côté fournisseur, repli, dernier test _(PF · T-8 sem)_
- [ ] **G7** Imposer canari + analyse automatique (≤ 12 métriques SLI, comparaison canari vs témoin) et rollback auto _(SRE · Avant le slush)_
- [ ] **G8** Déploiements uniquement en fenêtre staffée, pas de déploiement le vendredi soir, auteur présent pendant la surveillance post-déploiement _(EM · Slush)_
- [ ] **G9** Bloquer techniquement les déploiements auto (pipeline, Argo/Helm) pendant le gel dur, garder un chemin manuel break-glass _(SRE · J-3)_
- [ ] **G10** Aucune nouvelle expérimentation A/B pendant le gel dur _(BIZ · J-3)_
- [ ] **G11** Planifier la sortie de gel par petits lots _(EM · CM+2)_

### Des runbooks pré-approuvés et des kill switches chronométrés

- [ ] **R1** Classer chaque flux par niveau de criticité et faire valider par BIZ _(PF + BIZ · T-3 mois)_
- [ ] **R2** Gabarit de runbook : déclencheur, signal et lien dashboard, impact business, MTTR, étapes, kill switch, décideur, rollback, vérification, modèle de comm, expiration, date de dernière répétition _(SRE · T-3 mois)_
- [ ] **R3** Runbooks de scénarios : base saturée ou pool épuisé, quota ou rupture de stock cloud, retard Kafka / files, recherche saturée, cluster plein, NAT épuisé, panne CDN/DNS, panne PSP ou transporteur, panne CI/CD, panne Datadog, ancien hébergeur indisponible, bots / DDoS _(SRE · T-8 sem)_
- [ ] **R4** Kill switches sans déploiement (feature flags, config distante) pour chaque fonctionnalité SHEDDABLE : recommandations, exports, réindexation, jobs async non essentiels _(SRE + BIZ · T-6 sem)_
- [ ] **R5** Faire pré-approuver chaque kill switch par BIZ, par écrit _(BIZ · T-4 sem)_
- [ ] **R6** Chronométrer chaque kill switch en game day et noter le temps d'activation dans le runbook _(SRE · T-6 à T-4 sem)_
- [ ] **R7** Vérifier budgets de retry, deadlines et backoff avec jitter sur les appels inter-services et vers les tiers _(SRE · T-8 sem)_
- [ ] **R8** Prévoir une file d'attente virtuelle ou un mode file pour les API coûteuses _(SRE · T-6 sem)_
- [ ] **R9** Tabletops deux fois par mois le dernier mois, chaque semaine les deux dernières semaines _(IC · T-4 sem à T)_

### Alerter sur les symptômes, et survivre à une panne de Datadog

- [ ] **O1** Définir les SLO par parcours critique (checkout, paiement, création de commande, export OMS, API marchands, back-office) _(SRE + BIZ · T-3 mois)_
- [ ] **O2** Mettre en place les alertes burn rate 14,4 / 6 / 1 _(SRE · T-8 sem)_
- [ ] **O3** Poser des seuils de sévérité spécifiques au pic _(IC + BIZ · T-6 sem)_
- [ ] **O4** Tableau de bord « veille » : commandes/min et checkouts/min contre la bande de prévision, taux de succès checkout, autorisations par PSP, p95/p99 succès et erreurs, 5xx et 429, retard des files, pools DB, cache hit, erreurs edge, quotas _(SRE · T-6 sem)_
- [ ] **O5** Vues et SLO par tenant pour les principaux marchands _(SRE · T-6 sem)_
- [ ] **O6** Audit du bruit : supprimer ou rétrograder toute alerte non suivie d'action depuis 90 jours _(SRE · T-8 sem)_
- [ ] **O7** Quotas Datadog : index séparé à quota large pour les erreurs checkout/paiement, alerte à 50 % et 80 %, moniteur « quota reached », heure de remise à zéro alignée sur la journée business _(SRE + FIN · T-4 sem)_
- [ ] **O8** Métriques générées depuis les logs avant exclusion, filtres d'exclusion DEBUG pré-écrits avec owner _(SRE · T-4 sem)_
- [ ] **O9** Sonde synthétique checkout indépendante de Datadog qui page par un autre chemin, tableau de bord de repli Cloud Monitoring _(SRE · T-4 sem)_
- [ ] **O10** Instrumenter l'ancien hébergeur au même niveau (agent, logs, synthétiques) ou documenter l'écart _(SRE · T-8 sem)_
- [ ] **O11** Gel des alertes pendant le pic, sauf pour réduire le bruit _(IC · J-3)_

### Astreinte, war room et tableau de relève quotidien

- [ ] **A1** Rotation IC dédiée (primaire + secondaire) 24/7 sur la fenêtre pic _(EM · T-4 sem)_
- [ ] **A2** Primaire + secondaire par domaine : checkout, paiement, catalogue/recherche, intégrations, données, plateforme, sécurité _(EM · T-4 sem)_
- [ ] **A3** Quarts de 12 h maximum, heures de passation fixes, repos après une nuit appelée, conformité au droit du travail local (11 h de repos quotidien dans l'UE, à vérifier) _(EM · T-4 sem)_
- [ ] **A4** Tester l'escalade : astreinte joignable en 3 minutes maximum _(IC · T-2 sem)_
- [ ] **A5** Nommer IC, COM et CS liaison avant l'événement _(EM · T-2 sem)_
- [ ] **A6** Préparer canal war room, gabarit de document d'état, bot de statut, salle physique ou visio permanente _(IC · T-2 sem)_
- [ ] **A7** Fiche contacts fournisseurs : niveau de support, téléphone ou portail P1, gabarit de ticket pré-rempli _(PF · T-3 sem)_
- [ ] **A8** Tableau de relève actif à chaque passation _(IC · T-1 sem à CM+2)_

### Communiquer avant d'être interrogé

- [ ] **M1** Page de statut découpée par composant : Checkout, Paiements, Back-office, API, Intégrations (SFTP, EDI), Notifications _(COM · T-6 sem)_
- [ ] **M2** Modèles pré-approuvés : investigation, dégradation partielle, panne totale, résolution, incident sécurité, avec « prochaine mise à jour à » _(COM · T-4 sem)_
- [ ] **M3** Correspondance sévérité et affichage public _(COM + IC · T-4 sem)_
- [ ] **M4** Canal privé CS vers la war room, liste des comptes stratégiques avec contacts nommés, macros alignées sur la page de statut _(CS · T-3 sem)_
- [ ] **M5** Groupes d'abonnés « parties prenantes SEV-1 / SEV-2 », digest dirigeants toutes les 30 min en SEV-1/2 _(COM · T-3 sem)_
- [ ] **M6** Annonce aux marchands du calendrier de gel, des contacts d'urgence et des bonnes pratiques côté marchand _(CS + PF · T-4 sem)_
- [ ] **M7** Digest quotidien écrit aux dirigeants pendant le pic : KPI vs prévision, incidents, risques, décisions attendues _(COM · T à CM+2)_

### FinOps et fournisseurs : payer le pic, pas l'année

- [ ] **F1** Budgets GCP par projet ou label (50/80/100 %), relevés explicitement pour la fenêtre pic et les tests _(FIN · T-5 mois)_
- [ ] **F2** Indicateur coût par commande (GKE + bases + réseau + observabilité / commandes), sur semaine de référence, semaine pic et semaine suivante _(FIN · T-3 mois)_
- [ ] **F3** Réservations futures avec auto-suppression, quota vérifié au dépôt et au démarrage _(FIN + PF · T-5 à T-4 mois)_
- [ ] **F4** Estimer le volume Datadog de novembre et renégocier l'engagement si besoin plutôt que payer 50 % de surcoût _(FIN · T-3 mois)_
- [ ] **F5** Demande d'événement GCP : Enhanced au plus tard T-60 j, Premium au plus tard T-30 j _(PF · T-60 / T-30 j)_
- [ ] **F6** Activer Essential Contacts, Personalized Service Health, notifications de maintenance _(SRE · T-6 sem)_
- [ ] **F7** Pour chaque fournisseur SaaS (Datadog, CDN/DNS, PSP, transporteurs, email/SMS, ancien hébergeur) : niveau de support, contact d'escalade, page de statut abonnée, limites de débit, gel côté fournisseur, conditions de dépassement _(PF · T-8 sem)_
- [ ] **F8** trafficDistribution: PreferSameZone sur les services internes bavards, seulement si la capacité est équilibrée par zone _(SRE · T-8 sem)_
- [ ] **F9** Conserver timelines d'incident et historiques Service Health comme preuves pour d'éventuels crédits SLA _(IC · Pendant le pic)_

### Sécurité · Phase 1 : T-6 à T-3 mois, fondations

- [ ] **S1** Modéliser la menace du pic : lister les flux métier sensibles (OWASP API6 : login, inscription, checkout, carte cadeau, promo, ajout panier sur SKU tendus, disponibilité et promesse de livraison) et les endpoints coûteux (API4), les relier aux scénarios OWASP OAT (OAT-005 scalping, OAT-008 credential stuffing, OAT-001 carding, OAT-010 card cracking, OAT-011 scraping, OAT-021 déni de stock) _(SEC + BIZ)_
- [ ] **S2** Inventaire des API, y compris versions anciennes et API fantômes (API9). Seuls 22 % des acteurs du commerce savent quelles API exposent des données sensibles _(SEC + SRE)_
- [ ] **S3** Inventaire des intégrations partenaires : clés API, comptes et clés SFTP, webhooks, listes blanches IP, chacun avec owner et contact sécurité côté partenaire. Une clé par partenaire _(SEC + PF)_
- [ ] **S4** Inventaire du périmètre exposé de l'ancien hébergeur (IP, VPN, SFTP, panneaux d'admin, versions logicielles) _(SEC)_
- [ ] **S5** Vérifier le contrat de protection DDoS : statut Cloud Armor Enterprise (accès à l'équipe de réponse DDoS et protection de facture, conditions à vérifier), procédure d'ouverture d'un P1 chez Google _(SEC + PF)_
- [ ] **S6** Vérifier les contrats bot management (reCAPTCHA Enterprise ou éditeur tiers) et les outils fraude du PSP _(SEC + PAY)_
- [ ] **S7** Vérifier la matrice de fonctions Cloud Armor selon le type de LB, y compris le LB classique / ancien hébergeur. Planifier la migration vers le LB applicatif externe global si des fonctions manquent _(SRE + SEC)_
- [ ] **S8** Décider d'une politique agents IA et crawlers : autoriser les agents vérifiés, limiter ou bloquer les crawlers d'entraînement. Plus de 90 % de l'activité IA reste en « monitor » chez les acteurs du commerce _(SEC + BIZ)_
- [ ] **S9** Planifier un pentest externe ou un scan de surface d'attaque : prise de contrôle de sous-domaine, panneaux d'admin exposés, anciennes versions d'API _(SEC)_
- [ ] **S10** Mettre à jour le plan de réponse à incident (scénarios rançongiciel et indisponibilité prolongée) _(SEC)_

### Sécurité · Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité

- [ ] **S11** Activer la journalisation LB et Cloud Armor à un taux d'échantillonnage de 1. Logging verbeux limité dans le temps et à accès restreint (il peut capter des données personnelles) _(SRE)_
- [ ] **S12** Déployer les nouvelles règles WAF (sensibilité 1, parsing JSON), de rate limiting et anti-bots en preview _(SEC + SRE)_
- [ ] **S13** Configurer correctement l'IP client réelle : en-têtes de confiance pour XFF_IP / USER_IP derrière CDN ou proxy, même champ loggé côté applicatif _(SRE)_
- [ ] **S14** Revue du moindre privilège : IAM GCP (aucun rôle primitif Owner/Editor pour les humains), RBAC GKE (bindings cluster-admin), rôles admin back-office, comptes SFTP, déployeurs CI/CD _(SEC)_
- [ ] **S15** Balayage des départs : anciens salariés et prestataires, utilisateurs SFTP inactifs, clés API inutilisées depuis plus de 90 jours, clés de comptes de service orphelines. Workload Identity plutôt que des clés JSON _(SEC + SRE)_
- [ ] **S16** MFA partout, surtout sur les accès distants, VPN, consoles et accès au CDE _(SEC)_
- [ ] **S17** Inventaire et scan d'expiration de tous les certificats expirant avant fin de fenêtre + 30 jours : LB (y compris l'ancien), CDN, mTLS interne, clés d'hôte SFTP et certificats partenaires, signature des webhooks PSP, signature IdP SAML/OIDC, push Apple/Google des apps magasin, signature de code. Vérifier que le renouvellement automatique fonctionne vraiment et que les enregistrements DNS d'autorisation sont présents _(SRE + SEC)_
- [ ] **S18** Inventaire des secrets et planning des rotations (bases, clés API, comptes de service) _(SEC)_
- [ ] **S19** Domaines : renouvellement automatique et verrou chez le registrar, DNSSEC, enregistrements CAA _(SRE)_
- [ ] **S20** Test de restauration complet en projet isolé : bases principales, stockage objet, état GKE (manifestes Git, Backup for GKE ou Velero, secrets). RPO et RTO mesurés contre les cibles _(DATA + SRE)_
- [ ] **S21** Copie immuable ou hors ligne : verrou de rétention sur bucket, projet séparé avec IAM séparé, protection contre la suppression par un admin prod compromis _(DATA + SEC)_
- [ ] **S22** Sauvegarder aussi la configuration : politiques Cloud Armor en code, zones DNS, configuration IdP. Sauvegardes et restauration testées pour l'ancien hébergeur _(SRE)_
- [ ] **S23** Réserver le tabletop sécurité _(SEC)_
- [ ] **S24** Démarrer la surveillance renforcée des ATO et du credential stuffing (montée de 54 % entre septembre et octobre 2025) _(SEC)_

### Sécurité · Phase 3 : T-6 à T-3 semaines, réglage puis enforce

- [ ] **S25** Régler les règles en preview sur le trafic réel (p99 des requêtes par IP et par minute), traiter les faux positifs, puis passer en enforce _(SEC + SRE)_
- [ ] **S26** Limites par endpoint : login et reset mot de passe (par compte + par IP/JA4), inscription, checkout et paiement, validation carte cadeau et code promo, API disponibilité et promesse de livraison, recherche, exports. Pour les API B2B : clé API + IP _(SEC + SRE)_
- [ ] **S27** Quotas par clé client B2B (apps magasin, partenaires), dimensionnés sur le volume pic contractuel, avec alerte quand une clé dépasse N x sa ligne de base _(SRE)_
- [ ] **S28** Bannissement par débit pour les récidivistes, redirection reCAPTCHA plutôt que refus sur les parcours où un faux positif coûte cher _(SEC)_
- [ ] **S29** Listes blanches à la bonne priorité : IP et clés partenaires, sondes synthétiques, générateurs de charge, webhooks PSP, bons crawlers. Elles contournent le rate limiting mais pas toutes les règles WAF _(SEC)_
- [ ] **S30** Activer Adaptive Protection avec alerte et chemin d'escalade défini. Suivre les findings SCC « Allowed Traffic Spike » et « Increasing Deny Ratio » _(SEC)_
- [ ] **S31** Créer la règle de blocage d'urgence : règle de refus haute priorité (par exemple 100), vide ou en preview, scriptée (gcloud ou Terraform), liste des personnes autorisées, temps de propagation mesuré _(SEC + SRE)_
- [ ] **S32** Préparer un profil « sous attaque » : limites resserrées et reCAPTCHA sur les chemins sensibles, activable en une commande _(SEC)_
- [ ] **S33** Préparer les règles de cache offload CDN pour absorber un DDoS L7 _(SRE)_
- [ ] **S34** Fermer tout accès direct à l'origine : pare-feu restreint aux plages Google Front End et health checks, pas d'IP publiques de nœuds ni de NodePort, pas de route qui contourne le LB protégé, y compris depuis l'ancien hébergeur _(SRE)_
- [ ] **S35** Corriger toutes les CVE critiques et hautes des composants exposés avant T-3 sem : ingress, backends de l'ancien LB, serveurs SFTP, images de base, runtimes, plan de contrôle et nœuds GKE, IdP _(SRE + SEC)_
- [ ] **S36** Poser des exclusions de maintenance GKE sur la fenêtre pic pour éviter une mise à jour automatique du plan de contrôle ou des nœuds _(SRE)_
- [ ] **S37** Posture GKE : Workload Identity, plan de contrôle privé ou réseaux autorisés, NetworkPolicies isolant paiement et back-office, Pod Security Standards restricted, nœuds Shielded/COS, chiffrement des secrets (CMEK si requis), quotas de ressources par namespace, findings SCC fermés _(SRE + SEC)_
- [ ] **S38** Scan continu des images et dépendances (Artifact Registry, SCA), alertes routées vers un owner nommé pendant le gel. Binary Authorization ou politique d'admission : seules les images signées et scannées se déploient _(SEC)_
- [ ] **S39** Rotations de secrets terminées au moins 2 semaines avant le gel. Tout le reste est reporté après le pic _(SEC)_
- [ ] **S40** Coffres de secrets : quota et débit d'accès Secret Manager au QPS pic (cache applicatif obligatoire) ; pour Vault, HA, procédure d'unseal, TTL des tokens qui n'expirent pas pendant le pic, sauvegarde _(SRE)_
- [ ] **S41** Runbook de rotation d'urgence (clé fuitée pendant le pic), testé en staging _(SEC)_
- [ ] **S42** Pages de paiement : inventaire et justification des scripts, CSP et SRI, détection de modification des scripts et en-têtes (PCI 6.4.3 / 11.6.1). Gel des tags tiers sur le checkout, dépendances épinglées, pas de mise à jour auto de plugins ou partenaires _(SEC)_
- [ ] **S43** Revue des règles anti-fraude avec le PSP : protection card testing, vélocité par BIN, appareil et compte, 3DS en step-up, montant minimum, capacité de la file de revue manuelle (personnes planifiées), capture des preuves pour les rétrofacturations _(PAY)_
- [ ] **S44** Limites anti-abus : tentatives par session et par compte sur les codes promo (codes non énumérables), limites strictes sur solde et utilisation de carte cadeau, quantité max par compte et TTL de réservation panier sur les SKU tendus (OAT-021) _(PAY + BIZ)_
- [ ] **S45** Anti-ATO clients : contrôle des mots de passe compromis, step-up MFA sur risque (nouvel appareil, changement de mot de passe ou d'adresse), notification à l'utilisateur, protection renforcée des comptes à points et cartes enregistrées. Le MFA systématique fait fuir 33 % des clients selon Thales _(SEC + BIZ)_
- [ ] **S46** Journalisation applicative : IP client réelle, clé API ou client ID, user ID, empreinte JA4 si disponible, request ID de l'edge à l'application. Audit logs GKE actifs, Data Access logs sur les services sensibles _(SRE)_
- [ ] **S47** Puits de logs vers un bucket verrouillé ou BigQuery pour 12 mois ou plus (PCI 10.5.1), quotas et coûts d'ingestion vérifiés au volume pic, une panne de logging ne doit pas faire tomber l'application _(SRE + FIN)_
- [ ] **S48** RGPD sur les logs IP : finalité documentée (sécurité, fraude), accès minimisé, rétention bornée, pseudonymisation en cas de partage, inscription au registre, DPA couvrant les envois d'IP aux éditeurs bot/fraude. Durée de rétention CNIL à vérifier sur cnil.fr _(SEC + DPO)_
- [ ] **S49** Tabletop sécurité sous charge simulée : une vague bots / ATO, et une compromission de partenaire ou de compte SFTP. Corriger les écarts avant le gel _(SEC + IC)_
- [ ] **S50** Test de charge avec WAF actif (voir L8). Listes blanches de test retirées ensuite _(SRE + SEC)_

### Sécurité · Phase 4 : T-2 semaines jusqu'au gel dur

- [ ] **S51** Signer la voie d'exception CVE pendant le gel. Critères : listée CISA KEV, ou CVSS ≥ 9 et exposée sur Internet, ou exploitation observée. Décideurs : SEC + EM d'astreinte. Ordre : mitigation d'abord (patch virtuel WAF via règle Cloud Armor, feature flag, isolement du composant), puis correctif accéléré avec canari et rollback testé. Délai d'évaluation : 24 h pour une KEV ou une critique _(SEC + EM)_
- [ ] **S52** Accès temporaires élevés : à durée limitée (conditions IAM avec expiration ou Privileged Access Manager), avec ticket, owner et date de fin avant la fin de la fenêtre _(SEC)_
- [ ] **S53** Break-glass : au moins 2 comptes avec MFA matériel, identifiants sous scellé dans un coffre, alerte à chaque usage. Faire un vrai test de connexion avant le pic _(SEC)_
- [ ] **S54** Vérifier que chaque astreinte accède réellement, depuis son appareil d'astreinte, à la prod en lecture, aux logs, à Cloud Armor, à kubectl et à la page de statut. Faire un essai à blanc _(IC)_
- [ ] **S55** Tester les kill switches sécurité et noter le temps d'activation : révoquer la clé API d'un partenaire, désactiver un compte SFTP ou son entrée de liste blanche, suspendre les imports/exports de fichiers, couper un consommateur de webhook, désactiver un code ou une règle promo, couper le checkout invité ou le paiement par carte cadeau, forcer reCAPTCHA sur login et checkout, passer une API en lecture seule ou en mode file _(SEC + SRE)_
- [ ] **S56** Runbooks sécurité prêts et relus : pic de credential stuffing, vague de card testing (coordination PSP), scraping/scalping d'un SKU, DDoS L7, identifiant partenaire compromis, activité admin suspecte, secret fuité, altération d'un script de paiement (alerte 11.6.1), rançongiciel ou action destructrice _(SEC)_
- [ ] **S57** Procédure de préservation des preuves : snapshot des disques et PV, export des logs vers un bucket verrouillé avant rotation, conservation de l'audit trail d'une clé compromise, pas de suppression de pods ou nœuds avant capture, timeline écrite _(SEC)_
- [ ] **S58** Fiche contacts vérifiée (appel test) : support Google Cloud (procédure P1, TAM, réponse DDoS Enterprise), CDN et éditeur bot, cellule fraude PSP, contacts sécurité des partenaires, ancien hébergeur, CERT-FR / ANSSI, forces de l'ordre, assureur cyber et cabinet de réponse à incident pré-agréé _(SEC)_
- [ ] **S59** Modèles de communication sécurité : avis clients et tenants, page de statut, critères d'escalade dirigeants, chemin juridique/DPO pour la notification RGPD sous 72 h (art. 33), notification PSP et acquéreur en cas de suspicion de compromission de cartes _(SEC + COM)_
- [ ] **S60** Sensibiliser le personnel au phishing et au smishing (l'ingénierie sociale mobile réussit 40 % plus souvent que le phishing email) et à l'usage d'IA non approuvée _(SEC)_
- [ ] **S61** Surveiller la marque : faux sites, domaines sosies (faux sites marchands +250 % avant le Black Friday 2025 selon NordVPN, méthodologie non publiée) _(SEC)_
- [ ] **S62** Règle de gel sécurité : toutes les modifications WAF et rate limiting sont en enforce avant le gel. Pendant le gel, seuls la procédure de blocage d'urgence et les toggles pré-approuvés sont permis, et chaque changement est journalisé _(SEC)_
- [ ] **S63** Prévenir les partenaires du calendrier de gel, leur demander leurs propres gels et contacts d'astreinte sécurité _(PF + SEC)_

### Sécurité · Phase 5 : pendant le pic (mi-novembre à fin décembre)

- [ ] **S64** Astreinte sécurité nommée 24/7 sur toute la fenêtre, y compris la période de Noël _(SEC + EM)_
- [ ] **S65** Tableau de bord sécurité : taux de refus, hits de rate limiting, taux d'échec login, ratio de refus d'autorisation paiement, volume par clé API, connexions SFTP par partenaire _(SEC)_
- [ ] **S66** Revue quotidienne des alertes Adaptive Protection et des findings SCC, intégrée au tableau de relève _(SEC)_
- [ ] **S67** Surveiller les signaux avant-coureurs : hausse des configs d'attaque la semaine avant Thanksgiving, montée des ATO avant les soldes, pic de bots au checkout environ dix jours avant le Black Friday _(SEC)_
- [ ] **S68** Ne pas relâcher les seuils après le Cyber Monday : les attaques automatisées ont plus que doublé du Black Friday au Travel Tuesday 2025 _(SEC)_
- [ ] **S69** Seuls blocages d'urgence et toggles pré-approuvés. Chaque action est inscrite au journal de décisions _(SEC + IC)_
- [ ] **S70** Incident chez un partenaire : couper sa clé ou son compte SFTP sans impact sur les autres (S55), suspendre ses flux de fichiers, préserver les preuves (S57), notifier ses contacts sécurité, évaluer l'exposition des données et le délai RGPD de 72 h, communiquer aux tenants concernés, réactiver seulement après nouvelle clé et confirmation écrite du partenaire _(SEC + IC)_
- [ ] **S71** CVE critique publiée pendant le gel : appliquer S51, patch virtuel WAF en premier, décision consignée _(SEC + EM)_
- [ ] **S72** Ajuster le calendrier de sauvegarde aux perturbations du week-end et des fêtes, surveiller les échecs de sauvegarde _(DATA)_

### Sécurité · Phase 6 : après le pic (T+1 à T+4 semaines, et jusqu'à début janvier)

- [ ] **S73** Retirer les accès temporaires, listes blanches temporaires et exceptions de test (revue à J+7) _(SEC)_
- [ ] **S74** Faire tourner les identifiants break-glass utilisés ou testés _(SEC)_
- [ ] **S75** Appliquer les correctifs et rotations différés. Lever les exclusions de maintenance GKE après la fenêtre de Noël _(SRE + SEC)_
- [ ] **S76** Continuer le suivi des ATO et des rétrofacturations jusqu'en janvier, conserver logs et preuves _(PAY + SEC)_
- [ ] **S77** Garder l'astreinte sécurité renforcée jusqu'à début janvier _(SEC)_
- [ ] **S78** Retex sécurité : faux positifs WAF, efficacité des limites, kill switches utilisés et temps réels, incidents partenaires, écarts de couverture sur l'ancien hébergeur. Mise à jour du playbook _(SEC)_

### Le retex transforme un week-end en programme

- [ ] **X1** Retex à chaud, sans blâme, avec timeline et journal de décisions _(IC + PF · CM+2 (sous 48 h))_
- [ ] **X2** Exporter de Datadog les RPS pic et replicas pic par service avant expiration des données fines _(SRE · T+1 sem)_
- [ ] **X3** Descente progressive : minReplicas et minimum de nœuds ramenés au niveau d'avant pic plus la croissance mesurée, suppression des pods de réserve, vérification de l'auto-suppression des réservations _(SRE + FIN · T+1 sem (après la traîne Cyber Week))_
- [ ] **X4** Sortie de gel par petits lots _(EM · CM+2 à T+2 sem)_
- [ ] **X5** VPA en recommandation pendant une semaine normale, puis rightsizing, puis seulement revue de la couverture CUD _(SRE + FIN · T+2 à T+4 sem)_
- [ ] **X6** Métriques du retex : pic commandes/min et RPM vs prévision et vs tests, marge capacité utilisée, atteinte des SLO par parcours, incidents par sévérité avec MTTA/MTTR, pages par quart et de nuit, ratio d'alertes sans action, coût par commande, tickets clients par incident, exceptions au gel et leur issue, playbooks utilisés et leur efficacité _(PF · T+3 sem)_
- [ ] **X7** Postmortems complets pour chaque incident ayant franchi un déclencheur _(Owners · T+4 sem)_
- [ ] **X8** Chaque action reçoit owner, priorité et échéance avant la readiness du pic suivant. Suivre le taux d'actions fermées comme KPI de readiness _(PF + EM · T+4 sem)_
- [ ] **X9** Mettre à jour runbooks (dates d'expiration), matrice de readiness, gabarits et ce playbook _(SRE · T+4 sem)_
