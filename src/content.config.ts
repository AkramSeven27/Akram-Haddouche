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
    // scene: true affiche le robot 3D en haut de la page (projet KUKA)
    scene: z.boolean().default(false),
    // Photo ou vidéo principale, dans public/images/. Sans elle, un motif animé s'affiche.
    media: z.string().startsWith("/images/").optional(),
    mediaAlt: z.string().default(""),
    motif: z.enum(["reseau", "ondes", "vol"]).default("reseau"),
    // Autres photos affichées dans la page
    photos: z.array(z.object({ src: z.string().startsWith("/images/"), legende: z.string() })).default([]),
    etapes: z.array(z.object({ titre: z.string(), texte: z.string() })).default([]),
    avantApres: z.array(z.object({ sujet: z.string(), avant: z.string(), apres: z.string() })).default([]),
    ordre: z.number(),
    misEnAvant: z.boolean().default(false),
    brouillon: z.boolean().default(false),
  }),
});
export const collections = { projets };
