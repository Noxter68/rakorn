/*
 * Les six pubs Meta de Rakorn, et où chaque élément se pose dans chaque format.
 *
 * Les textes reprennent ceux de la vitrine (`src/lib/vitrine/recit.ts`, relus
 * contre le jeu le 13 décembre 2026) ; les chiffres en sont tirés. Aucune
 * promesse qui n'y soit pas : ni « gratuit », ni date.
 *
 * Les positions sont en pixels sur une toile de 1440 px de large :
 * l (gauche), t (haut), w (largeur), r (rotation), z (plan).
 */

const JEU = "../../rpg-game/apps/web/public/game/";
const CAPTURES = "../public/captures/";

window.LOGO = JEU + "UI/icons/logo/rakorn-logo.avif";

window.FORMATS = {
  story: { largeur: 1440, hauteur: 2560, nom: "9:16 Stories et Reels" },
  feed: { largeur: 1440, hauteur: 1800, nom: "4:5 Fil" },
  carre: { largeur: 1440, hauteur: 1440, nom: "1:1 Carré" },
};

window.PUBS = {
  /* 1. La boucle et le Marché : ce qui rend Rakorn différent. */
  marche: {
    fond: JEU + "UI/pages/home/home-v1.avif",
    pos: { story: "72% 50%", feed: "68% 50%", carre: "70% 50%" },
    teinte: "226, 170, 80",
    kicker: "Récoltez · Forgez · Vendez",
    titre: "Ici, les prix",
    accent: "c'est vous.",
    phrase: "Le royaume où l'économie appartient aux joueurs. Ce que vous forgez, un autre héros le portera.",
    chiffres: [["10", "métiers"], ["1 059", "objets"], ["495", "recettes"]],
    scene: [
      { t: "tel", src: CAPTURES + "ouverture-marche-mobile.avif", z: 2,
        f: { story: { l: 760, t: 1140, w: 540, r: 7 }, feed: { l: 800, t: 170, w: 400, r: 7 }, carre: { l: 930, t: 150, w: 380, r: 7 } } },
      { t: "img", src: JEU + "ressources/mining/craft/casque-de-mineur.avif", lueur: true, glow: "226, 185, 100", z: 3,
        f: { story: { l: 60, t: 1230, w: 660, r: -8 }, feed: { l: 170, t: 230, w: 430, r: -8 }, carre: { l: 790, t: 880, w: 330, r: -8 } } },
      { t: "img", src: JEU + "ressources/mining/lingo/lingo-de-fer.avif", lueur: true, glow: "226, 185, 100", z: 3,
        f: { story: { l: 260, t: 1760, w: 440, r: 8 }, feed: { l: 420, t: 560, w: 270, r: 8 } } },
      { t: "img", src: JEU + "economy/monnaie-or.avif", lueur: true, glow: "246, 210, 120", z: 4,
        f: { story: { l: 610, t: 1120, w: 190, r: -14 }, feed: { l: 640, t: 160, w: 140, r: -14 }, carre: { l: 1220, t: 110, w: 130, r: -14 } } },
    ],
  },

  /* 2. La Campagne et ses boss. */
  campagne: {
    fond: JEU + "map/trone-sous-la-montagne/trone-sous-la-montagne.avif",
    pos: { story: "50% 50%", feed: "50% 50%", carre: "60% 50%" },
    teinte: "200, 90, 50",
    kicker: "La Campagne · niveaux 1 à 60",
    titre: "Huit terres.",
    accent: "120 créatures.",
    phrase: "Des brigands de Kroff jusqu'au Roi sous la Montagne.",
    chiffres: [["8", "terres"], ["120", "créatures"], ["60", "niveaux"]],
    scene: [
      { t: "carte", src: JEU + "map/sylve-de-rouvre/11-15/rouvre-ancien.avif", nom: "Rouvre l'Ancien", sous: "Sylve de Rouvre", glow: "90, 200, 120", z: 1,
        f: { story: { l: -80, t: 1320, w: 580, r: -10 }, feed: { l: 40, t: 230, w: 420, r: -10 }, carre: { l: 790, t: 430, w: 300, r: -10 } } },
      { t: "carte", src: JEU + "map/village-des-apprentis/11-15/malachar-ombre.avif", nom: "Malachar l'Ombre", sous: "Village des Apprentis", glow: "150, 90, 240", z: 1,
        f: { story: { l: 940, t: 1320, w: 580, r: 10 }, feed: { l: 980, t: 230, w: 420, r: 10 }, carre: { l: 1170, t: 430, w: 300, r: 10 } } },
      { t: "carte", src: JEU + "map/profondeurs-de-sombrefer/11-15/sombrefer-la-fournaise.avif", nom: "Sombrefer, la fournaise", sous: "Profondeurs de Sombrefer", glow: "250, 120, 40", z: 2,
        f: { story: { l: 320, t: 1140, w: 800, r: 0 }, feed: { l: 450, t: 140, w: 540, r: 0 }, carre: { l: 920, t: 200, w: 440, r: 0 } } },
    ],
  },

  /* 3. Le Compagnon. */
  compagnon: {
    fond: JEU + "compagnons/relais-des-errants-v1.avif",
    pos: { story: "38% 50%", feed: "40% 50%", carre: "45% 50%" },
    teinte: "176, 96, 236",
    teinteY: "40%",
    kicker: "Le Compagnon · dès le niveau 18",
    titre: "Quelqu'un marche",
    accent: "à vos côtés.",
    phrase: "Le premier est offert. Il a ses pièces, ses traits, et part en mission sans vous.",
    chiffres: [["30", "compagnons"], ["5", "raretés"]],
    scene: [
      { t: "img", src: JEU + "compagnons/spectre-couronne-v1.avif", lueur: true, glow: "244, 156, 52", z: 1,
        f: { story: { l: -200, t: 1240, w: 860 }, feed: { l: 20, t: 190, w: 560 }, carre: { l: 760, t: 250, w: 440 } } },
      { t: "img", src: JEU + "compagnons/revenant-v1.avif", lueur: true, glow: "84, 150, 245", z: 1,
        f: { story: { l: 780, t: 1260, w: 840 }, feed: { l: 870, t: 200, w: 560 }, carre: { l: 1090, t: 270, w: 400 } } },
      { t: "img", src: JEU + "compagnons/paladine-de-l-aube-v1.avif", lueur: true, glow: "246, 210, 120", z: 2,
        f: { story: { l: 190, t: 1070, w: 1060 }, feed: { l: 390, t: 90, w: 660 }, carre: { l: 860, t: 80, w: 560 } } },
    ],
  },

  /* 4. Le Voyage. */
  voyage: {
    fond: JEU + "route/fonds/route-au-crepuscule.avif",
    pos: { story: "58% 50%", feed: "55% 50%", carre: "62% 50%" },
    teinte: "220, 80, 90",
    teinteY: "30%",
    kicker: "Nouveau · Le Voyage",
    titre: "Prenez",
    accent: "la route.",
    phrase: "Une caravane, des relais, des choix. Elle roule pendant que vous jouez.",
    chiffres: [["4", "relais"], ["6", "paliers de réputation"]],
    scene: [
      { t: "tel", src: CAPTURES + "jeu-voyage-mobile.avif", z: 1,
        f: { story: { l: 860, t: 1100, w: 500, r: 6 }, feed: { l: 930, t: 150, w: 360, r: 6 }, carre: { l: 1040, t: 110, w: 320, r: 6 } } },
      { t: "img", src: JEU + "route/caravanes/caravane-royale.avif", ombre: true, z: 2,
        f: { story: { l: -60, t: 1360, w: 1460 }, feed: { l: 60, t: 300, w: 920 }, carre: { l: 740, t: 600, w: 680 } } },
    ],
  },

  /* 5. La Conquête. */
  conquete: {
    fond: JEU + "conquete/carte-royaume.avif",
    pos: { story: "45% 50%", feed: "50% 50%", carre: "55% 50%" },
    teinte: "200, 60, 60",
    kicker: "La Conquête · en guilde",
    titre: "112 terres.",
    accent: "Prenez-les.",
    phrase: "Battez leur garde, tenez-les face aux autres maisons du royaume.",
    chiffres: [["112", "terres"], ["8", "régions"]],
    scene: [
      { t: "img", src: JEU + "conquete/icones/guerre/sentinelle-v1.avif", ombre: true, z: 1,
        f: { story: { l: 40, t: 1100, w: 300, r: -3 }, feed: { l: 80, t: 40, w: 250, r: -3 }, carre: { l: 780, t: 40, w: 220, r: -3 } } },
      { t: "img", src: JEU + "conquete/icones/guerre/ordre-v1.avif", ombre: true, z: 1,
        f: { story: { l: 1100, t: 1100, w: 300, r: 3 }, feed: { l: 1110, t: 40, w: 250, r: 3 }, carre: { l: 1200, t: 40, w: 220, r: 3 } } },
      { t: "img", src: JEU + "conquete/fortification/palissade-v1.avif", lueur: true, glow: "226, 185, 100", z: 2,
        f: { story: { l: -80, t: 1580, w: 680 }, feed: { l: 50, t: 330, w: 460 }, carre: { l: 790, t: 640, w: 340 } } },
      { t: "img", src: JEU + "conquete/fortification/tour-v1.avif", lueur: true, glow: "226, 185, 100", z: 2,
        f: { story: { l: 900, t: 1320, w: 640 }, feed: { l: 930, t: 250, w: 480 }, carre: { l: 1130, t: 420, w: 330 } } },
      { t: "img", src: JEU + "conquete/fortification/garnison-v1.avif", lueur: true, glow: "226, 120, 80", z: 3,
        f: { story: { l: 170, t: 1310, w: 1100 }, feed: { l: 380, t: 190, w: 680 }, carre: { l: 840, t: 360, w: 600 } } },
    ],
  },

  /* 6. La fin de jeu : la Faille sous le Trône. */
  faille: {
    fond: JEU + "faille/fonds/le-trone-brise.avif",
    pos: { story: "50% 50%", feed: "50% 50%", carre: "58% 50%" },
    teinte: "70, 170, 190",
    teinteY: "35%",
    kicker: "Fin de jeu · raid niveau 60",
    titre: "Et tout en bas,",
    accent: "la légende.",
    phrase: "La Faille sous le Trône : trois ailes, six boss, un ensemble mythique.",
    chiffres: [["3", "ailes"], ["6", "boss"], ["7", "élites"]],
    scene: [
      { t: "img", src: JEU + "faille/boss/transparent/l-archonte-de-cendre.avif", lueur: true, sombre: true, glow: "240, 110, 40", z: 1,
        f: { story: { l: 800, t: 1180, w: 760 }, feed: { l: 930, t: 120, w: 480 }, carre: { l: 1120, t: 170, w: 380 } } },
      { t: "img", src: JEU + "faille/boss/transparent/vaeldor.avif", lueur: true, glow: "90, 200, 210", z: 2,
        f: { story: { l: -120, t: 1080, w: 1200 }, feed: { l: 120, t: 110, w: 780 }, carre: { l: 760, t: 60, w: 600 } } },
    ],
  },
};

/*
 * Les six pubs « gameplay » : le vrai jeu en grand, pour un test A/B contre
 * les pubs peintes. La capture de bureau est recadrée sur sa plus belle zone
 * (ratio, pos, zoom). Pas de téléphone devant : la capture seule, en grand.
 */
const fen = (src, f, z = 1) => ({ t: "fen", src: CAPTURES + src, z, f });

Object.assign(window.PUBS, {
  "gameplay-marche": {
    fond: JEU + "UI/pages/home/home-v1.avif",
    mise: "affiche",
    pos: { story: "72% 50%", feed: "68% 50%", carre: "70% 50%" },
    teinte: "226, 170, 80",
    kicker: "Le Marché · entre joueurs",
    titre: "Achetez. Vendez.",
    accent: "Fixez vos prix.",
    phrase: "Vendez à d'autres héros, passez commande à l'artisan qui sait faire. Le cours suit ce que le royaume récolte.",
    chiffres: [["1 059", "objets"], ["10", "métiers"]],
    scene: [
      fen("marche-acheter.avif", {
        story: { l: 60, t: 1170, w: 1320, ratio: "16/10", pos: "20% 0%" },
        feed: { l: 70, t: 160, w: 1300 },
        carre: { l: 70, t: 150, w: 1300 } }),
    ],
  },

  "gameplay-metiers": {
    fond: JEU + "profession/forge-work.avif",
    mise: "affiche",
    pos: { story: "60% 50%", feed: "60% 50%", carre: "60% 50%" },
    teinte: "240, 130, 50",
    kicker: "Dix métiers · 495 recettes",
    titre: "Forgez pour",
    accent: "tout le royaume.",
    phrase: "De la mine à l'enchantement. À l'établi, votre maîtrise décide de la qualité de ce qui sort.",
    chiffres: [["10", "métiers"], ["495", "recettes"], ["4", "qualités"]],
    scene: [
      fen("jeu-metiers.avif", {
        story: { l: 60, t: 1170, w: 1320, ratio: "16/10", pos: "30% 0%" },
        feed: { l: 70, t: 160, w: 1300 },
        carre: { l: 70, t: 150, w: 1300 } }),
    ],
  },

  "gameplay-conquete": {
    fond: JEU + "conquete/carte-royaume.avif",
    mise: "affiche",
    pos: { story: "45% 50%", feed: "50% 50%", carre: "55% 50%" },
    teinte: "200, 60, 60",
    kicker: "La Conquête · en guilde",
    titre: "112 terres.",
    accent: "Prenez-les.",
    phrase: "Sur la carte du royaume, votre maison prend des terres, les fortifie et les garde face aux autres.",
    chiffres: [["112", "terres"], ["8", "régions"]],
    scene: [
      fen("conquete-royaume.avif", {
        story: { l: 40, t: 1150, w: 1360, ratio: "16/10", pos: "25% 0%" },
        feed: { l: 50, t: 150, w: 1120 },
        carre: { l: 60, t: 140, w: 1080 } }),
      fen("jeu-guilde-conquete.avif", {
        story: { l: 260, t: 1560, w: 1120, r: -3 },
        feed: { l: 500, t: 500, w: 880, r: -3 },
        carre: { l: 540, t: 420, w: 840, r: -3 } }, 2),
    ],
  },

  "gameplay-faille": {
    fond: JEU + "faille/fonds/le-fond-de-la-faille.avif",
    mise: "affiche",
    pos: { story: "50% 50%", feed: "50% 50%", carre: "55% 50%" },
    teinte: "70, 170, 190",
    kicker: "Raid · niveau 60",
    titre: "La Faille",
    accent: "sous le Trône.",
    phrase: "Trois ailes, six boss, sept élites. Un rempart, un soutien, des faucheurs : chacun tient son rôle.",
    chiffres: [["3", "ailes"], ["6", "boss"], ["7", "élites"]],
    scene: [
      fen("jeu-faille.avif", {
        story: { l: 60, t: 1170, w: 1320, ratio: "16/10", pos: "50% 0%" },
        feed: { l: 70, t: 160, w: 1300 },
        carre: { l: 70, t: 150, w: 1300 } }),
    ],
  },

  "gameplay-crypte": {
    fond: JEU + "crypte/scenes/trone-des-morts.avif",
    mise: "affiche",
    pos: { story: "50% 50%", feed: "50% 50%", carre: "55% 50%" },
    teinte: "70, 200, 110",
    kicker: "Mercredi et samedi, 18 h",
    titre: "La Crypte",
    accent: "de la Veillée.",
    phrase: "Cinq paliers, quatre créatures puis un boss à chacun, jusqu'au Roi de la Veillée.",
    chiffres: [["5", "paliers"], ["5", "boss"], ["2", "soirs par semaine"]],
    scene: [
      fen("jeu-crypte.avif", {
        story: { l: 60, t: 1170, w: 1320, ratio: "16/10", pos: "22% 0%" },
        feed: { l: 70, t: 160, w: 1300 },
        carre: { l: 70, t: 150, w: 1300 } }),
    ],
  },

  "gameplay-heros": {
    fond: JEU + "personnage/fiche-personnage.avif",
    mise: "affiche",
    pos: { story: "50% 50%", feed: "50% 50%", carre: "50% 50%" },
    teinte: "120, 200, 140",
    kicker: "Votre héros · niveaux 1 à 60",
    titre: "Équipez",
    accent: "votre héros.",
    phrase: "Casque, plastron, armes et bijoux : chaque pièce change vos statistiques, et ce que vous pouvez affronter.",
    chiffres: [["1 059", "objets"], ["7", "familles d'armes"], ["60", "niveaux"]],
    scene: [
      fen("jeu-equipement.avif", {
        story: { l: 60, t: 1170, w: 1320, ratio: "16/10", pos: "20% 0%" },
        feed: { l: 70, t: 160, w: 1300 },
        carre: { l: 70, t: 150, w: 1300 } }),
    ],
  },
});
