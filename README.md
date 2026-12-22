# rakorn-landing

La vitrine de Rakorn : une seule page, qui **descend**.

Elle ne dépend ni du jeu, ni d'une session, ni de `@rpg/shared`, et elle rend
en statique. Une seule route est dynamique, `/api/beta` : l'ancienne
inscription à la liste d'attente, gardée pour les liens déjà envoyés.

```bash
pnpm install
cp .env.example .env.local   # les clés Resend, et rien d'autre
pnpm dev                     # http://localhost:3002
```

## Le récit

La page ne présente pas des systèmes côte à côte : elle part de ce qu'un héros
a en main à la première minute et va un cran plus loin à chaque chapitre,
jusqu'au niveau 60. Le rail de gauche dit où l'on en est de la descente, en
niveaux du jeu.

| | Chapitre | Niveau | Ce qu'il montre |
|---|---|---|---|
| I | Premiers pas | 1 | 18 visages, 2 métiers offerts, 1 000 pièces d'or |
| II | La boucle | 1 | Récolter, fabriquer, vendre en trois socles animés ; les dix métiers à leurs icônes ivoire |
| III | Le Marché | 1 | Acheter, vendre, les Commandes en trois temps, le Renom et ses titres |
| IV | La Forge | 1 | Les quatre qualités d'une pièce ; réparer, recycler, assembler, sertir |
| V | Votre héros | 1 → 60 | Les trois arbres dépliés ; l'Ordre de bataille, l'équipement, les maîtrises d'armes |
| VI | La Campagne | 1 → 60 | Huit terres en fondus dans une scène fixe, une par cran de molette, avec un sommaire ; les quêtes ; la Crypte en encart, un événement sans visuels |
| VII | Le Compagnon | 18 | Le Relais des Errants, les figures, ce que rapporte chaque mission, les traits |
| VIII | Le Voyage | nouveau | Les quatre vues : le voyage, l'itinéraire, la caravane, la réputation |
| IX | Ensemble | 30 | La Guilde, l'Ossuaire des Cinq Mains, les huit expéditions |
| X | La Conquête | guilde | Espionner, ordonner, prendre, garder ; fortifier ; la carte et l'onglet de la Guilde |
| XI | La légende | 60 | La Faille sous le Trône, la Maison de Maître, le Creuset des Premiers |

Chaque chapitre tient sur la même grammaire : un en-tête (numéro, niveau,
titre en deux temps, une phrase), **une** démonstration — trois étapes, trois
arbres, une galerie, une route —, puis l'écran du jeu qui le prouve. Plus on
descend, plus le décor peint s'approche et plus la nuit s'épaissit.

Tous les textes vivent dans `src/lib/vitrine/recit.ts`, relus contre le jeu le
13 décembre 2026. Les quantités d'objets, de hauts faits et de titres ont été
relevées le 13 décembre 2026, celle des recettes le 25 novembre 2026 ; les chiffres des traits du compagnon, encore
marqués « proposition » dans le jeu, ne s'écrivent pas en clair.

## La matière

La feuille (`src/app/globals.css`) reprend celle des fenêtres de Rakorn 2.0 :
la nuit bleue texturée des Talents et du Codex (`bg-texture.webp` sous un
voile, la lueur bleu-vert qui tombe du haut), l'ivoire `#ece3cf` et l'or
`#e2b964` du Voyage et du Compagnon, le Cinzel en capitales espacées, le
filet ivoire à 16 % et l'arrondi de dix pixels du cadre des fenêtres, le
losange pour tout ce qui marque un rang, et le bouton doré du jeu.

## Le mouvement

`Mouvement` (`src/components/vitrine/mouvement.tsx`) est le seul code qui
écoute le défilement, en une passe de `requestAnimationFrame` qui lit toutes
les géométries puis écrit tous les styles :

- `data-apparait` : l'élément monte du flou la première fois qu'il paraît
  (`--i` règle son rang dans la cascade) ;
- `data-parallaxe="0.2"` : l'élément recule de ce facteur ; négatif, il
  avance. On mesure son **parent**, jamais lui : un élément déjà déplacé
  rendrait une position qui dépend de son propre décalage ;
- `data-course` : l'élément reçoit `--p`, de 0 à son entrée par le bas à 1 à
  sa sortie par le haut — l'écran qui se redresse, la caravane qui avance, la
  frise des terres qui glisse, les crans de durée qui s'allument ;
- sur la racine : `--descente` (la page entière), `--haut` (la première
  hauteur d'écran), `data-defile` et l'état de chaque jalon du rail.

Qui a demandé moins de mouvement n'a ni parallaxe ni course ; les
apparitions restent, en simple fondu. Sans JavaScript, tout est visible.

## Les illustrations

Elles sont **dans ce dépôt** (`public/game/`), retaillées par
`scripts/sync-assets.mjs` aux dimensions où la page les montre. Le script relit
les sources, y relève tous les chemins `/game/…` — JSX, données et CSS —, vide
le dossier et copie ceux-là. Un décor plein cadre se reconnaît à sa clef
`fond:` et part à 1 920 pixels ; le reste tombe au budget de sa famille.

```bash
RPG_WEB_PUBLIC=../rpg-game/apps/web/public pnpm assets
```

**Un chemin doit s'écrire en entier, dans une seule chaîne** : factoriser un
dossier commun le rend invisible au relevé, et l'image manque à l'exécution.

Les deux planches gravées du dépôt du jeu (`rakorn-wordmark`, les anciens
wordmarks) disent encore « Valoria Online » : la page n'en montre que
l'emblème, et compose « Rakorn » en Cinzel.

## Les icônes des métiers

Les dix icônes de la boucle viennent du jeu, mais pas telles quelles : elles
n'avaient ni la même taille ni le même blanc (l'Enchanteur tirait sur le
beige). `node scripts/icones-metiers.mjs` les rogne, les met à la même
surface et les porte sur le même ivoire, dans `public/vitrine/metiers/`.

## Les captures du jeu

Trois séries, prises sur le jeu qui tourne : le Marché et les Commandes, les
fenêtres du jeu (`galerie`) — dont, depuis décembre 2026, le Compagnon et ses
traits, les trois arbres de talents dépliés, l'équipement, les quatre vues du
Voyage, l'onglet Conquête de la Guilde, le Creuset, la Faille, l'Ossuaire, les
maîtrises d'armes, les expéditions, les Commandes, la Forge, les Quêtes et la
Crypte —, et la
carte de la conquête dans cinq états. Chaque
écran est capturé en bureau et en navigateur mobile ; la landing affiche la
prise adaptée à la largeur du visiteur.

```bash
pnpm captures              # les trois
pnpm captures conquete     # une seule : marche, galerie ou conquete
pnpm captures galerie --mobile-only
pnpm captures galerie --seulement=compagnon,voyage   # quelques prises seulement
pnpm captures:combat       # les arènes réelles : la Campagne, l’Ossuaire et la Couvée
pnpm captures:lice         # la Lice : un vrai duel entre Dorn et Faelin, et la salle des ligues
```

Depuis Rakorn 2.0, le jeu ne quitte plus l'accueil : chaque page est une
**fenêtre** posée dessus (`/home?fenetre=marche`, `…=codex`…). Au bureau, la
prise est cadrée sur la fenêtre seule — l'accueil assombri derrière et la barre
du bas, avec leurs pastilles du moment, n'appartiennent pas à l'écran montré.
Au téléphone, tenu debout, on garde l'écran entier. Avant chaque prise, le
script referme ce qu'un compte reçoit en arrivant : la présentation, la visite
guidée et les grandes annonces des proclamations non lues.

La conquête est la fenêtre `conquete` : la carte du monde au bureau, une liste
de zones au doigt. Au bureau, elle passe par le **banc d'essai** du jeu, qui
n'existe qu'en développement — son rayon « Conquête » peint la carte (conflits,
carte prise, tout à la fois) sans rien écrire — et la fiche d'un territoire
s'ouvre par `__ouvrirLeTiroir`. Les cinq prises partagent le même cadrage : le
script attend toutes les tuiles, et épuise d'abord la visite de la conquête,
qui déplacerait la carte. La liste du téléphone, elle, ne lit pas le banc : ses
vues montrent ce que la partie locale tient vraiment — les zones, une zone
dépliée, la fiche d'un territoire tenu, disputé ou tenu par une autre maison.

Il faut pour cela que la pile locale soit debout : Postgres et Redis
(`docker compose up -d`, ports 5433 et 6380), l'API sur 3001, le jeu sur 3000.
Le script forge son jeton avec le secret de développement plutôt que de passer
par l'écran de connexion — un mot de passe de moins à tenir à jour dans un
script.
