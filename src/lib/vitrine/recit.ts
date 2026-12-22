/**
 * Le récit de la vitrine.
 *
 * La page ne présente plus des systèmes côte à côte : elle **descend**. On
 * commence avec ce qu'un héros a en main à la première minute (un visage,
 * deux métiers, mille pièces d'or) et chaque chapitre va un cran plus loin
 * dans le jeu, jusqu'au niveau 60. Le rail de gauche dit où l'on en est de la
 * descente, en niveaux du jeu.
 *
 * Tout ce qui s'écrit ici vient du jeu (décembre 2026) : les chiffres de
 * `packages/shared`, les noms des fenêtres, les figures peintes. Les
 * quantités d'objets, de hauts faits et de titres ont été relevées le
 * 13 décembre 2026, celle des recettes le 25 novembre 2026. Ce qui est
 * encore marqué « proposition » dans le jeu (les chiffres du compagnon et de
 * ses missions) ne s'écrit pas en clair :
 * on dit ce qu'une mission rapporte, pas combien.
 *
 * La règle d'écriture : peu de texte, et aucun tiret dans une phrase. Une
 * virgule fait le même travail sans casser la lecture.
 *
 * Un chemin d'image s'écrit en entier, dans une seule chaîne : c'est ce que
 * `scripts/sync-assets.mjs` relève pour copier les illustrations. Un décor
 * plein cadre porte la clef `fond:` et part à 1 920 pixels.
 */

/**
 * Où mènent les boutons : l'inscription du jeu. La bêta est ouverte depuis le
 * 24 octobre 2026 ; la fenêtre d'inscription à la liste d'attente est partie
 * avec l'ancienne vitrine, et `/api/beta` reste pour les liens déjà envoyés.
 */
export const URL_DU_JEU = "https://play.rakorn.fr/register";

export const DISCORD = {
  href: "https://discord.gg/kGN4ChMKgC",
  titre: "Rejoindre le serveur Discord",
};

/** L'emblème seul : les planches gravées du dépôt portent encore « Valoria ». */
export const EMBLEME = "/game/UI/icons/logo/rakorn-logo.avif";

/** Une capture du jeu, en bureau et tenue debout au téléphone. */
export interface Capture {
  image: string;
  mobile: string;
  alt: string;
}

/**
 * Une capture qui n'existe qu'au bureau (un onglet que le téléphone range
 * dans un menu) : le téléphone montre la même, réduite.
 */
const bureau = (image: string, alt: string): Capture => ({ image, mobile: image, alt });

/* ── Les paliers de la descente ─────────────────────────────────────────── */

/**
 * Les jalons du rail, dans l'ordre de la page. `id` est l'ancre du chapitre
 * qui l'ouvre ; `niveau` ce que le rail écrit à côté de son losange.
 */
export const JALONS = [
  { id: "premiers-pas", niveau: "Niv. 1", nom: "Premiers pas" },
  { id: "boucle", niveau: "Niv. 1", nom: "La boucle" },
  { id: "marche", niveau: "Niv. 1", nom: "Le Marché" },
  { id: "forge", niveau: "Niv. 1", nom: "La Forge" },
  { id: "heros", niveau: "1 → 60", nom: "Votre héros" },
  { id: "campagne", niveau: "1 → 60", nom: "La Campagne" },
  { id: "compagnon", niveau: "Niv. 18", nom: "Le Compagnon" },
  { id: "voyage", niveau: "Nouveau", nom: "Le Voyage" },
  { id: "ensemble", niveau: "Niv. 20", nom: "Ensemble" },
  { id: "lice", niveau: "Saison 1", nom: "La Lice" },
  { id: "conquete", niveau: "Guilde", nom: "La Conquête" },
  { id: "legende", niveau: "Niv. 60", nom: "La légende" },
] as const;

/** Les ancres de la barre du haut : quatre, pas dix. */
export const NAVIGATION = [
  { href: "#premiers-pas", libelle: "Le jeu" },
  { href: "#compagnon", libelle: "Compagnon" },
  { href: "#voyage", libelle: "Voyage" },
  { href: "#conquete", libelle: "Conquête" },
  { href: "#legende", libelle: "Fin de jeu" },
];

/* ── Les joueurs ───────────────────────────────────────────────────────── */

/**
 * Ceux qui jouent déjà : la note et les avis du jeu (13 décembre 2026), et
 * les préférences du premier sondage `avis-2026-11` (56 réponses, 25 novembre
 * 2026). Des effectifs, pas des pourcentages : la page les calcule sur les
 * réponses de ce sondage-là, et le dit.
 */
export const JOUEURS = {
  inscrits: 350,
  avis: 126,
  note: 4.3,
  titre: "Ils y sont déjà.",
  sondage: 56,
  preferences: [
    { libelle: "Récolte et artisanat", effectif: 50 },
    { libelle: "Campagne et combats", effectif: 31 },
    { libelle: "Le Marché", effectif: 22 },
    { libelle: "Guilde et expéditions", effectif: 19 },
    { libelle: "La Conquête", effectif: 12 },
  ],
};

export const NOTE = JOUEURS.note.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const part = (effectif: number) => Math.round((effectif / JOUEURS.sondage) * 100);

/* ── L'ouverture ────────────────────────────────────────────────────────── */

export const OUVERTURE = {
  /* La nuit bleue de la fiche du personnage, celle des fenêtres du jeu. */
  fond: "/game/UI/pages/personnage/background-fiche-personnage.avif",
  surtitre: "Jeu de rôle en ligne · navigateur, ordinateur et mobile",
  titre: "Rakorn",
  phrase: "Le royaume où l'économie appartient aux joueurs.",
  texte:
    "Récoltez, forgez, vendez. Puis descendez : un compagnon, une caravane, une guilde, et des profondeurs qui attendent les héros de niveau 60.",
  action: "Entrer dans Rakorn",
  descendre: "Commencer la descente",
  /** Le Marché sous le titre, coupé par le bas de l'écran. */
  vitrine: {
    image: "/captures/ouverture-marche.avif",
    mobile: "/captures/ouverture-marche-mobile.avif",
    alt: "Le Marché de Rakorn : les offres du comptoir et des joueurs, le cours de la semaine.",
  },
};

/** Les chiffres du monde, en une ligne au pied de l'ouverture. */
export const CHIFFRES = [
  { valeur: "10", quoi: "métiers" },
  { valeur: "1 059", quoi: "objets" },
  { valeur: "495", quoi: "recettes" },
  { valeur: "120", quoi: "créatures" },
  { valeur: "30", quoi: "compagnons" },
  { valeur: "112", quoi: "territoires" },
  { valeur: "1 644", quoi: "hauts faits" },
  { valeur: "38", quoi: "titres" },
];

/* ── I. Premiers pas ───────────────────────────────────────────────────── */

export const PREMIERS_PAS = {
  chapitre: "I",
  niveau: "Niveau 1",
  titre: "Vous arrivez",
  accent: "avec presque rien.",
  texte: "Un visage, deux métiers, une bourse légère. Tout le reste, il faudra le récolter, le fabriquer ou l'acheter.",
  depart: [
    { valeur: "18", quoi: "visages", detail: "neuf peuples, homme ou femme" },
    { valeur: "2", quoi: "métiers offerts", detail: "parmi dix, un troisième plus tard" },
    { valeur: "1 000", quoi: "pièces d'or", detail: "pour vos premiers achats" },
  ],
};

/* ── II. La boucle ─────────────────────────────────────────────────────── */

export const BOUCLE = {
  chapitre: "II",
  niveau: "Niveau 1",
  titre: "Récoltez. Fabriquez.",
  accent: "Vendez.",
  texte: "Toute l'économie tient dans ces trois gestes. Ce que vous forgez, c'est un autre joueur qui le portera.",
  etapes: [
    { art: "/game/ressources/mining/veins/filon-de-fer.avif", verbe: "Récoltez", objet: "Filon de fer" },
    { art: "/game/ressources/mining/lingo/lingo-de-fer.avif", verbe: "Fabriquez", objet: "Lingot de fer" },
    { art: "/game/ressources/mining/craft/casque-de-mineur.avif", verbe: "Vendez", objet: "Casque de mineur" },
  ],
  or: "/game/economy/monnaie-or.avif",
  /** Les dix métiers, à leurs icônes du jeu mises au même ivoire (`scripts/icones-metiers.mjs`). */
  metiers: [
    { nom: "Mineur", art: "/vitrine/metiers/mineur.avif" },
    { nom: "Bûcheron", art: "/vitrine/metiers/bucheron.avif" },
    { nom: "Forgeron", art: "/vitrine/metiers/forgeron.avif" },
    { nom: "Couturier", art: "/vitrine/metiers/couture.avif" },
    { nom: "Joaillier", art: "/vitrine/metiers/joaillier.avif" },
    { nom: "Alchimiste", art: "/vitrine/metiers/alchimiste.avif" },
    { nom: "Ingénieur", art: "/vitrine/metiers/ingenieur.avif" },
    { nom: "Logisticien", art: "/vitrine/metiers/logisticien.avif" },
    { nom: "Enchanteur", art: "/vitrine/metiers/enchanteur.avif" },
    { nom: "Maître-queux", art: "/vitrine/metiers/cuisinier.avif" },
  ],
  ecran: {
    image: "/captures/jeu-metiers.avif",
    mobile: "/captures/jeu-metiers-mobile.avif",
    alt: "La salle des Métiers : le Forgeron et ses recettes.",
  },
};

/* ── III. Le Marché ────────────────────────────────────────────────────── */

export const MARCHE = {
  chapitre: "III",
  niveau: "Niveau 1",
  titre: "Ici, les prix",
  accent: "ce sont les joueurs.",
  texte:
    "Vendez, achetez à un autre héros, passez commande à l'artisan qui sait faire ce qui vous manque. Le cours suit ce que le royaume récolte.",
  onglets: [
    { libelle: "Acheter", image: "/captures/marche-acheter.avif", mobile: "/captures/marche-acheter-mobile.avif", alt: "Le Marché : les offres du comptoir et des joueurs." },
    { libelle: "Vendre", image: "/captures/marche-vendre.avif", mobile: "/captures/marche-vendre-mobile.avif", alt: "Le Marché : mettre une pièce en vente." },
    { libelle: "Commandes", image: "/captures/jeu-commandes.avif", mobile: "/captures/jeu-commandes-mobile.avif", alt: "La fenêtre des Commandes : celles qui attendent un artisan." },
  ],
  /**
   * Les Commandes (`shared/commandes-tempo.ts`, `orders.ts`) : une commande
   * s'ouvre d'abord aux artisans de sa tranche de niveau, une tranche de plus
   * toutes les dix minutes, à tous après trente.
   */
  commandes: {
    titre: "Les Commandes",
    texte: "Il vous manque une pièce ? Commandez-la à l'artisan qui sait la faire.",
    etapes: [
      { art: "/game/contrats/lettre-difficile.avif", nom: "Vous commandez", texte: "La pièce, sa qualité, votre prix. Jusqu'à cinq commandes ouvertes à la fois." },
      { art: "/game/profession/forge-work.avif", nom: "Les artisans la prennent", texte: "D'abord ceux de son niveau, puis une tranche de plus toutes les dix minutes. Pressé ? L'urgence l'ouvre à tous." },
      { art: "/game/ressources/forge/lame-courbe-du-desert-de-cendre.avif", nom: "La pièce est livrée", texte: "Elle arrive dans votre sac, et l'artisan y gagne son Renom." },
    ],
  },
  /**
   * Le Renom (`shared/renown.ts`) : il ne se gagne qu'en livrant la commande
   * d'un autre joueur, et pèse selon la rareté de la pièce.
   */
  renom: {
    titre: "Le Renom",
    texte: "Il ne se gagne qu'en livrant les autres. Plus la pièce est rare, plus il pèse.",
    rarete: [
      { nom: "Commun", valeur: 4, teinte: "200, 196, 186" },
      { nom: "Peu commun", valeur: 16, teinte: "96, 200, 110" },
      { nom: "Rare", valeur: 25, teinte: "84, 150, 245" },
      { nom: "Épique", valeur: 75, teinte: "176, 96, 236" },
      { nom: "Légendaire", valeur: 250, teinte: "244, 156, 52" },
      { nom: "Mythique", valeur: 600, teinte: "236, 84, 84" },
    ],
    paliers: [
      { seuil: "0", nom: "Artisan" },
      { seuil: "1 000", nom: "Maître artisan", note: "La Maison de Maître, au niveau 60" },
      { seuil: "10 000", nom: "L'Illustre" },
      { seuil: "15 000", nom: "Le Prestigieux" },
      { seuil: "20 000", nom: "Grand Maître des Œuvres" },
    ],
  },
};

/* ── La Forge ──────────────────────────────────────────────────────────── */

/**
 * La qualité d'une pièce (`shared/oeuvre.ts`) se décide à l'établi, selon la
 * maîtrise de l'artisan et ses réactifs ; la Forge (`app/(game)/forge`)
 * répare, recycle, assemble et sertit.
 */
export const FORGE = {
  chapitre: "IV",
  niveau: "Niveau 1",
  fond: "/game/UI/pages/forge/background-forge-v2.avif",
  titre: "Une même pièce,",
  accent: "quatre mains.",
  texte: "À l'établi, votre maîtrise décide de la qualité de ce qui sort.",
  piece: "/game/ressources/forge/epee-du-mercenaire.avif",
  /**
   * Les quatre œuvres, avec la marque que le jeu grave sur la pièce
   * (`components/ui/marque-oeuvre.tsx`) : un fleuron de cuivre, un fleuron
   * évidé, un d'argent, deux d'or rouge, aux teintes du jeu. Les
   * multiplicateurs sont ceux de `shared/oeuvre.ts`.
   */
  oeuvres: [
    { nom: "Grossière", fleurons: 1, evide: false, teinte: "156, 98, 60", force: "×0,85", duree: "×0,75", renom: "×0,5" },
    { nom: "Honnête", fleurons: 1, evide: true, teinte: "156, 168, 182", force: "×1", duree: "×1", renom: "×1" },
    { nom: "Royale", fleurons: 1, evide: false, teinte: "224, 234, 248", force: "×1,1", duree: "×1,25", renom: "×1,5" },
    { nom: "Chef-d'œuvre", fleurons: 2, evide: false, teinte: "236, 150, 98", force: "×1,2", duree: "×1,5", renom: "×2,5" },
  ],
  /** Les pictogrammes des trois lignes de chiffres, ceux du jeu. */
  icones: {
    force: "/game/UI/pages/inventaire/sections/attaque-v2.avif",
    duree: "/game/UI/pages/inventaire/sections/usure-v2.avif",
    renom: "/game/UI/pages/inventaire/sections/renom-v2.avif",
  },
  /** Les gestes de la Forge, à leurs icônes de la barre du jeu (`forge.tsx`). */
  gestes: [
    { nom: "Réparer", art: "/game/UI/pages/inventaire/sections/reparer-v2.avif", texte: "contre de l'or" },
    { nom: "Recycler", art: "/game/UI/pages/inventaire/sections/recycler-v2.avif", texte: "les matériaux reviennent" },
    { nom: "Assembler", art: "/game/UI/pages/inventaire/sections/forgeron-v2.avif", texte: "une clé de donjon" },
    { nom: "Sertir", art: "/game/UI/pages/inventaire/sections/sertir-v2.avif", texte: "des gemmes, niv. 40, 48, 56" },
  ],
  ecran: {
    image: "/captures/jeu-forge.avif",
    mobile: "/captures/jeu-forge-mobile.avif",
    alt: "La Forge : réparer une pièce légendaire usée.",
  },
};

/* ── IV. Le héros : talents et Ordre de bataille ───────────────────────── */

export const HEROS = {
  chapitre: "V",
  niveau: "Niveaux 1 à 60",
  titre: "Trois arbres.",
  accent: "Un point par niveau.",
  texte: "Chaque arbre part d'un tronc et s'ouvre en voies. Choisissez-en un pour le voir en jeu.",
  /**
   * Les trois arbres, dans l'ordre où le jeu les range. Chaque carte ouvre
   * sa capture : l'arbre déplié sur la voie la plus remplie de Dorn.
   */
  arbres: [
    {
      art: "/game/talent/background/combat.avif",
      nom: "Combat",
      tronc: "Les Fondations",
      voies: "Le Bastion, le Sanctuaire, le Fer",
      ...bureau("/captures/jeu-talents-combat.avif", "L'arbre de Combat déplié sur l'une de ses voies."),
    },
    {
      art: "/game/talent/background/recolte.avif",
      nom: "Récolte",
      tronc: "Le Terrain",
      voies: "Une voie par métier exercé",
      ...bureau("/captures/jeu-talents-recolte.avif", "L'arbre de Récolte déplié sur l'une de ses voies."),
    },
    {
      art: "/game/talent/background/artisanat.avif",
      nom: "Artisanat",
      tronc: "L'Établi",
      voies: "Une voie par métier exercé",
      ...bureau("/captures/jeu-talents-artisanat.avif", "L'arbre d'Artisanat déplié sur l'une de ses voies."),
    },
  ],
  /** Les sept familles d'armes (`shared/maitrise-d-armes.ts`). */
  maitrises: {
    titre: "Maîtrises d'armes",
    texte: "Chaque victoire fait grandir la famille de l'arme que vous tenez. Cinq paliers, à 15, 60, 150, 350 et 700 victoires, et rien ne se perd quand vous changez d'arme.",
    familles: [
      { nom: "Épées", art: "/game/ressources/forge/epee-du-mercenaire.avif", bonus: "+1 % de critique" },
      { nom: "Dagues", art: "/game/ressources/forge/dague-de-braconnier.avif", bonus: "+1 % de vol de vie" },
      { nom: "Haches", art: "/game/ressources/wood/hache_de_guerre.avif", bonus: "+2 % d'attaque" },
      { nom: "Masses", art: "/game/ressources/mining/craft/gourdin-ferre.avif", bonus: "+2 % d'armure" },
      { nom: "Armes de jet", art: "/game/ressources/wood/arc-de-chasse.avif", bonus: "+1 % d'attaque, +0,5 % de critique" },
      { nom: "Bâtons", art: "/game/ressources/wood/baton-de-frene.avif", bonus: "+2 % de vie" },
      { nom: "Lances", art: "/game/ressources/forge/pic_de_sape.avif", bonus: "+1 % de parade" },
    ],
    note: "Par palier. Chaque peuple a deux familles d'affinité, qui montent une fois et demie plus vite.",
  },
  /** Ce qui suit les arbres, dans la même rangée d'onglets. */
  autres: [
    { libelle: "Ordre de bataille", image: "/captures/jeu-competences.avif", mobile: "/captures/jeu-competences-mobile.avif", alt: "L'Ordre de bataille et les techniques du héros." },
    { libelle: "Équipement", image: "/captures/jeu-equipement.avif", mobile: "/captures/jeu-equipement-mobile.avif", alt: "L'équipement de Dorn et son sac." },
    { libelle: "Maîtrises d'armes", image: "/captures/jeu-maitrises.avif", mobile: "/captures/jeu-maitrises-mobile.avif", alt: "Les maîtrises d'armes de Dorn, famille par famille." },
  ],
};

/* ── V. La Campagne ────────────────────────────────────────────────────── */

export const CAMPAGNE = {
  chapitre: "VI",
  niveau: "Niveaux 1 à 60",
  titre: "Huit terres,",
  accent: "cent vingt créatures.",
  texte:
    "Du Village des Apprentis au Trône sous la Montagne, au tour par tour. Vingt-quatre boss gardent les chemins, et sous 30 % de vie, ils s'enragent. Descendez, ils vous attendent.",
  /**
   * Les huit terres, dans l'ordre de la campagne, chacune avec ses trois
   * boss (un par palier de cinq niveaux, `BOSS` dans `combat/bestiary.ts`)
   * et quatre de ses créatures. Les phrases résument celles des quêtes de la
   * zone (`quetes-contenu/campaign-N.ts`). Les portraits sont ceux du jeu
   * (`lib/monster-image.ts`) : des scènes en 2 / 3, à montrer en `cover`.
   */
  zones: [
    {
      nom: "Village des Apprentis",
      fond: "/game/map/village-des-apprentis/village-des-apprentis.avif",
      phrase: "Le bailli reprend sa vallée aux brigands de Kroff, à Vesk qui l'achète et à Malachar qui la hante.",
      boss: [
        { nom: "Seigneur-brigand Kroff", art: "/game/map/village-des-apprentis/1-5/seigneur-brigand-kroff.avif" },
        { nom: "Vesk le Corrupteur", art: "/game/map/village-des-apprentis/6-10/vesk-le-corrupteur.avif" },
        { nom: "Malachar l’Ombre", art: "/game/map/village-des-apprentis/11-15/malachar-ombre.avif" },
      ],
      creatures: [
        { nom: "Brigand du chemin", art: "/game/map/village-des-apprentis/1-5/brigand-du-chemin.avif" },
        { nom: "Pillard des collines", art: "/game/map/village-des-apprentis/6-10/pillard-des-collines.avif" },
        { nom: "Bandit chevronné", art: "/game/map/village-des-apprentis/11-15/bandit-chevronne.avif" },
        { nom: "Garde corrompu", art: "/game/map/village-des-apprentis/11-15/garde-corrompu.avif" },
      ],
    },
    {
      nom: "Côte des Épaves",
      fond: "/game/map/cote-des-epaves/cote-des-epaves.avif",
      phrase: "Des feux trompeurs sur la grève, le Sombre-Voile au port, et la Veuve des Récifs qu'il faut faire taire.",
      boss: [
        { nom: "Marée-Noire le naufrageur", art: "/game/map/cote-des-epaves/1-5/maree-noire-le-naufrageur.avif" },
        { nom: "Capitaine Sombre-Voile", art: "/game/map/cote-des-epaves/6-10/capitaine-sombre-voile.avif" },
        { nom: "La Veuve des Récifs", art: "/game/map/cote-des-epaves/11-15/la-veuve-des-recifs.avif" },
      ],
      creatures: [
        { nom: "Crabe des brisants", art: "/game/map/cote-des-epaves/1-5/crabe-des-brisants.avif" },
        { nom: "Rameur noyé", art: "/game/map/cote-des-epaves/6-10/rameur-noye.avif" },
        { nom: "Revenant de cale", art: "/game/map/cote-des-epaves/11-15/revenant-de-cale.avif" },
        { nom: "Écumeur de nuit", art: "/game/map/cote-des-epaves/11-15/ecumeur-de-nuit.avif" },
      ],
    },
    {
      nom: "Sylve de Rouvre",
      fond: "/game/map/sylve-de-rouvre/sylve-de-rouvre.avif",
      phrase: "Rouvrir la route du relais à travers la forêt, jusqu'à Rouvre l'Ancien.",
      boss: [
        { nom: "Le Grand Ronceux", art: "/game/map/sylve-de-rouvre/1-5/le-grand-ronceux.avif" },
        { nom: "Sylve-Mère", art: "/game/map/sylve-de-rouvre/6-10/sylve-mere.avif" },
        { nom: "Rouvre l'Ancien", art: "/game/map/sylve-de-rouvre/11-15/rouvre-ancien.avif" },
      ],
      creatures: [
        { nom: "Sanglier hérissé", art: "/game/map/sylve-de-rouvre/1-5/sanglier-herisse.avif" },
        { nom: "Loup gris", art: "/game/map/sylve-de-rouvre/6-10/loup-gris.avif" },
        { nom: "Meute affamée", art: "/game/map/sylve-de-rouvre/11-15/meute-affame.avif" },
        { nom: "Gardien d'écorce", art: "/game/map/sylve-de-rouvre/11-15/gardien-ecorce.avif" },
      ],
    },
    {
      nom: "Mine d'Argent",
      fond: "/game/map/mine-argent/mine-argent.avif",
      phrase: "Redescendre dans les galeries de Vask, jusqu'à Argentar, le filon vivant.",
      boss: [
        { nom: "Contremaître Vask", art: "/game/map/mine-argent/1-5/contremaitre-vask.avif" },
        { nom: "La Veine Rouge", art: "/game/map/mine-argent/6-10/la-veine-rouge.avif" },
        { nom: "Argentar, le filon vivant", art: "/game/map/mine-argent/11-15/argentar-le-filon-vivant.avif" },
      ],
      creatures: [
        { nom: "Chauve-souris pâle", art: "/game/map/mine-argent/1-5/chauve-souris-pale.avif" },
        { nom: "Gobelin de filon", art: "/game/map/mine-argent/6-10/gobelin-de-filon.avif" },
        { nom: "Golem d'argent", art: "/game/map/mine-argent/11-15/golem-argent.avif" },
        { nom: "Chef de fosse", art: "/game/map/mine-argent/11-15/chef-de-fosse.avif" },
      ],
    },
    {
      nom: "Gorges de Fendeval",
      fond: "/game/map/gorges-de-fendeval/gorges-de-fendeval.avif",
      phrase: "Rouvrir la passe, du gué au Péager, de Skarn Deux-Rives jusqu'à la crue.",
      boss: [
        { nom: "Le Péager", art: "/game/map/gorges-de-fendeval/1-5/le-peager.avif" },
        { nom: "Skarn Deux-Rives", art: "/game/map/gorges-de-fendeval/6-10/skarn-deux-rives.avif" },
        { nom: "Fendeval, la crue", art: "/game/map/gorges-de-fendeval/11-15/fendeval-la-crue.avif" },
      ],
      creatures: [
        { nom: "Loutre-garou", art: "/game/map/gorges-de-fendeval/1-5/loutre-garou.avif" },
        { nom: "Sangsue des courants", art: "/game/map/gorges-de-fendeval/6-10/sangsue-des-courants.avif" },
        { nom: "Garde-pont renégat", art: "/game/map/gorges-de-fendeval/11-15/garde-pont-renegat.avif" },
        { nom: "Veilleur de gorge", art: "/game/map/gorges-de-fendeval/11-15/veilleur-de-gorge.avif" },
      ],
    },
    {
      nom: "Cimes de Kaerloch",
      fond: "/game/map/cimes-de-kaerloch/cimes-de-kaerloch.avif",
      phrase: "L'ascension des vires, de Serre-Blanche à Vent-de-Fer, jusqu'au pic réveillé.",
      boss: [
        { nom: "Serre-Blanche", art: "/game/map/cimes-de-kaerloch/1-5/serre-blanche.avif" },
        { nom: "Vent-de-Fer", art: "/game/map/cimes-de-kaerloch/6-10/vent-de-fer.avif" },
        { nom: "Kaerloch, le sommet", art: "/game/map/cimes-de-kaerloch/11-15/kaerloch-le-sommet.avif" },
      ],
      creatures: [
        { nom: "Aigle des serres", art: "/game/map/cimes-de-kaerloch/1-5/aigle-des-serres.avif" },
        { nom: "Harpie des corniches", art: "/game/map/cimes-de-kaerloch/6-10/harpie-des-corniches.avif" },
        { nom: "Wyverne juvénile", art: "/game/map/cimes-de-kaerloch/11-15/wyverne-juvenile.avif" },
        { nom: "Prêtre du vide", art: "/game/map/cimes-de-kaerloch/11-15/pretre-du-vide.avif" },
      ],
    },
    {
      nom: "Profondeurs de Sombrefer",
      fond: "/game/map/profondeurs-de-sombrefer/profondeurs-de-sombrefer.avif",
      phrase: "La descente dans la cité naine éteinte, du seuil des galeries au cœur de la fournaise.",
      boss: [
        { nom: "Le Fondeur", art: "/game/map/profondeurs-de-sombrefer/1-5/le-fondeur.avif" },
        { nom: "Le Marteau muet", art: "/game/map/profondeurs-de-sombrefer/6-10/le-marteau-muet.avif" },
        { nom: "Sombrefer, la fournaise", art: "/game/map/profondeurs-de-sombrefer/11-15/sombrefer-la-fournaise.avif" },
      ],
      creatures: [
        { nom: "Champignon hurleur", art: "/game/map/profondeurs-de-sombrefer/1-5/champignon-hurleur.avif" },
        { nom: "Automate ébréché", art: "/game/map/profondeurs-de-sombrefer/6-10/automate-ebreche.avif" },
        { nom: "Golem de sombrefer", art: "/game/map/profondeurs-de-sombrefer/11-15/golem-de-sombrefer.avif" },
        { nom: "Veilleur de forge", art: "/game/map/profondeurs-de-sombrefer/11-15/veilleur-de-forge.avif" },
      ],
    },
    {
      nom: "Le Trône sous la Montagne",
      fond: "/game/map/trone-sous-la-montagne/trone-sous-la-montagne.avif",
      phrase: "La marche vers l'audience d'un roi enterré avec son or.",
      boss: [
        { nom: "Gardien de la Porte d'Or", art: "/game/map/trone-sous-la-montagne/1-5/gardien-de-la-porte-or.avif" },
        { nom: "Thrain Main-d'Or", art: "/game/map/trone-sous-la-montagne/6-10/thrain-main-or.avif" },
        { nom: "Le Roi sous la Montagne", art: "/game/map/trone-sous-la-montagne/11-15/le-roi-sous-la-montagne.avif" },
      ],
      creatures: [
        { nom: "Chien de trésor", art: "/game/map/trone-sous-la-montagne/1-5/chien-de-tresor.avif" },
        { nom: "Vétéran de la garde", art: "/game/map/trone-sous-la-montagne/6-10/veteran-de-la-garde.avif" },
        { nom: "Garde royale", art: "/game/map/trone-sous-la-montagne/11-15/garde-royale.avif" },
        { nom: "Héraut de la couronne", art: "/game/map/trone-sous-la-montagne/11-15/heraut-de-la-couronne.avif" },
      ],
    },
  ],
  /** Les quêtes (`shared/quetes.ts`) et les devoirs (`shared/devoirs.ts`). */
  quetes: {
    titre: "Et sur la route,",
    accent: "des quêtes.",
    texte: "Chaque terre a ses gens et leurs histoires : une voie principale et deux arcs. Et chaque jour, neuf devoirs, payés en or, et en Sceaux à la semaine.",
    chiffres: [
      { valeur: "160", quoi: "quêtes", detail: "vingt par terre" },
      { valeur: "8", quoi: "en cours", detail: "à la fois" },
      { valeur: "9", quoi: "devoirs", detail: "par jour et par semaine" },
    ],
    ecran: {
      image: "/captures/jeu-quetes.avif",
      mobile: "/captures/jeu-quetes-mobile.avif",
      alt: "Le Journal des quêtes.",
    },
  },
  ecran: {
    image: "/captures/ouverture-combat.avif",
    mobile: "/captures/ouverture-combat-mobile.avif",
    alt: "Un combat contre le Maître-fondeur, aux Profondeurs de Sombrefer.",
  },
};

/* ── La Crypte de la Veillée ───────────────────────────────────────────── */

/**
 * La Crypte (`shared/crypte.ts`) : un événement, dès le niveau 10. Ce n'est
 * pas le cœur du jeu : un encart à la fin de la Campagne, sans peinture.
 */
export const CRYPTE = {
  surtitre: "Événement · dès le niveau 10",
  titre: "Deux soirs par semaine,",
  accent: "la Crypte s'ouvre.",
  texte:
    "Cinq paliers, quatre créatures puis un boss à chacun, jusqu'au Roi de la Veillée. Elle se règle sur vos forces à l'entrée et ajoute ses maléfices à chaque palier.",
  rendezVous: [
    { jour: "Mercredi", heure: "18 h" },
    { jour: "Samedi", heure: "18 h" },
  ],
};

/* ── VI. Le Compagnon ──────────────────────────────────────────────────── */

export const COMPAGNON = {
  chapitre: "VII",
  niveau: "Niveau 18 · Sylve de Rouvre",
  fond: "/game/compagnons/relais-des-errants-v1.avif",
  hulda: "/game/compagnons/hulda-v1.avif",
  titre: "Quelqu'un marche",
  accent: "à vos côtés.",
  texte:
    "Au Relais des Errants, Hulda vous fait prêter serment. Votre premier compagnon est offert. Il a son niveau, ses pièces, ses traits, et il part en mission sans vous.",
  /** Une figure par rareté, du commun au légendaire (`shared/compagnon.ts`). */
  figures: [
    { art: "/game/compagnons/chapardeur-v1.avif", nom: "Le Chapardeur", rarete: "Commun", teinte: "200, 196, 186" },
    { art: "/game/compagnons/sylvaine-v1.avif", nom: "L'Archère sylvaine", rarete: "Peu commun", teinte: "96, 200, 110" },
    { art: "/game/compagnons/revenant-v1.avif", nom: "Le Chevalier revenant", rarete: "Rare", teinte: "84, 150, 245" },
    { art: "/game/compagnons/paladine-de-l-aube-v1.avif", nom: "La Paladine de l'Aube", rarete: "Épique", teinte: "176, 96, 236" },
    { art: "/game/compagnons/spectre-couronne-v1.avif", nom: "Le Spectre couronné", rarete: "Légendaire", teinte: "244, 156, 52" },
  ],
  galerie: "Trente figures peintes, du commun au légendaire. Le Relais en ouvre une nouvelle à chaque palier de réputation.",
  /**
   * Les trois missions et ce qu'elles rapportent. Les quantités et les
   * chances sont encore en « proposition » dans le jeu : on dit quoi, pas
   * combien.
   */
  missions: [
    {
      art: "/game/compagnons/missions/recolter-v1.avif",
      nom: "Récolter",
      phrase: "Il part dans une zone ouverte et revient les sacs pleins.",
      rapporte: [
        "Les ressources de vos métiers, celles que vous choisissez dans la zone",
        "Plus la mission dure, plus les sacs sont lourds",
        "De l'expérience pour lui, de la réputation au Relais",
      ],
    },
    {
      art: "/game/compagnons/missions/chasser-v1.avif",
      nom: "Chasser",
      phrase: "Il traque les créatures de la zone à votre place.",
      rapporte: [
        "Le butin des créatures de la zone, le gibier du Maître-queux compris",
        "Parfois, un trophée du seigneur de la zone",
        "De l'expérience pour lui, de la réputation au Relais",
      ],
    },
    {
      art: "/game/compagnons/missions/traquer-v1.avif",
      nom: "Traquer",
      phrase: "Il suit une piste que personne d'autre ne voit.",
      rapporte: [
        "La ressource rare que vous désignez : un trophée de seigneur, une pierre rare de ses filons",
        "La zone lui demande plus de force, son flair relève sa chance",
        "Les plus précieuses, l'orichalque compris, s'ouvrent avec ses traits",
      ],
    },
  ],
  /** Les neuf crans du compteur de durée (`DUREES_D_AVENTURE`). */
  durees: ["15 min", "30 min", "45 min", "1 h", "1 h 30", "2 h", "4 h", "8 h", "12 h"],
  traits: "Un tronc, trois voies (récolte, chasse, traque) et un trait ultime au bout de chacune. Il gagne un point à chaque niveau.",
  onglets: [
    { libelle: "Équipement et missions", image: "/captures/jeu-compagnon.avif", mobile: "/captures/jeu-compagnon-mobile.avif", alt: "Le compagnon, ses pièces et sa mission." },
    { libelle: "Traits", image: "/captures/jeu-compagnon-traits.avif", mobile: "/captures/jeu-compagnon-traits-mobile.avif", alt: "L'arbre des traits du compagnon : la Route et ses trois voies." },
  ],
};

/* ── VII. Le Voyage de Rakorn ──────────────────────────────────────────── */

export const VOYAGE = {
  chapitre: "VIII",
  niveau: "Nouveau",
  fond: "/game/route/fonds/route-au-crepuscule.avif",
  caravane: "/game/route/caravanes/carriole.avif",
  titre: "Prenez",
  accent: "la route.",
  texte:
    "Maître Tobias vous bâtit une caravane. De relais en relais, vous livrez, combattez et choisissez votre chemin. La caravane roule pendant que vous jouez.",
  relais: [
    { art: "/game/route/relais/atelier.avif", nom: "L'atelier du charron" },
    { art: "/game/route/relais/pont.avif", nom: "Le Pont du Gué-aux-Saules" },
    { art: "/game/route/relais/phare.avif", nom: "Le phare éteint" },
    { art: "/game/route/relais/brisant.avif", nom: "Le relais du Brisant" },
  ],
  caravanes: [
    { art: "/game/route/caravanes/carriole.avif", nom: "La carriole", texte: "Des trajets plus courts." },
    { art: "/game/route/caravanes/chariot.avif", nom: "Le chariot bâché", texte: "Un périple qui tourne mal coûte moins." },
    { art: "/game/route/caravanes/roulotte.avif", nom: "La roulotte", texte: "Plus de cargaison, plus d'escorte." },
  ],
  /** Les six paliers de la réputation de Rakorn (`route/reputation`). */
  paliers: [
    { art: "/game/route/paliers/inconnu.avif", nom: "Inconnu" },
    { art: "/game/route/paliers/connu.avif", nom: "Connu" },
    { art: "/game/route/paliers/estime.avif", nom: "Estimé" },
    { art: "/game/route/paliers/honore.avif", nom: "Honoré" },
    { art: "/game/route/paliers/venere.avif", nom: "Vénéré" },
    { art: "/game/route/paliers/legendaire.avif", nom: "Légendaire" },
  ],
  /** Les quatre vues de la fenêtre du Voyage, dans l'ordre du jeu. */
  onglets: [
    { libelle: "Le voyage", image: "/captures/jeu-voyage.avif", mobile: "/captures/jeu-voyage-mobile.avif", alt: "Le Voyage de Rakorn : l'atelier du charron, premier relais du Livre I." },
    { libelle: "L'itinéraire", ...bureau("/captures/jeu-voyage-itineraire.avif", "L'itinéraire : les relais du Livre I et les routes entre eux.") },
    { libelle: "La caravane", ...bureau("/captures/jeu-voyage-caravane.avif", "La caravane, ses pièces et son escorte.") },
    { libelle: "La réputation", ...bureau("/captures/jeu-voyage-reputation.avif", "La réputation de Rakorn et ses six paliers.") },
  ],
};

/* ── VIII. Ensemble ────────────────────────────────────────────────────── */

export const ENSEMBLE = {
  chapitre: "IX",
  niveau: "Niveau 20",
  titre: "Ce qui ne se fait",
  accent: "pas seul.",
  texte: "Une guilde, c'est une cité à bâtir et une trésorerie commune. C'est aussi un groupe pour descendre dans deux donjons, là où personne ne va seul.",
  piliers: [
    {
      art: "/game/UI/guild/background/banner-guilde-1.avif",
      nom: "La Guilde",
      quand: "Dès que vous le voulez",
      texte: "Une cité à bâtir, des rassemblements et une réserve partagée.",
    },
    /* La Couvée (`shared/couvee.ts`) : de deux à cinq héros, sans adaptation
       au nombre ; le rang est le seul réglage de difficulté. */
    {
      art: "/game/donjons/couvee/boss/la-mere-des-mues.avif",
      nom: "La Couvée des Soyeux",
      quand: "Niveau 20 · de deux à cinq joueurs",
      texte: "Seize boss, que des bêtes, derrière quatre portes. Dix rangs, du niveau 20 au 60.",
    },
    {
      art: "/game/donjons/ossuaire/boss/galeran-braise-noire.avif",
      nom: "L'Ossuaire des Cinq Mains",
      quand: "Niveau 30 · cinq joueurs",
      texte: "Cinq salles et cinq boss, joués en direct : un rempart, un soutien, trois faucheurs.",
    },
  ],
  /**
   * Le combat de groupe, tel qu'il se joue dans les deux donjons
   * (`capture-combat.mjs`) : chacun son tour, en direct, contre un boss.
   */
  combat: {
    titre: "En donjon, on se bat à cinq",
    texte: "Chacun joue son tour en direct, avec ses techniques et ses potions. Le rempart tient le boss, le soutien garde le groupe debout, les faucheurs l'abattent. Et chaque boss a sa façon de vous mettre en difficulté.",
    onglets: [
      { libelle: "La Couvée", image: "/captures/donjon-couvee.avif", mobile: "/captures/donjon-couvee-mobile.avif", alt: "Un combat à cinq contre la Grande Chenille, dans la Chambre des Mues de la Couvée." },
      { libelle: "L'Ossuaire", image: "/captures/donjon-ossuaire.avif", mobile: "/captures/donjon-ossuaire-mobile.avif", alt: "Un combat à cinq contre Galeran Braise-Noire, à la Forge froide de l'Ossuaire." },
    ],
  },
  /** Les huit expéditions de guilde (`api/prisma/seed/expeditions.ts`). */
  expeditions: {
    titre: "Huit expéditions",
    texte: "À cinq, en cinq temps : approvisionner, mener les caravanes, donner l'assaut, rentrer, se partager le butin. Les clefs de voûte qu'on en rapporte bâtissent la cité.",
    liste: [
      { niveau: 5, nom: "Les Profondeurs Oubliées", art: "/game/UI/guild/background/expeditions/profondeur-oubliees/profondeur-oublie.avif" },
      { niveau: 15, nom: "Le Trône de Braise", art: "/game/UI/guild/background/expeditions/trone-de-braise/trone-de-braise.avif" },
      { niveau: 25, nom: "Le Caveau de Cendre", art: "/game/UI/guild/background/expeditions/caveau-de-cendre/caveau-de-cendre.avif" },
      { niveau: 35, nom: "L'Observatoire Noir", art: "/game/UI/guild/background/expeditions/observatoir-noir/observatoir-noir.avif" },
      { niveau: 40, nom: "La Nécropole des Rois Brisés", art: "/game/UI/guild/background/expeditions/necropole-des-rois-brise/necopole-des-rois-brise.avif" },
      { niveau: 45, nom: "La Citadelle de l'Abîme", art: "/game/UI/guild/background/expeditions/citadelle-de-l-abime/citadelle-de-l-abime.avif" },
      { niveau: 50, nom: "La Forge des Dieux Déchus", art: "/game/UI/guild/background/expeditions/forge-des-dieux-dechus/forge-des-dieux-dechu.avif" },
      { niveau: 55, nom: "La Salle des Deux Couronnes", art: "/game/UI/guild/background/expeditions/salle-des-deux-couronnes/salle-des-deux-couronnes.avif" },
    ],
  },
  onglets: [
    { libelle: "Expéditions", image: "/captures/jeu-expeditions.avif", mobile: "/captures/jeu-expeditions-mobile.avif", alt: "Les expéditions de la guilde." },
    { libelle: "Ossuaire", image: "/captures/jeu-ossuaire.avif", mobile: "/captures/jeu-ossuaire-mobile.avif", alt: "Le campement de l'Ossuaire des Cinq Mains." },
    { libelle: "Guilde", image: "/captures/jeu-guilde.avif", mobile: "/captures/jeu-guilde-mobile.avif", alt: "La fenêtre de la Guilde." },
  ],
};

/* ── X. La Lice ───────────────────────────────────────────────────────── */

/**
 * La Lice (`shared/lice.ts`, `shared/titres-de-la-lice.ts`) : le duel d'un
 * héros contre un autre, en direct, telle qu'elle s'apprête pour sa première
 * saison, en janvier 2027. Huit ligues lues sur une cote visible, des matchs
 * en deux manches gagnantes, un coffre le lundi pour dix matchs dans la
 * semaine, un titre de fin de saison pour l'élite.
 *
 * Les seuils de cote, le barème du coffre, les matchs de placement et le
 * déclin du haut sont encore des **propositions** dans le jeu : ils ne
 * s'écrivent pas. Les écussons et leur lumière (`teinte`, en `r g b`) sont
 * ceux du jeu, de la Cendre au Couronné.
 */
export const LICE = {
  chapitre: "X",
  niveau: "Ouverte · saison 1 en janvier 2027",
  fond: "/game/UI/ligue-classee/fond-salle-des-lames.avif",
  titre: "Un contre un.",
  accent: "Jusqu'à la couronne.",
  texte: "La Lice, c'est le duel en direct contre un joueur de votre force. Chaque victoire fait monter votre cote, et votre cote dit votre ligue.",
  ascension: "Huit ligues, de la Cendre au Couronné",
  ligues: [
    { nom: "Cendre", quoi: "Le départ", art: "/game/UI/ligue-classee/01-cendre.avif", teinte: "214 120 78" },
    { nom: "Fer", quoi: "Ligue 2", art: "/game/UI/ligue-classee/02-fer.avif", teinte: "158 176 196" },
    { nom: "Acier trempé", quoi: "Ligue 3", art: "/game/UI/ligue-classee/03-acier-trempe.avif", teinte: "132 146 236" },
    { nom: "Orichalque", quoi: "Ligue 4", art: "/game/UI/ligue-classee/04-orichalque.avif", teinte: "240 154 62" },
    { nom: "Obsidienne", quoi: "Ligue 5", art: "/game/UI/ligue-classee/05-obsidienne.avif", teinte: "186 72 206" },
    { nom: "Lame-Sombre", quoi: "Ligue 6", art: "/game/UI/ligue-classee/06-lame-sombre.avif", teinte: "176 156 240" },
    { nom: "Maître d'armes", quoi: "L'élite", art: "/game/UI/ligue-classee/07-maitre-darmes.avif", teinte: "236 172 82" },
    { nom: "Couronné de la Lice", quoi: "Les dix premiers", art: "/game/UI/ligue-classee/08-couronne-de-la-lice.avif", teinte: "226 58 66" },
  ],
  couronne: "Le Couronné n'est pas une cote : ce sont les dix premiers Maîtres d'armes de la saison. Une place qu'on défend.",
  reperes: [
    { valeur: "2", quoi: "manches gagnantes", texte: "Une minute pour régler sa barre de sorts et ses fioles, puis le duel, coup pour coup." },
    { valeur: "3", quoi: "échelons par ligue", texte: "Du III au I, puis la ligue du dessus. Une défaite peut aussi vous faire redescendre." },
    { valeur: "10", quoi: "matchs, un coffre", texte: "Dix matchs joués dans la semaine, gagnés ou perdus, et votre coffre s'ouvre. Plus la ligue est haute, plus il pèse." },
    { valeur: "1", quoi: "mois par saison", texte: "À la fin, l'élite reçoit le titre de sa saison, et chacun garde l'écusson de sa plus haute ligue." },
  ],
  duel: {
    titre: "Comment se joue un duel",
    texte: "Cherchez un adversaire, ou défiez un joueur de la liste. Vous vous préparez face à face, puis chacun choisit son coup en même temps, tour après tour. Le premier à deux manches l'emporte.",
  },
  onglets: [
    { libelle: "Le duel", image: "/captures/lice-duel.avif", mobile: "/captures/lice-duel-mobile.avif", alt: "Un duel de la Lice entre Dorn et Faelin, au quatrième tour de la première manche." },
    { libelle: "La préparation", image: "/captures/lice-preparation.avif", mobile: "/captures/lice-preparation-mobile.avif", alt: "La minute de préparation d'une manche : les deux jouteurs face à face, la barre de sorts et les fioles." },
    { libelle: "Les ligues", image: "/captures/lice-ligues.avif", mobile: "/captures/lice-ligues-mobile.avif", alt: "La salle des ligues : le Couronné de la Lice, son coffre de la semaine et son titre de fin de saison." },
  ],
};

/* ── IX. La Conquête ───────────────────────────────────────────────────── */

/**
 * La Conquête telle qu'elle se joue depuis le 13 décembre 2026 : on prend
 * une terre en battant sa garde (plus d'objectifs de zone, plus de tribut),
 * deux places de garde, douze heures de bouclier après une prise, trois
 * paliers de fortification payés par la réserve, des ordres de guerre.
 */
export const CONQUETE = {
  chapitre: "XI",
  niveau: "En guilde",
  fond: "/game/conquete/carte-royaume.avif",
  titre: "Cent douze terres.",
  accent: "Prenez-les.",
  texte: "Huit régions, une carte, et toutes les maisons du royaume. Une terre se prend en battant sa garde, et se garde jusqu'à ce qu'une autre la reprenne.",
  gestes: [
    { art: "/game/conquete/icones/guerre/espion-v1.avif", nom: "Espionner", texte: "Un compagnon espion révèle qui garde la terre." },
    { art: "/game/conquete/icones/guerre/ordre-v1.avif", nom: "Ordonner", texte: "Le maître désigne quoi prendre, quoi défendre." },
    { art: "/game/conquete/icones/guerre/sans-garde-v1.avif", nom: "Prendre", texte: "Battez sa garde, la terre est à vous, sous bouclier douze heures." },
    { art: "/game/conquete/icones/guerre/sentinelle-v1.avif", nom: "Garder", texte: "Deux places de garde : un joueur et son compagnon, ou deux joueurs." },
  ],
  fortifications: [
    { art: "/game/conquete/fortification/palissade-v1.avif", nom: "Palissade" },
    { art: "/game/conquete/fortification/garnison-v1.avif", nom: "Garnison" },
    { art: "/game/conquete/fortification/tour-v1.avif", nom: "Tour de guet" },
  ],
  fortifier: "Fortifiez vos terres en trois paliers, avec les matériaux de la réserve. Chacun pèse à l'assaut.",
  bonus: [
    { art: "/game/conquete/icones/bonus/bonus-recolte.avif", nom: "Récolte" },
    { art: "/game/conquete/icones/bonus/bonus-etabli.avif", nom: "Établi" },
    { art: "/game/conquete/icones/bonus/bonus-marche.avif", nom: "Marché" },
    { art: "/game/conquete/icones/bonus/bonus-attaque.avif", nom: "Attaque" },
    { art: "/game/conquete/icones/bonus/bonus-defense.avif", nom: "Défense" },
    { art: "/game/conquete/icones/bonus/bonus-expedition.avif", nom: "Expéditions" },
  ],
  bonusTexte: "Chaque terre tenue apporte son bonus à votre maison, et sa dîme en or.",
  onglets: [
    { libelle: "La carte", image: "/captures/conquete-royaume.avif", mobile: "/captures/conquete-royaume-mobile.avif", alt: "La carte de la Conquête et la fiche de Rakorn, la capitale." },
    { libelle: "Votre maison", image: "/captures/jeu-guilde-conquete.avif", mobile: "/captures/jeu-guilde-conquete-mobile.avif", alt: "L'onglet Conquête de la Guilde : la course, les régions et les cibles." },
    /* Les prises mobiles de ces deux vues ne se refont pas encore (la liste
       au doigt ne montre ni conflit ni terre voisine) : le bureau seul. */
    { libelle: "Les conflits", ...bureau("/captures/conquete-siege.avif", "La carte de la Conquête pendant les conflits.") },
    { libelle: "Un territoire", ...bureau("/captures/conquete-bonus.avif", "La fiche d'un territoire tenu, son bonus et sa garde.") },
  ],
};

/* ── X. La légende ─────────────────────────────────────────────────────── */

export const LEGENDE = {
  chapitre: "XII",
  niveau: "Niveau 60",
  fond: "/game/faille/fonds/le-trone-brise.avif",
  titre: "Et tout en bas,",
  accent: "la légende.",
  texte: "Le niveau 60 n'est pas une fin. C'est là que le jeu ouvre ses portes les plus lourdes.",
  piliers: [
    {
      art: "/game/faille/boss/vaeldor.avif",
      nom: "La Faille sous le Trône",
      quand: "Raid · niveau 60",
      texte: "Trois ailes, six boss, sept élites, et un ensemble mythique en trois rôles. On y descend rassasié.",
    },
    {
      art: "/game/house-master/home/forge-magistrale.avif",
      nom: "La Maison de Maître",
      quand: "1 000 de Renom",
      texte: "Fondation, Archives, Forge magistrale : posez vos traitements sur vos pièces, ou sur celles de vos clients.",
    },
    {
      art: "/game/house-master/creuset-des-premiers/fonds/background-creuset.avif",
      nom: "Le Creuset des Premiers",
      quand: "Pour les Maîtres",
      texte: "Fondez un Serment, réunissez quatre maîtres, et forgez une relique que nul autre ne portera.",
    },
  ],
  onglets: [
    { libelle: "La Faille", image: "/captures/jeu-faille.avif", mobile: "/captures/jeu-faille-mobile.avif", alt: "Le campement du seuil de la Faille sous le Trône." },
    { libelle: "Maison de Maître", image: "/captures/jeu-maison.avif", mobile: "/captures/jeu-maison-mobile.avif", alt: "La Maison de Maître et ses trois salles." },
    { libelle: "Le Creuset", image: "/captures/jeu-creuset.avif", mobile: "/captures/jeu-creuset-mobile.avif", alt: "Le Creuset des Premiers et ses trois reliques originelles." },
  ],
};

/* ── La clôture ────────────────────────────────────────────────────────── */

export const CLOTURE = {
  fond: "/game/UI/pages/home/login.avif",
  titre: "Commencez avec presque rien.",
  accent: "Bâtissez tout le reste.",
  texte: "La bêta est ouverte. Votre place vous attend.",
  action: "Entrer dans Rakorn",
};
