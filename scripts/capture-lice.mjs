/**
 * Photographie la Lice du jeu local pour la vitrine, le duel d'un héros
 * contre un autre :
 *
 *   · **la salle des ligues** (`lice-ligues`) : le Couronné de la Lice sur
 *     son estrade. La cote de Dorn y est posée par l'essai de l'écran (hors
 *     production), qui ne touche pas la base, et l'essai est caché ;
 *   · **la préparation** (`lice-preparation`) : les deux jouteurs face à
 *     face, le temps dans son anneau, la barre de sorts et les fioles ;
 *   · **le duel** (`lice-duel`) : la manche en cours, quelques coups joués.
 *
 * Un duel se joue à deux : Dorn (`dorn@recrue.test`) défie Faelin
 * (`faelin@recrue.test`), un autre compte d'essai du niveau 60 qui est dans
 * la liste, et elle relève le défi. Chacun joue dans son navigateur. Faelin
 * abandonne une fois les photos prises : un match laissé ouvert tient les deux
 * héros jusqu'à la fin de ses manches. Le match compte, comme tout abandon :
 * la cote locale des deux bouge un peu à chaque passage.
 *
 * Il faut que la pile locale tourne (jeu sur 3000, API sur 3001), sur la
 * branche du jeu qui porte la Lice. Le script fait jouer Dorn à son compte,
 * puis rend la main au héros qui était joué avant lui.
 *
 *   pnpm captures:lice
 *   pnpm captures:lice ligues   # une partie des scènes seulement (ligues, duel)
 */
import { createHmac } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { chromium } from "playwright";

const cible = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "captures");
const jeu = process.env.JEU_URL ?? "http://localhost:3000";
const serveur = process.env.API_URL ?? "http://localhost:3001";
const secret = process.env.JWT_SECRET ?? "change-me-in-production";
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");

/** Un compte d'essai : son jeton signé, et l'API à son nom. */
function compte(sub, email, heros) {
  const corps = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub, email, iat: Math.floor(Date.now() / 1000) })}`;
  const jeton = `${corps}.${createHmac("sha256", secret).update(corps).digest("base64url")}`;
  async function api(chemin, corpsDeRequete) {
    const reponse = await fetch(`${serveur}${chemin}`, {
      method: corpsDeRequete === undefined ? "GET" : "POST",
      headers: { Authorization: `Bearer ${jeton}`, "Content-Type": "application/json" },
      body: corpsDeRequete === undefined ? undefined : JSON.stringify(corpsDeRequete),
    });
    const texte = await reponse.text();
    if (!reponse.ok) throw new Error(`${email} ${chemin} : HTTP ${reponse.status} ${texte.slice(0, 160)}`);
    return texte ? JSON.parse(texte) : null;
  }
  return { jeton, api, email, heros };
}

const DORN = compte(
  process.env.CAPTURE_SUB ?? "258e3625-e8ad-4ca9-a6d9-db2952567ce9",
  process.env.CAPTURE_EMAIL ?? "dorn@recrue.test",
  process.env.CAPTURE_HEROS ?? "Dorn",
);
const FAELIN = compte(
  process.env.ADVERSAIRE_SUB ?? "08145d2b-e705-41d5-ace5-027fa6e01696",
  process.env.ADVERSAIRE_EMAIL ?? "faelin@recrue.test",
  process.env.ADVERSAIRE_HEROS ?? "Faelin",
);

/** Ce qui n'existe pas pour un joueur : l'indicateur de Next, les bancs d'essai, les annonces. */
const HABILLAGE =
  "nextjs-portal, .rpg-heraut, .rpg-toast-stack, .rpg-rappel-validation, .rpg-cve, .rpg-grande-pro { display: none !important; }";
/** L'essai de la cote se règle d'abord, puis se cache pour la photo. */
const SANS_ESSAI = ".rpg-lig-essai { display: none !important; }";

const FORMATS = [
  { suffixe: "", viewport: { width: 1920, height: 1080 }, mobile: false, largeur: 1920 },
  { suffixe: "-mobile", viewport: { width: 390, height: 844 }, mobile: true, largeur: 780 },
];
const BUREAU = FORMATS[0];

const SERIES = new Set(process.argv.slice(2).filter((a) => !a.startsWith("--")));
const nav = await chromium.launch();
const contextes = [];

/** Une page du jeu ouverte sur la Lice, au nom d'un compte. */
async function ouvrir(qui, format) {
  const ctx = await nav.newContext({
    viewport: format.viewport, deviceScaleFactor: 2, isMobile: format.mobile, hasTouch: format.mobile,
  });
  await ctx.addCookies([{ name: "rpg_access_token", value: "1", domain: "localhost", path: "/" }]);
  await ctx.addInitScript((token) => localStorage.setItem("rpg_access_token", token), qui.jeton);
  contextes.push(ctx);
  const page = await ctx.newPage();
  await page.goto(`${jeu}/home?fenetre=lice`, { waitUntil: "domcontentloaded" });
  await page.addStyleTag({ content: HABILLAGE }).catch(() => {});
  await page.getByRole("button", { name: "Le salon", exact: true }).waitFor({ timeout: 25000 });
  await page.waitForTimeout(2500);
  return page;
}

async function photographier(page, nom, format) {
  await page.addStyleTag({ content: HABILLAGE + SANS_ESSAI });
  await page.waitForTimeout(1200);
  const png = await page.screenshot({ animations: "disabled" });
  const fichier = `${nom}${format.suffixe}.avif`;
  await sharp(png).resize({ width: format.largeur }).avif({ quality: 72 }).toFile(join(cible, fichier));
  console.log(fichier);
}

/** Un match resté ouvert d'un passage précédent : on l'abandonne, et l'on sort de la recherche. */
async function ranger(qui) {
  const page = await ouvrir(qui, BUREAU);
  const abandon = page.getByRole("button", { name: /Abandonner le combat/ });
  if (await abandon.isVisible()) {
    await abandon.click();
    await page.getByRole("button", { name: /Confirmer/ }).click({ timeout: 5000 });
    await page.getByRole("button", { name: /Retour au/ }).click({ timeout: 15000 });
  }
  const annuler = page.getByRole("button", { name: "Annuler", exact: true });
  if (await annuler.isVisible()) await annuler.click();
  await page.context().close();
}

/** Joue un coup : la première technique prête de la barre, sinon rien. */
async function jouer(page, rang) {
  const prets = page.locator(".rpg-lice-arene .rpg-dir-sceau.is-pret:not([disabled])");
  const n = await prets.count();
  if (n) await prets.nth(rang % n).click().catch(() => {});
}

const SCENES = {
  async ligues(format) {
    const page = await ouvrir(DORN, format);
    await page.getByRole("button", { name: "Les ligues", exact: true }).click();
    const essai = page.locator(".rpg-lig-essai");
    await essai.waitFor({ timeout: 10000 });
    await essai.locator('input[type="checkbox"]').check();
    await essai.locator('input[type="range"]').fill("1984");
    await essai.locator('input[type="number"]').fill("3");
    await page.getByRole("button", { name: /^Couronné/ }).click();
    await page.waitForTimeout(1500);
    await photographier(page, "lice-ligues", format);
  },

  async duel(format) {
    const lui = await ouvrir(FAELIN, BUREAU);
    const chercher = lui.getByRole("button", { name: "Chercher un adversaire" });
    if (await chercher.isEnabled().catch(() => false)) await chercher.click();
    const moi = await ouvrir(DORN, format);
    try {
      await moi.getByRole("button", { name: "Défier", exact: true }).first().click({ timeout: 15000 });
      await lui.getByRole("button", { name: "Relever le défi", exact: true }).click({ timeout: 15000 });
      await moi.getByRole("button", { name: "Je suis prêt" }).waitFor({ timeout: 15000 });
      await moi.waitForTimeout(2500);
      await photographier(moi, "lice-preparation", format);
      for (const page of [moi, lui]) await page.getByRole("button", { name: "Je suis prêt" }).click();
      await moi.locator(".rpg-lice-arene .rpg-dir-sceau").first().waitFor({ timeout: 20000 });
      /* Trois tours joués : les vies entament, les effets se posent. */
      for (let tour = 0; tour < 3; tour++) {
        await moi.waitForTimeout(2500);
        await jouer(moi, tour + 1);
        await jouer(lui, tour);
      }
      await moi.waitForTimeout(3500);
      await photographier(moi, "lice-duel", format);
    } finally {
      const abandon = lui.getByRole("button", { name: /Abandonner le combat/ });
      if (await abandon.isVisible().catch(() => false)) {
        await abandon.click();
        await lui.getByRole("button", { name: /Confirmer/ }).click({ timeout: 5000 }).catch(() => {});
      } else {
        const annuler = lui.getByRole("button", { name: "Annuler", exact: true });
        if (await annuler.isVisible().catch(() => false)) await annuler.click();
      }
      await lui.waitForTimeout(3000);
      await lui.context().close();
      await moi.context().close();
    }
  },
};

/** Le héros de chaque compte : celui de la capture le temps du script, puis celui d'avant. */
async function choisir(qui) {
  const personnages = await qui.api("/characters/compte/personnages");
  const avant = personnages.find((h) => h.actif);
  const heros = personnages.find((h) => h.name === qui.heros);
  if (!heros) throw new Error(`Le compte ${qui.email} n'a pas de héros nommé ${qui.heros}.`);
  if (!heros.actif) await qui.api("/characters/compte/jouer", { characterId: heros.id });
  return async () => {
    if (avant && avant.id !== heros.id) await qui.api("/characters/compte/jouer", { characterId: avant.id });
  };
}

const erreurs = [];
const rendre = [];
try {
  rendre.push(await choisir(DORN), await choisir(FAELIN));
  for (const qui of [DORN, FAELIN]) await ranger(qui);
  for (const [cle, scene] of Object.entries(SCENES).filter(([c]) => SERIES.size === 0 || SERIES.has(c))) {
    for (const format of FORMATS) {
      try {
        await scene(format);
      } catch (e) {
        erreurs.push(`${cle}${format.suffixe} : ${String(e).slice(0, 240)}`);
      }
    }
  }
} finally {
  for (const r of rendre) await r().catch((e) => erreurs.push(`en sortie : ${String(e).slice(0, 200)}`));
  for (const ctx of contextes) await ctx.close().catch(() => {});
  await nav.close();
}
if (erreurs.length) {
  console.error(erreurs.join("\n"));
  process.exitCode = 1;
}
