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
    points: z.array(z.string()).default([]),
    media: z.string().startsWith("/images/"),
    mediaAlt: z.string(),
    ordre: z.number(),
    misEnAvant: z.boolean().default(false),
    brouillon: z.boolean().default(false),
  }),
});
export const collections = { projets };
