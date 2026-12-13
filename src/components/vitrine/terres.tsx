"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Bete = { nom: string; art: string };
type Terre = { nom: string; fond: string; phrase: string; boss: readonly Bete[]; creatures: readonly Bete[] };

const ROMAINS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/**
 * Les terres de la Campagne, en fondus.
 *
 * Une scène plein écran reste collée en haut pendant que le conteneur, haut
 * d'un écran par terre, défile dessous. La part parcourue choisit la terre
 * active : elle apparaît en fondu par-dessus la précédente, sa peinture se
 * pose dans un lent zoom, puis son nom, ses créatures et ses boss arrivent
 * l'un après l'autre. À la molette, un cran passe une terre. Les terres inactives sont `visibility: hidden` : le
 * navigateur ne peint que celle qu'on regarde (et celle qui s'efface).
 *
 * Le sommaire de droite dit où l'on en est ; un clic y mène tout droit.
 */
export function Terres({ terres }: { terres: readonly Terre[] }) {
  const cadre = useRef<HTMLDivElement>(null);
  const [actif, setActif] = useState(0);
  const actifRef = useRef(0);
  const n = terres.length;

  /** Le défilement qui pose la terre `i` au milieu de son écran. */
  const allerA = useCallback(
    (i: number) => {
      const el = cadre.current;
      if (!el) return;
      const haut = el.getBoundingClientRect().top + window.scrollY;
      const course = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: haut + (course * (i + 0.5)) / n, behavior: "instant" });
    },
    [n],
  );

  useEffect(() => {
    let image = 0;
    const lire = () => {
      image = 0;
      const el = cadre.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const course = r.height - window.innerHeight;
      const p = course > 0 ? Math.min(0.9999, Math.max(0, -r.top / course)) : 0;
      const i = Math.floor(p * n);
      actifRef.current = i;
      setActif(i);
    };
    const demander = () => {
      if (!image) image = requestAnimationFrame(lire);
    };

    /*
     * Un cran de molette, une terre. Tant que la scène est épinglée, la
     * molette ne fait plus défiler la page : chaque geste passe à la terre
     * suivante ou précédente, et le fondu fait le reste. Un geste, c'est une
     * suite d'événements à moins de 180 ms l'un de l'autre ; l'inertie d'un
     * pavé tactile n'en fait donc qu'un. Dans un même geste, on ne repasse
     * qu'après 650 ms et si l'élan reprend (un écart plus fort que le
     * précédent) : l'inertie, elle, ne fait que décroître. Aux deux bouts, la
     * page reprend la main pour entrer dans la Campagne ou en sortir.
     */
    let dernierEvenement = 0;
    let dernierPas = 0;
    let dernierEcart = 0;
    let etaitEpingle = false;
    const surMolette = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const el = cadre.current;
      if (!el) return;
      const t = performance.now();
      const nouveauGeste = t - dernierEvenement > 180;
      const ecart = Math.abs(e.deltaY);
      const elan = ecart > dernierEcart * 1.3 + 2;
      dernierEvenement = t;
      dernierEcart = ecart;

      const r = el.getBoundingClientRect();
      const epingle = r.top <= 1 && r.bottom >= window.innerHeight - 1;
      if (!epingle) {
        etaitEpingle = false;
        return;
      }
      /* Entré dans la scène par l'élan d'un geste : on s'y arrête, sur la
         terre où l'on est arrivé. */
      if (!etaitEpingle) {
        etaitEpingle = true;
        if (!nouveauGeste) {
          dernierPas = t;
          e.preventDefault();
          return;
        }
      }

      const cible = actifRef.current + Math.sign(e.deltaY);
      const peutPasser = nouveauGeste || (t - dernierPas > 650 && elan);
      if (cible < 0 || cible >= n) {
        /* Au bout : un nouveau geste sort de la scène, l'élan du dernier
           pas ne l'emporte pas. */
        if (!nouveauGeste) e.preventDefault();
        return;
      }
      e.preventDefault();
      if (!peutPasser) return;
      dernierPas = t;
      allerA(cible);
    };

    lire();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    window.addEventListener("wheel", surMolette, { passive: false });
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      window.removeEventListener("wheel", surMolette);
    };
  }, [n, allerA]);

  return (
    <div ref={cadre} className="vt-terres" style={{ "--n": terres.length } as React.CSSProperties}>
      <div className="vt-terres-scene">
        {terres.map((z, i) => (
          <article
            key={z.nom}
            className={`vt-terre${i === actif ? " est-active" : ""}`}
            aria-hidden={i !== actif}
            aria-label={z.nom}
          >
            <div className="vt-terre-decor" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={z.fond} alt="" loading={i < 2 ? "eager" : "lazy"} decoding="async" />
            </div>
            <span className="vt-terre-voile" aria-hidden />
            <span className="vt-terre-romain" aria-hidden>
              {ROMAINS[i]}
            </span>
            <div className="vt-terre-corps">
              <div className="vt-terre-texte">
                <p className="vt-terre-num vt-terre-entre" style={{ "--i": 0 } as React.CSSProperties}>
                  Terre {i + 1} <span>sur {terres.length}</span>
                </p>
                <h3 className="vt-terre-entre" style={{ "--i": 1 } as React.CSSProperties}>
                  {z.nom}
                </h3>
                <p className="vt-terre-phrase vt-terre-entre" style={{ "--i": 2 } as React.CSSProperties}>
                  {z.phrase}
                </p>
              </div>
              <div className="vt-terre-bestiaire">
                <ul className="vt-terre-cartes" aria-label={`Les créatures de ${z.nom}`}>
                  {z.creatures.map((m, k) => (
                    <li key={m.nom} className="vt-bete vt-terre-entre" style={{ "--i": 3 + k } as React.CSSProperties}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={m.art} alt={m.nom} loading="lazy" decoding="async" />
                      <span className="vt-bete-nom">{m.nom}</span>
                    </li>
                  ))}
                </ul>
                <ul className="vt-terre-cartes vt-terre-boss" aria-label={`Les boss de ${z.nom}`}>
                  {z.boss.map((m, k) => (
                    <li key={m.nom} className="vt-bete is-boss vt-terre-entre" style={{ "--i": 7 + k } as React.CSSProperties}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={m.art} alt={m.nom} loading="lazy" decoding="async" />
                      <span className="vt-bete-nom">
                        <span className="vt-bete-rang">Boss</span>
                        {m.nom}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}

        <nav className="vt-terres-index" aria-label="Les huit terres">
          <ol>
            {terres.map((z, i) => (
              <li key={z.nom}>
                <button type="button" aria-current={i === actif ? "step" : undefined} onClick={() => allerA(i)}>
                  <span className="vt-terres-index-num">{ROMAINS[i]}</span>
                  <span className="vt-terres-index-nom">{z.nom}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <span className="vt-terres-jauge" aria-hidden style={{ "--k": (actif + 1) / terres.length } as React.CSSProperties} />
      </div>
    </div>
  );
}
