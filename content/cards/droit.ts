import type { CardDeck } from "@/content/types";

const r = String.raw;

export const droitCards: Record<string, CardDeck> = {
  dr1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`Droit objectif`, back: r`ensemble des règles édictées par l'État (définition par l'objet)` },
      { front: r`Droit subjectif`, back: r`prérogatives d'une personne face à autrui, garanties par le pouvoir public (définition par le sujet)` },
      { front: r`Caractères de la règle de droit`, back: r`générale (abstraite, impersonnelle), permanente, obligatoire` },
      { front: r`Permanente`, back: r`en vigueur tant qu'elle n'est pas abrogée (pas éternelle)` },
      { front: r`Hiérarchie des normes`, back: r`Constitution, conventions ratifiées, lois, décrets-lois, décrets, arrêtés` },
      { front: r`Lois (types)`, back: r`référendaires, organiques, ordinaires` },
      { front: r`Droit des affaires`, back: r`branche du droit privé qui organise le monde des affaires` },
      { front: r`Disciplines du droit des affaires`, back: r`entreprise, obligations et contrats, commercial, travail, fiscal, procédures, pénal des affaires` },
    ],
  },
  dr2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`Trois familles d'entreprises`, back: r`de personnes (EI, SNC, SCS, participation) ; de capitaux (SA, SCA) ; hybrides (SARL, SUARL)` },
      { front: r`SNC`, back: r`raison sociale ; responsabilité indéfinie et solidaire ; parts incessibles en principe` },
      { front: r`SCS`, back: r`≥ 2 commandités (responsables) + ≥ 2 commanditaires (apports) ; seuls les commandités gèrent` },
      { front: r`SA`, back: r`≥ 7 actionnaires ; 5 000 DT, 50 000 DT avec APE ; commerciale par la forme` },
      { front: r`SARL`, back: r`2 à 50 associés ; pas de capital minimum ; intuitu personae` },
      { front: r`Conditions communes`, back: r`consentement, capacité, objet, cause` },
      { front: r`Conditions propres`, back: r`apports, partage des bénéfices et des pertes, affectio societatis` },
      { front: r`Apports`, back: r`numéraire (SA : moitié, reste en 5 ans), nature (évalué), industrie (hors capital)` },
      { front: r`Sanction du contrat irrégulier`, back: r`nullité, avec régularisation possible` },
      { front: r`SA classique / moderne`, back: r`CA (3 à 12) + PDG / directoire (≤ 6 ans) + conseil de surveillance (3 à 12)` },
      { front: r`Auto-entrepreneur`, back: r`CA ≤ 75 000 DT ; contribution unique (0,5 % du CA)` },
      { front: r`ESS`, back: r`finalité sociale ; un membre, une voix ; lucrativité limitée` },
      { front: r`Libération différée des apports : dans quelle société ?`, back: r`seulement la SA, pour 50 % du capital (reste dans 5 ans) ; jamais en SARL` },
      { front: r`Apport en nature d'un PC avec facture : condition ?`, back: r`évaluation par le commissaire aux apports ; la facture ne suffit pas` },
      { front: r`Un mineur peut-il être associé ?`, back: r`oui en SA, SARL, commanditaire ; non en SNC, commandité, SUARL` },
      { front: r`Entreprise individuelle vs SUARL`, back: r`patrimoines confondus vs patrimoines séparés` },
      { front: r`Fonctionnaire associé d'une SCS`, back: r`seulement commanditaire (pas de cumul fonctionnaire/commerçant)` },
    ],
  },
  dr3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`Spécificités du droit commercial`, back: r`rapidité (liberté de preuve) et sécurité (rigueur)` },
      { front: r`Commerçant personne physique`, back: r`actes de commerce à titre professionnel, en son nom et pour son compte` },
      { front: r`Commerçant personne morale`, back: r`par la forme ou par l'objet` },
      { front: r`Obligations du commerçant`, back: r`immatriculation au RNE ; comptabilité (livre journal, livre d'inventaire)` },
      { front: r`Identifiant unique (RNE)`, back: r`l'identifiant fiscal (loi 2018-52, art. 14)` },
      { front: r`Immatriculation`, back: r`obligatoire, personnelle ; présomption simple de commerçant` },
      { front: r`Fonds de commerce`, back: r`biens meubles corporels et incorporels, clientèle obligatoire` },
      { front: r`Droit au bail`, back: r`renouvellement, sinon indemnité d'éviction` },
      { front: r`Opérations sur le fonds`, back: r`vente, location-gérance, apport en société, nantissement` },
      { front: r`Commercialité objective`, back: r`le principe : actes de commerce (production, circulation, entremise, spéculation)` },
      { front: r`Commercialité formelle`, back: r`exception : SA, SARL, SUARL, SCA sont commerciales même si leur activité est civile` },
      { front: r`Provision du chèque`, back: r`préalablement disponible à l'émission (moyen de paiement, pas de crédit)` },
      { front: r`Provision de la lettre de change`, back: r`disponible au plus tard à la date de paiement` },
    ],
  },
  dr4: {
    title: "Flashcards — chapitre 4",
    cards: [
      { front: r`Éléments de l'infraction`, back: r`légal, matériel, moral` },
      { front: r`Élément légal`, back: r`pas d'infraction sans texte ; pas d'analogie ; non-rétroactivité sauf loi plus douce` },
      { front: r`Élément matériel`, back: r`acte extériorisé (commission ou omission) ; tentative punie ; renonciation volontaire non punie` },
      { front: r`Élément moral`, back: r`imputabilité + culpabilité (faute intentionnelle)` },
      { front: r`Contravention`, back: r`1 à 15 jours d'emprisonnement` },
      { front: r`Délit`, back: r`16 jours à 5 ans` },
      { front: r`Crime`, back: r`plus de 5 ans (CPP, art. 122)` },
      { front: r`Délit d'initié`, back: r`usage d'une information privilégiée détenue à titre professionnel` },
    ],
  },
};
