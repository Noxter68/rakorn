/**
 * Les dix icônes de métiers de la vitrine, mises d'accord.
 *
 * Le jeu les peint une à une : l'Enchanteur tire sur le beige, le Joaillier
 * et l'Alchimiste sont plus hauts que larges, et chacune garde ses propres
 * marges transparentes. Côte à côte, elles n'avaient ni la même taille ni le
 * même blanc. Ce script les rogne à leur dessin et les met à la même
 * surface (une enclume large paraissait sinon plus petite qu'une bague
 * haute), sans dépasser 92 % du carré commun ; puis il les porte toutes sur
 * le même ivoire, celui de la vitrine (#ece3cf).
 *
 *   node scripts/icones-metiers.mjs
 *
 * Elles s'écrivent dans `public/vitrine/metiers/`, suivies par git : le jeu
 * n'a pas à tourner pour construire la vitrine.
 */
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SOURCE = join(process.env.RPG_WEB_PUBLIC ?? "../rpg-game/apps/web/public", "game/UI/pages/inventaire/sections");
const CIBLE = "public/vitrine/metiers";
const COTE = 256;
const BORD = Math.round(COTE * 0.92);
/** La racine de la surface du dessin : la même pour les dix. */
const SURFACE = COTE * 0.76;

const METIERS = ["mineur", "bucheron", "forgeron", "couture", "joaillier", "alchimiste", "ingenieur", "logisticien", "enchanteur", "cuisinier"];

await mkdir(CIBLE, { recursive: true });

for (const m of METIERS) {
  const { data: rogne, info: dim } = await sharp(join(SOURCE, `${m}-v2.avif`)).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
  const echelle = Math.min(BORD / dim.width, BORD / dim.height, SURFACE / Math.sqrt(dim.width * dim.height));
  const { data, info } = await sharp(rogne)
    .resize(Math.round(dim.width * echelle), Math.round(dim.height * echelle))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  /* La luminance de chaque pixel visible, étirée entre le 2e et le 98e
     centile du dessin, puis portée sur l'ivoire : la même lumière pour
     toutes, quelle que soit la teinte d'origine. */
  const lum = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 40) lum.push(0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]);
  }
  lum.sort((a, b) => a - b);
  const bas = lum[Math.floor(lum.length * 0.02)];
  const haut = lum[Math.floor(lum.length * 0.98)];
  const IVOIRE = [236, 227, 207];
  for (let i = 0; i < data.length; i += 4) {
    const l = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    const t = Math.min(1, Math.max(0, (l - bas) / (haut - bas)));
    /* Une ombre gris-bleu de la nuit au plus sombre, l'ivoire au plus clair. */
    const k = 0.28 + 0.72 * t;
    data[i] = Math.round(IVOIRE[0] * k);
    data[i + 1] = Math.round(IVOIRE[1] * k);
    data[i + 2] = Math.round(IVOIRE[2] * k + (1 - k) * 18);
  }

  await sharp(data, { raw: info })
    .extend({
      top: Math.floor((COTE - info.height) / 2),
      bottom: Math.ceil((COTE - info.height) / 2),
      left: Math.floor((COTE - info.width) / 2),
      right: Math.ceil((COTE - info.width) / 2),
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .avif({ quality: 70 })
    .toFile(join(CIBLE, `${m}.avif`));
  console.log(`${m}.avif`);
}
