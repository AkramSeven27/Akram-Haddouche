# Portfolio d'Akram Haddouche

Site Astro statique, en français, publié sur GitHub Pages.

## Où modifier quoi
- Projets : un fichier par projet dans `src/content/projets/` (modèle : `_modele.md`). Page et carte se créent seules. `couleur` choisit la couleur de la page, `dessin` un dessin animé fourni, `media` une photo ou vidéo (elle remplace le dessin).
- Identité, contact, menu, repères, méthode, parcours, études, compétences : `src/site.js`
- Couleurs : haut de `src/styles/site.css`
- Dessins animés : `src/components/Robot.astro` et `Dessin.astro`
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
- Style : aplats de couleur franche, une couleur par projet, titres larges en Archivo. Pas de dégradé ni d'ombre.
