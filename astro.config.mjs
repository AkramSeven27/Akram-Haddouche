import { defineConfig } from "astro/config";

// Retire les notes <!-- À COMPLÉTER --> des pages publiées.
const sansCommentaires = () => (arbre) => {
  arbre.children = arbre.children.filter((n) => !(n.type === "html" && n.value.trim().startsWith("<!--")));
};

// L'adresse du site et le sous-dossier sont fournis par GitHub Actions.
export default defineConfig({ markdown: { remarkPlugins: [sansCommentaires] } });
