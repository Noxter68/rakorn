# Les pubs Meta de Rakorn

Six visuels, chacun en trois formats, aux tailles que Meta recommande
(Ads Guide, relu le 15 décembre 2026). Les PNG sont dans `rendus/`.

| Format | Taille | Ratio | Où il s'affiche | Écran du téléphone |
|---|---|---|---|---|
| `story` | 1440 × 2560 | 9:16 | Stories et Reels, Facebook et Instagram | **Tout l'écran** |
| `feed` | 1440 × 1800 | 4:5 | Fil Facebook et Instagram | La plus grande place dans le fil |
| `carre` | 1440 × 1440 | 1:1 | Carrousels, colonne de droite, Marketplace, recherche | Le plus petit |

Meta accepte aussi les mêmes ratios en 1080 px de large (1080 × 1920,
1080 × 1350, 1080 × 1080). Les masters en 1440 px restent nets sur les grands
téléphones.

**Les zones de sécurité des Stories et des Reels**, d'après Meta : rien
d'important dans les 14 % du haut (le nom de la page), les 35 % du bas (la
légende et le bouton) et 6 % sur chaque côté. En Stories, le logo, le titre,
les chiffres et l'appel tiennent en haut de la bande sûre ; les personnages
viennent dessous, visages avant 65 % de la hauteur, et descendent jusqu'en bas
de l'écran, où la légende de Meta se pose sur eux sans rien cacher d'important.
`controle-zones-stories.jpg` montre les six Stories avec ces zones en rouge.

**Pas de bouton dessiné.** « Entrer dans Rakorn » est écrit en signature, pas
en bouton : Meta refuse les images qui imitent une fonction absente (faux
bouton, fausse notification), et pose lui-même le vrai bouton d'action, à
choisir dans le gestionnaire de publicités (« Jouer », « S'inscrire »…).

## Les six pubs

| Pub | Titre | Ce qu'elle montre |
|---|---|---|
| `marche` | Ici, les prix / c'est vous. | La boucle récolter, forger, vendre ; le Marché sur téléphone |
| `campagne` | Huit terres. / 120 créatures. | Trois boss de la Campagne : Rouvre l'Ancien, Sombrefer, Malachar |
| `compagnon` | Quelqu'un marche / à vos côtés. | La Paladine de l'Aube, le Spectre couronné, le Chevalier revenant |
| `voyage` | Prenez / la route. | La caravane royale et le Voyage sur téléphone |
| `conquete` | 112 terres. / Prenez-les. | Les fortifications et les bannières sur la carte du royaume |
| `faille` | Et tout en bas, / la légende. | Vaeldor et l'Archonte de cendre, la Faille du niveau 60 |

### Les six pubs « gameplay » (pour le test A/B)

Le vrai jeu en grand : la capture de bureau seule, recadrée, sans téléphone devant.
En carré, la capture occupe le haut et le texte se centre dessous.
Fichiers `rakorn-gameplay-*` dans chaque dossier de `rendus/`.

| Pub | Titre | Écrans |
|---|---|---|
| `gameplay-marche` | Achetez. Vendez. / Fixez vos prix. | Le Marché |
| `gameplay-metiers` | Forgez pour / tout le royaume. | Les Métiers, une recette |
| `gameplay-conquete` | 112 terres. / Prenez-les. | La carte de la Conquête, les régions en cartes |
| `gameplay-faille` | La Faille / sous le Trône. | Le campement du raid |
| `gameplay-crypte` | La Crypte / de la Veillée. | Les cinq paliers de la Crypte |
| `gameplay-heros` | Équipez / votre héros. | L'équipement de Dorn et son sac |

Les textes et les chiffres viennent de la vitrine (`src/lib/vitrine/recit.ts`).
Aucune promesse qui n'y soit pas : ni « gratuit », ni date.

## Refaire un rendu

```bash
node pubs-meta/rendre.mjs                  # les 36 images, une minute
node pubs-meta/rendre.mjs gameplay carre   # les 6 carrés gameplay
node pubs-meta/rendre.mjs compagnon story  # une seule
node pubs-meta/rendre.mjs story --zones    # contrôle des zones, dans rendus-zones/
```

Pour retoucher une pub, ouvrir `gabarit.html?pub=voyage&format=feed` dans un
navigateur : les textes et les positions sont dans `pubs.js`, le style dans
`gabarit.css`. Les images viennent directement de `../rpg-game` et de
`public/captures` : le dossier `rpg-game` doit rester à côté de
`rakorn-landing`.

Les polices Cinzel et Inter (licence OFL) sont copiées dans `polices/`.
