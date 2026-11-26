import type { CardDeck } from "@/content/types";

const r = String.raw;

export const macroCards: Record<string, CardDeck> = {
  ec1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`Ressources = emplois`, back: r`$P+M=CI+CF+FBCF+\Delta S+X$` },
      { front: r`PIB demande`, back: r`$C+I+G+X-M$` },
      { front: r`CI / CF`, back: r`pour produire / pour un besoin` },
      { front: r`Investissement`, back: r`FBCF et variation des stocks` },
      { front: r`Répartition primaire`, back: r`revenus de l'activité` },
      { front: r`Répartition secondaire`, back: r`redistribution` },
      { front: r`Résident`, back: r`au moins un an sur le territoire` },
    ],
  },
  ec2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`PIB (3 voies)`, back: r`valeurs ajoutées, dépenses, revenus` },
      { front: r`Dépense`, back: r`$C+I+G+X-M$` },
      { front: r`Déflateur`, back: r`nominal / réel` },
      { front: r`RNDB`, back: r`$PNB+$ transferts nets` },
      { front: r`ENB`, back: r`$RNDB-CF$` },
      { front: r`Économie grise / noire`, back: r`légale dissimulée / illégale` },
      { front: r`IDH`, back: r`santé, éducation, revenu ; de 0 à 1` },
      { front: r`TCAM`, back: r`$(Y_f/Y_i)^{1/n}-1$` },
    ],
  },
  ec3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`Laspeyres`, back: r`$\sum p_tq_0/\sum p_0q_0$` },
      { front: r`Paasche`, back: r`$\sum p_tq_t/\sum p_0q_t$` },
      { front: r`Fisher`, back: r`$\sqrt{LP}$` },
      { front: r`Désinflation / déflation`, back: r`ralentit / prix en baisse` },
      { front: r`Stagflation`, back: r`stagnation et inflation` },
      { front: r`Taux réel`, back: r`$\approx i-\pi$` },
      { front: r`Boucle salaire-prix`, back: r`salaires et prix s'entraînent` },
      { front: r`TMM`, back: r`taux moyen du marché interbancaire` },
    ],
  },
  ec4: {
    title: "Flashcards — chapitre 4",
    cards: [
      { front: r`Actifs`, back: r`$L=N+U$` },
      { front: r`Chômage`, back: r`$U/L$` },
      { front: r`Activité`, back: r`$L/$ âge de travailler` },
      { front: r`BIT`, back: r`sans emploi, disponible, en recherche` },
      { front: r`Frictionnel`, back: r`transition` },
      { front: r`Conjoncturel`, back: r`demande en baisse` },
      { front: r`Okun`, back: r`croissance ↑, chômage ↓` },
    ],
  },
};
