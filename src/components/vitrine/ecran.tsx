/**
 * Un écran du jeu, posé dans le cadre d'une fenêtre.
 *
 * Le cadre reprend celui des fenêtres de Rakorn 2.0 — un filet ivoire à
 * 16 %, l'arrondi de dix pixels, l'ombre longue — et rien d'autre : la
 * capture est déjà une fenêtre, l'entourer davantage la ferait lire comme
 * une image d'image. Au téléphone, la prise tenue debout remplace celle du
 * bureau.
 *
 * `data-course` donne `--p` au cadre : il arrive incliné et se redresse à
 * mesure qu'on descend vers lui (voir `.vt-ecran` dans la feuille).
 */

export interface Capture {
  image: string;
  mobile: string;
  alt: string;
}

export function Prise({ capture, prioritaire = false }: { capture: Capture; prioritaire?: boolean }) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={capture.mobile} />
      <img
        src={capture.image}
        alt={capture.alt}
        loading={prioritaire ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

export function Ecran({ capture, className = "" }: { capture: Capture; className?: string }) {
  return (
    <div className={`vt-ecran-scene ${className}`} data-course>
      <figure className="vt-ecran">
        <Prise capture={capture} />
      </figure>
    </div>
  );
}
