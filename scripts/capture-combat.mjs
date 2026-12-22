/**
 * Photographie trois vraies arènes du jeu local pour la vitrine :
 *
 *   · **la campagne** (`ouverture-combat`) : le duel au tour par tour. La
 *     mission en cours du héros est reprise telle quelle ; s'il n'en a pas,
 *     une mission part au Trône sous la Montagne et elle est annulée en sortie
 *     (le jeu débite ses 5 points d'énergie même abandonnée) ;
 *   · **l'Ossuaire des Cinq Mains** (`donjon-ossuaire`) : le combat à cinq
 *     contre Galeran Braise-Noire, lancé par le banc d'entraînement du
 *     campement — le héros et quatre héros d'essai, sans clé ni « prêt » ;
 *   · **la Couvée des Soyeux** (`donjon-couvee`) : la compagnie d'essai du
 *     rang IX, devant la Chambre des Mues, contre la Grande Chenille.
 *
 * Les deux donjons vivent hors de toute page : leur arène se pose sur la
 * fenêtre du donjon et le combat tourne au serveur. On le quitte donc comme
 * un joueur, par « Quitter le donjon » puis « Confirmer », avant de défaire
 * la compagnie : un combat laissé ouvert retiendrait le héros.
 *
 * Il faut que la pile locale tourne (jeu sur 3000, API sur 3001), et que le
 * compte de capture joue Dorn, son héros du niveau 60 : le script le
 * choisit, puis rend la main au héros qui était joué avant lui.
 *
 *   pnpm captures:combat
 *   pnpm captures:combat ossuaire couvee   # une partie des scènes seulement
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
const sub = process.env.CAPTURE_SUB ?? "258e3625-e8ad-4ca9-a6d9-db2952567ce9";
const email = process.env.CAPTURE_EMAIL ?? "dorn@recrue.test";
const HEROS = process.env.CAPTURE_HEROS ?? "Dorn";
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const corps = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({
  sub, email, iat: Math.floor(Date.now() / 1000),
})}`;
const jeton = `${corps}.${createHmac("sha256", secret).update(corps).digest("base64url")}`;

async function api(chemin, corpsDeRequete) {
  const reponse = await fetch(`${serveur}${chemin}`, {
    method: corpsDeRequete === undefined ? "GET" : "POST",
    headers: { Authorization: `Bearer ${jeton}`, "Content-Type": "application/json" },
    body: corpsDeRequete === undefined ? undefined : JSON.stringify(corpsDeRequete),
  });
  const texte = await reponse.text();
  if (!reponse.ok) throw new Error(`${chemin} : HTTP ${reponse.status} ${texte.slice(0, 160)}`);
  return texte ? JSON.parse(texte) : null;
}

/** Ce qui n'existe pas pour un joueur : l'indicateur de Next, les bancs d'essai, les annonces. */
const HABILLAGE = "nextjs-portal, .rpg-heraut, .rpg-toast-stack, .rpg-rappel-validation, .rpg-cve, .rpg-grande-pro { display: none !important; }";

/**
 * Le bureau en plein écran ; le téléphone tenu debout, comme les autres
 * prises de la vitrine (`captures.mjs`).
 */
const FORMATS = [
  { suffixe: "", viewport: { width: 1920, height: 1080 }, mobile: false, largeur: 1920 },
  { suffixe: "-mobile", viewport: { width: 390, height: 844 }, mobile: true, largeur: 780 },
];

/** Les trois arènes. `preparer` rend l'adresse de l'arène ; `defaire` range ce qu'on a ouvert. */
const SCENES = [
  {
    cle: "campagne",
    nom: "ouverture-combat",
    attente: ".rpg-cbt",
    async preparer(etat) {
      let mission = await api("/campaign/missions/active");
      if (!mission) {
        mission = await api("/campaign/missions", { zoneKey: "campaign_8", level: 12, difficulte: "normale" });
        etat.missionLancee = mission.id;
      }
      console.log(`  campagne : ${mission.monsterName}, ${mission.zoneName}`);
      return `/map/fight/${mission.id}`;
    },
    async defaire(etat) {
      if (etat.missionLancee) await api(`/campaign/missions/${etat.missionLancee}/cancel`, {});
    },
  },
  {
    cle: "ossuaire",
    nom: "donjon-ossuaire",
    attente: ".rpg-dir-portrait-image",
    async preparer() {
      await api("/compagnies/moi/quitter", {}).catch(() => {});
      /* Galeran Braise-Noire : le boss de la quatrième salle, la Forge froide
         (trois rencontres par salle, le boss en dernier). */
      await api("/compagnies/entrainement", { rencontre: 3 * 3 + 2, role: "tank" });
      return "/home?fenetre=ossuaire";
    },
    defaire: quitterLeDonjon("/home?fenetre=ossuaire"),
  },
  {
    cle: "couvee",
    nom: "donjon-couvee",
    attente: ".rpg-dir-portrait-image",
    async preparer() {
      await api("/compagnies/moi/quitter", {}).catch(() => {});
      await api("/compagnies/couvee/essai/entrer", { rang: 9, role: "tank" });
      await api("/compagnies/moi/couvee/porte", { aile: "chambre" });
      return "/home?fenetre=couvee";
    },
    defaire: quitterLeDonjon("/home?fenetre=couvee"),
  },
];

const SERIES = new Set(process.argv.slice(2).filter((a) => !a.startsWith("--")));
const nav = await chromium.launch();
const contextes = [];

async function contexte(format) {
  const ctx = await nav.newContext({
    viewport: format.viewport, deviceScaleFactor: 2, isMobile: format.mobile, hasTouch: format.mobile,
  });
  await ctx.addCookies([{ name: "rpg_access_token", value: "1", domain: "localhost", path: "/" }]);
  await ctx.addInitScript((token) => localStorage.setItem("rpg_access_token", token), jeton);
  contextes.push(ctx);
  return ctx;
}

/** Vote le départ, comme un joueur : le premier appui arme le bouton, le second confirme. */
function quitterLeDonjon(adresse) {
  return async () => {
    const page = await (await contexte(FORMATS[0])).newPage();
    await page.goto(`${jeu}${adresse}`, { waitUntil: "domcontentloaded" });
    const bouton = page.locator("button", { hasText: "Quitter le donjon" }).first();
    await bouton.waitFor({ timeout: 20000 });
    await bouton.click();
    await page.locator("button", { hasText: "Confirmer" }).first().click({ timeout: 5000 });
    await page.locator("button", { hasText: "Quitter le donjon" }).waitFor({ state: "detached", timeout: 15000 });
    await api("/compagnies/moi/quitter", {});
  };
}

async function photographier(page, nom, format) {
  await page.addStyleTag({ content: HABILLAGE });
  await page.mouse.move(format.viewport.width / 2, 2);
  await page.waitForTimeout(1200);
  const png = await page.screenshot({ animations: "disabled" });
  const fichier = `${nom}${format.suffixe}.avif`;
  await sharp(png).resize({ width: format.largeur }).avif({ quality: 72 }).toFile(join(cible, fichier));
  console.log(fichier);
}

const personnages = await api("/characters/compte/personnages");
const avant = personnages.find((h) => h.actif);
const heros = personnages.find((h) => h.name === HEROS);
if (!heros) throw new Error(`Le compte de capture n'a pas de héros nommé ${HEROS}.`);
const erreurs = [];

try {
  if (!heros.actif) await api("/characters/compte/jouer", { characterId: heros.id });
  for (const scene of SCENES.filter((s) => SERIES.size === 0 || SERIES.has(s.cle))) {
    const etat = {};
    try {
      const adresse = await scene.preparer(etat);
      for (const format of FORMATS) {
        const page = await (await contexte(format)).newPage();
        await page.goto(`${jeu}${adresse}`, { waitUntil: "domcontentloaded" });
        await page.waitForSelector(scene.attente, { timeout: 25000 });
        await page.waitForLoadState("networkidle", { timeout: 6000 }).catch(() => {});
        await photographier(page, scene.nom, format);
      }
    } catch (e) {
      erreurs.push(`${scene.cle} : ${String(e).slice(0, 200)}`);
    } finally {
      await scene.defaire(etat).catch((e) => erreurs.push(`${scene.cle}, en sortie : ${String(e).slice(0, 200)}`));
    }
  }
} finally {
  if (avant && avant.id !== heros.id) await api("/characters/compte/jouer", { characterId: avant.id });
  for (const ctx of contextes) await ctx.close();
  await nav.close();
}
if (erreurs.length) {
  console.error(erreurs.join("\n"));
  process.exitCode = 1;
}
