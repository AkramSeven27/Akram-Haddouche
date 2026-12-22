// Ajoute le sous-dossier GitHub Pages aux liens internes.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (chemin) => (chemin.startsWith("/") ? base + chemin : chemin);
export const estVideo = (chemin) => /\.(mp4|webm)$/i.test(chemin);
