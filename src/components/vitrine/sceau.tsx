import { EMBLEME } from "@/lib/vitrine/recit";

/**
 * Le blason de Rakorn dans son sceau de runes, repris de l'écran de
 * connexion du jeu (`components/auth/embleme.tsx`).
 *
 * Il se forge à l'arrivée : le cercle se trace, les runes s'allument une à
 * une, les huit pointes de la rose sortent, le blason s'éveille dans un éclat
 * de braise. Puis il vit : l'anneau de runes tourne lentement, la couronne de
 * graduations à rebours, un trait de lumière fait le tour du cercle de loin
 * en loin, les pointes s'allument l'une après l'autre et trois braises
 * gravitent.
 *
 * Le jeu l'anime avec GSAP ; la vitrine n'en a pas, et tout passe ici en
 * animations CSS (`.vt-sceau` dans globals.css), sur `transform`, `opacity`
 * et `stroke-dashoffset`, sans JavaScript. Un élément ne porte jamais deux
 * animations du même attribut : l'arrivée et la vie sont sur deux groupes
 * emboîtés. Sous `prefers-reduced-motion`, le sceau se pose formé, immobile.
 */

/** Huit runes en traits, dans une boîte de 10 × 16, centrées sur leur pied. */
const RUNES = [
  "M5 0V16M5 3L9 6M5 8L9 11",
  "M2 0V16M2 0L8 5L2 10",
  "M5 0V16M1 4L9 12M9 4L1 12",
  "M2 0V16M8 0V16M2 6L8 10",
  "M5 0V16M5 4L9 0M5 4L1 0",
  "M1 0L9 16M9 0L1 16",
  "M3 0V16M3 2L8 6L3 10L8 14",
  "M5 0V16M5 6L1 2M5 6L9 2M5 12L1 16",
];

const RUNES_AUTOUR = 24;
const RAYON_RUNES = 79;
const CENTRE = 150;
const RAYON_CERCLE = 96;
const TOUR = 2 * Math.PI * RAYON_CERCLE;

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

export function Sceau() {
  return (
    <span className="vt-sceau" aria-hidden style={{ "--tour": TOUR } as React.CSSProperties}>
      <svg className="vt-sceau-svg" viewBox="0 0 300 300">
        <defs>
          <radialGradient id="sc-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffcf7a" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#e09a3a" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#e09a3a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sc-or" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff1c4" />
            <stop offset="50%" stopColor="#e2b964" />
            <stop offset="100%" stopColor="#9c6f24" />
          </linearGradient>
          <linearGradient id="sc-rayon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd98a" stopOpacity="0" />
            <stop offset="60%" stopColor="#ffd98a" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffd98a" stopOpacity="0" />
          </linearGradient>
          <filter id="sc-lueur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.4" result="flou" />
            <feMerge>
              <feMergeNode in="flou" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle className="sc-halo" cx={CENTRE} cy={CENTRE} r="150" fill="url(#sc-halo)" />

        {/* Les rayons de la rose : quatre longs, quatre courts, fixes. */}
        <g className="sc-rayons">
          {Array.from({ length: 8 }, (_, k) => {
            const long = k % 2 === 0;
            const h = long ? 148 : 112;
            return (
              <path
                key={k}
                d={`M${CENTRE - (long ? 3 : 2)} ${CENTRE} L${CENTRE} ${CENTRE - h} L${CENTRE + (long ? 3 : 2)} ${CENTRE} Z`}
                fill="url(#sc-rayon)"
                transform={`rotate(${k * 45} ${CENTRE} ${CENTRE})`}
              />
            );
          })}
        </g>

        {/* La couronne de graduations : elle arrive, puis tourne à rebours. */}
        <g className="sc-graduations">
          <g className="sc-graduations-tour">
            <circle
              cx={CENTRE}
              cy={CENTRE}
              r="104"
              fill="none"
              stroke="#e2b964"
              strokeOpacity="0.55"
              strokeWidth="5"
              strokeDasharray="1.2 9.7"
            />
            <circle cx={CENTRE} cy={CENTRE} r="109" fill="none" stroke="#e2b964" strokeOpacity="0.25" strokeWidth="0.8" />
          </g>
        </g>

        {/* Le cercle qui se trace, et le trait de lumière qui en fait le tour. */}
        <circle
          className="sc-cercle"
          cx={CENTRE}
          cy={CENTRE}
          r={RAYON_CERCLE}
          fill="none"
          stroke="url(#sc-or)"
          strokeWidth="1.6"
          strokeDasharray={TOUR}
          transform={`rotate(-90 ${CENTRE} ${CENTRE})`}
        />
        <circle
          className="sc-trait"
          cx={CENTRE}
          cy={CENTRE}
          r={RAYON_CERCLE}
          fill="none"
          stroke="#fff3cf"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray={`70 ${TOUR}`}
          filter="url(#sc-lueur)"
          transform={`rotate(-90 ${CENTRE} ${CENTRE})`}
        />
        <circle cx={CENTRE} cy={CENTRE} r="64" fill="none" stroke="#e2b964" strokeOpacity="0.35" strokeWidth="0.8" />

        {/* L'anneau de runes, qui s'allument une à une puis tournent. */}
        <g className="sc-anneau-runes">
          {Array.from({ length: RUNES_AUTOUR }, (_, k) => (
            <path
              key={k}
              className="sc-rune"
              style={i(k)}
              d={RUNES[k % RUNES.length]}
              fill="none"
              stroke="#e8c675"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform={`rotate(${(360 / RUNES_AUTOUR) * k} ${CENTRE} ${CENTRE}) translate(${CENTRE - 5} ${CENTRE - RAYON_RUNES - 8})`}
            />
          ))}
        </g>

        {/* Les huit pointes de la rose, et le feu qui court de l'une à l'autre. */}
        {Array.from({ length: 8 }, (_, k) => {
          const angle = (k * 45 * Math.PI) / 180;
          const x = CENTRE + Math.sin(angle) * 118;
          const y = CENTRE - Math.cos(angle) * 118;
          const t = k % 2 === 0 ? 6 : 4;
          return (
            <g key={k} className="sc-pointe" style={i(k)}>
              <rect x={x - t / 2} y={y - t / 2} width={t} height={t} fill="url(#sc-or)" transform={`rotate(45 ${x} ${y})`} />
              <rect
                className="sc-pointe-feu"
                style={i(k)}
                x={x - t / 2}
                y={y - t / 2}
                width={t}
                height={t}
                fill="#fff3cf"
                filter="url(#sc-lueur)"
                transform={`rotate(45 ${x} ${y})`}
              />
            </g>
          );
        })}

        {/* Trois braises en orbite, chacune à son rythme. */}
        {[
          [126, 2.4],
          [92, 1.8],
          [138, 1.5],
        ].map(([r, taille], k) => (
          <g key={k} transform={`rotate(${k * 120} ${CENTRE} ${CENTRE})`}>
            <g className={`sc-orbite${k % 2 ? " is-inverse" : ""}`} style={i(k)}>
              <g className="sc-braise-entree" style={i(k)}>
                <circle className="sc-braise" style={i(k)} cx={CENTRE} cy={CENTRE - r} r={taille} fill="#ffd38a" filter="url(#sc-lueur)" />
              </g>
            </g>
          </g>
        ))}

        <circle className="sc-eclat" cx={CENTRE} cy={CENTRE} r="70" fill="url(#sc-halo)" />
      </svg>

      <span className="vt-sceau-blason">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={EMBLEME} alt="" fetchPriority="high" />
      </span>
    </span>
  );
}
