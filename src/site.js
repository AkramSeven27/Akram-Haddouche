// TOUT LE CONTENU HORS PROJETS SE MODIFIE ICI.
export const site = {
  nom: "Akram Haddouche",
  metier: "Ingénieur automatisme et robotique",
  description:
    "Akram Haddouche, ingénieur automatisme et robotique : supervision SCADA, automates Schneider et Siemens, robots KUKA. Projets, parcours et contact.",
  titre: "Je fais travailler ensemble robots, automates et supervision.",
  accroche: "Ingénieur automatisme et robotique, j'interviens de l'étude à la mise en service, au bureau comme sur le terrain.",
  email: "akram.haddouche7@gmail.com",
  linkedin: "https://www.linkedin.com/in/ahaddouche",
  github: "https://github.com/AkramSeven27",
  cv: "", // ex. "/cv-akram-haddouche.pdf" (fichier dans public/, sans adresse ni téléphone)
};

// Une nouvelle page = un fichier dans src/pages/ + une ligne ici.
// mobile: true garde le lien visible sur téléphone.
export const menu = [
  { titre: "Projets", lien: "/#projets", mobile: true },
  { titre: "Méthode", lien: "/#methode" },
  { titre: "Parcours", lien: "/#parcours" },
  { titre: "Compétences", lien: "/#competences" },
  { titre: "Contact", lien: "#contact", mobile: true },
];

// Bandeau sous l'accueil : ce qu'un recruteur cherche en premier.
export const reperes = [
  { valeur: "SUEZ et SAUR", texte: "projets menés dans l'eau" },
  { valeur: "2 ans", texte: "d'alternance en automatisme" },
  { valeur: "Master E3A", texte: "Université Paris-Saclay" },
  { valeur: "Anglais C1", texte: "TOEIC, écrit et oral" },
];

export const methode = [
  { titre: "Étudier", texte: "Besoin du client, architecture réseau, process" },
  { titre: "Chiffrer", texte: "Matériel, fournisseurs, réponse à l'appel d'offres" },
  { titre: "Programmer", texte: "Automates, IHM et supervision" },
  { titre: "Tester", texte: "Essais sur plateforme, correction des anomalies" },
  { titre: "Mettre en service", texte: "Sur site, avec le client" },
  { titre: "Suivre", texte: "Service après-vente et évolutions" },
];

export const parcours = [
  {
    periode: "Depuis sept. 2026",
    titre: "Chargé de projet informatique industrielle",
    lieu: "RDT Ingénieurs France, mission chez SUEZ",
    detail: "Projets de supervision en France et à l'international : spécifications, architecture réseau, centralisation sous Topkapi, validation avec le client. Cellule robotisée KUKA avec caméra.",
  },
  {
    periode: "Sept. 2024 – août 2026",
    titre: "Chargé de projet automatisme et supervision, en alternance",
    lieu: "SAUR",
    detail: "Projets menés de l'appel d'offres à la mise en service. Automates Schneider M580 et M340, banc de test Siemens S7-1500, supervision, essais et SAV sur site.",
  },
  {
    periode: "2023, 6 mois",
    titre: "Stage : conception et commande d'un drone",
    lieu: "Centre de Développement des Technologies Avancées (CDTA)",
    detail: "Moteurs, CAO, capteurs et commande PID validée par des vols réels.",
  },
  {
    periode: "Juil. – sept. 2022",
    titre: "Stage en maintenance industrielle",
    lieu: "Groupe Castel",
    detail: "Maintenance des équipements de production, dont des robots FANUC.",
  },
];

export const etudes = [
  {
    periode: "2024 – 2026",
    titre: "Master E3A, Systèmes Intelligents Automobile et Aéronautique",
    lieu: "Université Paris-Saclay",
    detail: "En alternance chez SAUR.",
  },
  {
    periode: "2023 – 2024",
    titre: "Licence de Physique, Électronique, Énergie électrique, Automatique",
    lieu: "Université Paris-Saclay",
  },
  {
    periode: "2020 – 2023",
    titre: "Classes préparatoires et 1re année de cycle ingénieur en Automatique",
    lieu: "École Supérieure des Sciences Appliquées",
    detail: "Classé 14e au concours des classes préparatoires (CPGE).",
  },
];

export const competences = [
  { titre: "Automates", liste: ["Schneider M580", "M340", "Twido", "Siemens S7-1500", "Control Expert", "TIA Portal"] },
  { titre: "Supervision", liste: ["Topkapi", "PcVue", "ControlMaestro", "Vijeo Designer"] },
  { titre: "Robotique", liste: ["KUKA", "Vision par caméra", "ROS", "SLAM"] },
  { titre: "Réseaux", liste: ["Ethernet industriel", "Modbus TCP/IP", "Profinet"] },
  { titre: "Commande et conception", liste: ["MATLAB", "Simulink", "PID", "SolidWorks", "See Electrical"] },
  { titre: "Informatique", liste: ["Python", "SQL", "Linux", "STM32"] },
];
