---
name: nouveau-projet
description: Ajoute un projet au portfolio. À utiliser quand Akram veut ajouter, présenter ou publier un nouveau projet.
---
Sujet donné : $ARGUMENTS

1. Lire `src/content/projets/_modele.md` et un projet existant.
2. Demander en une seule fois ce qui manque : contexte, rôle, technologies, difficulté résolue, résultat, image ou vidéo. Ne rien inventer.
3. Demander si le client autorise la publication quand le projet vient d'une entreprise.
4. Créer `src/content/projets/<nom-court>.md` avec `brouillon: true` et le prochain numéro `ordre`. Réutiliser une `categorie` existante si possible. Choisir une `couleur` différente du projet précédent. Remplir `etapes`, et `avantApres` si quelque chose a été remplacé.
5. Photo : `npm run image -- <fichier> <nom-court>`. Vidéo : MP4 muet, court, moins de 5 Mo. Sans média, ajouter un dessin dans `src/components/Dessin.astro` et son nom dans `src/content.config.ts`.
6. Lancer `npm run build`, corriger les erreurs, puis donner l'adresse locale de la page avec `npm run dev`.
7. Après accord, passer `brouillon` à `false`. Commit et push seulement si Akram le demande.
