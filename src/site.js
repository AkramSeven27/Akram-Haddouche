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
  linkedin: "",
  github: "https://github.com/AkramSeven27",
  cv: "", // ex. "/cv-akram-haddouche.pdf" (fichier dans public/, sans adresse ni téléphone)
};

// Une nouvelle page = un fichier dans src/pages/ + une ligne ici.
export const menu = [
  { titre: "Accueil", lien: "/" },
  { titre: "Projets", lien: "/projets/" },
  { titre: "Parcours", lien: "/parcours/" },
  { titre: "Compétences", lien: "/#competences" },
  { titre: "Contact", lien: "/#contact" },
];

export const parcours = [
  {
    periode: "Depuis sept. 2026",
    titre: "Chargé de projet informatique industrielle",
    lieu: "RDT Ingénieurs France, mission chez SUEZ",
    detail:
      "Étude et développement de projets de supervision centralisée sous Topkapi, et cellule robotisée KUKA avec caméra.",
  },
  {
    periode: "Sept. 2024 – août 2026",
    titre: "Chargé de projet automatisme et supervision (alternance)",
    lieu: "SAUR, département Informatique industrielle",
    detail:
      "Projets menés de l'appel d'offres à la mise en service : étude, chiffrage, choix du matériel, programmation Schneider et Siemens, supervision, essais et SAV sur site.",
  },
  {
    periode: "2023, 6 mois",
    titre: "Stage : conception et commande d'un drone",
    lieu: "CDTA",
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
    periode: "Master 2",
    titre: "Robotique et automatique, parcours Systèmes intelligents",
    lieu: "Université Paris-Saclay",
    detail: "Formation suivie en alternance chez SAUR.",
  },
];

export const competences = [
  { icone: "automate", titre: "Automates", detail: "Schneider M340, M580, Twido ; Siemens S7-1500" },
  { icone: "ecran", titre: "Supervision", detail: "Topkapi, PcVue" },
  { icone: "robot", titre: "Robotique", detail: "KUKA, ROS, SLAM" },
  { icone: "puce", titre: "Embarqué", detail: "STM32, FreeRTOS" },
  { icone: "courbe", titre: "Commande", detail: "MATLAB, Simulink, PID, observateurs" },
  { icone: "cube", titre: "Conception 3D", detail: "SolidWorks" },
  { icone: "reseau", titre: "Réseaux", detail: "Modbus TCP, architecture client-serveur" },
  { icone: "outil", titre: "Terrain", detail: "Essais, mise en service, SAV" },
];
