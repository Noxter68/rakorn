import { DISCORD, EMBLEME, JALONS, NAVIGATION, URL_DU_JEU } from "@/lib/vitrine/recit";
import { IconeDiscord } from "./icone-discord";
import { GererCookies } from "@/components/pixel-meta";

/**
 * Ce qui encadre le récit : la barre du haut, le rail de la descente et le
 * pied de page.
 */

/**
 * La barre du haut. Transparente sur l'ouverture, elle prend le verre bleu
 * des fenêtres dès qu'on descend (`data-defile` sur la racine).
 */
export function Barre() {
  return (
    <nav className="vt-barre" aria-label="Navigation principale">
      <a href="#" className="vt-marque" aria-label="Rakorn, retour en haut">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={EMBLEME} alt="" width={30} height={30} />
        <span>Rakorn</span>
      </a>
      <ul className="vt-barre-liens">
        {NAVIGATION.map((n) => (
          <li key={n.href}>
            <a href={n.href}>{n.libelle}</a>
          </li>
        ))}
      </ul>
      <div className="vt-barre-actions">
        <a href={DISCORD.href} className="vt-barre-discord" target="_blank" rel="noopener noreferrer" aria-label={DISCORD.titre} title={DISCORD.titre}>
          <IconeDiscord className="vt-icone" />
        </a>
        <a href={URL_DU_JEU} className="vt-bouton vt-bouton-petit">
          Jouer
        </a>
      </div>
    </nav>
  );
}

/**
 * Le rail de la descente : un fil vertical à gauche, qui se remplit d'or à
 * mesure qu'on descend (`--descente`), et un losange par chapitre. Le
 * chapitre où l'on se tient dit son nom ; les autres ne disent que leur
 * niveau. Il n'existe qu'aux écrans assez larges pour lui laisser sa marge.
 */
export function Rail() {
  return (
    <aside className="vt-rail" aria-label="La descente, chapitre par chapitre">
      <span className="vt-rail-fil" aria-hidden>
        <span className="vt-rail-rempli" />
      </span>
      <ol>
        {JALONS.map((j) => (
          <li key={j.id} data-jalon data-etat="a-venir">
            <a href={`#${j.id}`}>
              <span className="vt-rail-losange" aria-hidden />
              <span className="vt-rail-niveau">{j.niveau}</span>
              <span className="vt-rail-nom">{j.nom}</span>
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export function Pied() {
  return (
    <footer className="vt-pied">
      <div className="vt-pied-marque">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={EMBLEME} alt="" width={28} height={28} />
        <span>Rakorn</span>
      </div>
      <ul className="vt-pied-liens">
        {JALONS.map((j) => (
          <li key={j.id}>
            <a href={`#${j.id}`}>{j.nom}</a>
          </li>
        ))}
      </ul>
      <a href={DISCORD.href} className="vt-pied-discord" target="_blank" rel="noopener noreferrer">
        <IconeDiscord className="vt-icone" />
        Discord
      </a>
      <p className="vt-pied-mention">
        © {new Date().getFullYear()} Rakorn · Jeu de rôle en ligne, sur navigateur.
        <GererCookies />
      </p>
    </footer>
  );
}
