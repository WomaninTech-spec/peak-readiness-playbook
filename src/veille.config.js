/*
 * Veille du pic : configuration (exemple 100 % fictif)
 * ----------------------------------------------------
 * Le tableau de veille d'une journée de pic : ce qui est rouge, ce qu'il faut garder à l'œil,
 * ce qui attend un go. À remplir chaque matin (à la main ou par un script / une IA qui lit
 * l'observabilité, la messagerie et les tickets). Remplace les URL par les tiennes.
 *
 * Statuts possibles : "alert" (rouge), "warn" (orange), "wait" (gris, à vérifier ou en attente), "ok" (vert)
 */
window.VEILLE = {
  title: "Veille du pic et gel infra",
  snapshot: "État relevé dans l'observabilité, la messagerie et les tickets ce matin vers 8 h. Le gel infra court jusqu'au lundi qui suit le Cyber Monday ; toute mise en production demande un go écrit d'un membre du comité de gel.",
  counters: [
    { value: "3", label: "monitors P1/P2 pas OK", tone: "red" },
    { value: "2", label: "alertes qui reviennent" },
    { value: "4", label: "changements à suivre" },
    { value: "J+4", label: "fin du gel infra" }
  ],
  sections: [
    { id: "now", title: "À vérifier maintenant", hint: "Les cases se remettent à zéro chaque jour", rows: [
      { status: "alert", label: "P2 Alert", title: "Autoscaler d'un service au-dessus de 90 % de son maximum", url: "https://observability.example.com/monitors/1", detail: "Service d'export de stock, prod Europe",
        why: "Si ça dure : augmenter le maximum dans le dépôt de déploiement ou limiter l'appelant qui charge. Une hausse de maximum reste une exception au gel." },
      { status: "alert", label: "P2 Alert", title: "Retard de la réplication vers l'entrepôt de données", url: "https://observability.example.com/monitors/2", detail: "Équipe data",
        why: "Si la fenêtre du journal de la base se referme, il faudra réingérer à la main. À suivre avec l'équipe data." },
      { status: "wait", label: "P2 No data", title: "Pas de sauvegarde de la file de messages depuis 3 h", url: "https://observability.example.com/monitors/3", detail: "Toutes les prod",
        why: "Un « no data » peut vouloir dire que le log de fin n'arrive plus, ou que la sauvegarde ne tourne plus. À confirmer avec l'astreinte." },
      { status: "alert", label: "P1 Alert", title: "Ingestion de logs +25 % sur une semaine", url: "https://observability.example.com/monitors/4", detail: "Coût observabilité",
        why: "Attendu avec le trafic du pic, mais à recouper avec l'engagement contractuel et le quota journalier de l'index prod." },
      { status: "warn", label: "Messagerie", title: "Retard d'un groupe de consommateurs sur le bus d'événements", url: "https://chat.example.com/archives/C1", detail: "7 alertes entre 1 h et 7 h",
        why: "Chaque alerte est revenue seule en 5 à 17 min. À surveiller si le retard ne redescend plus." },
      { status: "wait", label: "À vérifier", title: "Réglages de la base managée après sa montée de gamme", url: "https://chat.example.com/archives/C2", detail: "Recommandations du fournisseur relayées hier",
        why: "Aucun monitor mémoire trouvé sur cette base : en créer un après le gel." }
    ]},
    { id: "changes", title: "Changements et exceptions au gel", hint: "Statuts relevés dans la messagerie et les tickets", rows: [
      { status: "warn", label: "Attend un go", title: "Correctif du suivi des colis pour un grand compte", url: "https://git.example.com/app/pulls/486", detail: "Lié à un incident P1 client",
        why: "Ne pas déployer en même temps que l'autre correctif en attente." },
      { status: "wait", label: "Statut inconnu", title: "Accélérer la première orchestration des commandes", url: "https://git.example.com/deploy/pulls/506", detail: "Variables de l'orchestrateur",
        why: "Joue sur la charge et le scaling : risque élevé pendant le gel." },
      { status: "wait", label: "Prévu J+2", title: "Baisser le plancher de nœuds de la prod", url: "https://wiki.example.com/peak/scale-down", detail: "Exception au gel, go à confirmer",
        why: "Décider sur la mesure du pic de requests, pas sur une estimation. Quelqu'un doit sortir la mesure ce jour-là." },
      { status: "wait", label: "Après le gel", title: "Ce qui attend la fin du gel", url: "https://tickets.example.com/browse/PEAK-1", detail: "Ticket parapluie",
        why: "Exceptions d'accès, optimisations FinOps, chantier trafic inter-zones." }
    ]}
  ],
  watch: { title: "Monitors P1/P2 à garder à l'œil", hint: "OK au relevé", items: [
    { label: "Temps de réponse du load balancer > 2 s", url: "https://observability.example.com/monitors/10", note: "P1, porte d'entrée de tout le trafic" },
    { label: "Connexions au cache > 60 % de la limite", url: "https://observability.example.com/monitors/11", note: "P1" },
    { label: "Mémoire du cache > 85 %", url: "https://observability.example.com/monitors/12", note: "P1" },
    { label: "Lecteurs actifs sur la base primaire", url: "https://observability.example.com/monitors/13", note: "P1" },
    { label: "Pool de nœuds : plus de 10 % de nœuds manquants", url: "https://observability.example.com/monitors/14", note: "P1, une zone manquait déjà de capacité" },
    { label: "Nombre de nœuds proche du quota NAT ou IP", url: "https://observability.example.com/monitors/15", note: "P2" },
    { label: "Timeouts sur l'ancien hébergeur", url: "https://observability.example.com/monitors/16", note: "P1, drainer puis redémarrer le nœud" },
    { label: "Sonde de checkout externe (hors outil d'observabilité)", url: "https://synthetics.example.com/checks/1", note: "P1, alerte indépendante en cas de panne de l'outil principal" }
  ]},
  links: { title: "Dashboards et canaux", items: [
    { label: "Vue client grand compte", url: "https://observability.example.com/dashboard/a", note: "Contrôles des shifts support" },
    { label: "Backing services", url: "https://observability.example.com/dashboard/b", note: "Base, cache, recherche, bus par plateforme" },
    { label: "Flux critiques du pic", url: "https://observability.example.com/dashboard/c", note: "Commandes, checkout, exports" },
    { label: "Vue direction quotidienne", url: "https://observability.example.com/dashboard/d", note: "Résumé pour les dirigeants" },
    { label: "#gel-pic", url: "https://chat.example.com/archives/C3", note: "Demandes d'exception et décisions" },
    { label: "#war-room", url: "https://chat.example.com/archives/C4", note: "Incidents et coordination" }
  ]}
};
