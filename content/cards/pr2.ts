import type { CardDeck } from "@/content/types";

const r = String.raw;

export const pr2: CardDeck = {
  title: "Flashcards — chapitre 2 (convergence)",
  cards: [
    { front: r`Convergence en moyenne d'ordre $k$`, back: r`$E\big[|X_n-X|^k\big]\to0$ ($k=1$ : moyenne, $k=2$ : quadratique)` },
    { front: r`Convergence en probabilité`, back: r`$\forall\epsilon>0,\ P(|X_n-X|\ge\epsilon)\to0$` },
    { front: r`Convergence presque sûre`, back: r`$P\big(\lim X_n=X\big)=1$` },
    { front: r`Convergence en loi : trois caractérisations`, back: r`$F_{X_n}\to F_X$ (points de continuité) ; $\phi_{X_n}\to\phi_X$ ; $E[g(X_n)]\to E[g(X)]$ pour $g$ continue bornée` },
    { front: r`Hiérarchie des convergences`, back: r`p.s. $\Rightarrow$ proba $\Rightarrow$ loi ; m.q. $\Rightarrow$ moyenne $\Rightarrow$ proba. Pas de réciproque.` },
    { front: r`Inégalité de Markov`, back: r`$X\ge0$ : $P(X\ge a)\le\frac{E[X]}{a}$` },
    { front: r`Inégalité de Bienaymé-Tchebychev`, back: r`$P(|X-E[X]|>k\sigma)\le\frac1{k^2}$, ou $\le\frac{\sigma^2}{k^2}$ pour un écart $k$` },
    { front: r`Critère pour la convergence en probabilité vers $c$`, back: r`$E[X_n]\to c$ et $\operatorname{var}(X_n)\to0$` },
    { front: r`Convergence m.q. vers $c$`, back: r`$E[(X_n-c)^2]=\operatorname{var}(X_n)+(E[X_n]-c)^2\to0$` },
    { front: r`Condition suffisante de Borel-Cantelli`, back: r`$\sum_nP(|X_n-X|>\epsilon)<\infty\Rightarrow X_n\xrightarrow{p.s.}X$` },
    { front: r`Loi faible et loi forte des grands nombres`, back: r`i.i.d. de moyenne $m$ : $M_n=\frac1n\sum X_k\to m$ en probabilité (faible) et presque sûrement (forte)` },
    { front: r`Théorème de la limite centrale`, back: r`$\frac{S_n-nm}{\sigma\sqrt n}\xrightarrow{L}\mathcal N(0,1)$, donc $S_n\approx\mathcal N(nm,n\sigma^2)$` },
    { front: r`$\mathcal B(n,\lambda/n)$ pour $n\to\infty$`, back: r`Converge en loi vers $\mathcal P(\lambda)$ (via $\phi\to e^{\lambda(e^{iw}-1)}$)` },
  ],
};
