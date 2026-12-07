/* Généré par tools/extract.py à partir de docs/PLAYBOOK.md. Ne pas modifier à la main. */
window.PLAYBOOK = {
 "items": [
  {
   "id": "C1",
   "text": "Obtenir la prévision métier (commandes/min, checkouts/min, top tenants, calendrier des campagnes marchands) en scénarios p50/p90/p99",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "PF + BIZ",
   "when": "T-6 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2020",
     "url": "https://shopify.engineering/capacity-planning-shopify"
    }
   ]
  },
  {
   "id": "C2",
   "text": "Convertir la prévision en cœurs et mémoire par service via des ratios mesurés (traces Datadog APM, trafic étiqueté par source)",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-6 à T-5 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Zalando",
     "url": "https://engineering.zalando.com/posts/2020/10/how-zalando-prepares-for-cyber-week.html"
    },
    {
     "label": "SRE ch. 21",
     "url": "https://sre.google/sre-book/handling-overload/"
    }
   ]
  },
  {
   "id": "C3",
   "text": "Fixer la cible : max(1,5 x pic N-1 ; p99 prévision), plus N+1 par zone",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "T-5 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    },
    {
     "label": "SRE ch. 22",
     "url": "https://sre.google/sre-book/addressing-cascading-failures/"
    }
   ]
  },
  {
   "id": "C4",
   "text": "Auditer plages IP pods/services, nombre de nœuds possible, limites de nœuds par LB, cluster régional",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-5 mois",
   "basis": "S",
   "sources": [
    {
     "label": "GKE scalabilité",
     "url": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/planning-scalability?authuser=0"
    }
   ]
  },
  {
   "id": "C5",
   "text": "Auditer Cloud NAT : IP, allocation dynamique, ports max par VM, alerte sur nat/dropped_sent_packets_count",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-5 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Cloud NAT",
     "url": "https://docs.cloud.google.com/nat/docs/ports-and-addresses"
    }
   ]
  },
  {
   "id": "C6",
   "text": "Demander les hausses de quotas (tout quota > 80 %) et les réservations futures pour les familles de machines utilisées",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "PF + FIN",
   "when": "T-5 à T-4 mois",
   "basis": "S",
   "sources": [
    {
     "label": "GCP secure capacity",
     "url": "https://docs.cloud.google.com/support/docs/peak-events/secure-capacity?authuser=0"
    }
   ]
  },
  {
   "id": "C7",
   "text": "Vérifier pools de connexions vs max connexions des bases, partitions Kafka vs consommateurs, clés chaudes Redis",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "DATA + SRE",
   "when": "T-4 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    }
   ]
  },
  {
   "id": "C8",
   "text": "Activer NodeLocal DNSCache, auditer la latence des webhooks d'admission",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-3 mois",
   "basis": "S",
   "sources": [
    {
     "label": "GKE scalabilité",
     "url": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/planning-scalability?authuser=0"
    }
   ]
  },
  {
   "id": "C9",
   "text": "Obtenir par écrit les limites de débit des tiers (PSP, fraude, transporteurs, taxes, emailing)",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "PF + PAY",
   "when": "T-3 mois",
   "basis": "S",
   "sources": [
    {
     "label": "AWS flash sale",
     "url": "https://aws.amazon.com/blogs/mt/top-considerations-for-flash-sale-events/"
    }
   ]
  },
  {
   "id": "C10",
   "text": "Écrire en code les planchers du jour J : minReplicas, minimum de nœuds, pods de réserve à -10",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-2 sem",
   "basis": "S",
   "sources": [
    {
     "label": "GKE capacity provisioning",
     "url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/capacity-provisioning"
    }
   ]
  },
  {
   "id": "C11",
   "text": "Relever les planchers, chauffer les caches, revérifier les quotas",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-1 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "C12",
   "text": "Sortir les charges critiques des nœuds Spot (taints), garder Spot pour le batch avec repli on-demand",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-1 sem",
   "basis": "S",
   "sources": [
    {
     "label": "GKE Spot",
     "url": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/spot-vms"
    }
   ]
  },
  {
   "id": "C13",
   "text": "Prévoir la capacité de l'ancien hébergeur : plafonds, délais de commande, contact",
   "domain": "Prévoir la capacité en ressources, pas en espoir",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "T-5 mois",
   "basis": "I",
   "sources": []
  },
  {
   "id": "L1",
   "text": "Écrire le plan de tests : 3 à 5 tests espacés de 2 à 4 semaines, cibles croissantes (N-1, p90, p99 / 1,5 x)",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "T-6 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    }
   ]
  },
  {
   "id": "L2",
   "text": "Outiller le trafic de test : en-tête de marquage, tenant et produits synthétiques, commandes jamais expédiées ni capturées, accord ou bouchons PSP",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + DATA",
   "when": "T-5 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Zalando 2020",
     "url": "https://engineering.zalando.com/posts/2020/10/how-zalando-prepares-for-cyber-week.html"
    }
   ]
  },
  {
   "id": "L3",
   "text": "Inclure les parcours authentifiés (login, checkout connecté, API B2B avec clé)",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "Dès le test 1",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    }
   ]
  },
  {
   "id": "L4",
   "text": "Écrire les critères d'arrêt (seuils k6 ou burn rate SLO) et nommer la personne qui peut arrêter",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "Avant chaque test",
   "basis": "S",
   "sources": [
    {
     "label": "k6",
     "url": "https://grafana.com/docs/k6/latest/using-k6/thresholds/"
    },
    {
     "label": "Gremlin",
     "url": "https://www.gremlin.com/community/tutorials/how-to-run-a-gameday"
    }
   ]
  },
  {
   "id": "L5",
   "text": "Prévenir Google Cloud, le CDN et les tiers avant chaque test en production",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "Avant chaque test",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    }
   ]
  },
  {
   "id": "L6",
   "text": "Test 1 : ligne de base contre le pic N-1",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-5 à T-4 mois",
   "basis": "S",
   "sources": [
    {
     "label": "GCP checklist",
     "url": "https://docs.cloud.google.com/support/docs/checklists/plan-peak-capacity-event"
    }
   ]
  },
  {
   "id": "L7",
   "text": "Test 2 : p90 de la prévision, ancien hébergeur inclus",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-3 mois",
   "basis": "I",
   "sources": []
  },
  {
   "id": "L8",
   "text": "Test 3 : p99 ou 1,5 x N-1, WAF et rate limiting actifs",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + SEC",
   "when": "T-6 à T-4 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "L9",
   "text": "Game days : panne PSP, latence transporteur, perte de cache, saturation base, perte d'une zone, panne Datadog",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + IC",
   "when": "T-6 à T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    },
    {
     "label": "Shopify 2018",
     "url": "https://shopify.engineering/preparing-shopify-for-black-friday-cyber-monday"
    }
   ]
  },
  {
   "id": "L10",
   "text": "Test de reprise (DR) avec RPO/RTO mesurés",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + DATA",
   "when": "T-3 à T-1 mois",
   "basis": "S",
   "sources": [
    {
     "label": "GCP checklist",
     "url": "https://docs.cloud.google.com/support/docs/checklists/plan-peak-capacity-event"
    }
   ]
  },
  {
   "id": "L11",
   "text": "Répétition générale en heures ouvrées, toutes les astreintes présentes",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "PF + IC",
   "when": "T-2 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    }
   ]
  },
  {
   "id": "L12",
   "text": "Retirer listes blanches et exceptions de test",
   "domain": "Trois à cinq tests de charge, le dernier en plein jour",
   "phase": "",
   "subdomain": "",
   "owner": "SEC",
   "when": "Après chaque test",
   "basis": "I",
   "sources": []
  },
  {
   "id": "G1",
   "text": "Rédiger et faire signer la politique de gel à 3 paliers, avec dates, périmètre, matrice d'approbation et suppléants",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "PF + EM",
   "when": "T-10 sem",
   "basis": "I",
   "sources": [
    {
     "label": "Pragmatic Engineer",
     "url": "https://newsletter.pragmaticengineer.com/p/code-freezes"
    },
    {
     "label": "MOJ",
     "url": "https://technical-guidance.service.justice.gov.uk/documentation/standards/code-freezes.html"
    }
   ]
  },
  {
   "id": "G2",
   "text": "Inclure dans la politique la voie d'exception CVE critique (voir sécurité)",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "SEC + EM",
   "when": "T-10 sem",
   "basis": "I",
   "sources": [
    {
     "label": "Verizon 2026",
     "url": "https://www.verizon.com/about/news/breach-industry-wide-dbir-finds"
    }
   ]
  },
  {
   "id": "G3",
   "text": "Faire valider par BIZ le verrouillage des dates et offres promo avant le gel",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "BIZ",
   "when": "T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/retail-incident-management-peak-traffic"
    }
   ]
  },
  {
   "id": "G4",
   "text": "Monter la matrice de readiness : un service par ligne, statut vert/orange/rouge, preuve liée, owner",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "T-8 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    },
    {
     "label": "Google PRR",
     "url": "https://sre.google/sre-book/evolving-sre-engagement-model/"
    }
   ]
  },
  {
   "id": "G5",
   "text": "Revue de readiness par service tier 1 (dépendances, SLO, capacité, runbooks, astreinte, rollback testé, DR)",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + EM",
   "when": "T-6 à T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Google PRR",
     "url": "https://sre.google/sre-book/evolving-sre-engagement-model/"
    },
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/retail-incident-management-peak-traffic"
    }
   ]
  },
  {
   "id": "G6",
   "text": "Tenir le registre des dépendances : flux, criticité dure/molle, SLA, contact, page de statut, gel côté fournisseur, repli, dernier test",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "T-8 sem",
   "basis": "I",
   "sources": [
    {
     "label": "Google SRE ch. 27",
     "url": "https://sre.google/sre-book/reliable-product-launches/"
    }
   ]
  },
  {
   "id": "G7",
   "text": "Imposer canari + analyse automatique (≤ 12 métriques SLI, comparaison canari vs témoin) et rollback auto",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "Avant le slush",
   "basis": "S",
   "sources": [
    {
     "label": "SRE Workbook ch. 16",
     "url": "https://sre.google/workbook/canarying-releases/"
    }
   ]
  },
  {
   "id": "G8",
   "text": "Déploiements uniquement en fenêtre staffée, pas de déploiement le vendredi soir, auteur présent pendant la surveillance post-déploiement",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "EM",
   "when": "Slush",
   "basis": "I",
   "sources": [
    {
     "label": "GOV.UK",
     "url": "https://docs.publishing.service.gov.uk/manual/deployments.html"
    }
   ]
  },
  {
   "id": "G9",
   "text": "Bloquer techniquement les déploiements auto (pipeline, Argo/Helm) pendant le gel dur, garder un chemin manuel break-glass",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "J-3",
   "basis": "S",
   "sources": [
    {
     "label": "GOV.UK",
     "url": "https://docs.publishing.service.gov.uk/manual/deployments.html"
    }
   ]
  },
  {
   "id": "G10",
   "text": "Aucune nouvelle expérimentation A/B pendant le gel dur",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "BIZ",
   "when": "J-3",
   "basis": "S",
   "sources": [
    {
     "label": "Pragmatic Engineer",
     "url": "https://newsletter.pragmaticengineer.com/p/code-freezes"
    }
   ]
  },
  {
   "id": "G11",
   "text": "Planifier la sortie de gel par petits lots",
   "domain": "Un gel par paliers, piloté par le risque",
   "phase": "",
   "subdomain": "",
   "owner": "EM",
   "when": "CM+2",
   "basis": "S",
   "sources": [
    {
     "label": "MOJ",
     "url": "https://technical-guidance.service.justice.gov.uk/documentation/standards/code-freezes.html"
    }
   ]
  },
  {
   "id": "R1",
   "text": "Classer chaque flux par niveau de criticité et faire valider par BIZ",
   "domain": "Des runbooks pré-approuvés et des kill switches chronométrés",
   "phase": "",
   "subdomain": "",
   "owner": "PF + BIZ",
   "when": "T-3 mois",
   "basis": "S",
   "sources": [
    {
     "label": "SRE ch. 21",
     "url": "https://sre.google/sre-book/handling-overload/"
    }
   ]
  },
  {
   "id": "R2",
   "text": "Gabarit de runbook : déclencheur, signal et lien dashboard, impact business, MTTR, étapes, kill switch, décideur, rollback, vérification, modèle de comm, expiration, date de dernière répétition",
   "domain": "Des runbooks pré-approuvés et des kill switches chronométrés",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-3 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Zalando",
     "url": "https://engineering.zalando.com/posts/2023/01/how-we-manage-our-1200-incident-playbooks.html"
    }
   ]
  },
  {
   "id": "R3",
   "text": "Runbooks de scénarios : base saturée ou pool épuisé, quota ou rupture de stock cloud, retard Kafka / files, recherche saturée, cluster plein, NAT épuisé, panne CDN/DNS, panne PSP ou transporteur, panne CI/CD, panne Datadog, ancien hébergeur indisponible, bots / DDoS",
   "domain": "Des runbooks pré-approuvés et des kill switches chronométrés",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-8 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "R4",
   "text": "Kill switches sans déploiement (feature flags, config distante) pour chaque fonctionnalité SHEDDABLE : recommandations, exports, réindexation, jobs async non essentiels",
   "domain": "Des runbooks pré-approuvés et des kill switches chronométrés",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + BIZ",
   "when": "T-6 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Zalando",
     "url": "https://engineering.zalando.com/posts/2020/10/how-zalando-prepares-for-cyber-week.html"
    },
    {
     "label": "Etsy",
     "url": "https://www.etsy.com/codeascraft/code-slush-holidays"
    }
   ]
  },
  {
   "id": "R5",
   "text": "Faire pré-approuver chaque kill switch par BIZ, par écrit",
   "domain": "Des runbooks pré-approuvés et des kill switches chronométrés",
   "phase": "",
   "subdomain": "",
   "owner": "BIZ",
   "when": "T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Zalando",
     "url": "https://engineering.zalando.com/posts/2023/01/how-we-manage-our-1200-incident-playbooks.html"
    }
   ]
  },
  {
   "id": "R6",
   "text": "Chronométrer chaque kill switch en game day et noter le temps d'activation dans le runbook",
   "domain": "Des runbooks pré-approuvés et des kill switches chronométrés",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-6 à T-4 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "R7",
   "text": "Vérifier budgets de retry, deadlines et backoff avec jitter sur les appels inter-services et vers les tiers",
   "domain": "Des runbooks pré-approuvés et des kill switches chronométrés",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-8 sem",
   "basis": "S",
   "sources": [
    {
     "label": "SRE ch. 22",
     "url": "https://sre.google/sre-book/addressing-cascading-failures/"
    }
   ]
  },
  {
   "id": "R8",
   "text": "Prévoir une file d'attente virtuelle ou un mode file pour les API coûteuses",
   "domain": "Des runbooks pré-approuvés et des kill switches chronométrés",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-6 sem",
   "basis": "S",
   "sources": [
    {
     "label": "AWS flash sale",
     "url": "https://aws.amazon.com/blogs/mt/top-considerations-for-flash-sale-events/"
    }
   ]
  },
  {
   "id": "R9",
   "text": "Tabletops deux fois par mois le dernier mois, chaque semaine les deux dernières semaines",
   "domain": "Des runbooks pré-approuvés et des kill switches chronométrés",
   "phase": "",
   "subdomain": "",
   "owner": "IC",
   "when": "T-4 sem à T",
   "basis": "S",
   "sources": [
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/retail-incident-management-peak-traffic"
    }
   ]
  },
  {
   "id": "O1",
   "text": "Définir les SLO par parcours critique (checkout, paiement, création de commande, export OMS, API marchands, back-office)",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + BIZ",
   "when": "T-3 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    }
   ]
  },
  {
   "id": "O2",
   "text": "Mettre en place les alertes burn rate 14,4 / 6 / 1",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-8 sem",
   "basis": "S",
   "sources": [
    {
     "label": "SRE Workbook",
     "url": "https://sre.google/workbook/alerting-on-slos/"
    }
   ]
  },
  {
   "id": "O3",
   "text": "Poser des seuils de sévérité spécifiques au pic",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "IC + BIZ",
   "when": "T-6 sem",
   "basis": "S",
   "sources": [
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/retail-incident-management-peak-traffic"
    }
   ]
  },
  {
   "id": "O4",
   "text": "Tableau de bord « veille » : commandes/min et checkouts/min contre la bande de prévision, taux de succès checkout, autorisations par PSP, p95/p99 succès et erreurs, 5xx et 429, retard des files, pools DB, cache hit, erreurs edge, quotas",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-6 sem",
   "basis": "I",
   "sources": [
    {
     "label": "Mercado Libre",
     "url": "https://www.datadoghq.com/case-studies/mercado-libre/"
    }
   ]
  },
  {
   "id": "O5",
   "text": "Vues et SLO par tenant pour les principaux marchands",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-6 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "O6",
   "text": "Audit du bruit : supprimer ou rétrograder toute alerte non suivie d'action depuis 90 jours",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-8 sem",
   "basis": "S",
   "sources": [
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/on-call-best-practices-guide-2026"
    }
   ]
  },
  {
   "id": "O7",
   "text": "Quotas Datadog : index séparé à quota large pour les erreurs checkout/paiement, alerte à 50 % et 80 %, moniteur « quota reached », heure de remise à zéro alignée sur la journée business",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + FIN",
   "when": "T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Datadog index",
     "url": "https://docs.datadoghq.com/logs/log_configuration/indexes/?lang_pref=en"
    },
    {
     "label": "volumes",
     "url": "https://docs.datadoghq.com/logs/guide/logs-monitors-on-volumes/"
    }
   ]
  },
  {
   "id": "O8",
   "text": "Métriques générées depuis les logs avant exclusion, filtres d'exclusion DEBUG pré-écrits avec owner",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Datadog index",
     "url": "https://docs.datadoghq.com/logs/log_configuration/indexes/?lang_pref=en"
    }
   ]
  },
  {
   "id": "O9",
   "text": "Sonde synthétique checkout indépendante de Datadog qui page par un autre chemin, tableau de bord de repli Cloud Monitoring",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-4 sem",
   "basis": "I",
   "sources": [
    {
     "label": "postmortem Datadog",
     "url": "https://datadoghq.com/blog/2023-03-08-multiregion-infrastructure-connectivity-issue"
    }
   ]
  },
  {
   "id": "O10",
   "text": "Instrumenter l'ancien hébergeur au même niveau (agent, logs, synthétiques) ou documenter l'écart",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-8 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "O11",
   "text": "Gel des alertes pendant le pic, sauf pour réduire le bruit",
   "domain": "Alerter sur les symptômes, et survivre à une panne de Datadog",
   "phase": "",
   "subdomain": "",
   "owner": "IC",
   "when": "J-3",
   "basis": "I",
   "sources": []
  },
  {
   "id": "A1",
   "text": "Rotation IC dédiée (primaire + secondaire) 24/7 sur la fenêtre pic",
   "domain": "Astreinte, war room et tableau de relève quotidien",
   "phase": "",
   "subdomain": "",
   "owner": "EM",
   "when": "T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    }
   ]
  },
  {
   "id": "A2",
   "text": "Primaire + secondaire par domaine : checkout, paiement, catalogue/recherche, intégrations, données, plateforme, sécurité",
   "domain": "Astreinte, war room et tableau de relève quotidien",
   "phase": "",
   "subdomain": "",
   "owner": "EM",
   "when": "T-4 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "A3",
   "text": "Quarts de 12 h maximum, heures de passation fixes, repos après une nuit appelée, conformité au droit du travail local (11 h de repos quotidien dans l'UE, à vérifier)",
   "domain": "Astreinte, war room et tableau de relève quotidien",
   "phase": "",
   "subdomain": "",
   "owner": "EM",
   "when": "T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Google",
     "url": "https://sre.google/sre-book/being-on-call/"
    },
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/on-call-best-practices-guide-2026"
    }
   ]
  },
  {
   "id": "A4",
   "text": "Tester l'escalade : astreinte joignable en 3 minutes maximum",
   "domain": "Astreinte, war room et tableau de relève quotidien",
   "phase": "",
   "subdomain": "",
   "owner": "IC",
   "when": "T-2 sem",
   "basis": "S",
   "sources": [
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/retail-incident-management-peak-traffic"
    }
   ]
  },
  {
   "id": "A5",
   "text": "Nommer IC, COM et CS liaison avant l'événement",
   "domain": "Astreinte, war room et tableau de relève quotidien",
   "phase": "",
   "subdomain": "",
   "owner": "EM",
   "when": "T-2 sem",
   "basis": "S",
   "sources": [
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/retail-incident-management-peak-traffic"
    }
   ]
  },
  {
   "id": "A6",
   "text": "Préparer canal war room, gabarit de document d'état, bot de statut, salle physique ou visio permanente",
   "domain": "Astreinte, war room et tableau de relève quotidien",
   "phase": "",
   "subdomain": "",
   "owner": "IC",
   "when": "T-2 sem",
   "basis": "S",
   "sources": [
    {
     "label": "PagerDuty",
     "url": "https://docs.pagerduty.com/ops-guides/incident-response-guide/during-an-incident"
    },
    {
     "label": "Google",
     "url": "https://sre.google/sre-book/managing-incidents/"
    }
   ]
  },
  {
   "id": "A7",
   "text": "Fiche contacts fournisseurs : niveau de support, téléphone ou portail P1, gabarit de ticket pré-rempli",
   "domain": "Astreinte, war room et tableau de relève quotidien",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "T-3 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "A8",
   "text": "Tableau de relève actif à chaque passation",
   "domain": "Astreinte, war room et tableau de relève quotidien",
   "phase": "",
   "subdomain": "",
   "owner": "IC",
   "when": "T-1 sem à CM+2",
   "basis": "I",
   "sources": []
  },
  {
   "id": "M1",
   "text": "Page de statut découpée par composant : Checkout, Paiements, Back-office, API, Intégrations (SFTP, EDI), Notifications",
   "domain": "Communiquer avant d'être interrogé",
   "phase": "",
   "subdomain": "",
   "owner": "COM",
   "when": "T-6 sem",
   "basis": "I",
   "sources": [
    {
     "label": "Datadog",
     "url": "https://datadoghq.com/blog/2023-03-08-multiregion-infrastructure-connectivity-issue"
    }
   ]
  },
  {
   "id": "M2",
   "text": "Modèles pré-approuvés : investigation, dégradation partielle, panne totale, résolution, incident sécurité, avec « prochaine mise à jour à »",
   "domain": "Communiquer avant d'être interrogé",
   "phase": "",
   "subdomain": "",
   "owner": "COM",
   "when": "T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Atlassian",
     "url": "https://www.atlassian.com/incident-management/incident-communication/templates"
    }
   ]
  },
  {
   "id": "M3",
   "text": "Correspondance sévérité et affichage public",
   "domain": "Communiquer avant d'être interrogé",
   "phase": "",
   "subdomain": "",
   "owner": "COM + IC",
   "when": "T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/retail-incident-management-peak-traffic"
    }
   ]
  },
  {
   "id": "M4",
   "text": "Canal privé CS vers la war room, liste des comptes stratégiques avec contacts nommés, macros alignées sur la page de statut",
   "domain": "Communiquer avant d'être interrogé",
   "phase": "",
   "subdomain": "",
   "owner": "CS",
   "when": "T-3 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "M5",
   "text": "Groupes d'abonnés « parties prenantes SEV-1 / SEV-2 », digest dirigeants toutes les 30 min en SEV-1/2",
   "domain": "Communiquer avant d'être interrogé",
   "phase": "",
   "subdomain": "",
   "owner": "COM",
   "when": "T-3 sem",
   "basis": "S",
   "sources": [
    {
     "label": "PagerDuty",
     "url": "https://docs.pagerduty.com/ops-guides/incident-response-guide/during-an-incident"
    }
   ]
  },
  {
   "id": "M6",
   "text": "Annonce aux marchands du calendrier de gel, des contacts d'urgence et des bonnes pratiques côté marchand",
   "domain": "Communiquer avant d'être interrogé",
   "phase": "",
   "subdomain": "",
   "owner": "CS + PF",
   "when": "T-4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Shopify 2025",
     "url": "https://shopify.engineering/bfcm-readiness-2025"
    }
   ]
  },
  {
   "id": "M7",
   "text": "Digest quotidien écrit aux dirigeants pendant le pic : KPI vs prévision, incidents, risques, décisions attendues",
   "domain": "Communiquer avant d'être interrogé",
   "phase": "",
   "subdomain": "",
   "owner": "COM",
   "when": "T à CM+2",
   "basis": "I",
   "sources": []
  },
  {
   "id": "F1",
   "text": "Budgets GCP par projet ou label (50/80/100 %), relevés explicitement pour la fenêtre pic et les tests",
   "domain": "FinOps et fournisseurs : payer le pic, pas l'année",
   "phase": "",
   "subdomain": "",
   "owner": "FIN",
   "when": "T-5 mois",
   "basis": "S",
   "sources": [
    {
     "label": "GCP checklist",
     "url": "https://docs.cloud.google.com/support/docs/checklists/plan-peak-capacity-event"
    }
   ]
  },
  {
   "id": "F2",
   "text": "Indicateur coût par commande (GKE + bases + réseau + observabilité / commandes), sur semaine de référence, semaine pic et semaine suivante",
   "domain": "FinOps et fournisseurs : payer le pic, pas l'année",
   "phase": "",
   "subdomain": "",
   "owner": "FIN",
   "when": "T-3 mois",
   "basis": "S",
   "sources": [
    {
     "label": "FinOps Foundation",
     "url": "https://www.finops.org/framework/capabilities/measure-unit-costs/"
    }
   ]
  },
  {
   "id": "F3",
   "text": "Réservations futures avec auto-suppression, quota vérifié au dépôt et au démarrage",
   "domain": "FinOps et fournisseurs : payer le pic, pas l'année",
   "phase": "",
   "subdomain": "",
   "owner": "FIN + PF",
   "when": "T-5 à T-4 mois",
   "basis": "S",
   "sources": [
    {
     "label": "GCP future reservations",
     "url": "https://docs.cloud.google.com/compute/docs/future-reservations"
    }
   ]
  },
  {
   "id": "F4",
   "text": "Estimer le volume Datadog de novembre et renégocier l'engagement si besoin plutôt que payer 50 % de surcoût",
   "domain": "FinOps et fournisseurs : payer le pic, pas l'année",
   "phase": "",
   "subdomain": "",
   "owner": "FIN",
   "when": "T-3 mois",
   "basis": "S",
   "sources": [
    {
     "label": "Datadog billing",
     "url": "https://docs.datadoghq.com/account_management/billing/log_management/"
    }
   ]
  },
  {
   "id": "F5",
   "text": "Demande d'événement GCP : Enhanced au plus tard T-60 j, Premium au plus tard T-30 j",
   "domain": "FinOps et fournisseurs : payer le pic, pas l'année",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "T-60 / T-30 j",
   "basis": "S",
   "sources": [
    {
     "label": "GCP event readiness",
     "url": "https://docs.cloud.google.com/support/docs/peak-events/available-support"
    }
   ]
  },
  {
   "id": "F6",
   "text": "Activer Essential Contacts, Personalized Service Health, notifications de maintenance",
   "domain": "FinOps et fournisseurs : payer le pic, pas l'année",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-6 sem",
   "basis": "S",
   "sources": [
    {
     "label": "GCP checklist",
     "url": "https://docs.cloud.google.com/support/docs/checklists/plan-peak-capacity-event"
    }
   ]
  },
  {
   "id": "F7",
   "text": "Pour chaque fournisseur SaaS (Datadog, CDN/DNS, PSP, transporteurs, email/SMS, ancien hébergeur) : niveau de support, contact d'escalade, page de statut abonnée, limites de débit, gel côté fournisseur, conditions de dépassement",
   "domain": "FinOps et fournisseurs : payer le pic, pas l'année",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "T-8 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "F8",
   "text": "trafficDistribution: PreferSameZone sur les services internes bavards, seulement si la capacité est équilibrée par zone",
   "domain": "FinOps et fournisseurs : payer le pic, pas l'année",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T-8 sem",
   "basis": "S",
   "sources": [
    {
     "label": "KEP-3015",
     "url": "https://www.kubernetes.dev/resources/keps/3015/"
    }
   ]
  },
  {
   "id": "F9",
   "text": "Conserver timelines d'incident et historiques Service Health comme preuves pour d'éventuels crédits SLA",
   "domain": "FinOps et fournisseurs : payer le pic, pas l'année",
   "phase": "",
   "subdomain": "",
   "owner": "IC",
   "when": "Pendant le pic",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S1",
   "text": "Modéliser la menace du pic : lister les flux métier sensibles (OWASP API6 : login, inscription, checkout, carte cadeau, promo, ajout panier sur SKU tendus, disponibilité et promesse de livraison) et les endpoints coûteux (API4), les relier aux scénarios OWASP OAT (OAT-005 scalping, OAT-008 credential stuffing, OAT-001 carding, OAT-010 card cracking, OAT-011 scraping, OAT-021 déni de stock)",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "Bots, fraude",
   "owner": "SEC + BIZ",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "OWASP API",
     "url": "https://owasp.org/www-project-api-security/"
    },
    {
     "label": "OWASP OAT",
     "url": "https://owasp.org/www-project-automated-threats-to-web-applications/"
    }
   ]
  },
  {
   "id": "S2",
   "text": "Inventaire des API, y compris versions anciennes et API fantômes (API9). Seuls 22 % des acteurs du commerce savent quelles API exposent des données sensibles",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "WAF, API",
   "owner": "SEC + SRE",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Akamai",
     "url": "https://www.akamai.com/newsroom/press-release/akamai-research-commerce-becomes-the-epicenter-for-ai-bot-attacks-and-agentic-fraud-in-2026"
    }
   ]
  },
  {
   "id": "S3",
   "text": "Inventaire des intégrations partenaires : clés API, comptes et clés SFTP, webhooks, listes blanches IP, chacun avec owner et contact sécurité côté partenaire. Une clé par partenaire",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "Partenaire, accès",
   "owner": "SEC + PF",
   "when": "",
   "basis": "I",
   "sources": [
    {
     "label": "Verizon 2026",
     "url": "https://www.verizon.com/about/news/breach-industry-wide-dbir-finds"
    }
   ]
  },
  {
   "id": "S4",
   "text": "Inventaire du périmètre exposé de l'ancien hébergeur (IP, VPN, SFTP, panneaux d'admin, versions logicielles)",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "Legacy, vuln",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": [
    {
     "label": "Verizon 2025",
     "url": "https://www.verizon.com/about/news/2025-data-breach-investigations-report"
    }
   ]
  },
  {
   "id": "S5",
   "text": "Vérifier le contrat de protection DDoS : statut Cloud Armor Enterprise (accès à l'équipe de réponse DDoS et protection de facture, conditions à vérifier), procédure d'ouverture d'un P1 chez Google",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "DDoS",
   "owner": "SEC + PF",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S6",
   "text": "Vérifier les contrats bot management (reCAPTCHA Enterprise ou éditeur tiers) et les outils fraude du PSP",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "Bots, fraude",
   "owner": "SEC + PAY",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S7",
   "text": "Vérifier la matrice de fonctions Cloud Armor selon le type de LB, y compris le LB classique / ancien hébergeur. Planifier la migration vers le LB applicatif externe global si des fonctions manquent",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "WAF, legacy",
   "owner": "SRE + SEC",
   "when": "",
   "basis": "I",
   "sources": [
    {
     "label": "Cloud Armor",
     "url": "https://docs.cloud.google.com/armor/docs/rate-limiting-overview"
    }
   ]
  },
  {
   "id": "S8",
   "text": "Décider d'une politique agents IA et crawlers : autoriser les agents vérifiés, limiter ou bloquer les crawlers d'entraînement. Plus de 90 % de l'activité IA reste en « monitor » chez les acteurs du commerce",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "Bots",
   "owner": "SEC + BIZ",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Akamai",
     "url": "https://www.akamai.com/newsroom/press-release/akamai-research-commerce-becomes-the-epicenter-for-ai-bot-attacks-and-agentic-fraud-in-2026"
    }
   ]
  },
  {
   "id": "S9",
   "text": "Planifier un pentest externe ou un scan de surface d'attaque : prise de contrôle de sous-domaine, panneaux d'admin exposés, anciennes versions d'API",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "Vuln",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S10",
   "text": "Mettre à jour le plan de réponse à incident (scénarios rançongiciel et indisponibilité prolongée)",
   "domain": "Sécurité",
   "phase": "Phase 1 : T-6 à T-3 mois, fondations",
   "subdomain": "Incident",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    }
   ]
  },
  {
   "id": "S11",
   "text": "Activer la journalisation LB et Cloud Armor à un taux d'échantillonnage de 1. Logging verbeux limité dans le temps et à accès restreint (il peut capter des données personnelles)",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "WAF, logs",
   "owner": "SRE",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Cloud Armor",
     "url": "https://docs.cloud.google.com/armor/docs/best-practices"
    }
   ]
  },
  {
   "id": "S12",
   "text": "Déployer les nouvelles règles WAF (sensibilité 1, parsing JSON), de rate limiting et anti-bots en preview",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "WAF, RL, bots",
   "owner": "SEC + SRE",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Cloud Armor",
     "url": "https://docs.cloud.google.com/armor/docs/best-practices"
    }
   ]
  },
  {
   "id": "S13",
   "text": "Configurer correctement l'IP client réelle : en-têtes de confiance pour XFF_IP / USER_IP derrière CDN ou proxy, même champ loggé côté applicatif",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "RL, logs",
   "owner": "SRE",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Cloud Armor RL",
     "url": "https://docs.cloud.google.com/armor/docs/rate-limiting-overview"
    }
   ]
  },
  {
   "id": "S14",
   "text": "Revue du moindre privilège : IAM GCP (aucun rôle primitif Owner/Editor pour les humains), RBAC GKE (bindings cluster-admin), rôles admin back-office, comptes SFTP, déployeurs CI/CD",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Accès",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    }
   ]
  },
  {
   "id": "S15",
   "text": "Balayage des départs : anciens salariés et prestataires, utilisateurs SFTP inactifs, clés API inutilisées depuis plus de 90 jours, clés de comptes de service orphelines. Workload Identity plutôt que des clés JSON",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Accès, secrets",
   "owner": "SEC + SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S16",
   "text": "MFA partout, surtout sur les accès distants, VPN, consoles et accès au CDE",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Accès",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    }
   ]
  },
  {
   "id": "S17",
   "text": "Inventaire et scan d'expiration de tous les certificats expirant avant fin de fenêtre + 30 jours : LB (y compris l'ancien), CDN, mTLS interne, clés d'hôte SFTP et certificats partenaires, signature des webhooks PSP, signature IdP SAML/OIDC, push Apple/Google des apps magasin, signature de code. Vérifier que le renouvellement automatique fonctionne vraiment et que les enregistrements DNS d'autorisation sont présents",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Certificats",
   "owner": "SRE + SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S18",
   "text": "Inventaire des secrets et planning des rotations (bases, clés API, comptes de service)",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Secrets",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S19",
   "text": "Domaines : renouvellement automatique et verrou chez le registrar, DNSSEC, enregistrements CAA",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Certificats, phishing",
   "owner": "SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S20",
   "text": "Test de restauration complet en projet isolé : bases principales, stockage objet, état GKE (manifestes Git, Backup for GKE ou Velero, secrets). RPO et RTO mesurés contre les cibles",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Sauvegardes",
   "owner": "DATA + SRE",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    }
   ]
  },
  {
   "id": "S21",
   "text": "Copie immuable ou hors ligne : verrou de rétention sur bucket, projet séparé avec IAM séparé, protection contre la suppression par un admin prod compromis",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Sauvegardes",
   "owner": "DATA + SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    }
   ]
  },
  {
   "id": "S22",
   "text": "Sauvegarder aussi la configuration : politiques Cloud Armor en code, zones DNS, configuration IdP. Sauvegardes et restauration testées pour l'ancien hébergeur",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Sauvegardes, legacy",
   "owner": "SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S23",
   "text": "Réserver le tabletop sécurité",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Incident",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/retail-incident-management-peak-traffic"
    }
   ]
  },
  {
   "id": "S24",
   "text": "Démarrer la surveillance renforcée des ATO et du credential stuffing (montée de 54 % entre septembre et octobre 2025)",
   "domain": "Sécurité",
   "phase": "Phase 2 : T-8 à T-6 semaines, ouverture de la fenêtre sécurité",
   "subdomain": "Bots, fraude",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Thales",
     "url": "https://cpl.thalesgroup.com/blog/cybersecurity/black-friday-retail-cyber-threats-2026"
    }
   ]
  },
  {
   "id": "S25",
   "text": "Régler les règles en preview sur le trafic réel (p99 des requêtes par IP et par minute), traiter les faux positifs, puis passer en enforce",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "WAF, RL",
   "owner": "SEC + SRE",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Cloud Armor RL",
     "url": "https://docs.cloud.google.com/armor/docs/rate-limiting-overview"
    }
   ]
  },
  {
   "id": "S26",
   "text": "Limites par endpoint : login et reset mot de passe (par compte + par IP/JA4), inscription, checkout et paiement, validation carte cadeau et code promo, API disponibilité et promesse de livraison, recherche, exports. Pour les API B2B : clé API + IP",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "RL, bots",
   "owner": "SEC + SRE",
   "when": "",
   "basis": "I",
   "sources": [
    {
     "label": "Cloud Armor RL",
     "url": "https://docs.cloud.google.com/armor/docs/rate-limiting-overview"
    },
    {
     "label": "Imperva",
     "url": "https://www.imperva.com/blog/black-friday-2025-in-review-what-retailers-need-to-know-about-this-years-holiday-shopping-season/"
    }
   ]
  },
  {
   "id": "S27",
   "text": "Quotas par clé client B2B (apps magasin, partenaires), dimensionnés sur le volume pic contractuel, avec alerte quand une clé dépasse N x sa ligne de base",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "RL, partenaire",
   "owner": "SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S28",
   "text": "Bannissement par débit pour les récidivistes, redirection reCAPTCHA plutôt que refus sur les parcours où un faux positif coûte cher",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Bots",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Cloud Armor RL",
     "url": "https://docs.cloud.google.com/armor/docs/rate-limiting-overview"
    }
   ]
  },
  {
   "id": "S29",
   "text": "Listes blanches à la bonne priorité : IP et clés partenaires, sondes synthétiques, générateurs de charge, webhooks PSP, bons crawlers. Elles contournent le rate limiting mais pas toutes les règles WAF",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "WAF, RL",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S30",
   "text": "Activer Adaptive Protection avec alerte et chemin d'escalade défini. Suivre les findings SCC « Allowed Traffic Spike » et « Increasing Deny Ratio »",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "DDoS",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Cloud Armor",
     "url": "https://docs.cloud.google.com/armor/docs/best-practices"
    }
   ]
  },
  {
   "id": "S31",
   "text": "Créer la règle de blocage d'urgence : règle de refus haute priorité (par exemple 100), vide ou en preview, scriptée (gcloud ou Terraform), liste des personnes autorisées, temps de propagation mesuré",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "DDoS, WAF",
   "owner": "SEC + SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S32",
   "text": "Préparer un profil « sous attaque » : limites resserrées et reCAPTCHA sur les chemins sensibles, activable en une commande",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "DDoS, bots",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S33",
   "text": "Préparer les règles de cache offload CDN pour absorber un DDoS L7",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "DDoS",
   "owner": "SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S34",
   "text": "Fermer tout accès direct à l'origine : pare-feu restreint aux plages Google Front End et health checks, pas d'IP publiques de nœuds ni de NodePort, pas de route qui contourne le LB protégé, y compris depuis l'ancien hébergeur",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "DDoS, WAF",
   "owner": "SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S35",
   "text": "Corriger toutes les CVE critiques et hautes des composants exposés avant T-3 sem : ingress, backends de l'ancien LB, serveurs SFTP, images de base, runtimes, plan de contrôle et nœuds GKE, IdP",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Vuln",
   "owner": "SRE + SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    }
   ]
  },
  {
   "id": "S36",
   "text": "Poser des exclusions de maintenance GKE sur la fenêtre pic pour éviter une mise à jour automatique du plan de contrôle ou des nœuds",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Vuln",
   "owner": "SRE",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "GKE maintenance",
     "url": "https://cloud.google.com/kubernetes-engine/docs/concepts/maintenance-windows-and-exclusions"
    }
   ]
  },
  {
   "id": "S37",
   "text": "Posture GKE : Workload Identity, plan de contrôle privé ou réseaux autorisés, NetworkPolicies isolant paiement et back-office, Pod Security Standards restricted, nœuds Shielded/COS, chiffrement des secrets (CMEK si requis), quotas de ressources par namespace, findings SCC fermés",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Vuln, accès",
   "owner": "SRE + SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "guide durcissement GKE",
     "url": "https://cloud.google.com/kubernetes-engine/docs/how-to/hardening-your-cluster"
    }
   ]
  },
  {
   "id": "S38",
   "text": "Scan continu des images et dépendances (Artifact Registry, SCA), alertes routées vers un owner nommé pendant le gel. Binary Authorization ou politique d'admission : seules les images signées et scannées se déploient",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Vuln",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S39",
   "text": "Rotations de secrets terminées au moins 2 semaines avant le gel. Tout le reste est reporté après le pic",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Secrets",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S40",
   "text": "Coffres de secrets : quota et débit d'accès Secret Manager au QPS pic (cache applicatif obligatoire) ; pour Vault, HA, procédure d'unseal, TTL des tokens qui n'expirent pas pendant le pic, sauvegarde",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Secrets",
   "owner": "SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S41",
   "text": "Runbook de rotation d'urgence (clé fuitée pendant le pic), testé en staging",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Secrets",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S42",
   "text": "Pages de paiement : inventaire et justification des scripts, CSP et SRI, détection de modification des scripts et en-têtes (PCI 6.4.3 / 11.6.1). Gel des tags tiers sur le checkout, dépendances épinglées, pas de mise à jour auto de plugins ou partenaires",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Fraude, vuln",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Report URI",
     "url": "https://blog.report-uri.com/pci-dss-4-0-1-and-requirements-6-4-3-and-11-6-1-what-changed-for-payment-page-scripts/"
    },
    {
     "label": "PCI SSC",
     "url": "https://blog.pcisecuritystandards.org/new-information-supplement-payment-page-security-and-preventing-e-skimming"
    }
   ]
  },
  {
   "id": "S43",
   "text": "Revue des règles anti-fraude avec le PSP : protection card testing, vélocité par BIN, appareil et compte, 3DS en step-up, montant minimum, capacité de la file de revue manuelle (personnes planifiées), capture des preuves pour les rétrofacturations",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Fraude",
   "owner": "PAY",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Sift",
     "url": "https://sift.com/blog/black-friday-2025/"
    }
   ]
  },
  {
   "id": "S44",
   "text": "Limites anti-abus : tentatives par session et par compte sur les codes promo (codes non énumérables), limites strictes sur solde et utilisation de carte cadeau, quantité max par compte et TTL de réservation panier sur les SKU tendus (OAT-021)",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Fraude, bots",
   "owner": "PAY + BIZ",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Kasada",
     "url": "https://www.kasada.io/2025-holiday-bot-attack-trends/"
    },
    {
     "label": "Thales",
     "url": "https://cpl.thalesgroup.com/blog/cybersecurity/black-friday-retail-cyber-threats-2026"
    }
   ]
  },
  {
   "id": "S45",
   "text": "Anti-ATO clients : contrôle des mots de passe compromis, step-up MFA sur risque (nouvel appareil, changement de mot de passe ou d'adresse), notification à l'utilisateur, protection renforcée des comptes à points et cartes enregistrées. Le MFA systématique fait fuir 33 % des clients selon Thales",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Fraude, accès",
   "owner": "SEC + BIZ",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Thales",
     "url": "https://cpl.thalesgroup.com/blog/cybersecurity/black-friday-retail-cyber-threats-2026"
    },
    {
     "label": "Kasada",
     "url": "https://www.kasada.io/2025-holiday-bot-attack-trends/"
    }
   ]
  },
  {
   "id": "S46",
   "text": "Journalisation applicative : IP client réelle, clé API ou client ID, user ID, empreinte JA4 si disponible, request ID de l'edge à l'application. Audit logs GKE actifs, Data Access logs sur les services sensibles",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Logs",
   "owner": "SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S47",
   "text": "Puits de logs vers un bucket verrouillé ou BigQuery pour 12 mois ou plus (PCI 10.5.1), quotas et coûts d'ingestion vérifiés au volume pic, une panne de logging ne doit pas faire tomber l'application",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Logs",
   "owner": "SRE + FIN",
   "when": "",
   "basis": "S",
   "sources": []
  },
  {
   "id": "S48",
   "text": "RGPD sur les logs IP : finalité documentée (sécurité, fraude), accès minimisé, rétention bornée, pseudonymisation en cas de partage, inscription au registre, DPA couvrant les envois d'IP aux éditeurs bot/fraude. Durée de rétention CNIL à vérifier sur cnil.fr",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Logs, conformité",
   "owner": "SEC + DPO",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "RGPD",
     "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    }
   ]
  },
  {
   "id": "S49",
   "text": "Tabletop sécurité sous charge simulée : une vague bots / ATO, et une compromission de partenaire ou de compte SFTP. Corriger les écarts avant le gel",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "Incident, partenaire",
   "owner": "SEC + IC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S50",
   "text": "Test de charge avec WAF actif (voir L8). Listes blanches de test retirées ensuite",
   "domain": "Sécurité",
   "phase": "Phase 3 : T-6 à T-3 semaines, réglage puis enforce",
   "subdomain": "WAF",
   "owner": "SRE + SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S51",
   "text": "Signer la voie d'exception CVE pendant le gel. Critères : listée CISA KEV, ou CVSS ≥ 9 et exposée sur Internet, ou exploitation observée. Décideurs : SEC + EM d'astreinte. Ordre : mitigation d'abord (patch virtuel WAF via règle Cloud Armor, feature flag, isolement du composant), puis correctif accéléré avec canari et rollback testé. Délai d'évaluation : 24 h pour une KEV ou une critique",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Vuln",
   "owner": "SEC + EM",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Verizon 2026",
     "url": "https://www.verizon.com/about/news/breach-industry-wide-dbir-finds"
    }
   ]
  },
  {
   "id": "S52",
   "text": "Accès temporaires élevés : à durée limitée (conditions IAM avec expiration ou Privileged Access Manager), avec ticket, owner et date de fin avant la fin de la fenêtre",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Accès",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S53",
   "text": "Break-glass : au moins 2 comptes avec MFA matériel, identifiants sous scellé dans un coffre, alerte à chaque usage. Faire un vrai test de connexion avant le pic",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Accès",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S54",
   "text": "Vérifier que chaque astreinte accède réellement, depuis son appareil d'astreinte, à la prod en lecture, aux logs, à Cloud Armor, à kubectl et à la page de statut. Faire un essai à blanc",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Accès",
   "owner": "IC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S55",
   "text": "Tester les kill switches sécurité et noter le temps d'activation : révoquer la clé API d'un partenaire, désactiver un compte SFTP ou son entrée de liste blanche, suspendre les imports/exports de fichiers, couper un consommateur de webhook, désactiver un code ou une règle promo, couper le checkout invité ou le paiement par carte cadeau, forcer reCAPTCHA sur login et checkout, passer une API en lecture seule ou en mode file",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Partenaire, fraude",
   "owner": "SEC + SRE",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S56",
   "text": "Runbooks sécurité prêts et relus : pic de credential stuffing, vague de card testing (coordination PSP), scraping/scalping d'un SKU, DDoS L7, identifiant partenaire compromis, activité admin suspecte, secret fuité, altération d'un script de paiement (alerte 11.6.1), rançongiciel ou action destructrice",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Incident",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": [
    {
     "label": "Kasada",
     "url": "https://www.kasada.io/2025-holiday-bot-attack-trends/"
    },
    {
     "label": "Imperva",
     "url": "https://www.imperva.com/blog/black-friday-2025-in-review-what-retailers-need-to-know-about-this-years-holiday-shopping-season/"
    }
   ]
  },
  {
   "id": "S57",
   "text": "Procédure de préservation des preuves : snapshot des disques et PV, export des logs vers un bucket verrouillé avant rotation, conservation de l'audit trail d'une clé compromise, pas de suppression de pods ou nœuds avant capture, timeline écrite",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Incident",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": [
    {
     "label": "Google",
     "url": "https://sre.google/sre-book/managing-incidents/"
    }
   ]
  },
  {
   "id": "S58",
   "text": "Fiche contacts vérifiée (appel test) : support Google Cloud (procédure P1, TAM, réponse DDoS Enterprise), CDN et éditeur bot, cellule fraude PSP, contacts sécurité des partenaires, ancien hébergeur, CERT-FR / ANSSI, forces de l'ordre, assureur cyber et cabinet de réponse à incident pré-agréé",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Incident, partenaire",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    },
    {
     "label": "CERT-FR",
     "url": "https://www.cert.ssi.gouv.fr/contact/"
    }
   ]
  },
  {
   "id": "S59",
   "text": "Modèles de communication sécurité : avis clients et tenants, page de statut, critères d'escalade dirigeants, chemin juridique/DPO pour la notification RGPD sous 72 h (art. 33), notification PSP et acquéreur en cas de suspicion de compromission de cartes",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Incident",
   "owner": "SEC + COM",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S60",
   "text": "Sensibiliser le personnel au phishing et au smishing (l'ingénierie sociale mobile réussit 40 % plus souvent que le phishing email) et à l'usage d'IA non approuvée",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Accès",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Verizon 2026",
     "url": "https://www.verizon.com/about/news/breach-industry-wide-dbir-finds"
    }
   ]
  },
  {
   "id": "S61",
   "text": "Surveiller la marque : faux sites, domaines sosies (faux sites marchands +250 % avant le Black Friday 2025 selon NordVPN, méthodologie non publiée)",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Phishing",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Euronews",
     "url": "https://euronews.com/next/2025/11/13/number-of-fake-online-shops-up-250-in-the-run-up-to-black-friday-vpn-company-says"
    }
   ]
  },
  {
   "id": "S62",
   "text": "Règle de gel sécurité : toutes les modifications WAF et rate limiting sont en enforce avant le gel. Pendant le gel, seuls la procédure de blocage d'urgence et les toggles pré-approuvés sont permis, et chaque changement est journalisé",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "WAF",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S63",
   "text": "Prévenir les partenaires du calendrier de gel, leur demander leurs propres gels et contacts d'astreinte sécurité",
   "domain": "Sécurité",
   "phase": "Phase 4 : T-2 semaines jusqu'au gel dur",
   "subdomain": "Partenaire",
   "owner": "PF + SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Google SRE ch. 27",
     "url": "https://sre.google/sre-book/reliable-product-launches/"
    },
    {
     "label": "MOJ",
     "url": "https://technical-guidance.service.justice.gov.uk/documentation/standards/code-freezes.html"
    }
   ]
  },
  {
   "id": "S64",
   "text": "Astreinte sécurité nommée 24/7 sur toute la fenêtre, y compris la période de Noël",
   "domain": "Sécurité",
   "phase": "Phase 5 : pendant le pic (mi-novembre à fin décembre)",
   "subdomain": "Incident",
   "owner": "SEC + EM",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    },
    {
     "label": "Cloudflare",
     "url": "https://blog.cloudflare.com/ddos-threat-report-2025-q4/"
    }
   ]
  },
  {
   "id": "S65",
   "text": "Tableau de bord sécurité : taux de refus, hits de rate limiting, taux d'échec login, ratio de refus d'autorisation paiement, volume par clé API, connexions SFTP par partenaire",
   "domain": "Sécurité",
   "phase": "Phase 5 : pendant le pic (mi-novembre à fin décembre)",
   "subdomain": "Bots, fraude",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S66",
   "text": "Revue quotidienne des alertes Adaptive Protection et des findings SCC, intégrée au tableau de relève",
   "domain": "Sécurité",
   "phase": "Phase 5 : pendant le pic (mi-novembre à fin décembre)",
   "subdomain": "DDoS",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Cloud Armor",
     "url": "https://docs.cloud.google.com/armor/docs/best-practices"
    }
   ]
  },
  {
   "id": "S67",
   "text": "Surveiller les signaux avant-coureurs : hausse des configs d'attaque la semaine avant Thanksgiving, montée des ATO avant les soldes, pic de bots au checkout environ dix jours avant le Black Friday",
   "domain": "Sécurité",
   "phase": "Phase 5 : pendant le pic (mi-novembre à fin décembre)",
   "subdomain": "Bots",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Kasada",
     "url": "https://www.kasada.io/2025-holiday-bot-attack-trends/"
    }
   ]
  },
  {
   "id": "S68",
   "text": "Ne pas relâcher les seuils après le Cyber Monday : les attaques automatisées ont plus que doublé du Black Friday au Travel Tuesday 2025",
   "domain": "Sécurité",
   "phase": "Phase 5 : pendant le pic (mi-novembre à fin décembre)",
   "subdomain": "Bots, fraude",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Kasada",
     "url": "https://www.kasada.io/2025-holiday-bot-attack-trends/"
    }
   ]
  },
  {
   "id": "S69",
   "text": "Seuls blocages d'urgence et toggles pré-approuvés. Chaque action est inscrite au journal de décisions",
   "domain": "Sécurité",
   "phase": "Phase 5 : pendant le pic (mi-novembre à fin décembre)",
   "subdomain": "WAF",
   "owner": "SEC + IC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S70",
   "text": "Incident chez un partenaire : couper sa clé ou son compte SFTP sans impact sur les autres (S55), suspendre ses flux de fichiers, préserver les preuves (S57), notifier ses contacts sécurité, évaluer l'exposition des données et le délai RGPD de 72 h, communiquer aux tenants concernés, réactiver seulement après nouvelle clé et confirmation écrite du partenaire",
   "domain": "Sécurité",
   "phase": "Phase 5 : pendant le pic (mi-novembre à fin décembre)",
   "subdomain": "Partenaire",
   "owner": "SEC + IC",
   "when": "",
   "basis": "I",
   "sources": [
    {
     "label": "Verizon 2026",
     "url": "https://www.verizon.com/about/news/breach-industry-wide-dbir-finds"
    },
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    }
   ]
  },
  {
   "id": "S71",
   "text": "CVE critique publiée pendant le gel : appliquer S51, patch virtuel WAF en premier, décision consignée",
   "domain": "Sécurité",
   "phase": "Phase 5 : pendant le pic (mi-novembre à fin décembre)",
   "subdomain": "Vuln",
   "owner": "SEC + EM",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S72",
   "text": "Ajuster le calendrier de sauvegarde aux perturbations du week-end et des fêtes, surveiller les échecs de sauvegarde",
   "domain": "Sécurité",
   "phase": "Phase 5 : pendant le pic (mi-novembre à fin décembre)",
   "subdomain": "Sauvegardes",
   "owner": "DATA",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "CISA",
     "url": "https://www.cisa.gov/sites/default/files/publications/AA21-243A-Ransomware_Awareness_for_Holidays_and_Weekends.pdf"
    }
   ]
  },
  {
   "id": "S73",
   "text": "Retirer les accès temporaires, listes blanches temporaires et exceptions de test (revue à J+7)",
   "domain": "Sécurité",
   "phase": "Phase 6 : après le pic (T+1 à T+4 semaines, et jusqu'à début janvier)",
   "subdomain": "Accès",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S74",
   "text": "Faire tourner les identifiants break-glass utilisés ou testés",
   "domain": "Sécurité",
   "phase": "Phase 6 : après le pic (T+1 à T+4 semaines, et jusqu'à début janvier)",
   "subdomain": "Accès, secrets",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S75",
   "text": "Appliquer les correctifs et rotations différés. Lever les exclusions de maintenance GKE après la fenêtre de Noël",
   "domain": "Sécurité",
   "phase": "Phase 6 : après le pic (T+1 à T+4 semaines, et jusqu'à début janvier)",
   "subdomain": "Vuln, secrets",
   "owner": "SRE + SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "S76",
   "text": "Continuer le suivi des ATO et des rétrofacturations jusqu'en janvier, conserver logs et preuves",
   "domain": "Sécurité",
   "phase": "Phase 6 : après le pic (T+1 à T+4 semaines, et jusqu'à début janvier)",
   "subdomain": "Fraude, logs",
   "owner": "PAY + SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Sift",
     "url": "https://sift.com/blog/black-friday-2025/"
    }
   ]
  },
  {
   "id": "S77",
   "text": "Garder l'astreinte sécurité renforcée jusqu'à début janvier",
   "domain": "Sécurité",
   "phase": "Phase 6 : après le pic (T+1 à T+4 semaines, et jusqu'à début janvier)",
   "subdomain": "Incident",
   "owner": "SEC",
   "when": "",
   "basis": "S",
   "sources": [
    {
     "label": "Cloudflare",
     "url": "https://blog.cloudflare.com/ddos-threat-report-2025-q4/"
    }
   ]
  },
  {
   "id": "S78",
   "text": "Retex sécurité : faux positifs WAF, efficacité des limites, kill switches utilisés et temps réels, incidents partenaires, écarts de couverture sur l'ancien hébergeur. Mise à jour du playbook",
   "domain": "Sécurité",
   "phase": "Phase 6 : après le pic (T+1 à T+4 semaines, et jusqu'à début janvier)",
   "subdomain": "Tous",
   "owner": "SEC",
   "when": "",
   "basis": "I",
   "sources": []
  },
  {
   "id": "X1",
   "text": "Retex à chaud, sans blâme, avec timeline et journal de décisions",
   "domain": "Le retex transforme un week-end en programme",
   "phase": "",
   "subdomain": "",
   "owner": "IC + PF",
   "when": "CM+2 (sous 48 h)",
   "basis": "S",
   "sources": [
    {
     "label": "incident.io",
     "url": "https://incident.io/blog/retail-incident-management-peak-traffic"
    }
   ]
  },
  {
   "id": "X2",
   "text": "Exporter de Datadog les RPS pic et replicas pic par service avant expiration des données fines",
   "domain": "Le retex transforme un week-end en programme",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T+1 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "X3",
   "text": "Descente progressive : minReplicas et minimum de nœuds ramenés au niveau d'avant pic plus la croissance mesurée, suppression des pods de réserve, vérification de l'auto-suppression des réservations",
   "domain": "Le retex transforme un week-end en programme",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + FIN",
   "when": "T+1 sem (après la traîne Cyber Week)",
   "basis": "S",
   "sources": [
    {
     "label": "GCP checklist",
     "url": "https://docs.cloud.google.com/support/docs/checklists/plan-peak-capacity-event"
    }
   ]
  },
  {
   "id": "X4",
   "text": "Sortie de gel par petits lots",
   "domain": "Le retex transforme un week-end en programme",
   "phase": "",
   "subdomain": "",
   "owner": "EM",
   "when": "CM+2 à T+2 sem",
   "basis": "S",
   "sources": [
    {
     "label": "MOJ",
     "url": "https://technical-guidance.service.justice.gov.uk/documentation/standards/code-freezes.html"
    }
   ]
  },
  {
   "id": "X5",
   "text": "VPA en recommandation pendant une semaine normale, puis rightsizing, puis seulement revue de la couverture CUD",
   "domain": "Le retex transforme un week-end en programme",
   "phase": "",
   "subdomain": "",
   "owner": "SRE + FIN",
   "when": "T+2 à T+4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "GKE coûts",
     "url": "https://docs.cloud.google.com/architecture/best-practices-for-running-cost-effective-kubernetes-applications-on-gke"
    }
   ]
  },
  {
   "id": "X6",
   "text": "Métriques du retex : pic commandes/min et RPM vs prévision et vs tests, marge capacité utilisée, atteinte des SLO par parcours, incidents par sévérité avec MTTA/MTTR, pages par quart et de nuit, ratio d'alertes sans action, coût par commande, tickets clients par incident, exceptions au gel et leur issue, playbooks utilisés et leur efficacité",
   "domain": "Le retex transforme un week-end en programme",
   "phase": "",
   "subdomain": "",
   "owner": "PF",
   "when": "T+3 sem",
   "basis": "I",
   "sources": [
    {
     "label": "GCP",
     "url": "https://docs.cloud.google.com/support/docs/peak-events/best-practices"
    },
    {
     "label": "Google SRE",
     "url": "https://sre.google/sre-book/postmortem-culture/"
    }
   ]
  },
  {
   "id": "X7",
   "text": "Postmortems complets pour chaque incident ayant franchi un déclencheur",
   "domain": "Le retex transforme un week-end en programme",
   "phase": "",
   "subdomain": "",
   "owner": "Owners",
   "when": "T+4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Google SRE",
     "url": "https://sre.google/sre-book/postmortem-culture/"
    }
   ]
  },
  {
   "id": "X8",
   "text": "Chaque action reçoit owner, priorité et échéance avant la readiness du pic suivant. Suivre le taux d'actions fermées comme KPI de readiness",
   "domain": "Le retex transforme un week-end en programme",
   "phase": "",
   "subdomain": "",
   "owner": "PF + EM",
   "when": "T+4 sem",
   "basis": "I",
   "sources": []
  },
  {
   "id": "X9",
   "text": "Mettre à jour runbooks (dates d'expiration), matrice de readiness, gabarits et ce playbook",
   "domain": "Le retex transforme un week-end en programme",
   "phase": "",
   "subdomain": "",
   "owner": "SRE",
   "when": "T+4 sem",
   "basis": "S",
   "sources": [
    {
     "label": "Zalando",
     "url": "https://engineering.zalando.com/posts/2023/01/how-we-manage-our-1200-incident-playbooks.html"
    }
   ]
  }
 ],
 "timeline": [
  {
   "period": "T-6 mois (mai-juin)",
   "todo": "Lancer le programme pic, nommer PF. Retex N-1 relu. Prévision métier (commandes/min, checkouts/min, tenants top). Inventaire des flux critiques, dépendances, API, partenaires, périmètre de l'ancien hébergeur. Décision sur les réservations futures.",
   "milestones": "Shopify planifie dès mars [S]"
  },
  {
   "period": "T-5 à T-3 mois (juin-août)",
   "todo": "Test d'échelle 1 (ligne de base vs pic N-1). Audit quotas, plages IP GKE, NAT, limites LB. Achat des réservations futures. Budgets et alertes de coût.",
   "milestones": "Tests de charge 3 à 5 mois avant [S]"
  },
  {
   "period": "T-3 mois (fin août-sept.)",
   "todo": "Demande d'événement GCP (Enhanced : au plus tard T-60 j). Test d'échelle 2 au p90 de la prévision. Limites de débit écrites des tiers. Tests de reprise (DR).",
   "milestones": "DR 1 à 3 mois avant ; T-60 j [S]"
  },
  {
   "period": "T-8 sem (début oct.)",
   "todo": "Ouverture de la fenêtre sécurité. Nouvelles règles WAF et rate limiting en mode preview. Revue IAM, inventaire certificats et secrets, test de restauration. Réservation du tabletop.",
   "milestones": "Montée des ATO dès octobre [S]"
  },
  {
   "period": "T-6 à T-4 sem",
   "todo": "Début du « slush » (gel des fonctionnalités). Test d'échelle 3 au p99 ou 1,5 x N-1, avec checkout authentifié. Game days chaos et DR. Répétition des kill switches. Tabletop sécurité. Demande Premium GCP (T-30 j). Readiness bouclée.",
   "milestones": "Readiness 4 à 6 sem avant ; T-30 j [S]"
  },
  {
   "period": "T-3 sem",
   "todo": "Correctifs de tous les composants exposés. Règles WAF passées en enforce. Rotations de secrets finies. Exclusions de maintenance GKE posées.",
   "milestones": "[I]"
  },
  {
   "period": "T-2 sem",
   "todo": "Gel infra. Répétition générale en heures ouvrées avec toutes les astreintes. Planning d'astreinte et war room figés. Planchers HPA / nœuds / pods de réserve écrits en code. Test des accès break-glass et des accès d'astreinte. Tabletops hebdomadaires.",
   "milestones": "Tabletops hebdo les 2 dernières semaines [S]"
  },
  {
   "period": "T-1 sem",
   "todo": "Planchers relevés, caches chauds, quotas < 80 %. Surveillance des pics de bots pré-soldes.",
   "milestones": "Pic bots le 18 nov. 2025 [S]"
  },
  {
   "period": "J-3 à CM+1",
   "todo": "Gel dur du code. War room, tableau de relève à chaque passation. Seuls les toggles pré-approuvés et la procédure de blocage d'urgence.",
   "milestones": "Gel 24 à 72 h avant [S]"
  },
  {
   "period": "T+1 sem",
   "todo": "Descente progressive des planchers. Retex à chaud sous 48 h. Retrait des accès temporaires (J+7).",
   "milestones": "Retro sous 48 h [S]"
  },
  {
   "period": "T+2 à T+4 sem",
   "todo": "Rightsizing VPA sur une semaine normale, puis revue des CUD. Correctifs et rotations différés. Suivi ATO et rétrofacturations. Astreinte sécurité maintenue jusqu'à début janvier. Retex complet et backlog.",
   "milestones": "DDoS 19 déc., chargebacks jusqu'en janvier [S]"
  }
 ],
 "roles": [
  {
   "code": "PF",
   "role": "Responsable plateforme (Platform lead), pilote du programme pic"
  },
  {
   "code": "SRE",
   "role": "Ingénieur SRE / DevOps de l'équipe plateforme"
  },
  {
   "code": "SEC",
   "role": "Ingénieur sécurité ou RSSI"
  },
  {
   "code": "EM",
   "role": "Engineering manager (approbations, staffing)"
  },
  {
   "code": "IC",
   "role": "Incident commander de la rotation pic"
  },
  {
   "code": "COM",
   "role": "Responsable communication incident"
  },
  {
   "code": "CS",
   "role": "Liaison customer success / support"
  },
  {
   "code": "DATA",
   "role": "DBA / responsable données"
  },
  {
   "code": "FIN",
   "role": "FinOps"
  },
  {
   "code": "BIZ",
   "role": "Owner métier / produit (pré-approbation des dégradations)"
  },
  {
   "code": "PAY",
   "role": "Référent paiement et fraude (lien PSP)"
  }
 ],
 "board": [
  {
   "section": "1. État général",
   "content": "Vert / orange / rouge par parcours : navigation, panier, checkout, paiement, export OMS, notifications, back-office et API marchands, flux ancien hébergeur"
  },
  {
   "section": "2. Ce qui est rouge",
   "content": "Incidents ouverts : sévérité, IC, état de la page de statut, heure de la prochaine mise à jour"
  },
  {
   "section": "3. À surveiller",
   "content": "Écart des KPI à la bande de prévision, budget d'erreur restant et burn rate 24 h, marge capacité (DB, files, rate limits, NAT), consommation des quotas Datadog, statut des tiers (PSP, CDN, Google Cloud)"
  },
  {
   "section": "4. Sécurité",
   "content": "Taux de refus WAF, hits de rate limiting, taux d'échec login, ratio de refus d'autorisation, volume par clé API, alertes Adaptive Protection, signaux SCC, règles de blocage d'urgence actives"
  },
  {
   "section": "5. Problèmes connus",
   "content": "Alertes muettes et leur expiration, kill switches et playbooks de dégradation actifs"
  },
  {
   "section": "6. Changements",
   "content": "Déploiements des dernières 24 h, exceptions au gel, classés par rayon d'impact"
  },
  {
   "section": "7. En attente de « go »",
   "content": "Décisions en attente : correctif risqué, dépense capacité, dégradation, communication marchands. Pour chacune : décideur et échéance"
  },
  {
   "section": "8. Journal de décisions",
   "content": "Horodatage, décision, qui, pourquoi, condition de retour arrière"
  },
  {
   "section": "9. Effectifs",
   "content": "IC, primaire et secondaire par domaine, personnes en repos, escalades fournisseurs ouvertes"
  },
  {
   "section": "10. Calendrier commercial",
   "content": "Campagnes et ventes flash marchands des prochaines 24 à 48 h"
  }
 ]
};
