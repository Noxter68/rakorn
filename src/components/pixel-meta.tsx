"use client";

import { useEffect, useSyncExternalStore } from "react";
import { URL_DU_JEU } from "@/lib/vitrine/recit";

/**
 * Le pixel de Meta, et le consentement qu'il demande.
 *
 * Il sert à une chose : dire à Meta quelles publicités amènent quelqu'un
 * jusqu'au jeu, pour qu'il optimise sur ce clic et non sur une simple vue de
 * page. L'inscription se fait sur play.rakorn.fr ; la vitrine ne la voit pas.
 * Ce qu'elle voit, c'est le clic vers le jeu : chaque lien vers
 * play.rakorn.fr envoie l'événement standard `Lead`, celui que l'objectif
 * « Prospects » du gestionnaire de publicités sait choisir.
 *
 * Rien ne se charge sans accord (CNIL) : le bandeau propose « Refuser » et
 * « Accepter » au même rang, le choix tient six mois, et le lien « Cookies »
 * du pied de page le rouvre. Sans identifiant de pixel, rien ne paraît.
 *
 * Hors production, le script de Meta ne se charge pas : `fbq` écrit dans la
 * console ce qu'il aurait envoyé. Comme pour Google Analytics, une semaine de
 * travail sur la page ne doit pas compter comme des visites.
 */

/** L'identifiant du pixel, dans le Gestionnaire d'événements de Meta. */
const PIXEL_META = "1023739320254463";

const CLE = "rakorn-consentement";
const SIX_MOIS = 1000 * 60 * 60 * 24 * 182;
const ORIGINE_DU_JEU = new URL(URL_DU_JEU).origin;

type Choix = "accepte" | "refuse";
type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[][]; loaded?: boolean; version?: string; push?: Fbq };

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/* ── Le choix, gardé six mois ──────────────────────────────────────────── */

const abonnes = new Set<() => void>();
let rouvert = false;

function lireChoix(): Choix | null {
  try {
    const brut = localStorage.getItem(CLE);
    if (!brut) return null;
    const { choix, date } = JSON.parse(brut) as { choix?: string; date?: number };
    if (typeof date !== "number" || Date.now() - date > SIX_MOIS) return null;
    return choix === "accepte" || choix === "refuse" ? choix : null;
  } catch {
    return null;
  }
}

function prevenir() {
  abonnes.forEach((f) => f());
}

function choisir(choix: Choix) {
  try {
    localStorage.setItem(CLE, JSON.stringify({ choix, date: Date.now() }));
  } catch {
    /* Navigation privée stricte : le choix vaut pour la page. */
  }
  rouvert = false;
  if (choix === "refuse") window.fbq?.("consent", "revoke");
  prevenir();
}

function sAbonner(f: () => void) {
  abonnes.add(f);
  window.addEventListener("storage", f);
  return () => {
    abonnes.delete(f);
    window.removeEventListener("storage", f);
  };
}

/** Une chaîne, pour que React compare deux lectures sans recréer d'objet. */
const etat = () => `${lireChoix() ?? "aucun"}|${rouvert ? "rouvert" : ""}`;
const etatServeur = () => "serveur";

/* ── Le pixel ─────────────────────────────────────────────────────────── */

function chargerPixel() {
  if (window.fbq) {
    window.fbq("consent", "grant");
    return;
  }

  if (process.env.NODE_ENV !== "production") {
    window.fbq = (...args: unknown[]) => console.info("[pixel Meta]", ...args);
  } else {
    // Le chargeur que Meta donne, réécrit sans ses abréviations.
    const fbq: Fbq = (...args: unknown[]) => {
      const appel = fbq as Fbq & { callMethod?: (...a: unknown[]) => void };
      if (appel.callMethod) appel.callMethod(...args);
      else fbq.queue!.push(args);
    };
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;
    window._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/fr_FR/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq("init", PIXEL_META);
  window.fbq("track", "PageView");
}

/**
 * Chaque lien vers le jeu envoie `Lead`. Le départ attend un quart de seconde
 * que l'événement parte : sans ce délai, la page se ferme avant lui. Un clic
 * pour un nouvel onglet ne retient rien, la page reste ouverte.
 */
function suivreLesClicsVersLeJeu() {
  function auClic(event: MouseEvent) {
    const lien = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!lien || !window.fbq || !lien.href.startsWith(ORIGINE_DU_JEU)) return;

    window.fbq("track", "Lead", { content_name: lien.textContent?.trim() || "Entrer dans Rakorn" });

    const nouvelOnglet = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || lien.target === "_blank";
    if (nouvelOnglet || event.defaultPrevented) return;
    event.preventDefault();
    window.setTimeout(() => window.location.assign(lien.href), 250);
  }

  document.addEventListener("click", auClic);
  return () => document.removeEventListener("click", auClic);
}

/* ── Ce qui paraît ─────────────────────────────────────────────────────── */

export function PixelMeta() {
  const lu = useSyncExternalStore(sAbonner, etat, etatServeur);
  const [choix, ouvert] = lu.split("|");

  useEffect(() => {
    if (!PIXEL_META || choix !== "accepte") return;
    chargerPixel();
    return suivreLesClicsVersLeJeu();
  }, [choix]);

  if (!PIXEL_META || lu === "serveur") return null;
  if (choix !== "aucun" && !ouvert) return null;

  return (
    <aside className="vt-cookies" role="dialog" aria-live="polite" aria-label="Cookies de mesure publicitaire">
      <p>
        Rakorn aimerait savoir quelles publicités amènent ses joueurs. Avec votre accord, le pixel de Meta dépose pour
        cela des cookies de mesure.{" "}
        <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
          En savoir plus
        </a>
      </p>
      <div className="vt-cookies-choix">
        <button type="button" className="vt-bouton-fantome" onClick={() => choisir("refuse")}>
          Refuser
        </button>
        <button type="button" className="vt-bouton-fantome" onClick={() => choisir("accepte")}>
          Accepter
        </button>
      </div>
    </aside>
  );
}

/** Le lien du pied de page qui rouvre le bandeau. */
export function GererCookies() {
  if (!PIXEL_META) return null;
  return (
    <>
      {" · "}
      <button
        type="button"
        className="vt-pied-cookies"
        onClick={() => {
          rouvert = true;
          prevenir();
        }}
      >
        Cookies
      </button>
    </>
  );
}
