import type { CardDeck } from "@/content/types";

const r = String.raw;

export const pr5: CardDeck = {
  title: "Flashcards — chapitre 5 (chaînes de Markov)",
  cards: [
    { front: r`Propriété de Markov`, back: r`$P(X_n\mid X_1..X_{n-1})=P(X_n\mid X_{n-1})$ : le futur est indépendant du passé sachant le présent` },
    { front: r`Chaîne homogène`, back: r`$P(X_{n+1}=j\mid X_n=i)$ ne dépend pas de $n$` },
    { front: r`Matrice de transition`, back: r`$\pi=[p_{ij}]$, $p_{ij}=P(i\to j)$, $p_{ij}\ge0$, chaque ligne somme à $1$` },
    { front: r`Équation de Chapman-Kolmogorov`, back: r`$P(X_s=j\mid X_n=i)=\sum_kP(X_s=j\mid X_u=k)P(X_u=k\mid X_n=i)$ ($n<u<s$)` },
    { front: r`Transition en $n$ pas`, back: r`$\pi^{(n)}=\pi^n$ (puissance de la matrice)` },
    { front: r`Loi conjointe`, back: r`$P(X_0=i_0,\dots,X_n=i_n)=P(X_0=i_0)\,p_{i_0i_1}\cdots p_{i_{n-1}i_n}$` },
    { front: r`Vecteur d'état à l'instant $n$`, back: r`$p_n=p_0\pi^n$ (vecteur ligne)` },
    { front: r`Loi stationnaire`, back: r`$p=p\pi$ avec $\sum p_i=1$ : invariante par un pas de la chaîne` },
    { front: r`Matrice régulière`, back: r`Il existe $n_0$ avec $\pi^{n_0}$ à termes tous strictement positifs` },
    { front: r`Théorème de convergence (admis)`, back: r`$\pi$ régulière : $\pi^n\to$ matrice de lignes égales à l'unique loi stationnaire $p_\infty$` },
    { front: r`Loi stationnaire d'une chaîne à 2 états`, back: r`$\pi=\begin{pmatrix}1-a&a\\b&1-b\end{pmatrix}$ : $p_\infty=\big(\frac b{a+b},\frac a{a+b}\big)$` },
    { front: r`État absorbant`, back: r`$p_{ii}=1$ : on ne le quitte plus` },
  ],
};
