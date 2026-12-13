/**
 * Lance Next sur le premier port libre à partir de 3002.
 *
 *   node scripts/lancer.mjs dev     # pnpm dev
 *   node scripts/lancer.mjs start   # pnpm start
 *
 * Next refuse de démarrer quand le port qu'on lui impose est pris : le jeu
 * tient déjà 3000 et son API 3001, et une autre vitrine ou un second
 * `pnpm dev` suffit à occuper 3002. Plutôt que d'échouer, on essaie les
 * ports suivants et l'on dit lequel on a pris. `PORT=3010 pnpm dev` fixe le
 * point de départ.
 */

import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createServer } from "node:net";

const DEPART = Number(process.env.PORT) || 3002;
const ESSAIS = 20;

/** Le port est-il libre, sur toutes les interfaces comme Next l'écoute ? */
function libre(port) {
  return new Promise((resoudre) => {
    const serveur = createServer()
      .once("error", () => resoudre(false))
      .once("listening", () => serveur.close(() => resoudre(true)));
    serveur.listen(port);
  });
}

const commande = process.argv[2] ?? "dev";

/* Next 16 ne tolère qu'un `next dev` par dossier : le second démarre, puis
   s'arrête sur « Another next dev server is already running ». Le premier
   tient `.next/dev/lock`, où il a écrit son PID et son adresse. Si ce
   processus vit encore, la vitrine tourne déjà : on donne son adresse au
   lieu de lancer un serveur qui mourrait aussitôt. */
if (commande === "dev") {
  try {
    const { pid, appUrl } = JSON.parse(readFileSync(".next/dev/lock", "utf8"));
    process.kill(pid, 0);
    console.log(`La vitrine tourne déjà sur ${appUrl} (PID ${pid}).`);
    console.log(`Ouvre-la, ou arrête-la avec « kill ${pid} » puis relance.`);
    process.exit(0);
  } catch {
    /* Pas de verrou, ou un verrou dont le processus est mort : la voie est libre. */
  }
}

let port = null;
for (let p = DEPART; p < DEPART + ESSAIS; p++) {
  if (await libre(p)) {
    port = p;
    break;
  }
}

if (port === null) {
  console.error(`Aucun port libre entre ${DEPART} et ${DEPART + ESSAIS - 1}.`);
  process.exit(1);
}
if (port !== DEPART) console.log(`Le port ${DEPART} est pris : la vitrine démarre sur ${port}.`);

const next = spawn("next", [commande, "-p", String(port), ...process.argv.slice(3)], {
  stdio: "inherit",
  shell: process.platform === "win32",
});
next.on("exit", (code, signal) => (signal ? process.kill(process.pid, signal) : process.exit(code ?? 0)));
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => next.kill(s));
