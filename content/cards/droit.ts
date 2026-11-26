import type { CardDeck } from "@/content/types";

const r = String.raw;

export const droitCards: Record<string, CardDeck> = {
  dr1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`Hiérarchie`, back: r`Constitution, traités, lois organiques, lois, décrets, arrêtés` },
      { front: r`Droit commun des contrats`, back: r`COC` },
      { front: r`COC art. 453`, back: r`signature` },
      { front: r`COC art. 453 bis`, back: r`document électronique` },
      { front: r`Livres de commerce`, back: r`preuve entre commerçants` },
      { front: r`Spécial / général`, back: r`le spécial l'emporte` },
    ],
  },
  dr2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`COC art. 2`, back: r`capacité, volonté, objet, cause` },
      { front: r`Art. 43`, back: r`erreur, dol, violence` },
      { front: r`Art. 242`, back: r`force obligatoire` },
      { front: r`Art. 243`, back: r`bonne foi` },
      { front: r`Art. 278`, back: r`perte subie et gain manqué` },
      { front: r`Art. 83`, back: r`responsabilité pour faute` },
      { front: r`Rescision`, back: r`1 an en principe` },
      { front: r`Majorité`, back: r`18 ans (loi 2010-39)` },
    ],
  },
  dr3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`Art. 2`, back: r`commerçant : profession, production, circulation, spéculation, entremise` },
      { front: r`Art. 4`, back: r`actes accessoires, présomption simple` },
      { front: r`Art. 189`, back: r`fonds : meubles affectés, clientèle obligatoire` },
      { front: r`Art. 189 bis`, back: r`rédaction par avocat` },
      { front: r`Location-gérance`, back: r`exploitant à ses risques, commerçant` },
      { front: r`Livres`, back: r`conservés 10 ans` },
    ],
  },
  dr4: {
    title: "Flashcards — chapitre 4",
    cards: [
      { front: r`Art. 2`, back: r`contrat de société` },
      { front: r`Personnalité morale`, back: r`immatriculation ; sauf participation` },
      { front: r`SARL`, back: r`2 à 50, apports` },
      { front: r`SUARL`, back: r`associé unique` },
      { front: r`SA`, back: r`≥ 7 actionnaires ; 5 000 / 50 000 DT` },
      { front: r`SNC`, back: r`responsabilité solidaire` },
      { front: r`Gérant SARL`, back: r`personne physique, 3 ans par défaut` },
      { front: r`Startup`, back: r`< 8 ans, < 100 salariés, < 15 MDT` },
    ],
  },
  dr5: {
    title: "Flashcards — chapitre 5",
    cards: [
      { front: r`Art. 413`, back: r`redressement et faillite` },
      { front: r`Art. 434`, back: r`cessation de paiement` },
      { front: r`Observation`, back: r`9 mois + 3` },
      { front: r`Date de cessation`, back: r`au plus 18 mois avant` },
      { front: r`Alerte`, back: r`pertes du tiers du capital` },
      { front: r`Règlement amiable`, back: r`avant cessation` },
    ],
  },
  dr6: {
    title: "Flashcards — chapitre 6",
    cards: [
      { front: r`Brevet`, back: r`nouveauté, activité inventive, application industrielle ; 20 ans` },
      { front: r`Marque`, back: r`10 ans renouvelables` },
      { front: r`Droit d'auteur`, back: r`vie + 50 ans` },
      { front: r`Droit moral`, back: r`inaliénable, imprescriptible` },
      { front: r`INPDP`, back: r`déclaration préalable` },
      { front: r`Consentement`, back: r`exprès et écrit` },
      { front: r`Rétractation`, back: r`10 jours ouvrables` },
      { front: r`Contrat en ligne`, back: r`adresse du vendeur, date d'acceptation` },
    ],
  },
};
