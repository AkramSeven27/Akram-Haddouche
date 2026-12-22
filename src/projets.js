import { getCollection } from "astro:content";
// Les brouillons sont visibles avec "npm run dev", jamais en ligne.
export const lireProjets = async () =>
  (await getCollection("projets", ({ data }) => import.meta.env.DEV || !data.brouillon)).sort(
    (a, b) => a.data.ordre - b.data.ordre
  );
