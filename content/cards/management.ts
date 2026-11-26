import type { CardDeck } from "@/content/types";

const r = String.raw;

export const managementCards: Record<string, CardDeck> = {
  mg1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`PESTEL`, back: r`politique, économique, socioculturel, technologique, écologique, légal` },
      { front: r`SWOT`, back: r`forces, faiblesses, opportunités, menaces` },
      { front: r`Porter`, back: r`cinq forces du micro-environnement` },
      { front: r`SARL`, back: r`2 à 50 associés` },
      { front: r`SA`, back: r`au moins 7 actionnaires` },
      { front: r`RSE`, back: r`responsabilité sociétale` },
      { front: r`Rôle / objectif`, back: r`action / direction visée` },
    ],
  },
  mg2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`Fayol`, back: r`un seul chef, hiérarchie` },
      { front: r`Taylor`, back: r`spécialisation fonctionnelle` },
      { front: r`Line / staff`, back: r`commande / conseille` },
      { front: r`Divisionnelle`, back: r`produit, zone ou client` },
      { front: r`Matricielle`, back: r`deux autorités` },
      { front: r`Organigramme`, back: r`schéma de la structure` },
    ],
  },
  mg3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`Marketing mix`, back: r`produit, prix, distribution, communication` },
      { front: r`Écrémage / pénétration`, back: r`prix haut / prix bas` },
      { front: r`Maslow`, back: r`physiologique, sécurité, appartenance, estime, accomplissement` },
      { front: r`Styles`, back: r`directif, persuasif, participatif, délégatif` },
      { front: r`Décisions`, back: r`stratégique, tactique, opérationnelle` },
      { front: r`Freins`, back: r`inhibitions, peurs, risques` },
    ],
  },
  mg4: {
    title: "Flashcards — chapitre 4",
    cards: [
      { front: r`Taylor`, back: r`OST, temps et mouvements` },
      { front: r`Fayol`, back: r`six fonctions, principes d'administration` },
      { front: r`Mayo`, back: r`Hawthorne, relations humaines` },
      { front: r`Maslow`, back: r`hiérarchie des besoins` },
      { front: r`Système`, back: r`éléments en interaction, objectif, régulation` },
      { front: r`Atomistique`, back: r`ignore l'environnement` },
    ],
  },
  mg5: {
    title: "Flashcards — chapitre 5",
    cards: [
      { front: r`Point mort`, back: r`$Q^*=CF/(p-v)$` },
      { front: r`Coût moyen`, back: r`$v+CF/Q$` },
      { front: r`Espérance`, back: r`$\sum p_ix_i$` },
      { front: r`Wald`, back: r`maximin` },
      { front: r`Savage`, back: r`minimax des regrets` },
      { front: r`Hurwicz`, back: r`$(1-\alpha)m+\alpha M$` },
      { front: r`Laplace`, back: r`équiprobabilité` },
      { front: r`Arbre`, back: r`résoudre de droite à gauche` },
    ],
  },
};
