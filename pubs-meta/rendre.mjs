/**
 * Rend les pubs Meta de Rakorn en PNG, à la taille exacte de chaque format.
 *
 *   node pubs-meta/rendre.mjs                    # les 12 pubs × 3 formats (36 images)
 *   node pubs-meta/rendre.mjs gameplay           # les 6 pubs « gameplay » (ou peinture)
 *   node pubs-meta/rendre.mjs compagnon          # une pub, ses trois formats
 *   node pubs-meta/rendre.mjs faille story       # une pub, un format
 *   node pubs-meta/rendre.mjs --zones            # avec les zones de Meta en rouge (contrôle)
 *
 * Un seul navigateur, une seule page, une capture par image : pas d'animation,
 * pas de boucle. Compter une à deux secondes par image, une minute pour les 36.
 */
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ici = dirname(fileURLToPath(import.meta.url));
const FORMATS = {
  story: { largeur: 1440, hauteur: 2560 },
  feed: { largeur: 1440, hauteur: 1800 },
  carre: { largeur: 1440, hauteur: 1440 },
};
const PEINTURE = ["marche", "campagne", "compagnon", "voyage", "conquete", "faille"];
const GAMEPLAY = ["marche", "metiers", "conquete", "faille", "crypte", "heros"].map((id) => `gameplay-${id}`);
const PUBS = [...PEINTURE, ...GAMEPLAY];

const args = process.argv.slice(2);
const zones = args.includes("--zones");
const pubs = [
  ...args.filter((a) => PUBS.includes(a)),
  ...(args.includes("peinture") ? PEINTURE : []),
  ...(args.includes("gameplay") ? GAMEPLAY : []),
];
const formats = args.filter((a) => a in FORMATS);
const aRendre = (pubs.length ? pubs : PUBS).flatMap((pub) => (formats.length ? formats : Object.keys(FORMATS)).map((format) => ({ pub, format })));

const sortie = join(ici, zones ? "rendus-zones" : "rendus");
const navigateur = await chromium.launch();
const page = await navigateur.newPage({ deviceScaleFactor: 1 });
page.on("pageerror", (e) => console.error("  erreur de page :", e.message));

try {
  for (const [i, { pub, format }] of aRendre.entries()) {
    const { largeur, hauteur } = FORMATS[format];
    await page.setViewportSize({ width: largeur, height: hauteur });
    const url = pathToFileURL(join(ici, "gabarit.html"));
    url.search = new URLSearchParams({ pub, format, ...(zones ? { zones: "1" } : {}) }).toString();
    await page.goto(url.href, { waitUntil: "load" });
    await page.evaluate(() => window.pret);

    const brut = await page.locator(".pub").screenshot({ type: "png" });
    await mkdir(join(sortie, format), { recursive: true });
    const fichier = join(sortie, format, `rakorn-${pub}-${format}-${largeur}x${hauteur}.png`);
    const { width, height, size } = await sharp(brut).png({ compressionLevel: 9 }).toFile(fichier);
    if (width !== largeur || height !== hauteur) throw new Error(`${fichier} : ${width}×${height} au lieu de ${largeur}×${hauteur}`);
    console.log(`${i + 1}/${aRendre.length}  ${format.padEnd(5)}  ${pub.padEnd(10)}  ${width}×${height}  ${(size / 1e6).toFixed(1)} Mo`);
  }
} finally {
  await navigateur.close();
}
