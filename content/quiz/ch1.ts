import type { QuizData } from "@/content/types";

const r = String.raw;

export const ch1: QuizData = {
  title: "Quiz — chapitre 1",
  questions: [
    {
      kind: "rappel",
      q: r`Quelle est la puissance moyenne de $x(t)=A\cos(2\pi f_0t+\varphi)$ ?`,
      choices: [r`$A^2$`, r`$A^2/2$`, r`$A/\sqrt2$`, r`$A^2/4$`],
      answer: 1,
      explain: r`$P_x=\frac1T\int_T A^2\cos^2=\frac{A^2}{2}$ ; la valeur efficace vaut $A/\sqrt2$, c'est la racine de la puissance.`,
    },
    {
      kind: "rappel",
      q: r`Pour $a\neq0$, $\delta(at)$ est égal à :`,
      choices: [r`$a\,\delta(t)$`, r`$\delta(t)$`, r`$\dfrac{1}{|a|}\,\delta(t)$`, r`$\dfrac1a\,\delta(t)$`],
      answer: 2,
      explain: r`On change de variable $u=at$ dans $\int\delta(at)\,dt$ : l'aire devient $1/|a|$. La valeur absolue rend $\delta$ paire : $\delta(-t)=\delta(t)$.`,
    },
    {
      kind: "rappel",
      q: r`La dérivée (au sens des distributions) de l'échelon $\varepsilon(t)$ est :`,
      choices: [r`$0$ partout`, r`$\delta(t)$`, r`la rampe $r(t)$`, r`$\operatorname{sgn}(t)$`],
      answer: 1,
      explain: r`Un saut d'amplitude $h$ en $t_0$ donne $h\,\delta(t-t_0)$ dans la dérivée ; ici $h=1$ en $t_0=0$.`,
    },
    {
      kind: "application",
      q: r`Énergie de $x(t)=e^{-|t|}$ ?`,
      choices: [r`$1/2$`, r`$1$`, r`$2$`, r`infinie`],
      answer: 1,
      explain: r`$E_x=\int e^{-2|t|}dt=2\int_0^\infty e^{-2t}dt=2\cdot\frac12=1$. Signal à énergie, donc $P_x=0$.`,
    },
    {
      kind: "compréhension",
      q: r`La sinusoïde discrète $x(k)=\cos(k)$ est-elle périodique ?`,
      choices: [
        r`Oui, de période $2\pi$`,
        r`Oui, de période $6$`,
        r`Non, car sa fréquence réduite $\nu_0=\frac1{2\pi}$ est irrationnelle`,
        r`Non, car elle n'est pas bornée`,
      ],
      answer: 2,
      explain: r`Il faudrait $N$ entier avec $2\pi\nu_0N\in2\pi\mathbb Z$, soit $N/(2\pi)$ entier : impossible. Une période doit être un entier en discret.`,
    },
    {
      kind: "application",
      q: r`Que vaut $\displaystyle\int_{-\infty}^{\infty}\cos(\pi t)\,\delta(2t-1)\,dt$ ?`,
      choices: [r`$0$`, r`$\frac12$`, r`$1$`, r`$-\frac12$`],
      answer: 0,
      explain: r`$\delta(2t-1)=\frac12\delta(t-\frac12)$, donc l'intégrale vaut $\frac12\cos(\pi/2)=0$.`,
    },
    {
      kind: "application",
      q: r`Avec $x(t)=\operatorname{rect}(t)$, le signal $x(2t-3)$ est :`,
      choices: [
        r`une porte de largeur $2$ centrée en $3$`,
        r`une porte de largeur $\frac12$ centrée en $\frac32$`,
        r`une porte de largeur $\frac12$ centrée en $3$`,
        r`une porte de largeur $2$ centrée en $\frac32$`,
      ],
      answer: 1,
      explain: r`Les bords $\pm\frac12$ vont en $t=(\pm\frac12+3)/2$, soit $1{,}25$ et $1{,}75$ : largeur $\frac12$, centre $\frac32$.`,
    },
    {
      kind: "charnière",
      q: r`On sait que $0<E_x<\infty$. Que vaut sa puissance moyenne $P_x$ ?`,
      choices: [r`$P_x=E_x$`, r`$P_x=0$`, r`$P_x=\infty$`, r`On ne peut pas savoir sans la formule de $x$`],
      answer: 1,
      explain: r`$P_x=\lim\frac{1}{2T}\int_{-T}^{T}|x|^2\le\lim\frac{E_x}{2T}=0$. Énergie finie implique puissance nulle.`,
      diagnostics: [
        r`Tu confonds énergie (intégrale totale) et puissance (moyenne temporelle de l'énergie).`,
        "",
        r`C'est l'inverse : une puissance finie non nulle implique une énergie infinie.`,
        r`La division par $2T\to\infty$ suffit à conclure, quelle que soit la forme de $x$.`,
      ],
    },
    {
      kind: "charnière",
      q: r`Quel est le facteur de crête (CF) d'un signal carré qui vaut $\pm A$ ?`,
      choices: [r`$\sqrt2$`, r`$1$`, r`$2$`, r`$A$`],
      answer: 1,
      explain: r`$P_x=A^2$ donc $x_{\text{RMS}}=A$ et $\text{CF}=\max|x|/x_{\text{RMS}}=1$ (PAPR $=1$, soit 0 dB).`,
      diagnostics: [
        r`$\sqrt2$ est le facteur de crête d'une sinusoïde, pas d'un carré : recalcule $P_x$.`,
        "",
        r`$2$ serait le PAPR d'une sinusoïde. Ici le signal reste toujours à son maximum en module.`,
        r`Le facteur de crête est sans dimension : $A$ se simplifie.`,
      ],
    },
    {
      kind: "compréhension",
      q: r`$\cos(2\pi t)+\cos(2\pi\sqrt2\,t)$ est-il périodique ?`,
      choices: [
        r`Oui, de période $1$`,
        r`Oui, de période $\sqrt2$`,
        r`Non : le rapport des périodes $\sqrt2$ est irrationnel`,
        r`Oui, comme toute somme de signaux périodiques`,
      ],
      answer: 2,
      explain: r`En temps continu, la somme n'est périodique que si $T_1/T_2\in\mathbb Q$. En temps discret, elle l'est toujours.`,
    },
  ],
};
