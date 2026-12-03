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
      { front: r`Opérateurs bit à bit`, back: r`$\texttt{\&}$, $\texttt{\textbar{}}$, $\texttt{\textasciicircum{}}$, $\texttt{\textless{}\textless{}}$, $\texttt{\textgreater{}\textgreater{}}$, $\texttt{\textasciitilde{}}$` },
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
  al1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`Étapes de résolution`, back: r`comprendre, reformuler, exemples, pseudo-code, structure de données, coder, tester` },
      { front: r`Boucle $\texttt{pour}$`, back: r`nombre de répétitions connu` },
      { front: r`Boucle $\texttt{tant que}$`, back: r`test avant, $0$ ou plusieurs tours` },
      { front: r`Boucle $\texttt{répéter}$`, back: r`test après, au moins un tour` },
      { front: r`$\texttt{selon}$`, back: r`sélecteur entier, caractère, énumération ou booléen` },
      { front: r`$\texttt{div}$ et $\texttt{mod}$`, back: r`quotient et reste de la division entière` },
    ],
  },
  al2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`Indices`, back: r`premier indice $=1$ en algorithmique` },
      { front: r`$\texttt{position(s1, s2)}$`, back: r`première occurrence de $\texttt{s1}$ dans $\texttt{s2}$, $0$ sinon` },
      { front: r`$\texttt{copie(s, i, n)}$`, back: r`sous-chaîne de $n$ caractères à partir de $i$` },
      { front: r`Adresse $\texttt{T[i]}$`, back: r`$\texttt{@T + (i-1) * taille}$` },
      { front: r`Matrice`, back: r`tableau de tableaux ; stockage par lignes` },
    ],
  },
  al3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`Procédure`, back: r`zéro ou plusieurs résultats` },
      { front: r`Fonction`, back: r`un seul résultat, $\texttt{Retourner}$` },
      { front: r`Par valeur`, back: r`copie : l'original est inchangé` },
      { front: r`Par adresse`, back: r`$\texttt{var}$, $\texttt{@}$ ou $\texttt{résultat}$ : l'original est modifié` },
      { front: r`Variable locale`, back: r`visible dans le module seulement` },
    ],
  },
  al4: {
    title: "Flashcards — chapitre 4",
    cards: [
      { front: r`Cas de base`, back: r`condition d'arrêt qui renvoie une valeur directe` },
      { front: r`Progression`, back: r`chaque appel rapproche du cas de base` },
      { front: r`Pile`, back: r`LIFO : un cadre par appel` },
      { front: r`Récursivité croisée`, back: r`$\texttt{Pair}$ et $\texttt{Impair}$ s'appellent` },
      { front: r`Fibonacci récursif`, back: r`double appel : coût exponentiel` },
    ],
  },
  al5: {
    title: "Flashcards — chapitre 5",
    cards: [
      { front: r`Enregistrement`, back: r`champs de types différents` },
      { front: r`Accès à un champ`, back: r`$\texttt{E.champ}$` },
      { front: r`Lecture, écriture`, back: r`champ par champ, jamais $\texttt{Lire(E)}$` },
      { front: r`Affectation globale`, back: r`$\texttt{E1 ← E}$ recopie tous les champs` },
      { front: r`Tableau d'enregistrements`, back: r`$\texttt{Tableau[1..N] de Eleve}$` },
    ],
  },
  al6: {
    title: "Flashcards — chapitre 6",
    cards: [
      { front: r`Fichier texte`, back: r`lignes, accès séquentiel` },
      { front: r`Fichier typé`, back: r`blocs de même taille, accès direct` },
      { front: r`Modes texte`, back: r`$\texttt{r}$ lecture, $\texttt{w}$ création, $\texttt{a}$ ajout` },
      { front: r`Modes typés`, back: r`$\texttt{rb}$, $\texttt{rb+}$, $\texttt{wb}$, $\texttt{ab}$` },
      { front: r`Mise à jour`, back: r`$\texttt{Lire}$, $\texttt{Positionner(f, p)}$, $\texttt{Écrire}$` },
      { front: r`$\texttt{Fin\_fichier}$`, back: r`à tester avant chaque lecture` },
    ],
  },
  al8: {
    title: "Flashcards — chapitre 8, partie 1",
    cards: [
      { front: r`Liste chaînée`, back: r`éléments (info, suivant) reliés par pointeurs ; tête = adresse du premier` },
      { front: r`Fin de liste`, back: r`$\texttt{Suivant = Nil}$ ; liste vide : $\texttt{Tête = Nil}$` },
      { front: r`Parcours`, back: r`pointeur auxiliaire $\texttt{P := Tête}$ ; arrêt à $\texttt{P = Nil}$` },
      { front: r`Insertion en tête`, back: r`$\texttt{P\^{}.Suivant := Tête}$ puis $\texttt{Tête := P}$` },
      { front: r`Suppression du premier`, back: r`$\texttt{P := Tête}$ ; $\texttt{Tête := P\^{}.Suivant}$ ; $\texttt{Libérer(P)}$` },
      { front: r`Suppression d'un élément`, back: r`garder $\texttt{Prec}$ ; cas du premier à part` },
      { front: r`Insertion à la position $\texttt{pos}$`, back: r`repérer l'élément $\texttt{pos}-1$ ; $\texttt{pos}=1$ : tête ; $\texttt{pos}=nb+1$ : queue ; hors de $[1,nb+1]$ : impossible` },
      { front: r`Liste triée ?`, back: r`comparer chaque élément au suivant, s'arrêter au premier couple mal ordonné ; liste non vide` },
    ],
  },
  al8b: {
    title: "Flashcards — chapitre 8, partie 2",
    cards: [
      { front: r`Liste double`, back: r`pointeurs $\texttt{Prec}$ et $\texttt{Suivant}$` },
      { front: r`Liste circulaire`, back: r`dernier élément pointe sur le premier ; arrêt au retour au point de départ` },
      { front: r`Récursivité sur liste`, back: r`cas de base : liste vide ; sinon traiter la tête puis le reste` },
      { front: r`Inverser en place`, back: r`sauvegarder le suivant avant de rompre le lien` },
      { front: r`Libérer une liste circulaire`, back: r`couper le cycle d'abord` },
      { front: r`Suppression dans une liste bidirectionnelle`, back: r`premier : $\texttt{Tete}$ avance ; dernier : $\texttt{Queue}$ recule ; unique : les deux passent à $\texttt{Nil}$ ; sinon relier précédent et suivant` },
      { front: r`Anneau`, back: r`ni premier ni dernier : on s'arrête en retombant sur l'élément de départ ($\texttt{Répéter}$)` },
      { front: r`Création récursive de $n$ éléments`, back: r`$n\le 0$ : $\texttt{Nil}$ ; sinon allouer, lire, $\texttt{Suivant}\leftarrow$ liste de $n-1$ (lecture à l'empilement)` },
    ],
  },
  al7: {
    title: "Flashcards — chapitre 7",
    cards: [
      { front: r`Pointeur`, back: r`variable qui contient l'adresse d'une autre` },
      { front: r`$\texttt{@x}$ et $\texttt{p\^{}}$`, back: r`adresse de $\texttt{x}$ ; valeur pointée par $\texttt{p}$` },
      { front: r`$\texttt{Nil}$`, back: r`ne pointe nulle part ($\texttt{NULL}$ en C)` },
      { front: r`Mémoire d'un programme`, back: r`text, data, stack (pile), heap (tas)` },
      { front: r`$\texttt{Allouer}$, $\texttt{Libérer}$`, back: r`réserver et rendre un bloc du tas` },
      { front: r`Pointeur pendant`, back: r`non initialisé : adresse aléatoire` },
    ],
  },
  al9: {
    title: "Flashcards — chapitre 9",
    cards: [
      { front: r`Pile`, back: r`LIFO : $\texttt{Empiler}$, $\texttt{Dépiler}$, sommet` },
      { front: r`File`, back: r`FIFO : $\texttt{Enfiler}$, $\texttt{Défiler}$` },
      { front: r`Pile statique`, back: r`tableau et $\texttt{plafond}$` },
      { front: r`File dynamique`, back: r`pointeurs de tête et de queue` },
      { front: r`Usages`, back: r`appels de procédures, annulation (pile) ; processus en attente, impression (file)` },
      { front: r`File par liste circulaire`, back: r`un seul pointeur $f$ sur le dernier ; le premier est $\texttt{f\^{}.Suivant}$` },
      { front: r`Défiler (liste circulaire)`, back: r`si $\texttt{f\^{}.Suivant = f}$ : un seul élément, $f\leftarrow\texttt{Nil}$ ; sinon $\texttt{f\^{}.Suivant}$ saute le premier` },
      { front: r`Type abstrait`, back: r`nom, ensemble de valeurs et opérations (primitives)` },
    ],
  },
  al10: {
    title: "Flashcards — chapitre 10",
    cards: [
      { front: r`Niveau, hauteur`, back: r`niveau de la racine $=0$ ; hauteur $=$ niveau maximal` },
      { front: r`Parcours profondeur`, back: r`préfixe R,G,D ; infixe G,R,D ; postfixe G,D,R` },
      { front: r`Parcours largeur`, back: r`niveau par niveau, avec une file` },
      { front: r`ABR`, back: r`gauche $\le$ racine $\le$ droite (doublon à droite)` },
      { front: r`Suppression ABR`, back: r`feuille ; un fils ; deux fils : successeur ou prédécesseur` },
      { front: r`Arbre balancé`, back: r`pour chaque nœud, les hauteurs des sous-arbres gauche et droit diffèrent d'au plus $1$` },
      { front: r`ABR dégénéré`, back: r`valeurs insérées dans l'ordre : une liste, hauteur $N-1$, recherche en $O(N)$` },
    ],
  },
  al11: {
    title: "Flashcards — chapitre 11",
    cards: [
      { front: r`Graphe orienté`, back: r`arcs (couples) ; non orienté : arêtes (paires)` },
      { front: r`Matrice d'adjacence`, back: r`symétrique si non orienté ; $n^2$ cases` },
      { front: r`Listes d'adjacence`, back: r`liste des sommets, liste des voisins de chacun` },
      { front: r`BFS / DFS`, back: r`file / pile ; couleurs blanc, gris, noir` },
      { front: r`Tableau $\pi$ (pères)`, back: r`$\pi[s]$ : le sommet qui a colorié $s$ en gris ; $\text{null}$ pour une racine ; on remonte les pères pour lire un chemin` },
      { front: r`Matrice d'incidence (orienté)`, back: r`$+1$ départ de l'arc, $-1$ arrivée, $0$ sinon ; ligne de zéros : sommet isolé` },
      { front: r`Circuit avec DFS`, back: r`un successeur gris (ancêtre sur la pile) ferme un circuit ; un successeur noir ne prouve rien` },
      { front: r`Dijkstra`, back: r`coûts positifs ; sommet gris de $d$ minimal ; relâchement des arcs` },
    ],
  },
  en1: {
    title: "Flashcards — English 1",
    cards: [
      { front: r`Past perfect`, back: r`$\texttt{had}$ + participle: action before another past action` },
      { front: r`Past perfect continuous`, back: r`$\texttt{had been}$ + verb-ing: duration before a past moment` },
      { front: r`Words with $\texttt{self-}$`, back: r`self-confidence, self-esteem, self-reliant` },
      { front: r`Describing qualities`, back: r`adjectives and synonyms for character` },
    ],
  },
  en2: {
    title: "Flashcards — English 2",
    cards: [
      { front: r`Past habits`, back: r`$\texttt{used to}$ (actions and states), $\texttt{would}$ (repeated actions only)` },
      { front: r`Annoying habit`, back: r`$\texttt{always}$ + present continuous` },
      { front: r`Future in the past`, back: r`$\texttt{was going to}$, $\texttt{would}$ + infinitive` },
      { front: r`Verbs and nouns with the same form`, back: r`e.g. to $\texttt{screen}$ / a $\texttt{screen}$` },
    ],
  },
  en3: {
    title: "Flashcards — English 3",
    cards: [
      { front: r`Deduction about the past`, back: r`$\texttt{must have}$ (sure), $\texttt{might/could have}$ (possible), $\texttt{can't have}$ (impossible)` },
      { front: r`Deduction present, future`, back: r`$\texttt{must be}$, $\texttt{might be}$, $\texttt{can't be}$` },
      { front: r`Inversion`, back: r`auxiliary before the subject: «Never have I...», «Not only did he...»` },
      { front: r`Collocations: journalism`, back: r`verbs and nouns that go together in news writing` },
    ],
  },
  c4: {
    title: "Cartes — structures",
    cards: [
      { front: r`Définir une structure`, back: r`$\texttt{struct nom { champs };}$` },
      { front: r`Accès par un pointeur`, back: r`$\texttt{p->champ}$` },
      { front: r`Nouveau nom de type`, back: r`$\texttt{typedef struct nom Alias;}$` },
      { front: r`Tableau de structures`, back: r`$\texttt{rep[i].champ}$` },
      { front: r`Allouer une structure`, back: r`$\texttt{p = malloc(sizeof *p);}$` },
      { front: r`Ordre de libération`, back: r`les champs alloués, puis la structure` },
    ],
  },
  c5: {
    title: "Cartes — listes",
    cards: [
      { front: r`Liste vide`, back: r`$\texttt{L == NULL}$` },
      { front: r`Insertion en tête`, back: r`$O(1)$ : nouveau->suivant = L` },
      { front: r`Parcours`, back: r`$\texttt{for (p = L; p != NULL; p = p->suivant)}$` },
      { front: r`Supprimer`, back: r`relier la précédente, puis $\texttt{free}$` },
      { front: r`Liste double`, back: r`precedent et suivant` },
      { front: r`Éviter le cas de la tête`, back: r`utiliser un pointeur sur le lien` },
    ],
  },
  c6: {
    title: "Cartes — piles et files",
    cards: [
      { front: r`LIFO`, back: r`pile : sommet` },
      { front: r`FIFO`, back: r`file : queue puis tête` },
      { front: r`Pile chaînée`, back: r`le sommet est la tête` },
      { front: r`File circulaire`, back: r`indices modulo la capacité` },
      { front: r`File chaînée`, back: r`pointeurs tête et queue` },
      { front: r`Complexité`, back: r`toutes les opérations en $O(1)$` },
    ],
  },
};
