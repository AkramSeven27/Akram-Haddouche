# Portfolio d'Akram Haddouche

Site Astro statique, en français, publié sur GitHub Pages.

## Où modifier quoi
- Projets : un fichier par projet dans `src/content/projets/` (modèle : `_modele.md`). Page et carte se créent seules. `media` : photo ou vidéo principale. Sans elle, `motif` (reseau, ondes, vol) affiche des lignes animées. `photos` : galerie de la page. `scene: true` : robot 3D.
- Identité, contact, menu, textes de la scène 3D, repères, méthode, parcours, études, compétences : `src/site.js`
- Couleurs : haut de `src/styles/site.css`
- Dessins animés : robot 3D `src/scripts/cellule.js` (vues de caméra dans `VUES`), motifs `src/scripts/motif.js`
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
- Textes courts : besoin, rôle, étapes, résultat.
- Style : fond graphite, orange réservé au robot et aux actions, bleu glace pour la vision, titres fins en Sora, lignes fines, angles coupés. Photos en plein écran. Site utilisable sans WebGL et avec animations réduites.
