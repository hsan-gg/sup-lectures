import type { QuizData } from "@/content/types";

const r = String.raw;

export const ch4: QuizData = {
  title: "Quiz — chapitre 4",
  questions: [
    {
      kind: "rappel",
      q: r`En fréquence réduite $\nu$, la TFTD $X(\nu)=\sum_nx[n]e^{-j2\pi n\nu}$ est :`,
      choices: [r`périodique de période $1$`, r`périodique de période $2\pi$`, r`à support borné`, r`toujours réelle`],
      answer: 0,
      explain: r`$e^{-j2\pi n(\nu+1)}=e^{-j2\pi n\nu}$ pour $n$ entier. Avec la pulsation $\omega=2\pi\nu$, la période serait $2\pi$.`,
    },
    {
      kind: "rappel",
      q: r`Que vaut $W_4=e^{-j2\pi/4}$ ?`,
      choices: [r`$j$`, r`$-j$`, r`$-1$`, r`$\frac{\sqrt2}2(1-j)$`],
      answer: 1,
      explain: r`$e^{-j\pi/2}=-j$. Les puissances de $W_4$ sont $1,-j,-1,j$.`,
    },
    {
      kind: "application",
      q: r`TFD sur 4 points de $x=[1,1,1,1]$ ?`,
      choices: [r`$[1,1,1,1]$`, r`$[4,0,0,0]$`, r`$[0,0,0,4]$`, r`$[1,0,0,0]$`],
      answer: 1,
      explain: r`$X[k]=\sum_nW_4^{nk}$ vaut $4$ pour $k=0$ et $0$ sinon (somme géométrique des racines de l'unité).`,
    },
    {
      kind: "application",
      q: r`TFD sur $N$ points de l'impulsion $x[n]=\delta[n]$ ?`,
      choices: [r`$X[k]=1$ pour tout $k$`, r`$X[k]=N\delta[k]$`, r`$X[k]=\frac1N$`, r`$X[k]=W_N^k$`],
      answer: 0,
      explain: r`$X[k]=\sum_n\delta[n]W_N^{nk}=W_N^0=1$ : spectre plat.`,
    },
    {
      kind: "compréhension",
      q: r`Lien entre la TFD sur $N$ points et la TFTD d'un signal de durée $L\le N$ :`,
      choices: [
        r`la TFD vaut la TFTD aux fréquences $\nu=k/N$`,
        r`la TFD est la TFTD convoluée par un sinc`,
        r`la TFD vaut la TFTD aux fréquences $\nu=k/L$ quel que soit $N$`,
        r`aucun lien simple`,
      ],
      answer: 0,
      explain: r`$X[k]=X(\nu)\big|_{\nu=k/N}$ dès que $L\le N$ : la TFD échantillonne la TFTD (voir la démo TFD et Dirichlet).`,
    },
    {
      kind: "rappel",
      q: r`Nombre de multiplications complexes d'une FFT radix 2 sur $N=2^m$ points (ordre de grandeur du cours) :`,
      choices: [r`$N^2$`, r`$\frac N2\log_2N$`, r`$N\log_{10}N$`, r`$2N$`],
      answer: 1,
      explain: r`$\log_2N$ étages de $N/2$ papillons, une multiplication par papillon : $\frac N2\log_2N$ contre $N^2$ pour le calcul direct.`,
    },
    {
      kind: "charnière",
      q: r`Sur $N$ points, à quoi correspond $x[(n-1)\bmod N]$ dans le domaine de la TFD ?`,
      choices: [r`$X[k-1]$`, r`$X[k]\,W_N^{k}$`, r`$X[k]\,W_N^{-k}$`, r`$X[k]$ inchangé`],
      answer: 1,
      explain: r`Un décalage circulaire de $m$ multiplie la TFD par $W_N^{km}=e^{-j2\pi km/N}$ ; ici $m=1$.`,
      diagnostics: [
        r`$X[k-1]$ correspond à une modulation $x[n]W_N^{-n}$, pas à un décalage temporel.`,
        "",
        r`Erreur de signe : un retard donne $e^{-j2\pi km/N}=W_N^{+km}$ avec $W_N=e^{-j2\pi/N}$.`,
        r`Le module $|X[k]|$ est inchangé, mais la phase tourne.`,
      ],
    },
    {
      kind: "application",
      q: r`Transformée en Z de $a^nu(n)$ et sa région de convergence :`,
      choices: [
        r`$\dfrac{1}{1-az^{-1}}$, $|z|>|a|$`,
        r`$\dfrac{1}{1-az^{-1}}$, $|z|<|a|$`,
        r`$\dfrac{1}{1-az}$, $|z|>|a|$`,
        r`$\dfrac{z^{-1}}{1-az^{-1}}$, $|z|>|a|$`,
      ],
      answer: 0,
      explain: r`$\sum_{n\ge0}(az^{-1})^n$ converge si $|az^{-1}|<1$. Avec $|z|<|a|$, la même fraction correspond à $-a^nu(-n-1)$ (anticausal).`,
    },
    {
      kind: "charnière",
      q: r`On complète un signal de $L=16$ points par des zéros pour faire une TFD sur $N=256$ points. Qu'a-t-on gagné ?`,
      choices: [
        r`une meilleure résolution fréquentielle : on sépare deux raies proches`,
        r`un échantillonnage plus fin de la même TFTD (interpolation), sans meilleure résolution`,
        r`moins de fuite spectrale`,
        r`un meilleur RSB`,
      ],
      answer: 1,
      explain: r`La TFTD dépend des 16 points seulement : sa largeur de lobe ($\approx 2/L$) ne change pas. Pour séparer des raies, il faut observer plus longtemps ($L$ plus grand).`,
      diagnostics: [
        r`La résolution est fixée par la durée d'observation $L$, pas par le nombre de points de calcul $N$.`,
        "",
        r`La fuite vient de la fenêtre de durée $L$ ; on la voit même mieux avec plus de points.`,
        r`Ajouter des zéros n'ajoute aucune information, ni signal ni bruit.`,
      ],
    },
    {
      kind: "application",
      q: r`Sur 4 points, $X=[2,-2j,2,2j]$. Que vaut l'énergie $\sum_n|x[n]|^2$ ?`,
      choices: [r`$16$`, r`$4$`, r`$8$`, r`$1$`],
      answer: 1,
      explain: r`Parseval pour la TFD : $\sum|x|^2=\frac1N\sum|X|^2=\frac{4+4+4+4}{4}=4$. On peut vérifier avec $x=[1,1,1,-1]$ (examen 2023).`,
    },
  ],
};
