"use client";

import { useState } from "react";
import type { Capture } from "./ecran";
import { EcranAOnglets } from "./ecran-a-onglets";
import { rang } from "./en-tete";

type Arbre = Capture & { art: string; nom: string; tronc: string; voies: string };

/**
 * Les trois arbres de talents, en cartes qu'on choisit, et l'écran du jeu
 * dessous. Une carte et l'onglet du même nom désignent la même prise : on
 * choisit l'arbre par l'une ou par l'autre, et l'écran montre cet arbre
 * déplié. Les deux derniers onglets (Ordre de bataille, Équipement) n'ont
 * pas de carte.
 */
export function Arbres({ arbres, autres }: { arbres: readonly Arbre[]; autres: readonly (Capture & { libelle: string })[] }) {
  const [choisi, setChoisi] = useState(0);
  const onglets = [...arbres.map((a) => ({ libelle: a.nom, image: a.image, mobile: a.mobile, alt: a.alt })), ...autres];

  return (
    <>
      <div className="vt-arbres" role="group" aria-label="Les trois arbres de talents">
        {arbres.map((a, i) => (
          <button
            key={a.nom}
            type="button"
            className="vt-arbre"
            aria-pressed={choisi === i}
            onClick={() => setChoisi(i)}
            data-apparait
            style={rang(i + 1)}
          >
            <span className="vt-arbre-peinture" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.art} alt="" loading="lazy" decoding="async" data-parallaxe={String(0.06 + i * 0.03)} />
            </span>
            <span className="vt-arbre-corps">
              <span className="vt-petit">{a.tronc}</span>
              <span className="vt-arbre-nom">{a.nom}</span>
              <span className="vt-arbre-voies">{a.voies}</span>
              <span className="vt-arbre-voir">Voir l&apos;arbre</span>
            </span>
          </button>
        ))}
      </div>
      <EcranAOnglets onglets={onglets} choisi={choisi} onChoisir={setChoisi} />
    </>
  );
}
