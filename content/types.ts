export type QuizKind = "rappel" | "compréhension" | "application" | "charnière";

export type QuizQuestion = {
  kind: QuizKind;
  /** énoncé (texte + LaTeX entre $…$) */
  q: string;
  choices: string[];
  /** indice de la bonne réponse dans `choices` */
  answer: number;
  /** explication affichée après la réponse */
  explain: string;
  /**
   * Pour les questions charnières : diagnostic associé à chaque mauvaise réponse
   * (même ordre que `choices`, chaîne vide pour la bonne réponse).
   */
  diagnostics?: string[];
};

export type QuizData = {
  title: string;
  questions: QuizQuestion[];
};

export type Flashcard = { front: string; back: string };

export type CardDeck = {
  title: string;
  cards: Flashcard[];
};
