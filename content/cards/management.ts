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
      { front: r`Cinq forces de Porter`, back: r`clients, fournisseurs, nouveaux entrants, produits de substitution, concurrence du secteur (l'État agit en plus, hors modèle)` },
      { front: r`Méso-environnement`, back: r`acteurs qui influencent spécifiquement les relations d'un secteur, d'une branche ou d'une filière` },
      { front: r`Barrières à l'entrée`, back: r`économies d'échelle, différenciation, besoins en capitaux, coûts de transfert, avantages de coût, accès à la distribution, brevets` },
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
      { front: r`Autorité staff`, back: r`conseille, informe, aide ; ne décide pas, suggère` },
      { front: r`Centralisation / décentralisation`, back: r`autorité au sommet chez quelques-uns / partagée jusqu'aux niveaux inférieurs ; la différence tient à la délégation` },
      { front: r`Cinq critères de découpage (long support)`, back: r`fonction, produit, géographie, client, matrice` },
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
      { front: r`Processus de gestion`, back: r`planifier, organiser, diriger, contrôler` },
      { front: r`Herzberg`, back: r`motivation (travail, succès, considération, responsabilité, avancement) / hygiène (conditions, politiques, supervision, collègues, salaire)` },
      { front: r`Likert`, back: r`autoritaire, autoritaire paternaliste, consultatif, participatif (le meilleur)` },
      { front: r`Contrôle : trois étapes`, back: r`mesurer les résultats, identifier les écarts aux standards, corriger` },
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
      { front: r`Approche atomistique`, back: r`le tout = somme d'éléments simples étudiés séparément (Descartes, Claude Bernard)` },
      { front: r`Régulation : trois niveaux`, back: r`global (marché), organique (service), individuel (formation)` },
      { front: r`Système selon Courbon`, back: r`boîte noire : entrées → transformation → sorties, avec régulation` },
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
