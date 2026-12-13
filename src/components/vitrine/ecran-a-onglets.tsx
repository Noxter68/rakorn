"use client";

import { useId, useState } from "react";
import { Prise, type Capture } from "./ecran";

/**
 * Plusieurs écrans d'un même chapitre, derrière une rangée d'onglets.
 *
 * Les onglets sont ceux du Codex et du Voyage : un mot en Cinzel, ivoire
 * éteint au repos, or quand il est choisi, et un filet d'or qui s'efface à
 * ses deux bouts. Toutes les captures sont montées d'emblée et se relaient
 * en fondu : changer d'onglet ne fait rien attendre au réseau.
 */
export function EcranAOnglets({
  onglets,
  choisi: impose,
  onChoisir,
}: {
  onglets: readonly (Capture & { libelle: string })[];
  /** L'onglet choisi, quand un voisin le choisit aussi (les cartes des arbres). */
  choisi?: number;
  onChoisir?: (i: number) => void;
}) {
  const [propre, setPropre] = useState(0);
  const choisi = impose ?? propre;
  const setChoisi = onChoisir ?? setPropre;
  const id = useId();

  return (
    <div className="vt-ecran-scene" data-course>
      <div className="vt-onglets" role="tablist" aria-label="Écrans du jeu">
        {onglets.map((o, i) => (
          <button
            key={o.libelle}
            type="button"
            role="tab"
            id={`${id}-o${i}`}
            aria-selected={choisi === i}
            aria-controls={`${id}-p${i}`}
            className="vt-onglet"
            onClick={() => setChoisi(i)}
          >
            {o.libelle}
          </button>
        ))}
      </div>
      <figure className="vt-ecran vt-ecran-pile">
        {onglets.map((o, i) => (
          <div
            key={o.libelle}
            id={`${id}-p${i}`}
            role="tabpanel"
            aria-labelledby={`${id}-o${i}`}
            aria-hidden={choisi !== i}
            className={`vt-ecran-couche${choisi === i ? " est-choisi" : ""}`}
          >
            <Prise capture={o} />
          </div>
        ))}
      </figure>
    </div>
  );
}
