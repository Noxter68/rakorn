/**
 * L'en-tête d'un chapitre : son numéro et le niveau où il commence, un titre
 * en deux temps — le second en or —, et une phrase. Les trois apparaissent
 * l'un après l'autre (`--i`).
 */
export function EnTete({
  chapitre,
  niveau,
  titre,
  accent,
  texte,
  centre = false,
}: {
  chapitre: string;
  niveau: string;
  titre: string;
  accent: string;
  texte: string;
  centre?: boolean;
}) {
  return (
    <header className={`vt-entete${centre ? " is-centre" : ""}`}>
      <p className="vt-surtitre" data-apparait style={{ "--i": 0 } as React.CSSProperties}>
        <span className="vt-surtitre-num">Chapitre {chapitre}</span>
        <span className="vt-losange" aria-hidden />
        <span>{niveau}</span>
      </p>
      <h2 className="vt-titre" data-apparait style={{ "--i": 1 } as React.CSSProperties}>
        {titre} <em className="vt-or">{accent}</em>
      </h2>
      <p className="vt-texte" data-apparait style={{ "--i": 2 } as React.CSSProperties}>
        {texte}
      </p>
    </header>
  );
}

/** Un délai d'apparition, en rang : `style={rang(2)}`. */
export const rang = (i: number) => ({ "--i": i }) as React.CSSProperties;
