import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Champs à remplir en haut de chaque fichier de src/content/projets/
const projets = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/projets" }),
  schema: z.object({
    titre: z.string(),
    resume: z.string(),
    categorie: z.string(),
    periode: z.string(),
    cadre: z.string(),
    role: z.string(),
    technologies: z.array(z.string()),
    // Couleur de la carte et de la page
    couleur: z.enum(["gris", "bleu", "turquoise", "jaune", "orange"]).default("gris"),
    // Soit un dessin animé fourni, soit une photo ou vidéo de public/images/
    dessin: z.enum(["robot", "supervision", "station", "drone"]).optional(),
    media: z.string().startsWith("/images/").optional(),
    mediaAlt: z.string().default(""),
    etapes: z.array(z.object({ titre: z.string(), texte: z.string() })).default([]),
    avantApres: z.array(z.object({ sujet: z.string(), avant: z.string(), apres: z.string() })).default([]),
    ordre: z.number(),
    misEnAvant: z.boolean().default(false),
    brouillon: z.boolean().default(false),
  }),
});
export const collections = { projets };
