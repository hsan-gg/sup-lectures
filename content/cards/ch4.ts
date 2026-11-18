import type { CardDeck } from "@/content/types";

const r = String.raw;

export const ch4: CardDeck = {
  title: "Flashcards — chapitre 4",
  cards: [
    { front: r`TFTD et son inverse (fréquence réduite)`, back: r`$X(\nu)=\sum_nx[n]e^{-j2\pi n\nu}$ ; $x[n]=\int_{-1/2}^{1/2}X(\nu)e^{j2\pi n\nu}d\nu$` },
    { front: r`TFTD d'une porte de $L$ points ($n=0..L-1$)`, back: r`$e^{-j\pi(L-1)\nu}\,\dfrac{\sin(\pi L\nu)}{\sin(\pi\nu)}$ : noyau de Dirichlet` },
    { front: r`TFTD de $a^nu(n)$, $|a|<1$`, back: r`$\dfrac{1}{1-ae^{-j2\pi\nu}}$` },
    { front: r`TFD et TFD inverse`, back: r`$X[k]=\sum_{n=0}^{N-1}x[n]W_N^{nk}$ ; $x[n]=\dfrac1N\sum_{k=0}^{N-1}X[k]W_N^{-nk}$` },
    { front: r`Condition pour que la TFD échantillonne la TFTD`, back: r`Durée $L\le N$ : alors $X[k]=X(\nu)\big|_{\nu=k/N}$` },
    { front: r`Décalage circulaire`, back: r`$x[(n-m)\bmod N]\leftrightarrow W_N^{km}X[k]$` },
    { front: r`Convolution circulaire`, back: r`$(x\circledast y)[n]\leftrightarrow X[k]\,Y[k]$ ; égale la linéaire si $N\ge L_x+L_y-1$` },
    { front: r`Parseval pour la TFD`, back: r`$\sum_n|x[n]|^2=\dfrac1N\sum_k|X[k]|^2$` },
    { front: r`Papillon de la FFT (décimation temporelle)`, back: r`$X[k]=G[k]+W_N^kH[k]$, $X[k+\frac N2]=G[k]-W_N^kH[k]$` },
    { front: r`Coût de la FFT radix 2`, back: r`$\frac N2\log_2N$ multiplications contre $N^2$` },
    { front: r`TZ de $a^nu(n)$ et de $-a^nu(-n-1)$`, back: r`Même fraction $\dfrac1{1-az^{-1}}$ ; RDC $|z|>|a|$ (causal) ou $|z|<|a|$ (anticausal)` },
    { front: r`Stabilité et causalité vues sur la TZ`, back: r`Stable : le cercle unité est dans la RDC. Causal stable : tous les pôles dans $|z|<1$` },
  ],
};
