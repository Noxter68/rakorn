import { Fragment } from "react";
import {
  BOUCLE,
  CAMPAGNE,
  CHIFFRES,
  CLOTURE,
  COMPAGNON,
  CONQUETE,
  CRYPTE,
  DISCORD,
  EMBLEME,
  ENSEMBLE,
  FORGE,
  HEROS,
  JOUEURS,
  LEGENDE,
  LICE,
  MARCHE,
  NOTE,
  OUVERTURE,
  PREMIERS_PAS,
  URL_DU_JEU,
  VOYAGE,
  part,
} from "@/lib/vitrine/recit";
import { Arbres } from "./arbres";
import { Ecran } from "./ecran";
import { EcranAOnglets } from "./ecran-a-onglets";
import { EnTete, rang } from "./en-tete";
import { IconeDiscord } from "./icone-discord";
import { Sceau } from "./sceau";
import { Terres } from "./terres";

/**
 * Les chapitres de la descente, dans l'ordre de la page.
 *
 * Chacun tient sur la même grammaire : un en-tête (numéro, niveau, titre en
 * deux temps, une phrase), **une** démonstration — trois étapes, trois
 * arbres, une galerie, une route —, puis l'écran du jeu qui le prouve. Plus
 * on descend, plus la démonstration prend de place et plus le décor peint
 * s'approche : l'ouverture est un paysage, la fin une faille.
 */

/* eslint-disable @next/next/no-img-element */

function Art({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return <img src={src} alt={alt} className={className} loading="lazy" decoding="async" />;
}

/* ── L'ouverture ────────────────────────────────────────────────────────── */

export function Ouverture() {
  return (
    <>
      <section className="vt-ouverture" id="haut">
        <div className="vt-ouverture-decor" aria-hidden>
          <img src={OUVERTURE.fond} alt="" className="vt-ouverture-peinture" data-parallaxe="0.35" fetchPriority="high" />
        </div>
        <div className="vt-ouverture-voile" aria-hidden />
        <div className="vt-ouverture-corps">
          <Sceau />
          <p className="vt-ouverture-surtitre">{OUVERTURE.surtitre}</p>
          <h1 className="vt-ouverture-titre">{OUVERTURE.titre}</h1>
          <p className="vt-ouverture-phrase">{OUVERTURE.phrase}</p>
          <p className="vt-ouverture-texte">{OUVERTURE.texte}</p>
          <div className="vt-ouverture-actions">
            <a href={URL_DU_JEU} className="vt-bouton">
              {OUVERTURE.action}
            </a>
            <a href="#premiers-pas" className="vt-bouton-fantome">
              {OUVERTURE.descendre}
            </a>
          </div>
          <a href="#joueurs" className="vt-ouverture-avis">
            <span className="vt-etoiles" aria-hidden>★★★★★</span>
            <span>
              <b>{NOTE}</b> sur 5, {JOUEURS.avis} avis · plus de <b>{JOUEURS.inscrits}</b> joueurs
            </span>
          </a>
        </div>
        <figure className="vt-ouverture-vitrine">
          <div className="vt-ouverture-ecran">
            <picture>
              <source media="(max-width: 767px)" srcSet={OUVERTURE.vitrine.mobile} />
              <img src={OUVERTURE.vitrine.image} alt={OUVERTURE.vitrine.alt} decoding="async" draggable={false} />
            </picture>
          </div>
        </figure>
      </section>
      <ul className="vt-chiffres" aria-label="Le monde en chiffres">
        {CHIFFRES.map((c) => (
          <li key={c.quoi}>
            <b>{c.valeur}</b> {c.quoi}
          </li>
        ))}
      </ul>
    </>
  );
}

/* ── I. Premiers pas ───────────────────────────────────────────────────── */

export function PremiersPas() {
  return (
    <section className="vt-chapitre" id="premiers-pas" data-chapitre>
      <EnTete {...PREMIERS_PAS} centre />
      <ul className="vt-depart">
        {PREMIERS_PAS.depart.map((d, i) => (
          <li key={d.quoi} data-apparait style={rang(i + 1)}>
            <b className="vt-depart-valeur">{d.valeur}</b>
            <span className="vt-depart-quoi">{d.quoi}</span>
            <span className="vt-depart-detail">{d.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── II. La boucle ─────────────────────────────────────────────────────── */

export function Boucle() {
  return (
    <section className="vt-chapitre" id="boucle" data-chapitre>
      <EnTete {...BOUCLE} centre />
      <div className="vt-cycle" data-course>
        <ol className="vt-cycle-etapes">
          {BOUCLE.etapes.map((e, i) => (
            <Fragment key={e.verbe}>
              {i > 0 && (
                <li className="vt-cycle-fleche" aria-hidden data-apparait style={rang(i * 2 - 1)}>
                  <i />
                  <i />
                  <i />
                </li>
              )}
              <li className="vt-cycle-etape" data-genre={i} data-apparait style={rang(i * 2)}>
                <div className="vt-cycle-socle">
                  <span className="vt-cycle-anneau" aria-hidden />
                  <span className="vt-cycle-halo" aria-hidden />
                  <Art src={e.art} alt={e.objet} />
                  <span className="vt-cycle-eclats" aria-hidden>
                    {[0, 1, 2, 3, 4].map((k) =>
                      i === 2 ? <img key={k} src={BOUCLE.or} alt="" /> : <i key={k} />,
                    )}
                  </span>
                </div>
                <span className="vt-cycle-num">0{i + 1}</span>
                <h3>{e.verbe}</h3>
                <p>{e.objet}</p>
              </li>
            </Fragment>
          ))}
        </ol>
        <svg className="vt-cycle-retour" viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden>
          <path className="vt-cycle-retour-fond" d="M 875 4 C 875 96, 125 96, 125 4" pathLength={1} />
          <path className="vt-cycle-retour-trace" d="M 875 4 C 875 96, 125 96, 125 4" pathLength={1} />
        </svg>
        <p className="vt-cycle-encore" data-apparait style={rang(6)}>
          L&apos;or rachète des outils, et la boucle repart.
        </p>
      </div>

      <div className="vt-metiers-bloc">
        <p className="vt-petit vt-metiers-titre" data-apparait>Dix métiers, deux offerts au départ</p>
        <ul className="vt-metiers" aria-label="Les dix métiers">
          {BOUCLE.metiers.map((m, i) => (
            <li key={m.nom} data-apparait style={rang(i)}>
              <span className="vt-metier-icone">
                <Art src={m.art} />
              </span>
              <span className="vt-metier-nom">{m.nom}</span>
            </li>
          ))}
        </ul>
      </div>
      <Ecran capture={BOUCLE.ecran} />
    </section>
  );
}

/* ── III. Le Marché ────────────────────────────────────────────────────── */

export function Marche() {
  const { commandes, renom } = MARCHE;
  const plusRare = Math.max(...renom.rarete.map((r) => r.valeur));
  return (
    <section className="vt-chapitre" id="marche" data-chapitre>
      <EnTete {...MARCHE} centre />
      <EcranAOnglets onglets={MARCHE.onglets} />

      <div className="vt-bloc">
        <h3 className="vt-bloc-titre" data-apparait>{commandes.titre}</h3>
        <p className="vt-bloc-texte" data-apparait style={rang(1)}>{commandes.texte}</p>
        <ol className="vt-etapes" data-course>
          {commandes.etapes.map((e, i) => (
            <li key={e.nom} className="vt-etape" data-apparait style={rang(i * 2 + 2)}>
              <span className="vt-etape-art">
                <span className="vt-cycle-halo" aria-hidden />
                <Art src={e.art} />
              </span>
              <span className="vt-etape-num">0{i + 1}</span>
              <h4>{e.nom}</h4>
              <p>{e.texte}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="vt-bloc vt-renom">
        <div>
          <h3 className="vt-bloc-titre" data-apparait>{renom.titre}</h3>
          <p className="vt-bloc-texte" data-apparait style={rang(1)}>{renom.texte}</p>
          <ul className="vt-renom-barres" data-course>
            {renom.rarete.map((r, i) => (
              <li
                key={r.nom}
                data-apparait
                style={{ ...rang(i + 2), "--lueur": r.teinte, "--part": Math.max(0.03, r.valeur / plusRare) } as React.CSSProperties}
              >
                <span>{r.nom}</span>
                <span className="vt-renom-jauge" aria-hidden />
                <b>+{r.valeur}</b>
              </li>
            ))}
          </ul>
          <p className="vt-legende" data-apparait>Le Renom d&apos;une commande livrée, selon la rareté de la pièce.</p>
        </div>
        <ol className="vt-renom-paliers">
          {renom.paliers.map((p, i) => (
            <li key={p.nom} data-apparait style={rang(i + 1)}>
              <span className="vt-renom-losange" aria-hidden />
              <span className="vt-renom-seuil">{p.seuil}</span>
              <b>{p.nom}</b>
              {p.note && <span className="vt-renom-note">{p.note}</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── IV. La Forge ──────────────────────────────────────────────────────── */

export function Forge() {
  return (
    <section className="vt-chapitre vt-chapitre-peint" id="forge" data-chapitre>
      <div className="vt-scene" aria-hidden>
        <img src={FORGE.fond} alt="" className="vt-scene-peinture" loading="lazy" decoding="async" data-parallaxe="0.18" />
        <span className="vt-scene-voile" />
      </div>
      <EnTete {...FORGE} centre />
      <ol className="vt-oeuvres">
        {FORGE.oeuvres.map((o, i) => (
          <li key={o.nom} className="vt-oeuvre" data-apparait style={{ ...rang(i + 1), "--lueur": o.teinte, "--rang": i } as React.CSSProperties}>
            <span className="vt-oeuvre-art">
              <Art src={FORGE.piece} />
            </span>
            <span className="vt-oeuvre-marque" aria-hidden>
              {Array.from({ length: o.fleurons }, (_, k) => (
                <svg key={k} viewBox="0 0 16 16">
                  <path
                    d="M8 0.5 L9.9 6.1 L15.5 8 L9.9 9.9 L8 15.5 L6.1 9.9 L0.5 8 L6.1 6.1 Z"
                    fill={o.evide ? "none" : "currentColor"}
                    stroke={o.evide ? "currentColor" : "none"}
                    strokeWidth={o.evide ? 1.2 : 0}
                    strokeLinejoin="round"
                  />
                </svg>
              ))}
            </span>
            <b>{o.nom}</b>
            <dl className="vt-oeuvre-chiffres">
              <div>
                <dt><Art src={FORGE.icones.force} alt="Force" /></dt>
                <dd>{o.force}</dd>
              </div>
              <div>
                <dt><Art src={FORGE.icones.duree} alt="Durabilité" /></dt>
                <dd>{o.duree}</dd>
              </div>
              <div>
                <dt><Art src={FORGE.icones.renom} alt="Renom" /></dt>
                <dd>{o.renom}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
      <ul className="vt-forge-gestes">
        {FORGE.gestes.map((g, i) => (
          <li key={g.nom} data-apparait style={rang(i)}>
            <span className="vt-forge-icone">
              <Art src={g.art} />
            </span>
            <h4>{g.nom}</h4>
            <p>{g.texte}</p>
          </li>
        ))}
      </ul>
      <Ecran capture={FORGE.ecran} />
    </section>
  );
}

/* ── V. Le héros ───────────────────────────────────────────────────────── */

export function Heros() {
  return (
    <section className="vt-chapitre" id="heros" data-chapitre>
      <EnTete {...HEROS} centre />
      <Arbres arbres={HEROS.arbres} autres={HEROS.autres} />

      <div className="vt-bloc">
        <h3 className="vt-bloc-titre" data-apparait>{HEROS.maitrises.titre}</h3>
        <p className="vt-bloc-texte" data-apparait style={rang(1)}>{HEROS.maitrises.texte}</p>
        <ul className="vt-armes">
          {HEROS.maitrises.familles.map((f, i) => (
            <li key={f.nom} data-apparait style={rang(i + 2)}>
              <span className="vt-arme-art">
                <Art src={f.art} />
              </span>
              <b>{f.nom}</b>
              <span>{f.bonus}</span>
            </li>
          ))}
        </ul>
        <p className="vt-legende" data-apparait>{HEROS.maitrises.note}</p>
      </div>
    </section>
  );
}

/* ── VI. La Campagne ──────────────────────────────────────────────────── */

export function Campagne() {
  return (
    <section className="vt-chapitre vt-chapitre-large" id="campagne" data-chapitre>
      <EnTete {...CAMPAGNE} centre />

      {/* Les huit terres, une à une, en fondus dans une scène fixe. */}
      <Terres terres={CAMPAGNE.zones} />

      <Ecran capture={CAMPAGNE.ecran} />

      <div className="vt-bloc vt-quetes">
        <h3 className="vt-titre vt-titre-moyen" data-apparait>
          {CAMPAGNE.quetes.titre} <em className="vt-or">{CAMPAGNE.quetes.accent}</em>
        </h3>
        <p className="vt-bloc-texte" data-apparait style={rang(1)}>{CAMPAGNE.quetes.texte}</p>
        <ul className="vt-depart vt-quetes-chiffres">
          {CAMPAGNE.quetes.chiffres.map((d, i) => (
            <li key={d.quoi} data-apparait style={rang(i + 2)}>
              <b className="vt-depart-valeur">{d.valeur}</b>
              <span className="vt-depart-quoi">{d.quoi}</span>
              <span className="vt-depart-detail">{d.detail}</span>
            </li>
          ))}
        </ul>
        <Ecran capture={CAMPAGNE.quetes.ecran} />
      </div>

      {/* La Crypte, en encart : un événement, pas un chapitre. */}
      <aside className="vt-evenement" data-apparait>
        <div>
          <p className="vt-evenement-surtitre">{CRYPTE.surtitre}</p>
          <h3 className="vt-evenement-titre">
            {CRYPTE.titre} <em className="vt-or">{CRYPTE.accent}</em>
          </h3>
          <p className="vt-evenement-texte">{CRYPTE.texte}</p>
        </div>
        <ul className="vt-evenement-dates" aria-label="Ouverture de la Crypte">
          {CRYPTE.rendezVous.map((r) => (
            <li key={r.jour}>
              <span>{r.jour}</span>
              <b>{r.heure}</b>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

/* ── VII. Le Compagnon ───────────────────────────────────────────────────── */

export function Compagnon() {
  return (
    <section className="vt-chapitre vt-chapitre-peint" id="compagnon" data-chapitre>
      <div className="vt-scene" aria-hidden>
        <img src={COMPAGNON.fond} alt="" className="vt-scene-peinture" loading="lazy" decoding="async" data-parallaxe="0.18" />
        <span className="vt-scene-voile" />
      </div>
      <div className="vt-compagnon-tete">
        <EnTete {...COMPAGNON} />
        <div className="vt-hulda" aria-hidden>
          <img src={COMPAGNON.hulda} alt="" loading="lazy" decoding="async" data-parallaxe="-0.08" />
        </div>
      </div>

      <div className="vt-figures-cadre">
        <ul className="vt-figures">
          {COMPAGNON.figures.map((f, i) => (
            <li
              key={f.nom}
              className="vt-figure"
              data-apparait
              style={{ ...rang(i), "--lueur": f.teinte } as React.CSSProperties}
            >
              <div className="vt-figure-art">
                <img src={f.art} alt={f.nom} loading="lazy" decoding="async" />
              </div>
              <span className="vt-figure-rarete">{f.rarete}</span>
              <span className="vt-figure-nom">{f.nom}</span>
            </li>
          ))}
        </ul>
        <p className="vt-legende" data-apparait>{COMPAGNON.galerie}</p>
      </div>

      <div className="vt-missions-bloc">
        <h3 className="vt-sous-titre" data-apparait>Ses missions</h3>
        <ol className="vt-missions">
          {COMPAGNON.missions.map((m, i) => (
            <li key={m.nom} className="vt-mission">
              <div className="vt-mission-art" data-apparait>
                <img src={m.art} alt="" loading="lazy" decoding="async" data-parallaxe="0.06" />
              </div>
              <div className="vt-mission-corps">
                <span className="vt-mission-num" data-apparait style={rang(1)}>
                  Mission {i + 1}
                </span>
                <h4 data-apparait style={rang(2)}>{m.nom}</h4>
                <p className="vt-mission-phrase" data-apparait style={rang(3)}>{m.phrase}</p>
                <span className="vt-petit" data-apparait style={rang(4)}>Ce qu&apos;il rapporte</span>
                <ul className="vt-mission-butin">
                  {m.rapporte.map((r, k) => (
                    <li key={r} data-apparait style={rang(5 + k)}>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div className="vt-duree" data-apparait data-course>
          <span className="vt-petit">La durée, de quinze minutes à douze heures</span>
          <ol className="vt-duree-crans">
            {COMPAGNON.durees.map((d, i) => (
              <li key={d} style={rang(i)}>
                <span className="vt-duree-losange" aria-hidden />
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="vt-legende" data-apparait>{COMPAGNON.traits}</p>
      </div>

      <EcranAOnglets onglets={COMPAGNON.onglets} />
    </section>
  );
}

/* ── VIII. Le Voyage ──────────────────────────────────────────────────── */

export function Voyage() {
  return (
    <section className="vt-chapitre vt-chapitre-peint" id="voyage" data-chapitre>
      <div className="vt-scene" aria-hidden>
        <img src={VOYAGE.fond} alt="" className="vt-scene-peinture" loading="lazy" decoding="async" data-parallaxe="0.18" />
        <span className="vt-scene-voile" />
      </div>
      <EnTete {...VOYAGE} centre />

      {/* La route : quatre relais sur un fil qui se trace, et la carriole qui
          avance avec la descente. */}
      <div className="vt-route" data-course>
        <div className="vt-route-fil" aria-hidden>
          <span className="vt-route-trace" />
          <img src={VOYAGE.caravane} alt="" className="vt-route-caravane" loading="lazy" decoding="async" />
        </div>
        <ol className="vt-relais">
          {VOYAGE.relais.map((r, i) => (
            <li key={r.nom} data-apparait style={rang(i)}>
              <div className="vt-relais-art">
                <Art src={r.art} />
              </div>
              <span className="vt-relais-num">Relais {i + 1}</span>
              <span className="vt-relais-nom">{r.nom}</span>
            </li>
          ))}
          <li className="is-ferme" data-apparait style={rang(4)}>
            <div className="vt-relais-art" />
            <span className="vt-relais-num">Livre I</span>
            <span className="vt-relais-nom">Et la suite du chemin…</span>
          </li>
        </ol>
      </div>

      <div className="vt-voyage-duo">
        <div className="vt-voyage-bloc">
          <h3 className="vt-sous-titre" data-apparait>Votre caravane</h3>
          <ul className="vt-caravanes">
            {VOYAGE.caravanes.map((c, i) => (
              <li key={c.nom} data-apparait style={rang(i)}>
                <Art src={c.art} />
                <b>{c.nom}</b>
                <span>{c.texte}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="vt-voyage-bloc">
          <h3 className="vt-sous-titre" data-apparait>La réputation de Rakorn</h3>
          <ol className="vt-paliers">
            {VOYAGE.paliers.map((p, i) => (
              <li key={p.nom} data-apparait style={rang(i)}>
                <Art src={p.art} />
                <span>{p.nom}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <EcranAOnglets onglets={VOYAGE.onglets} />
    </section>
  );
}

/* ── IX à XI. Les piliers ───────────────────────────────────────────── */

function Piliers({ piliers }: { piliers: readonly { art: string; nom: string; quand: string; texte: string }[] }) {
  return (
    <ul className="vt-piliers">
      {piliers.map((p, i) => (
        <li key={p.nom} className="vt-pilier" data-apparait style={rang(i + 1)}>
          <div className="vt-pilier-peinture" aria-hidden>
            <img src={p.art} alt="" loading="lazy" decoding="async" data-parallaxe="0.08" />
          </div>
          <div className="vt-pilier-corps">
            <span className="vt-petit">{p.quand}</span>
            <h3>{p.nom}</h3>
            <p>{p.texte}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Ensemble() {
  return (
    <section className="vt-chapitre" id="ensemble" data-chapitre>
      <EnTete {...ENSEMBLE} centre />
      <Piliers piliers={ENSEMBLE.piliers} />
      <div className="vt-bloc">
        <h3 className="vt-bloc-titre" data-apparait>{ENSEMBLE.combat.titre}</h3>
        <p className="vt-bloc-texte" data-apparait style={rang(1)}>{ENSEMBLE.combat.texte}</p>
      </div>
      <EcranAOnglets onglets={ENSEMBLE.combat.onglets} />
      <div className="vt-bloc">
        <h3 className="vt-bloc-titre" data-apparait>{ENSEMBLE.expeditions.titre}</h3>
        <p className="vt-bloc-texte" data-apparait style={rang(1)}>{ENSEMBLE.expeditions.texte}</p>
        <ol className="vt-expeditions">
          {ENSEMBLE.expeditions.liste.map((x, i) => (
            <li key={x.nom} className="vt-expedition" data-apparait style={rang(i + 2)}>
              <Art src={x.art} />
              <span className="vt-expedition-niveau">Niv. {x.niveau}</span>
              <b>{x.nom}</b>
            </li>
          ))}
        </ol>
      </div>
      <EcranAOnglets onglets={ENSEMBLE.onglets} />
    </section>
  );
}

/* ── X. La Lice ───────────────────────────────────────────────────────── */

/**
 * L'ascension : les huit écussons montent en escalier, de la Cendre au
 * Couronné, chacun dans sa lumière (`--teinte`), et grandissent à mesure.
 * Le fil d'or qui les relie se trace avec la descente (`data-course`).
 */
export function Lice() {
  return (
    <section className="vt-chapitre vt-chapitre-peint vt-chapitre-large vt-lice" id="lice" data-chapitre>
      <div className="vt-scene" aria-hidden>
        <img src={LICE.fond} alt="" className="vt-scene-peinture" loading="lazy" decoding="async" data-parallaxe="0.18" />
        <span className="vt-scene-voile" />
      </div>
      <EnTete {...LICE} centre />

      <div className="vt-ascension" data-course>
        <h3 className="vt-sous-titre" data-apparait>{LICE.ascension}</h3>
        <ol className="vt-ligues">
          {LICE.ligues.map((l, i) => (
            <li
              key={l.nom}
              className="vt-ligue"
              data-apparait
              data-couronne={i === LICE.ligues.length - 1 || undefined}
              style={{ "--i": i, "--teinte": l.teinte } as React.CSSProperties}
            >
              <span className="vt-ligue-ecusson">
                <span className="vt-ligue-lueur" aria-hidden />
                <Art src={l.art} />
              </span>
              <span className="vt-ligue-quoi">{l.quoi}</span>
              <b className="vt-ligue-nom">{l.nom}</b>
            </li>
          ))}
        </ol>
        <p className="vt-legende" data-apparait>{LICE.couronne}</p>
      </div>

      <ul className="vt-reperes">
        {LICE.reperes.map((r, i) => (
          <li key={r.quoi} className="vt-repere" data-apparait style={rang(i)}>
            <b className="vt-repere-valeur">{r.valeur}</b>
            <span className="vt-repere-quoi">{r.quoi}</span>
            <p>{r.texte}</p>
          </li>
        ))}
      </ul>

      <div className="vt-bloc">
        <h3 className="vt-bloc-titre" data-apparait>{LICE.duel.titre}</h3>
        <p className="vt-bloc-texte" data-apparait style={rang(1)}>{LICE.duel.texte}</p>
      </div>
      <EcranAOnglets onglets={LICE.onglets} />
    </section>
  );
}

export function Conquete() {
  return (
    <section className="vt-chapitre vt-chapitre-peint" id="conquete" data-chapitre>
      <div className="vt-scene" aria-hidden>
        <img src={CONQUETE.fond} alt="" className="vt-scene-peinture" loading="lazy" decoding="async" data-parallaxe="0.18" />
        <span className="vt-scene-voile" />
      </div>
      <EnTete {...CONQUETE} centre />

      <ol className="vt-gestes">
        {CONQUETE.gestes.map((g, i) => (
          <li key={g.nom} className="vt-geste" data-apparait style={rang(i + 1)}>
            <span className="vt-geste-banniere">
              <Art src={g.art} />
            </span>
            <span className="vt-geste-num">0{i + 1}</span>
            <h3>{g.nom}</h3>
            <p>{g.texte}</p>
          </li>
        ))}
      </ol>

      <div className="vt-conquete-duo">
        <div className="vt-conquete-bloc">
          <h3 className="vt-sous-titre" data-apparait>Fortifier</h3>
          <ol className="vt-fortifs" data-course>
            {CONQUETE.fortifications.map((f, i) => (
              <li key={f.nom} data-apparait style={rang(i + 1)}>
                <Art src={f.art} />
                <span>
                  <b>Palier {i + 1}</b> {f.nom}
                </span>
              </li>
            ))}
          </ol>
          <p className="vt-legende" data-apparait>{CONQUETE.fortifier}</p>
        </div>
        <div className="vt-conquete-bloc">
          <h3 className="vt-sous-titre" data-apparait>Ce qu&apos;une terre rapporte</h3>
          <ul className="vt-bonus">
            {CONQUETE.bonus.map((b, i) => (
              <li key={b.nom} data-apparait style={rang(i)}>
                <Art src={b.art} />
                <span>{b.nom}</span>
              </li>
            ))}
          </ul>
          <p className="vt-legende" data-apparait>{CONQUETE.bonusTexte}</p>
        </div>
      </div>

      <EcranAOnglets onglets={CONQUETE.onglets} />
    </section>
  );
}

export function Legende() {
  return (
    <section className="vt-chapitre vt-chapitre-peint vt-chapitre-abysse" id="legende" data-chapitre>
      <div className="vt-scene" aria-hidden>
        <img src={LEGENDE.fond} alt="" className="vt-scene-peinture" loading="lazy" decoding="async" data-parallaxe="0.18" />
        <span className="vt-scene-voile" />
      </div>
      <EnTete {...LEGENDE} centre />
      <Piliers piliers={LEGENDE.piliers} />
      <EcranAOnglets onglets={LEGENDE.onglets} />
    </section>
  );
}

/* ── Les joueurs et la clôture ─────────────────────────────────────────── */

export function Joueurs() {
  return (
    <section className="vt-joueurs" id="joueurs">
      <div className="vt-joueurs-note" data-apparait>
        <b>{NOTE}</b>
        <span className="vt-etoiles" aria-hidden>★★★★★</span>
        <span className="vt-petit">sur 5 · {JOUEURS.avis} avis</span>
      </div>
      <div className="vt-joueurs-corps">
        <h2 className="vt-titre" data-apparait style={rang(1)}>
          Plus de {JOUEURS.inscrits} joueurs. <em className="vt-or">{JOUEURS.titre}</em>
        </h2>
        <p className="vt-texte" data-apparait style={rang(2)}>
          Ce qu&apos;ils préfèrent, d&apos;après les {JOUEURS.sondage} réponses au sondage posé dans le jeu :
        </p>
        <ul className="vt-preferences" data-course>
          {JOUEURS.preferences.map((p, i) => (
            <li key={p.libelle} data-apparait style={{ ...rang(i + 2), "--part": part(p.effectif) / 100 } as React.CSSProperties}>
              <span>{p.libelle}</span>
              <b>{part(p.effectif)} %</b>
              <span className="vt-preference-jauge" aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Cloture() {
  return (
    <section className="vt-cloture">
      <div className="vt-scene" aria-hidden>
        <img src={CLOTURE.fond} alt="" className="vt-scene-peinture" loading="lazy" decoding="async" data-parallaxe="0.2" />
        <span className="vt-scene-voile" />
      </div>
      <div className="vt-cloture-corps">
        <img src={EMBLEME} alt="" width={64} height={64} data-apparait />
        <h2 className="vt-titre" data-apparait style={rang(1)}>
          {CLOTURE.titre} <em className="vt-or">{CLOTURE.accent}</em>
        </h2>
        <p className="vt-texte" data-apparait style={rang(2)}>{CLOTURE.texte}</p>
        <div className="vt-ouverture-actions" data-apparait style={rang(3)}>
          <a href={URL_DU_JEU} className="vt-bouton">{CLOTURE.action}</a>
          <a href={DISCORD.href} className="vt-bouton-fantome" target="_blank" rel="noopener noreferrer">
            <IconeDiscord className="vt-icone" /> Le Discord
          </a>
        </div>
      </div>
    </section>
  );
}
