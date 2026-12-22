import type { Metadata } from "next";
import { Barre, Pied, Rail } from "@/components/vitrine/cadre";
import {
  Boucle,
  Campagne,
  Cloture,
  Compagnon,
  Conquete,
  Ensemble,
  Forge,
  Heros,
  Joueurs,
  Legende,
  Lice,
  Marche,
  Ouverture,
  PremiersPas,
  Voyage,
} from "@/components/vitrine/chapitres";
import { Mouvement } from "@/components/vitrine/mouvement";

export const metadata: Metadata = {
  title: "Rakorn — le RPG où l'économie appartient aux joueurs",
  description:
    "Récoltez, forgez, vendez. Dix métiers, un compagnon qui part en mission, une caravane sur les routes du royaume, une guilde, et un raid pour les héros de niveau 60.",
};

/**
 * La vitrine, en descente.
 *
 * Neuf chapitres, du plus simple au plus profond : ce qu'on a en main à la
 * première minute, la boucle récolter-fabriquer-vendre, le Marché, le héros,
 * la Campagne, le Compagnon (niveau 18), le Voyage, ce qui se fait à
 * plusieurs (niveau 30) et ce qui attend au niveau 60. Le rail de gauche dit
 * où l'on en est de la descente ; `Mouvement` est le seul code qui écoute le
 * défilement.
 *
 * Rien n'est demandé au réseau : la page est entièrement statique.
 */
export default function Vitrine() {
  return (
    <>
      <Mouvement />
      <Barre />
      <Rail />
      <main className="vt">
        <Ouverture />
        <PremiersPas />
        <Boucle />
        <Marche />
        <Forge />
        <Heros />
        <Campagne />
        <Compagnon />
        <Voyage />
        <Ensemble />
        <Lice />
        <Conquete />
        <Legende />
        <Joueurs />
        <Cloture />
      </main>
      <Pied />
    </>
  );
}
