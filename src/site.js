// TOUT LE CONTENU HORS PROJETS SE MODIFIE ICI.
export const site = {
  nom: "Akram Haddouche",
  description:
    "Portfolio d'Akram Haddouche, ingénieur automatisme et robotique : supervision SCADA, automates Schneider et Siemens, robots KUKA.",
  specialites: ["automatisme", "robotique", "supervision SCADA", "informatique industrielle"],
  accroche:
    "De l'étude à la mise en service : automates, supervision et robots pour l'industrie et le traitement de l'eau.",
  contact: "Un projet en automatisme ou en robotique ? Écrivez-moi.",

  // À COMPLÉTER : un champ vide n'est pas affiché sur le site.
  email: "akram.haddouche7@gmail.com",
  linkedin: "https://www.linkedin.com/in/ahaddouche",
  github: "https://github.com/AkramSeven27",
  cv: "", // ex. "/cv-akram-haddouche.pdf" (fichier dans public/, sans adresse ni téléphone)
};

// Une nouvelle page = un fichier dans src/pages/ + une ligne ici.
export const menu = [
  { titre: "Accueil", lien: "/" },
  { titre: "Projets", lien: "/projets/" },
  { titre: "Parcours", lien: "/parcours/" },
  { titre: "Études", lien: "/#etudes" },
  { titre: "Compétences", lien: "/#competences" },
  { titre: "Contact", lien: "/#contact" },
];

export const parcours = [
  {
    periode: "Depuis sept. 2026",
    titre: "Chargé de projet informatique industrielle",
    lieu: "RDT Ingénieurs France, mission chez SUEZ",
    detail:
      "Étude et développement de projets de supervision, en France et à l'international : spécifications, architecture réseau, centralisation sous Topkapi, tests et validation avec le client. Cellule robotisée KUKA avec caméra.",
  },
  {
    periode: "Sept. 2024 – août 2026",
    titre: "Chargé de projet automatisme et supervision (alternance)",
    lieu: "SAUR, département Informatique industrielle",
    detail:
      "Projets menés de l'appel d'offres à la mise en service : étude, chiffrage, choix du matériel, programmation Schneider M580 et M340, banc de test Siemens S7-1500, supervision, essais, mise en service et SAV sur site.",
  },
  {
    periode: "2023, 6 mois",
    titre: "Stage : conception et commande d'un drone",
    lieu: "Centre de Développement des Technologies Avancées (CDTA)",
    detail: "Dimensionnement des moteurs, CAO, choix des capteurs et commande PID validée par des vols réels.",
  },
  {
    periode: "Juil. – sept. 2022",
    titre: "Stage maintenance industrielle",
    lieu: "Groupe Castel",
    detail: "Maintenance des équipements de production, dont des robots FANUC.",
  },
];

export const formations = [
  {
    periode: "2024 – 2026, 2 ans",
    titre: "Master E3A, parcours Systèmes Intelligents Automobile et Aéronautique",
    lieu: "Université Paris-Saclay",
    detail: "Formation suivie en alternance chez SAUR.",
  },
  {
    periode: "2023 – 2024, 1 an",
    titre: "Licence de Physique, parcours Électronique, Énergie électrique, Automatique",
    lieu: "Université Paris-Saclay",
  },
  {
    periode: "2020 – 2023, 3 ans",
    titre: "Classes préparatoires et 1re année de cycle ingénieur en Automatique",
    lieu: "École Supérieure des Sciences Appliquées",
    detail: "Classé 14e au concours des classes préparatoires (CPGE).",
  },
];

export const langues = [
  { periode: "Français", titre: "Bilingue" },
  { periode: "Anglais", titre: "C1 (TOEIC), technique écrit et oral" },
];

export const competences = [
  { icone: "automate", titre: "Automates", detail: "Schneider M580, M340, Twido ; Siemens S7-1500 ; Control Expert, TIA Portal" },
  { icone: "ecran", titre: "Supervision", detail: "Topkapi, PcVue, ControlMaestro, Vijeo Designer" },
  { icone: "robot", titre: "Robotique", detail: "KUKA, vision caméra, ROS, SLAM" },
  { icone: "reseau", titre: "Réseaux", detail: "Ethernet industriel, Modbus TCP/IP, Profinet" },
  { icone: "courbe", titre: "Commande", detail: "MATLAB, Simulink, PID, observateurs" },
  { icone: "cube", titre: "Conception", detail: "SolidWorks, See Electrical" },
  { icone: "puce", titre: "Informatique", detail: "Python, SQL, Linux, STM32" },
  { icone: "outil", titre: "Projet et terrain", detail: "Étude, chiffrage, essais, mise en service, SAV" },
];
