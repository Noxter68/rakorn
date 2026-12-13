"use client";

import { useEffect } from "react";

/**
 * Le seul code de mouvement de la page.
 *
 * Trois choses, et une seule boucle pour les trois :
 *
 *   — **l'apparition** : tout ce qui porte `data-apparait` reçoit `est-vu`
 *     la première fois qu'il entre à l'écran, et le CSS le fait monter du
 *     flou. Une fois vu, il le reste : rien ne disparaît quand on remonte ;
 *   — **la parallaxe** : `data-parallaxe="0.2"` fait reculer l'élément —
 *     il défile à 80 % de la vitesse de la page ; un facteur négatif le
 *     fait avancer, comme un premier plan. Le décalage se calcule sur
 *     l'écart entre le centre de son **parent** et celui de l'écran. On mesure le parent, jamais l'élément : un élément déjà
 *     déplacé rendrait une position qui dépend de son propre décalage, et
 *     la parallaxe se mettrait à osciller ;
 *   — **la course** : `data-course` reçoit `--p`, de 0 quand son haut touche
 *     le bas de l'écran à 1 quand son bas quitte le haut. Le CSS en tire ce
 *     qu'il veut — un écran qui se redresse, une caravane qui avance.
 *
 * La boucle lit d'abord toutes les géométries, puis écrit tous les styles :
 * lire et écrire en alternance forcerait le navigateur à recalculer la mise
 * en page à chaque élément. Qui a demandé moins de mouvement n'a ni
 * parallaxe ni course ; les apparitions restent, en simple fondu.
 */
export function Mouvement() {
  useEffect(() => {
    const racine = document.documentElement;
    racine.classList.add("a-du-mouvement");
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ── L'apparition ── */
    const veilleur = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("est-vu");
          veilleur.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-apparait]").forEach((el) => veilleur.observe(el));

    /* ── La parallaxe, la course, la barre et le rail ── */
    const parallaxes = reduit ? [] : [...document.querySelectorAll<HTMLElement>("[data-parallaxe]")];
    const courses = reduit ? [] : [...document.querySelectorAll<HTMLElement>("[data-course]")];
    const chapitres = [...document.querySelectorAll<HTMLElement>("[data-chapitre]")];
    const jalons = [...document.querySelectorAll<HTMLElement>("[data-jalon]")];
    let demande = 0;

    function passe() {
      demande = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = Math.max(1, racine.scrollHeight - vh);

      /* Lire. */
      const decalages = parallaxes.map((el) => {
        const r = (el.parentElement ?? el).getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return null;
        return -(r.top + r.height / 2 - vh / 2) * Number(el.dataset.parallaxe || 0);
      });
      const progres = courses.map((el) => {
        const r = el.getBoundingClientRect();
        return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      });
      let actif = -1;
      chapitres.forEach((el, i) => {
        if (el.getBoundingClientRect().top < vh * 0.55) actif = i;
      });

      /* Écrire. */
      decalages.forEach((d, i) => {
        if (d !== null) parallaxes[i].style.transform = `translate3d(0, ${d.toFixed(1)}px, 0)`;
      });
      progres.forEach((p, i) => courses[i].style.setProperty("--p", p.toFixed(4)));
      racine.style.setProperty("--descente", (y / max).toFixed(4));
      /* L'ouverture s'efface sur la première hauteur d'écran. */
      racine.style.setProperty("--haut", Math.min(1, y / vh).toFixed(4));
      racine.dataset.defile = y > 24 ? "oui" : "non";
      racine.dataset.chapitre = actif >= 0 ? "oui" : "non";
      jalons.forEach((j, i) => {
        j.dataset.etat = i < actif ? "passe" : i === actif ? "actif" : "a-venir";
      });
    }

    const demander = () => {
      if (!demande) demande = requestAnimationFrame(passe);
    };
    passe();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      veilleur.disconnect();
      cancelAnimationFrame(demande);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
    };
  }, []);

  return null;
}
