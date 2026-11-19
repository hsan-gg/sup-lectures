import type { CardDeck } from "@/content/types";

const r = String.raw;

export const cCards: Record<string, CardDeck> = {
  c1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`Étapes d'un programme C`, back: r`édition, compilation ($\texttt{.o}$), édition de liens, exécution` },
      { front: r`$\texttt{scanf}$ et $\texttt{\&}$`, back: r`on passe l'adresse de la variable` },
      { front: r`Division entière`, back: r`$\texttt{7/2 = 3}$ ; $\texttt{(double)7/2 = 3.5}$` },
      { front: r`$\texttt{while}$ / $\texttt{do while}$`, back: r`test avant / test après (au moins un tour)` },
      { front: r`Opérateurs bit à bit`, back: r`$\texttt{\&}$, $\texttt{\textbar{}}$, $\texttt{\^{}}$, $\texttt{\textless{}\textless{}}$, $\texttt{\textgreater{}\textgreater{}}$, $\texttt{\~{}}$` },
      { front: r`$\texttt{goto}$`, back: r`sortie de boucles imbriquées vers une étiquette de la même fonction` },
      { front: r`Ternaire`, back: r`$\texttt{signe = x \textgreater{} 0 ? 1 : -1;}$` },
    ],
  },
  c2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`Tableau`, back: r`indices $0$ à $N-1$ ; pas de contrôle de bornes` },
      { front: r`Chaîne`, back: r`tableau de $\texttt{char}$ terminé par le caractère nul` },
      { front: r`$\texttt{fgets}$`, back: r`$\texttt{fgets(s, sizeof s, stdin)}$ à la place de $\texttt{gets}$` },
      { front: r`$\texttt{strcmp}$`, back: r`négatif, nul ou positif ; ne pas comparer avec $\texttt{==}$` },
      { front: r`Passage par valeur`, back: r`la fonction modifie une copie` },
      { front: r`Prototype`, back: r`déclaration avant l'appel : type de retour et paramètres` },
    ],
  },
  c3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`$\texttt{\&x}$ et $\texttt{*p}$`, back: r`adresse de $\texttt{x}$ ; valeur pointée par $\texttt{p}$` },
      { front: r`$\texttt{t[i]}$`, back: r`équivaut à $\texttt{*(t + i)}$` },
      { front: r`$\texttt{malloc}$`, back: r`réserve $\texttt{n}$ octets ; tester $\texttt{NULL}$` },
      { front: r`$\texttt{realloc}$`, back: r`pointeur temporaire : l'ancien bloc reste valide en cas d'échec` },
      { front: r`$\texttt{free}$`, back: r`un $\texttt{free}$ par $\texttt{malloc}$ ; $\texttt{p = NULL}$ ensuite` },
      { front: r`Pointeur sur pointeur`, back: r`pour modifier un pointeur de l'appelant` },
      { front: r`Chaîne sur le tas`, back: r`$\texttt{malloc(len + 1)}$ pour le caractère nul` },
    ],
  },
  algo1: {
    title: "Flashcards — chapitre 8, partie 1",
    cards: [
      { front: r`Liste chaînée`, back: r`éléments (info, suivant) reliés par pointeurs ; tête = adresse du premier` },
      { front: r`Fin de liste`, back: r`$\texttt{Suivant = Nil}$ ; liste vide : $\texttt{Tête = Nil}$` },
      { front: r`Parcours`, back: r`pointeur auxiliaire $\texttt{P := Tête}$ ; arrêt à $\texttt{P = Nil}$` },
      { front: r`Insertion en tête`, back: r`$\texttt{P\^{}.Suivant := Tête}$ puis $\texttt{Tête := P}$` },
      { front: r`Suppression du premier`, back: r`$\texttt{P := Tête}$ ; $\texttt{Tête := P\^{}.Suivant}$ ; $\texttt{Libérer(P)}$` },
      { front: r`Suppression d'un élément`, back: r`garder $\texttt{Prec}$ ; cas du premier à part` },
    ],
  },
  algo2: {
    title: "Flashcards — chapitre 8, partie 2",
    cards: [
      { front: r`Liste double`, back: r`pointeurs $\texttt{Prec}$ et $\texttt{Suivant}$` },
      { front: r`Liste circulaire`, back: r`dernier élément pointe sur le premier ; arrêt au retour au point de départ` },
      { front: r`Récursivité sur liste`, back: r`cas de base : liste vide ; sinon traiter la tête puis le reste` },
      { front: r`Inverser en place`, back: r`sauvegarder le suivant avant de rompre le lien` },
      { front: r`Libérer une liste circulaire`, back: r`couper le cycle d'abord` },
    ],
  },
};
