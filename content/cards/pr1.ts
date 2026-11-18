import type { CardDeck } from "@/content/types";

const r = String.raw;

export const pr1: CardDeck = {
  title: "Flashcards — chapitre 1 (loi gaussienne)",
  cards: [
    { front: r`Densité de $\mathcal N(m,\sigma^2)$`, back: r`$f(x)=\frac1{\sigma\sqrt{2\pi}}e^{-(x-m)^2/(2\sigma^2)}$` },
    { front: r`Fonction caractéristique de $\mathcal N(m,\sigma^2)$`, back: r`$\Phi(w)=e^{imw}e^{-\sigma^2w^2/2}$` },
    { front: r`Fonction de répartition de $\mathcal N(m,\sigma^2)$`, back: r`$F(t)=\frac12\big[1+\operatorname{erf}\big(\frac{t-m}{\sigma\sqrt2}\big)\big]$` },
    { front: r`Règle $68$–$95$–$99{,}7$`, back: r`$P(|X-m|\le k\sigma)\approx0{,}683;\ 0{,}954;\ 0{,}997$ pour $k=1,2,3$` },
    { front: r`Somme de gaussiennes indépendantes`, back: r`$\mathcal N(m_1+m_2,\ \sigma_1^2+\sigma_2^2)$ : moyennes et variances s'ajoutent` },
    { front: r`Définition d'un vecteur gaussien`, back: r`Toute combinaison linéaire $\sum a_jX_j$ de ses composantes est gaussienne` },
    { front: r`Densité d'un vecteur gaussien ($C_X$ inversible)`, back: r`$\frac{1}{\sqrt{\det(2\pi C_X)}}\exp\big(-\frac12(x-m_X)^TC_X^{-1}(x-m_X)\big)$` },
    { front: r`Fonction caractéristique d'un vecteur gaussien`, back: r`$\Phi_X(w)=e^{i m_X^Tw}\,e^{-\frac12w^TC_Xw}$` },
    { front: r`Loi de $AX$ pour $X\sim\mathcal N(m,C)$`, back: r`$\mathcal N(Am,\ ACA^T)$` },
    { front: r`Les composantes d'un vecteur gaussien sont indépendantes quand ?`, back: r`Si et seulement si elles sont décorrélées ($C_X$ diagonale)` },
    { front: r`Contre-exemple « gaussiennes décorrélées mais dépendantes »`, back: r`$Y=WX$, $X\sim\mathcal N(0,\sigma^2)$, $W=\pm1$ indépendante : $\operatorname{cov}(X,Y)=0$ mais $|Y|=|X|$` },
    { front: r`Loi de $X_2$ sachant $X_1=x_1$ (vecteur gaussien)`, back: r`$\mathcal N\big(m_2+\frac{C_{12}}{C_{11}}(x_1-m_1),\ C_{22}-\frac{C_{12}^2}{C_{11}}\big)$` },
    { front: r`Que se passe-t-il si $\det C_X=0$ ?`, back: r`Pas de densité (vecteur dans un sous-espace), mais la fonction caractéristique existe` },
  ],
};
