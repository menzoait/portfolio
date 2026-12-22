// =====================================================================
//  CONTENU DU PORTFOLIO
//  C'est LE fichier à modifier pour changer les textes du site.
//
//  Pour voir le résultat pendant que tu modifies :  npm run dev
//  Pour mettre en ligne :  npm run build  puis  firebase deploy --only hosting
//
//  Attention aux guillemets : chaque texte est entre "..." et chaque
//  ligne d'un objet se termine par une virgule.
// =====================================================================

export const profil = {
  prenom: "Menzo",
  nom: "Ait Tahar",
  titre: "Étudiant en BTS SIO, option SISR, à l'ENSITECH de Cergy",
  // La grande phrase de la page d'accueil : courte, elle se lit d'un coup d'œil.
  accroche: "Futur technicien systèmes et réseaux, en alternance.",
  // Le paragraphe juste en dessous, pour en dire un peu plus.
  intro:
    "Je prépare le BTS SIO option SISR à l'ENSITECH de Cergy. En entreprise, j'assure le support informatique des collèges du Val-d'Oise. En formation, je construis ma propre infrastructure de test, du pare-feu à la sauvegarde.",
  // Le paragraphe sous la phrase (réécris-le avec tes mots si tu veux).
  presentation:
    "Au Conseil départemental du Val-d'Oise, je prépare et déploie les postes, je configure switchs, imprimantes et iPad, et je traite les tickets des utilisateurs. En formation, je construis sous VirtualBox une infrastructure complète : deux pfSense en haute disponibilité, Active Directory, un site web en HTTPS, la supervision avec Zabbix et la gestion de parc avec GLPI.",
  email: "menzoaittahar@gmail.com",
  // Laisse "" pour masquer un lien. Exemple : "https://www.linkedin.com/in/ton-profil"
  linkedin: "https://www.linkedin.com/in/menzo-ait-tahar/",
  github: "https://github.com/menzoait",
  // CV : place ton fichier PDF dans le dossier public/ puis écris son nom ici,
  // par exemple "/cv-menzo-ait-tahar.pdf". Laisse "" pour masquer le lien.
  cv: "/cv-menzo-ait-tahar.pdf",
  // Tableau de synthèse officiel (fichier fourni par ton école), même principe.
  tableauSynthese: "",
};

// Ta formation (page « Le BTS SIO » et sous-menu Formation).
// Les réalisations de formation sont rangées par année avec le champ "annee"
// (1 par défaut si tu ne le mets pas).
export const formation = {
  diplome: "BTS SIO, Services informatiques aux organisations",
  option: "SISR, solutions d'infrastructure, systèmes et réseaux",
  ecole: "ENSITECH, Cergy",
  rythme: "En alternance",
  presentation:
    "Le BTS SIO se prépare en deux ans. L'option SISR forme à installer, administrer et sécuriser l'infrastructure d'une organisation : postes, serveurs, réseaux et services.",
  annees: [
    { annee: 1, titre: "Année 1", periode: "2026-2027", aVenir: "" },
    { annee: 2, titre: "Année 2", periode: "2027-2028", aVenir: "Réalisations à partir de septembre 2027." },
  ],
  // Les épreuves professionnelles du diplôme (page « Le BTS SIO »).
  // "vers" : la page du portfolio qui sert à préparer l'épreuve.
  epreuves: [
    {
      code: "E5",
      forme: "Oral",
      titre: "Support et mise à disposition de services informatiques",
      texte: "Je présente au jury ce portfolio et mon tableau de synthèse, puis je détaille des réalisations.",
      vers: "/tableau-de-synthese",
      lien: "Mon tableau de synthèse",
    },
    {
      code: "E6",
      forme: "Pratique",
      titre: "Administration des systèmes et des réseaux",
      texte: "Un dossier de deux réalisations, que je présente et manipule devant le jury.",
      vers: "/formation/annee-1",
      lien: "Mes réalisations",
    },
    {
      code: "E7",
      forme: "Écrit",
      titre: "Cybersécurité des services informatiques",
      texte: "Une étude de cas sur la sécurité de l'infrastructure d'une organisation.",
    },
  ],
  // Les autres épreuves, en une ligne sous les cartes.
  epreuvesGenerales:
    "Plus les épreuves générales : culture générale et expression, anglais, mathématiques pour l'informatique, culture économique, juridique et managériale.",
};

// « Ce que j'utilise » sur la page Compétences : les outils de tes RP, de ton alternance
// et de ton CV, rangés par famille. Ajoute ou retire des outils librement.
export const outilsMaitrises = [
  { groupe: "Serveurs", icone: "serveur", outils: ["Windows Server", "Active Directory", "GPO", "Debian", "Proxmox VE", "VirtualBox"] },
  { groupe: "Postes et parc", icone: "parc", outils: ["Windows 11", "Ubuntu", "Masterisation", "Jamf School", "GLPI"] },
  { groupe: "Réseau", icone: "reseau", outils: ["VLAN", "LACP", "DHCP", "DNS", "NAT", "Switchs"] },
  { groupe: "Sécurité", icone: "bouclier", outils: ["pfSense", "CARP", "OpenVPN", "HTTPS", "WSUS"] },
  { groupe: "Services", icone: "partage", outils: ["Apache", "MariaDB", "Partages SMB", "Droits NTFS"] },
  { groupe: "Supervision et sauvegarde", icone: "supervision", outils: ["Zabbix", "rsyslog", "rsync", "mysqldump"] },
  { groupe: "Automatisation", icone: "terminal", outils: ["PowerShell", "Bash", "Ansible", "cron"] },
  { groupe: "Support et web", icone: "code", outils: ["ServiceNow", "React", "Firebase", "Git"] },
];

// Le schéma de ta maquette affiché sur la page d'accueil (repris de tes RP).
// "rp" : les RP qui ont construit ou utilisé la machine. Un clic sur la machine
// ouvre la page Formation filtrée sur ces RP.
export const maquette = {
  wan: "Réseau de la salle",
  pareFeu: [
    { nom: "pf1", role: "pfSense, maître", rp: ["RP4", "RP5", "RP7", "RP9", "RP13"] },
    { nom: "pf2", role: "pfSense, secours", rp: ["RP9"] },
  ],
  note: "pf1 et pf2 partagent les passerelles par CARP et se synchronisent sur le réseau SYNC (10.0.0.0/24).",
  zones: [
    {
      nom: "LAN",
      reseau: "192.168.1.0/24",
      machines: [
        { nom: "CLI-WIN-01", role: "Windows 11", rp: ["RP1", "RP4", "RP8", "RP16", "RP17"] },
        { nom: "CLI-UBU-01", role: "Ubuntu", rp: ["RP1", "RP13", "RP15"] },
        { nom: "SRV-WEB", role: "Apache, HTTPS", rp: ["RP2", "RP6", "RP7"] },
      ],
    },
    {
      nom: "SERVEURS",
      reseau: "192.168.2.0/24",
      machines: [
        { nom: "SRV-DC1", role: "AD DS, DNS, fichiers, WSUS", rp: ["RP2", "RP8", "RP15", "RP16", "RP17"] },
        { nom: "SRV-SUPERVISION", role: "Zabbix, journaux", rp: ["RP10", "RP14"] },
        { nom: "SRV-GLPI", role: "GLPI", rp: ["RP11"] },
        { nom: "SRV-SAUVEGARDE", role: "Sauvegardes", rp: ["RP12"] },
      ],
    },
  ],
};

// Les six compétences du bloc 1 du BTS SIO.
// "couleur" = la couleur du câble sur le panneau de brassage.
// Ne change pas les "id" : ils sont utilisés dans les réalisations plus bas.
export const competences = [
  {
    id: "patrimoine",
    court: "Patrimoine informatique",
    intitule: "Gérer le patrimoine informatique",
    couleur: "#4f8cf0",
  },
  {
    id: "incidents",
    court: "Incidents et assistance",
    intitule: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
    couleur: "#ef5350",
  },
  {
    id: "presence",
    court: "Présence en ligne",
    intitule: "Développer la présence en ligne de l'organisation",
    couleur: "#f0912b",
  },
  {
    id: "projet",
    court: "Mode projet",
    intitule: "Travailler en mode projet",
    couleur: "#2fb36f",
  },
  {
    id: "service",
    court: "Mise à disposition d'un service",
    intitule: "Mettre à disposition des utilisateurs un service informatique",
    couleur: "#9b72f0",
  },
  {
    id: "devpro",
    court: "Développement professionnel",
    intitule: "Organiser son développement professionnel",
    couleur: "#b98458",
  },
];

// Les groupes du tableau de synthèse officiel (épreuve E5).
// Un groupe sans réalisation n'est pas affiché.
export const groupes = [
  { id: "formation", titre: "Réalisations en cours de formation" },
  { id: "pro1", titre: "Réalisations en milieu professionnel, 1re année" },
  { id: "pro2", titre: "Réalisations en milieu professionnel, 2e année" },
];

// Tes réalisations professionnelles (RP), dans l'ordre.
// Pour en ajouter une, copie un bloc { ... }, colle-le à la suite
// (avec une virgule entre les blocs) et modifie-le.
//   code        : "RP12", etc. (laisse "" si ce n'est pas une RP)
//   icone       : l'icône de la ligne (noms disponibles dans src/components/Icone.jsx)
//   cadre       : "formation", "pro1" ou "pro2" (voir les groupes plus haut)
//   date        : au format JJ/MM/AAAA, la même que dans le compte rendu et le
//                 tableau de synthèse (sur plusieurs jours : "19 et 27/10/2026").
//                 Les réalisations s'affichent dans l'ordre des dates.
//   competences : les id des compétences couvertes (voir la liste plus haut)
//   machines    : les machines de la maquette utilisées, avec leur système
//   lien        : le PDF du compte rendu placé dans public/docs/
//                 (ex: "/docs/RP4.pdf"). Laisse "" s'il n'y en a pas.
//
// Les textes résument tes comptes rendus. Les compétences cochées sont une
// proposition : coche les mêmes dans ton tableau de synthèse officiel.
const contexte = "Formation, ENSITECH Cergy";

export const realisations = [
  {
    code: "RP1",
    titre: "Préparation des postes clients",
    icone: "ecran",
    cadre: "formation",
    contexte,
    date: "12/10/2026",
    description:
      "Installation de deux postes d'administration sous VirtualBox, un Windows 11 et un Ubuntu Desktop, qui servent toute l'année à piloter les serveurs. Tests de connectivité, serveur SSH sur Ubuntu piloté depuis Windows, outils d'administration (RSAT, Remmina) et instantané de référence.",
    competences: ["service", "devpro"],
    machines: [
      { nom: "CLI-WIN-01", systeme: "Windows 11" },
      { nom: "CLI-UBU-01", systeme: "Ubuntu Desktop" },
    ],
    outils: ["VirtualBox", "SSH", "RSAT", "Remmina"],
    lien: "/docs/rp01-postes-clients.pdf",
  },
  {
    code: "RP2",
    titre: "Création des serveurs Debian 13 et Windows Server 2019",
    icone: "serveur",
    cadre: "formation",
    contexte,
    date: "07/09/2026",
    description:
      "Création et dimensionnement de deux serveurs sous VirtualBox : Debian 13 installé depuis l'image netinst (5 Go de RAM, 2 processeurs, 25 Gio) et Windows Server 2019 avec interface graphique (6 Go, 3 processeurs, 50 Gio). Chacun est sauvegardé par un instantané avant l'ajout des services.",
    competences: ["service", "devpro"],
    machines: [
      { nom: "Debian 13", systeme: "Debian 13" },
      { nom: "SRV-WINDOWS", systeme: "Windows Server 2019" },
    ],
    outils: ["VirtualBox", "Disques VDI dynamiques", "Instantanés"],
    lien: "/docs/rp02-serveurs.pdf",
  },
  {
    // Complète la description et les machines utilisées.
    code: "RP3",
    titre: "Commandes Bash et PowerShell",
    icone: "invite",
    cadre: "formation",
    contexte,
    date: "14/09/2026",
    description:
      "Administration des serveurs en ligne de commande : Bash sous Linux et PowerShell sous Windows.",
    competences: ["service", "devpro"],
    machines: [],
    outils: ["Bash", "PowerShell"],
    lien: "",
  },
  {
    code: "RP4",
    titre: "Pare-feu pfSense : adressage IP, DHCP et filtrage",
    icone: "bouclier",
    cadre: "formation",
    contexte,
    date: "05/10/2026",
    description:
      "Installation de pfSense 2.6.0 entre le réseau physique (WAN) et un réseau interne 192.168.1.0/24 (LAN) dont il est la passerelle. Activation du serveur DHCP et vérification des baux sur les clients, puis analyse des règles de filtrage avec un test de blocage du ping (ICMP).",
    competences: ["service", "patrimoine"],
    machines: [
      { nom: "pfSense", systeme: "pfSense 2.6.0" },
      { nom: "CLI-WIN-01", systeme: "Windows 11" },
      { nom: "SRV-DEBIAN", systeme: "Debian 13" },
    ],
    outils: ["pfSense", "DHCP", "Réseaux internes VirtualBox"],
    lien: "/docs/rp04-pfsense-dhcp-filtrage.pdf",
  },
  {
    code: "RP5",
    titre: "Segmentation du réseau et filtrage",
    icone: "reseau",
    cadre: "formation",
    contexte,
    date: "05/10/2026",
    description:
      "Création d'une zone SERVEURS (192.168.2.0/24) sur une troisième interface de pfSense pour isoler les serveurs du LAN. Règles de filtrage (ping et SSH depuis le LAN, accès Internet, blocage vers le LAN), test de l'ordre de lecture des règles et journalisation des connexions bloquées.",
    competences: ["patrimoine", "service"],
    machines: [
      { nom: "pfSense", systeme: "pfSense 2.6.0" },
      { nom: "SRV-DEBIAN", systeme: "Debian 13" },
      { nom: "CLI-WIN-01", systeme: "Windows 11" },
    ],
    outils: ["pfSense", "SSH", "Journaux du pare-feu"],
    lien: "/docs/rp05-segmentation-filtrage.pdf",
  },
  {
    code: "RP6",
    titre: "Serveur web, base de données et HTTPS",
    icone: "globe",
    cadre: "formation",
    contexte,
    date: "19/10/2026",
    description:
      "Site intranet sur Debian 13 : Apache et PHP affichent les données d'une base MariaDB, avec un compte en lecture seule et une base fermée au réseau. Le site est chiffré en HTTPS grâce à un certificat signé par l'autorité de certification interne créée dans pfSense.",
    competences: ["service", "patrimoine"],
    machines: [
      { nom: "SRV-DEBIAN", systeme: "Debian 13" },
      { nom: "pfSense", systeme: "pfSense 2.6.0" },
      { nom: "CLI-WIN-01", systeme: "Windows 11" },
    ],
    outils: ["Apache", "PHP", "MariaDB", "OpenSSL", "Autorité de certification pfSense"],
    lien: "/docs/rp06-web-bdd-https.pdf",
  },
  {
    code: "RP7",
    titre: "Publication du site par NAT",
    icone: "partage",
    cadre: "formation",
    contexte,
    date: "19/10/2026",
    description:
      "Publication du site HTTPS vers le réseau de la salle, et de lui seul : redirection du port 443 sur pfSense vers le serveur Apache, règle de pare-feu associée et journalisation de chaque visite. SSH et MariaDB restent fermés depuis l'extérieur.",
    competences: ["presence", "service", "patrimoine"],
    machines: [
      { nom: "pfSense", systeme: "pfSense 2.6.0" },
      { nom: "SRV-WEB", systeme: "Debian 13" },
    ],
    outils: ["pfSense", "NAT", "Redirection de port"],
    lien: "/docs/rp07-publication-nat.pdf",
  },
  {
    code: "RP8",
    titre: "Active Directory, DNS et GPO",
    icone: "annuaire",
    cadre: "formation",
    contexte,
    date: "12/10/2026",
    description:
      "Promotion de Windows Server 2019 en contrôleur du domaine tp.lan avec DNS intégré, et jonction d'un poste client au domaine. Création des OU, des utilisateurs et des groupes, puis déploiement de deux GPO (fond d'écran, blocage du Panneau de configuration) vérifiées avec gpresult.",
    competences: ["patrimoine", "service"],
    machines: [
      { nom: "SRV-DC1", systeme: "Windows Server 2019" },
      { nom: "Client Windows", systeme: "joint au domaine" },
    ],
    outils: ["AD DS", "DNS", "GPO", "pfSense"],
    lien: "/docs/rp08-active-directory.pdf",
  },
  {
    code: "RP9",
    titre: "Redondance du pare-feu avec CARP",
    icone: "redondance",
    cadre: "formation",
    contexte,
    date: "19/10/2026",
    description:
      "Ajout d'un second pfSense : les deux pare-feu partagent les adresses virtuelles CARP du LAN et de la zone SERVEURS, et restent synchronisés par pfsync et XMLRPC sur un réseau dédié. Au test de bascule, pf2 reprend le trafic dès que pf1 tombe.",
    competences: ["patrimoine", "service"],
    machines: [
      { nom: "pf1", systeme: "pfSense 2.6.0" },
      { nom: "pf2", systeme: "pfSense 2.6.0" },
    ],
    outils: ["CARP", "pfsync", "XMLRPC"],
    lien: "/docs/rp09-redondance-carp.pdf",
  },
  {
    code: "RP10",
    titre: "Supervision avec Zabbix",
    icone: "supervision",
    cadre: "formation",
    contexte,
    date: "19 et 27/10/2026",
    description:
      "Serveur Zabbix installé sur SRV-OUTILS : il surveille le serveur web et le contrôleur de domaine par agent, et les deux pfSense en SNMP. Un déclencheur alerte dès que le site web ne répond plus, puis se résout seul au retour du service.",
    competences: ["patrimoine", "incidents"],
    machines: [
      { nom: "SRV-OUTILS", systeme: "Debian 13" },
      { nom: "SRV-WEB", systeme: "Debian 13" },
      { nom: "SRV-DC1", systeme: "Windows Server 2019" },
      { nom: "pf1 et pf2", systeme: "pfSense 2.6.0" },
    ],
    outils: ["Zabbix", "Agent Zabbix", "SNMP"],
    lien: "/docs/rp10-supervision-zabbix.pdf",
  },
  {
    code: "RP11",
    titre: "Gestion de parc avec GLPI",
    icone: "parc",
    cadre: "formation",
    contexte,
    date: "27/10/2026",
    description:
      "GLPI 11 installé et sécurisé sur SRV-GLPI, dans la zone SERVEURS, avec sa propre base de données. L'agent GLPI inventorie les machines sans saisie, et chaque demande d'assistance devient un ticket suivi jusqu'à sa clôture.",
    competences: ["patrimoine", "incidents"],
    machines: [
      { nom: "SRV-GLPI", systeme: "Debian 13" },
      { nom: "CLI-WIN-01", systeme: "Windows 11" },
      { nom: "SRV-DEBIAN", systeme: "Debian 13" },
    ],
    outils: ["GLPI", "Agent GLPI", "Apache", "MariaDB"],
    lien: "/docs/rp11-gestion-parc-glpi.pdf",
  },
  {
    code: "RP12",
    titre: "Sauvegarde et restauration",
    icone: "sauvegarde",
    cadre: "formation",
    contexte,
    date: "28/10/2026",
    description:
      "Un serveur dédié, SRV-SAUVEGARDE, récupère chaque nuit le site web et sa base, reçoit la sauvegarde de l'Active Directory et la configuration de pfSense, et une copie vérifiée part hors de la maquette (règle 3-2-1). Trois pannes provoquées puis réparées dans le temps prévu prouvent que les sauvegardes fonctionnent.",
    competences: ["patrimoine", "incidents"],
    machines: [
      { nom: "SRV-SAUVEGARDE", systeme: "Debian 13" },
      { nom: "SRV-WEB", systeme: "Debian 13" },
      { nom: "SRV-DC1", systeme: "Windows Server 2019" },
      { nom: "pf1 et pf2", systeme: "pfSense 2.6.0" },
    ],
    outils: ["rsync", "mysqldump", "cron", "Sauvegarde Windows Server", "Samba"],
    lien: "/docs/rp12-sauvegarde-restauration.pdf",
  },
  {
    code: "RP13",
    titre: "Accès distant par VPN",
    icone: "cadenas",
    cadre: "formation",
    contexte,
    date: "28/10/2026",
    description:
      "Un tunnel OpenVPN sur pfSense permet à un salarié nomade de travailler depuis l'extérieur sans publier aucun service. Une autorité de certification interne signe un certificat par utilisateur, le tunnel est filtré comme une zone à part (site interne et bureau à distance seulement) et un accès se coupe en révoquant son certificat.",
    competences: ["service", "patrimoine"],
    machines: [
      { nom: "pf1", systeme: "pfSense 2.6.0" },
      { nom: "CLI-UBU-01", systeme: "Ubuntu Desktop" },
      { nom: "SRV-WEB", systeme: "Debian 13" },
      { nom: "SRV-DC1", systeme: "Windows Server 2019" },
    ],
    outils: ["OpenVPN", "Certificats", "Bureau à distance"],
    lien: "/docs/rp13-vpn-acces-distant.pdf",
  },
  {
    code: "RP14",
    titre: "Journalisation centralisée",
    icone: "journal",
    cadre: "formation",
    contexte,
    date: "28/10/2026",
    description:
      "SRV-SUPERVISION reçoit par syslog les journaux du serveur web, Apache compris, et ceux de pfSense. Toutes les machines prennent l'heure sur pfSense par NTP, et SRV-DC1 collecte les événements de connexion du poste Windows 11 par WEF. Un incident se retrace ensuite à partir des seuls journaux centralisés.",
    competences: ["incidents", "patrimoine"],
    machines: [
      { nom: "SRV-SUPERVISION", systeme: "Debian 13" },
      { nom: "SRV-WEB", systeme: "Debian 13" },
      { nom: "SRV-DC1", systeme: "Windows Server 2019" },
      { nom: "CLI-WIN-01", systeme: "Windows 11" },
      { nom: "pfSense", systeme: "pfSense 2.6.0" },
    ],
    outils: ["rsyslog", "NTP", "WEF", "grep"],
    lien: "/docs/rp14-journalisation.pdf",
  },
  {
    code: "RP15",
    titre: "Automatisation avec PowerShell et Ansible",
    icone: "terminal",
    cadre: "formation",
    contexte,
    date: "09/11/2026",
    description:
      "Un script PowerShell crée dans l'Active Directory les comptes, les OU et les groupes de 30 nouveaux salariés à partir d'un fichier CSV, en 10 secondes. Depuis le poste Ubuntu, un playbook Ansible installe Apache et une page d'accueil sur une Debian neuve. Relancés, ni l'un ni l'autre ne crée de doublon : c'est l'idempotence.",
    competences: ["patrimoine", "service"],
    machines: [
      { nom: "SRV-WINDOWS", systeme: "Windows Server 2019" },
      { nom: "CLI-UBU-01", systeme: "Ubuntu Desktop" },
      { nom: "SRV-WEB-01", systeme: "Debian 13" },
    ],
    outils: ["PowerShell", "Active Directory", "Ansible", "SSH"],
    lien: "/docs/rp15-automatisation.pdf",
  },
  {
    code: "RP16",
    titre: "Serveur de fichiers",
    icone: "dossier",
    cadre: "formation",
    contexte,
    date: "30/10/2026",
    description:
      "Sur SRV-DC1, chaque service a son dossier sur un volume dédié et tous partagent un dossier Commun. Les droits passent uniquement par des groupes (méthode AGDLP), les lecteurs réseau arrivent par GPO, FSRM limite la place et bloque l'audio et la vidéo, et les clichés instantanés permettent de récupérer seul un fichier supprimé.",
    competences: ["service", "patrimoine"],
    machines: [
      { nom: "SRV-DC1", systeme: "Windows Server 2019" },
      { nom: "CLI-WIN-01", systeme: "Windows 11" },
      { nom: "pfSense", systeme: "pfSense 2.6.0" },
    ],
    outils: ["Partages SMB", "Droits NTFS", "GPO", "FSRM"],
    lien: "/docs/rp16-serveur-de-fichiers.pdf",
  },
  {
    code: "RP17",
    titre: "Gestion des mises à jour",
    icone: "miseajour",
    cadre: "formation",
    contexte,
    date: "31/10/2026",
    description:
      "Les mises à jour ne s'installent plus n'importe quand. Côté Windows, WSUS sur SRV-DC1 les distribue par anneaux : le groupe Test d'abord, puis Production, selon l'OU du poste et sa GPO, avec une règle pfSense qui laisse passer le port 8530. Côté Debian, unattended-upgrades installe seul les correctifs de sécurité et un playbook Ansible met à jour les serveurs d'un coup.",
    competences: ["patrimoine", "service"],
    machines: [
      { nom: "SRV-DC1", systeme: "Windows Server 2019" },
      { nom: "CLI-WIN-01", systeme: "Windows 11" },
      { nom: "SRV-SAUVEGARDE", systeme: "Debian 13" },
      { nom: "SRV-WEB", systeme: "Debian 13" },
      { nom: "pfSense", systeme: "pfSense 2.6.0" },
    ],
    outils: ["WSUS", "GPO", "unattended-upgrades", "Ansible"],
    lien: "/docs/rp17-mises-a-jour.pdf",
  },
  {
    code: "",
    titre: "Création de mon portfolio en React",
    icone: "code",
    cadre: "formation",
    contexte: "Projet personnel",
    date: "03/11/2026",
    description:
      "Conception de ce site avec React et Vite, puis mise en ligne sur Firebase Hosting, mené comme un petit projet : besoin, étapes, tests et livraison.",
    objectif:
      "Présenter mes réalisations et mon alternance sur un site en ligne, demandé par l'école pour l'épreuve E5.",
    etapes: [
      "Préparation de l'environnement : Node.js, npm et Firebase CLI",
      "Création du projet Vite et premier déploiement sur Firebase",
      "Rédaction du contenu à partir de mes comptes rendus, de mon CV et du tableau de synthèse",
      "Navigation en plusieurs pages et design « baie serveur »",
      "Tests sur ordinateur et sur téléphone, puis mise en ligne",
    ],
    competences: ["presence", "projet", "devpro"],
    machines: [],
    outils: ["React", "Vite", "Firebase Hosting"],
    lien: "",
  },
  {
    code: "E6",
    titre: "Projet en équipe : Proxmox et réseau physique",
    icone: "virtualisation",
    cadre: "formation",
    contexte: "Épreuve E6, projet en équipe de trois",
    date: "Novembre 2026",
    description:
      "Sur du vrai matériel, dans la baie de la classe : chaque équipe a son hyperviseur et deux switchs. Nous nous sommes réparti les missions et avons terminé les deux premières : la mise en place de Proxmox et de l'infrastructure physique, puis le réseau avec les VLAN, l'agrégation de liens (LACP) et le DHCP.",
    competences: ["projet", "patrimoine", "service"],
    machines: [],
    outils: ["Proxmox VE", "VLAN", "LACP", "DHCP"],
    lien: "",
  },
  // ----- Missions en entreprise, 1re année (Conseil départemental du Val-d'Oise) -----
  //   objectif : le but de la mission
  //   etapes   : ce que tu as fait, dans l'ordre
  {
    code: "",
    titre: "Préparation des postes : BIOS/UEFI et masterisation",
    icone: "puce",
    cadre: "pro1",
    contexte: "En entreprise, Conseil départemental du Val-d'Oise",
    date: "10/09/2026",
    description:
      "Des postes neufs livrés prêts à servir : micrologiciel réglé, puis une même image système installée sur chacun.",
    objectif:
      "Que chaque poste reparte avec la même configuration, sans tout refaire à la main à chaque fois.",
    etapes: [
      "Réglage du BIOS/UEFI : démarrage en UEFI, ordre de démarrage, boot réseau",
      "Montage d'un poste modèle avec le système, les mises à jour et les logiciels",
      "Capture de ce poste en image de référence (le master)",
      "Installation de l'image sur les nouveaux postes",
      "Nommage, mise en réseau et contrôle de chaque poste",
      "Livraison à l'utilisateur",
    ],
    competences: ["patrimoine", "service"],
    machines: [],
    outils: ["BIOS/UEFI", "Windows"],
    lien: "",
  },
  {
    code: "",
    titre: "Mise en service d'un switch",
    icone: "reseau",
    cadre: "pro1",
    contexte: "En entreprise, Conseil départemental du Val-d'Oise",
    date: "11/09/2026",
    description:
      "Un switch ajouté au réseau : accès d'administration, ports et VLAN réglés selon les besoins.",
    objectif:
      "Brancher le nouvel équipement sans couper le réseau, et garder sa configuration en sauvegarde.",
    etapes: [
      "Accès au switch par le port console ou par son interface web",
      "Nom, adresse IP d'administration et accès protégé",
      "Affectation des ports et création des VLAN",
      "Contrôle des liaisons et des postes branchés",
      "Enregistrement de la configuration",
    ],
    competences: ["patrimoine", "service"],
    machines: [],
    outils: ["Switch administrable", "VLAN"],
    lien: "",
  },
  {
    code: "",
    titre: "Installation d'une imprimante réseau",
    icone: "imprimante",
    cadre: "pro1",
    contexte: "En entreprise, Conseil départemental du Val-d'Oise",
    date: "25/09/2026",
    description:
      "Une imprimante partagée sur le réseau, utilisable depuis les postes du service.",
    objectif:
      "Que les postes concernés trouvent toujours l'imprimante, grâce à une adresse IP stable.",
    etapes: [
      "Branchement au réseau avec une adresse IP fixe ou réservée",
      "Paramétrage depuis la page d'administration de l'imprimante",
      "Pilote installé et imprimante ajoutée sur les postes",
      "Impression de test et validation avec les utilisateurs",
    ],
    competences: ["patrimoine", "service"],
    machines: [],
    outils: ["Imprimante réseau", "TCP/IP"],
    lien: "",
  },
  {
    code: "",
    titre: "Traitement des tickets d'assistance",
    icone: "ticket",
    cadre: "pro1",
    contexte: "En entreprise, Conseil départemental du Val-d'Oise",
    date: "Depuis 09/2026",
    description:
      "Les demandes et les pannes signalées par les utilisateurs, suivies de l'ouverture du ticket à sa clôture.",
    objectif: "Dépanner rapidement et laisser une trace écrite de chaque intervention.",
    etapes: [
      "Lecture de la demande reçue",
      "Tri : demande ou incident, urgence, priorité",
      "Recherche de la cause, à distance ou sur place",
      "Correction, ou escalade vers la bonne équipe",
      "Retour à l'utilisateur et clôture du ticket avec la solution",
    ],
    competences: ["incidents", "service"],
    machines: [],
    outils: [],
    lien: "",
  },
  {
    code: "",
    titre: "Gestion des iPad avec Jamf School",
    icone: "tablette",
    cadre: "pro1",
    contexte: "En entreprise, Conseil départemental du Val-d'Oise",
    date: "Depuis 09/2026",
    description:
      "Une flotte d'iPad pilotée depuis la console Jamf School : inscription, réglages et applications envoyés à distance.",
    objectif: "Des iPad identiques et prêts à l'emploi, sans les configurer un par un.",
    etapes: [
      "Enrôlement des iPad dans Jamf School",
      "Profils de configuration : Wi-Fi, restrictions, réglages",
      "Envoi des applications sur les appareils",
      "Classement des iPad en groupes selon leur usage",
      "Contrôle sur les appareils et mises à jour à distance",
    ],
    competences: ["patrimoine", "service"],
    machines: [],
    outils: ["Jamf School", "iPadOS", "MDM"],
    lien: "",
  },
  {
    code: "",
    titre: "Préparation des iPad d'un collège qui ferme",
    icone: "tablette",
    cadre: "pro1",
    contexte: "En entreprise, Conseil départemental du Val-d'Oise",
    date: "12/2026",
    description:
      "Un collège du Val-d'Oise ferme en cours d'année à cause de fissures dans le bâtiment. Il a fallu prévoir et préparer environ 700 iPad, pour tous les élèves et le personnel.",
    objectif: "Équiper chaque élève et chaque membre du personnel malgré la fermeture du bâtiment.",
    competences: ["patrimoine", "service"],
    machines: [],
    outils: ["iPad"],
    lien: "",
  },
];

// Tes certifications (badges Credly de Cisco Networking Academy).
//   badge   : l'image officielle du badge sur Credly
//   secours : une copie locale (public/badges/) affichée si Credly ne répond pas
//   lien    : la page publique du badge sur Credly, pour « Vérifier la certification »
export const credly = "https://www.credly.com/users/menzo-aittahar";

export const certifications = [
  {
    titre: "Introduction à l'IA moderne",
    original: "Introduction to Modern AI",
    statut: "Obtenue",
    date: "26/10/2026",
    organisme: "Cisco Networking Academy",
    description:
      "Utilisation des fonctions d'IA d'applications courantes (photo, traduction, chatbots), techniques de prompt et fonctionnement des modèles d'IA.",
    badge: "https://images.credly.com/size/340x340/images/e2d12302-10f9-40d4-8ff1-066a7008b61d/blob",
    secours: "/badges/introduction-ia-moderne.png",
    lien: "https://www.credly.com/badges/672606f2-5d8f-46b8-85c8-5127d7687d87",
  },
  {
    titre: "Notions de base des systèmes d'exploitation",
    original: "Operating Systems Basics",
    statut: "Obtenue",
    date: "23/09/2026",
    organisme: "Cisco Networking Academy",
    description:
      "Rôle et fonctionnement des systèmes d'exploitation (Windows, Linux, iOS, Android), sécurité de base des systèmes et configuration réseau des appareils mobiles.",
    badge: "https://images.credly.com/size/340x340/images/dcdf1a3c-2594-4f4c-a33a-050b4bca58b5/image.png",
    secours: "/badges/operating-systems-basics.png",
    lien: "https://www.credly.com/badges/f5d456af-18d5-41d2-8234-4070009324ad",
  },
  {
    titre: "Parcours technicien réseau",
    original: "Network Technician Career Path",
    statut: "Obtenue",
    date: "06/03/2026",
    organisme: "Cisco Networking Academy",
    description:
      "Fondamentaux des réseaux, câblage, adressage et services réseau, configuration de base des équipements Cisco, dépannage et support des postes, des réseaux et des utilisateurs.",
    badge: "https://images.credly.com/size/340x340/images/978f88dc-c247-4093-9d39-6efac3651297/image.png",
    secours: "/badges/network-technician-career-path.png",
    lien: "https://www.credly.com/badges/b512d41b-967e-471d-8381-48612dd41157",
  },
  {
    titre: "Introduction à la cybersécurité",
    original: "Introduction to Cybersecurity",
    statut: "Obtenue",
    date: "05/12/2025",
    organisme: "Cisco Networking Academy",
    description:
      "Les enjeux des cybermenaces pour les organisations, les vulnérabilités, la détection des menaces et la défense, et la protection des données.",
    badge: "https://images.credly.com/size/340x340/images/af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/I2CS__1_.png",
    secours: "/badges/introduction-cybersecurite.png",
    lien: "https://www.credly.com/badges/28d88b55-2eba-4d8a-a19f-f6d62a9456c6",
  },
];

// Ton alternance. Tant que "entreprise" est vide, la rubrique n'est pas affichée.
export const alternance = {
  entreprise: "Conseil départemental du Val-d'Oise",
  lieu: "Cergy",
  poste: "Technicien systèmes et réseaux en alternance",
  direction: "Direction de l'Éducation et des Collèges",
  service: "Développement et Stratégie Numérique",
  periode: "2026 – 2028",
  rythme: "2 jours en formation, 3 jours en entreprise", // laisse "" pour masquer
  // La semaine en chiffres, pour le petit schéma des 5 jours sous le flux
  semaine: { formation: 2, entreprise: 3 },
  presentation: "Le Département est notamment chargé des collèges du Val-d'Oise.",
  // Ton quotidien en 2 ou 3 phrases (ce que fait ton service, ce que tu gères, avec qui).
  // Laisse "" pour masquer la ligne « Mon rôle » sur la page Alternance.
  role: "J'interviens dans les collèges du département et je prépare le matériel au bureau : masterisation des PC et gestion des iPad.",
  // « Mon quotidien » : une carte par type d'activité (icônes : voir Icone.jsx)
  quotidien: [
    {
      titre: "Dans les collèges",
      icone: "lieu",
      texte: "Je me déplace dans différents collèges du Val-d'Oise pour intervenir sur place.",
    },
    {
      titre: "Au bureau, les PC",
      icone: "ecran",
      texte: "Je prépare les postes par masterisation : une même image système installée sur chacun.",
    },
    {
      titre: "Au bureau, les iPad",
      icone: "tablette",
      texte: "Je participe à la gestion de la flotte d'iPad des collèges avec Jamf School.",
    },
  ],
  // Mission mise en avant : "titre" doit être celui d'une mission de "realisations"
  aLaUne: {
    chiffre: "700",
    unite: "iPad environ",
    titre: "Préparation des iPad d'un collège qui ferme",
    vers: "/alternance/annee-1",
  },
  // Les missions de chaque année sont les réalisations dont le "cadre" vaut "pro1" ou "pro2".
  annees: [
    { cadre: "pro1", titre: "Année 1", periode: "2026-2027", aVenir: "" },
    { cadre: "pro2", titre: "Année 2", periode: "2027-2028", aVenir: "Missions à partir de septembre 2027." },
  ],
};

// Ton parcours (repris de ton CV), du plus récent au plus ancien.
// "description" peut rester vide : "".
export const formations = [
  {
    periode: "Septembre 2026 – 2028",
    titre: "BTS SIO, option SISR",
    lieu: "ENSITECH, Cergy",
    description: "Administration Windows et Linux, sécurité réseau, virtualisation et cybersécurité.",
  },
  {
    periode: "Juillet 2025",
    titre: "Baccalauréat général, spécialités mathématiques et SVT",
    lieu: "Lycée de l'Hautil, Jouy-le-Moutier",
    description: "",
  },
  {
    periode: "Cours en ligne",
    titre: "Cours CCNA (réseaux Cisco)",
    lieu: "Cisco Networking Academy",
    description: "",
  },
];

export const experiences = [
  {
    periode: "Depuis septembre 2026",
    titre: "Technicien systèmes et réseaux en alternance",
    lieu: "Conseil départemental du Val-d'Oise, Cergy",
    description:
      "Service Développement et Stratégie Numérique, Direction de l'Éducation et des Collèges.",
  },
  {
    periode: "Depuis janvier 2026",
    titre: "Hôte de caisse",
    lieu: "Leclerc, Conflans-Sainte-Honorine",
    description:
      "Accueil et assistance des clients, encaissements et résolution rapide des anomalies de prix ou de paiement.",
  },
  {
    periode: "Septembre – décembre 2025",
    titre: "Support informatique (DTI)",
    lieu: "Manpower, La Défense",
    description:
      "Déploiement d'une application interne, gestion des comptes utilisateurs, exploitation de données Excel pour le helpdesk et résolution d'incidents sur ServiceNow et Microsoft Teams.",
  },
  {
    periode: "Juillet 2024 et juillet 2025",
    titre: "Agent polyvalent (CDD d'été)",
    lieu: "École d'ingénieurs en bio-industrie (EBI), Cergy",
    description:
      "Archivage et numérisation des dossiers étudiants, maintenance de la connexion Wi-Fi des chambres et inventaire des produits chimiques.",
  },
];

// Les ateliers pratiques validés sur la plateforme de la formation (parcours guidés).
// Ils s'affichent sous les réalisations de l'année 1. niveaux = nombre d'étapes validées.
export const ateliers = [
  { titre: "Switch : les bases", type: "Réseau", niveaux: 4, icone: "reseau" },
  { titre: "VLAN et routage", type: "Réseau", niveaux: 5, icone: "annuaire" },
  { titre: "ACL", type: "Réseau", niveaux: 4, icone: "filtre" },
  { titre: "Dépannage et missions", type: "Réseau", niveaux: 6, icone: "recherche" },
  { titre: "Proxmox", type: "Virtualisation", niveaux: 14, icone: "virtualisation" },
  { titre: "Monter un PC", type: "Matériel", niveaux: 6, icone: "puce" },
];

// Tes projets web (dépôt GitHub tp-git-bts-sio, publiés avec GitHub Pages).
//   sisr  : true pour mettre en avant un projet lié à ton option
//   site  : l'adresse du site en ligne ; code : le dossier sur GitHub
const depot = "https://github.com/menzoait/tp-git-bts-sio/tree/main";
const pagesGithub = "https://menzoait.github.io/tp-git-bts-sio";

export const projets = [
  {
    titre: "Calculateur de sous-réseaux IPv4",
    icone: "calcul",
    sisr: true,
    description:
      "Une adresse IP et un préfixe suffisent : le site donne le réseau, le broadcast, la plage d'hôtes, le masque et la vue binaire des 32 bits.",
    technos: ["HTML", "CSS", "JavaScript"],
    site: `${pagesGithub}/calculateur-sous-reseaux/`,
    code: `${depot}/calculateur-sous-reseaux`,
  },
  {
    titre: "Ligue des champions 2026-27",
    icone: "trophee",
    description:
      "Site non officiel de la phase de ligue : scores en direct, classement et fiches des clubs, mis à jour toutes les 30 secondes.",
    technos: ["JavaScript", "API publique"],
    site: `${pagesGithub}/ldc-2026-27/`,
    code: `${depot}/ldc-2026-27`,
  },
];

// Ta veille technologique.
//   sources  : { nom: "Le Monde Informatique", url: "https://www.lemondeinformatique.fr" }
//   articles : { date: "3 novembre 2026", titre: "...", source: "...", url: "https://...", resume: "..." }
export const veille = {
  // Les étapes de ta démarche de veille, affichées en flux (icônes : voir Icone.jsx)
  demarche: [
    { titre: "Rechercher", detail: "Blogs Jamf, Microsoft et Apple, alertes", icone: "recherche" },
    { titre: "Trier", detail: "Sources officielles et récentes d'abord", icone: "filtre" },
    { titre: "Analyser", detail: "Ce que ça change pour les iPad que je gère", icone: "analyse" },
    { titre: "Partager", detail: "Un résumé par article, ici", icone: "partage" },
  ],
  sujet: "La gestion des appareils mobiles (MDM)",
  description:
    "Gérer à distance une flotte d'iPad et de postes : inscription, réglages, applications, mises à jour et sécurité. Je pratique ce sujet chaque jour en alternance avec Jamf School.",
  sources: [
    { nom: "Blog Jamf", url: "https://www.jamf.com/fr/blog/" },
    { nom: "Nouveautés Microsoft Intune", url: "https://learn.microsoft.com/fr-fr/intune/intune-service/fundamentals/whats-new" },
    { nom: "Guide de déploiement Apple", url: "https://support.apple.com/fr-fr/guide/deployment/welcome/web" },
    { nom: "HTMD Blog (Anoop C Nair)", url: "https://www.anoopcnair.com/" },
  ],
  // Les plus récents en premier. Relis chaque résumé et reformule-le avec tes mots.
  articles: [
    {
      date: "18 décembre 2026",
      titre: "Intune : des applications en libre-service grâce à la gestion déclarative",
      source: "CCMEXEC (en anglais)",
      url: "https://ccmexec.com/2026/12/apple-ddm-available-app-support-in-microsoft-intune/",
      resume:
        "Avec Intune, une application gérée en DDM peut maintenant être proposée au choix dans le Portail d'entreprise, et plus seulement imposée. Il faut iOS ou iPadOS 18 au minimum : avant de changer de méthode, on vérifie donc la version des appareils du parc.",
    },
    {
      date: "14 décembre 2026",
      titre: "iPadOS 27 : les nouveautés pour les appareils gérés",
      source: "Assistance Apple (en anglais)",
      url: "https://support.apple.com/en-md/148829",
      resume:
        "Les anciennes commandes MDM de mise à jour ne marchent plus avec iPadOS 27 : la gestion déclarative devient obligatoire. Depuis la 27.2, un iPad supervisé ne propose plus l'effacement en mode de récupération. Utile en collège, où un élève pourrait tenter de réinitialiser sa tablette.",
    },
    {
      date: "6 novembre 2026",
      titre: "La formation Jamf 100 s'ouvre aux blueprints",
      source: "Blog Jamf (en anglais)",
      url: "https://www.jamf.com/blog/jamf-100-updates/",
      resume:
        "Le cours d'introduction à Jamf Pro gagne deux leçons : les blueprints, qui regroupent les réglages au même endroit, et les contrôles de conformité, qui transforment des règles de sécurité en réglages. Il se suit à son rythme.",
    },
    {
      date: "9 octobre 2026",
      titre: "État de l'union – Éducation : JNUC 2026",
      source: "Blog Jamf",
      url: "https://www.jamf.com/fr/blog/etat-de-lunion-education-jnuc-2026/",
      resume:
        "Jamf School se rapproche de l'annuaire : l'iPad d'un élève se configure tout seul selon sa classe, avec connexion par QR code et une liste d'étapes pour finir l'installation. Les « blueprints » appliquent les réglages directement sur l'appareil.",
    },
    {
      date: "8 juin 2026",
      titre: "WWDC 2026 : ce qui change pour les administrateurs MDM Apple",
      source: "ManageEngine",
      url: "https://www.manageengine.com/mobile-device-management/articles/wwdc-2026-apple-admins-mdm-changes.html",
      resume:
        "Avec iPadOS 27, le MDM pourra lire l'état du matériel (caméra, biométrie), récupérer des journaux de diagnostic et déclarer les autorisations des applications. Apple pousse aussi à convertir les anciens profils en gestion déclarative.",
    },
    {
      date: "10 mars 2026",
      titre: "Apple abandonne les anciennes commandes MDM de mise à jour",
      source: "HTMD Blog",
      url: "https://www.anoopcnair.com/apple-deprecates-legacy-mdm-updates-as-intune/",
      resume:
        "Depuis iOS, iPadOS et macOS 26, les anciennes commandes MDM de mise à jour sont dépréciées. Intune marque ses anciennes stratégies comme obsolètes : il faut passer les mises à jour en gestion déclarative (DDM).",
    },
  ],
};
