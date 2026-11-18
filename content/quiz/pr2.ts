import type { QuizData } from "@/content/types";

const r = String.raw;

export const pr2: QuizData = {
  title: "Quiz — chapitre 2 (convergence)",
  questions: [
    {
      kind: "rappel",
      q: r`Parmi ces implications, laquelle est vraie en général ?`,
      choices: [r`convergence en probabilité $\Rightarrow$ convergence presque sûre`, r`convergence presque sûre $\Rightarrow$ convergence en probabilité`, r`convergence en loi $\Rightarrow$ convergence en probabilité`, r`convergence en probabilité $\Rightarrow$ convergence en moyenne`],
      answer: 1,
      explain: r`La chaîne est : p.s. $\Rightarrow$ en probabilité $\Rightarrow$ en loi, et m.q. $\Rightarrow$ en moyenne $\Rightarrow$ en probabilité. Aucune réciproque n'est vraie en général.`,
    },
    {
      kind: "rappel",
      q: r`L'inégalité de Bienaymé-Tchebychev s'écrit, pour $k>0$ :`,
      choices: [r`$P(|X-E[X]|>k\sigma_X)\le\dfrac1k$`, r`$P(|X-E[X]|>k\sigma_X)\ge\dfrac1{k^2}$`, r`$P(|X-E[X]|>k)\le\dfrac{\sigma_X}{k^2}$`, r`$P(|X-E[X]|>k\sigma_X)\le\dfrac1{k^2}$`],
      answer: 3,
      explain: r`C'est $\frac{1}{k^2}$ ; avec l'écart $k$ non normalisé, elle devient $\frac{\sigma_X^2}{k^2}$ (variance au numérateur, pas l'écart-type).`,
    },
    {
      kind: "rappel",
      q: r`Le théorème de la limite centrale (variables i.i.d. de moyenne $m$, variance $\sigma^2$) affirme que $\dfrac{S_n-nm}{\sigma\sqrt n}$ converge, en loi, vers :`,
      choices: [r`$\mathcal N(m,\sigma^2)$`, r`$\mathcal N(0,\sigma^2/n)$`, r`$\mathcal N(0,1)$`, r`la constante $m$`],
      answer: 2,
      explain: r`La somme centrée et normalisée par $\sigma\sqrt n$ converge vers la loi normale centrée réduite. La constante $m$ est la limite de la moyenne $\frac{S_n}n$ (loi des grands nombres), pas de $\frac{S_n-nm}{\sigma\sqrt n}$.`,
    },
    {
      kind: "application",
      q: r`$X_n$ prend la valeur $n$ avec la probabilité $\frac1{n^2}$ et $0$ sinon. Que peut-on dire ?`,
      choices: [r`$X_n\to0$ en probabilité mais pas en moyenne quadratique`, r`$X_n\to0$ en moyenne quadratique, donc aussi en probabilité`, r`$X_n$ ne converge pas en probabilité`, r`$X_n\to0$ en moyenne mais pas en probabilité`],
      answer: 0,
      explain: r`$P(X_n\ge\epsilon)=\frac1{n^2}\to0$ : convergence en probabilité. Mais $E[X_n^2]=n^2\cdot\frac1{n^2}=1\not\to0$ : pas de convergence en moyenne quadratique (en moyenne, $E[X_n]=\frac1n\to0$ : elle a lieu).`,
    },
    {
      kind: "application",
      q: r`$Z_n$ vaut $1$ avec la probabilité $\frac1{n^2}$ et $0$ sinon. Pour montrer que $Z_n\to0$ presque sûrement, on utilise :`,
      choices: [r`Borel-Cantelli : $\sum\frac1{n}$ diverge`, r`la loi des grands nombres`, r`le théorème de la limite centrale`, r`Borel-Cantelli : $\sum\frac1{n^2}$ converge`],
      answer: 3,
      explain: r`$P(|Z_n-0|>\epsilon)\le\frac1{n^2}$ et la série de Riemann $\sum\frac1{n^2}$ converge (exposant $2>1$) : la condition suffisante de Borel-Cantelli donne la convergence presque sûre.`,
    },
    {
      kind: "application",
      q: r`$X_n\sim\mathcal B\big(n,\frac2n\big)$. En loi, $X_n$ converge vers :`,
      choices: [r`$\mathcal N(2,2)$`, r`$\mathcal P(2)$`, r`la constante $2$`, r`$\mathcal P(n)$`],
      answer: 1,
      explain: r`$\phi_{X_n}(w)=\big[1+\frac2n(e^{iw}-1)\big]^n\to e^{2(e^{iw}-1)}$, la fonction caractéristique de la loi de Poisson de paramètre $\lambda=np_n=2$.`,
    },
    {
      kind: "application",
      q: r`$M_n$ est le maximum de $n$ uniformes $[0,1]$ indépendantes. Que vaut $P(n(1-M_n)\le x)$ pour $0\le x\le n$ ?`,
      choices: [r`$1-\big(1-\frac xn\big)^n$`, r`$\big(\frac xn\big)^n$`, r`$\big(1-\frac xn\big)^n$`, r`$1-e^{-x}$ exactement pour tout $n$`],
      answer: 0,
      explain: r`$P(n(1-M_n)\le x)=P(M_n\ge1-\frac xn)=1-P(M_n<1-\frac xn)=1-(1-\frac xn)^n$. La limite $1-e^{-x}$ n'est atteinte que quand $n\to\infty$.`,
    },
    {
      kind: "compréhension",
      q: r`Si $X_n\xrightarrow{L}c$ où $c$ est une constante, alors :`,
      choices: [r`$X_n\to c$ presque sûrement`, r`$X_n\to c$ en moyenne quadratique`, r`$X_n\to c$ aussi en probabilité`, r`on ne peut rien dire`],
      answer: 2,
      explain: r`La convergence en loi vers une constante équivaut à la convergence en probabilité (cas particulier où la réciproque est vraie). Les convergences presque sûre ou en moyenne quadratique exigent plus.`,
    },
    {
      kind: "charnière",
      q: r`Une suite $X_n$ converge en probabilité vers $0$. Peut-on en déduire que $E[X_n]\to0$ ?`,
      choices: [r`Oui, la convergence en probabilité implique celle en moyenne`, r`Oui, si $X_n\ge0$`, r`Non : l'implication va de la convergence en moyenne vers celle en probabilité, pas l'inverse`, r`Non, car $E[X_n]$ n'existe pas`],
      answer: 2,
      explain: r`Contre-exemple : $P(Y_n=n^2)=\frac1n$, $P(Y_n=0)=1-\frac1n$. $Y_n\to0$ en probabilité mais $E[Y_n]=n\to\infty$. Une valeur très grande de faible probabilité suffit.`,
      diagnostics: [r`Tu inverses le sens de l'implication : c'est la convergence en moyenne qui entraîne celle en probabilité (par Markov), pas le contraire.`, r`Même avec $X_n\ge0$, le contre-exemple $Y_n$ (positif) reste valable : $E[Y_n]=n$.`, "", r`$E[Y_n]=n$ existe : c'est justement une valeur finie qui ne tend pas vers $0$.`],
    },
    {
      kind: "charnière",
      q: r`On lance $n$ fois une pièce équilibrée. La fréquence de piles $M_n$ est proche de $\frac12$. Que dit exactement la loi des grands nombres sur $S_n=\sum X_k$ (nombre de piles) ?`,
      choices: [r`$S_n-\frac n2\to0$`, r`$S_n=\frac n2$ pour $n$ grand`, r`$P(S_n=\frac n2)\to1$`, r`$\frac{S_n}n\to\frac12$ : la différence $S_n-\frac n2$ peut grandir (de l'ordre de $\sqrt n$)`],
      answer: 3,
      explain: r`La loi des grands nombres porte sur la moyenne $\frac{S_n}n$. L'écart absolu $S_n-\frac n2$ a un écart-type $\frac{\sqrt n}2$ qui tend vers $+\infty$ ; le TLC décrit sa fluctuation. Et $P(S_n=\frac n2)\to0$.`,
      diagnostics: [r`La loi des grands nombres ne dit rien sur l'écart absolu : sa variance vaut $\frac n4$, il ne tend pas vers $0$.`, r`$S_n$ est aléatoire et $P(S_n=\frac n2)\to0$ : on n'observe presque jamais exactement la moitié de piles.`, r`C'est l'inverse : $P(S_n=\frac n2)\sim\sqrt{\frac2{\pi n}}\to0$.`, ""],
    },
  ],
};
