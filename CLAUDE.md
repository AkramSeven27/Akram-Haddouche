# Portfolio d'Akram Haddouche

Site Astro statique, en français, publié sur GitHub Pages.

## Où modifier quoi
- Projets : un fichier par projet dans `src/content/projets/` (modèle : `_modele.md`). Page, carte et filtre se créent seuls.
- Identité, contact, menu, parcours, compétences : `src/site.js`
- Couleurs : `src/styles/theme.scss` (thème clair et sombre)
- Images et vidéos : `public/images/`

## Commandes
- `npm run dev` : aperçu local (brouillons visibles)
- `npm run build` : vérification avant publication
- `npm run image -- photo.jpg nom` : image web, sans données GPS

## Règles
- N'inventer aucun chiffre, résultat, date ou technologie. S'il manque une information, la demander ou la laisser dans un commentaire `<!-- À COMPLÉTER -->`.
- Confidentialité : pas de capture de supervision, nom de site sensible, adresse IP ni schéma réseau réel de client.
- Pas d'adresse postale ni de téléphone dans le dépôt.
- Tout lien interne passe par `url()` de `src/liens.js`.
- Ne pas faire de commit ni de push sans accord explicite.
- Textes courts : contexte, rôle, solution, résultat.
