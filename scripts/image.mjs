// Usage : npm run image -- chemin/photo.jpg nom-du-projet
// Crée public/images/nom-du-projet.webp (1600 px max, sans données GPS).
import sharp from "sharp";
const [source, nom] = process.argv.slice(2);
if (!source || !nom) {
  console.error("Usage : npm run image -- chemin/photo.jpg nom-du-projet");
  process.exit(1);
}
const sortie = `public/images/${nom}.webp`;
await sharp(source).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(sortie);
console.log(`Image créée : /images/${nom}.webp`);
