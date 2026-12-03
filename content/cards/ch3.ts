import type { CardDeck } from "@/content/types";

const r = String.raw;

export const ch3: CardDeck = {
  title: "Flashcards — chapitre 3",
  cards: [
    { front: r`Spectre d'un signal échantillonné (Poisson)`, back: r`$X_e(f)=\dfrac1{T_e}\sum_kX\Big(f-\dfrac k{T_e}\Big)$` },
    { front: r`Théorème de Shannon`, back: r`Reconstruction exacte si $f_e\ge2f_{\max}$ (strictement pour une raie en $f_{\max}$)` },
    { front: r`Reconstructeur idéal`, back: r`$x(t)=\sum_nx(nT_e)\operatorname{sinc}\Big(\dfrac{t-nT_e}{T_e}\Big)$` },
    { front: r`Bloqueur d'ordre 0 : réponse en fréquence`, back: r`$T_e\operatorname{sinc}(fT_e)\,e^{-j\pi fT_e}$ : atténuation et retard $T_e/2$, à égaliser` },
    { front: r`Échantillonnage passe-bande : condition`, back: r`$\dfrac{2f_{\max}}{k+1}\le f_e\le\dfrac{2f_{\min}}{k}$, $0\le k\le\Big\lfloor\dfrac{f_{\min}}{f_{\max}-f_{\min}}\Big\rfloor$` },
    { front: r`Bruit de quantification uniforme`, back: r`$D=\dfrac{\Delta^2}{12}$` },
    { front: r`RSB d'un uniforme à $b$ bits (sinus pleine échelle)`, back: r`$6{,}02\,b+1{,}76$ dB : 6 dB par bit` },
    { front: r`Conditions de Lloyd-Max`, back: r`$s_i=\dfrac{c_{i-1}+c_i}2$ (plus proche voisin) ; $c_i=\mathbb E[X\mid X\in I_i]$ (centroïde)` },
    { front: r`Lloyd-Max sur $N(0,1)$, 4 niveaux`, back: r`Seuils $0,\pm0{,}982$ ; niveaux $\pm0{,}453,\pm1{,}510$ ; $D\approx0{,}1175$ (9,30 dB)` },
    { front: r`Formule de Bennett (haute résolution)`, back: r`$D\approx\dfrac1{12}\sum_ip_i\Delta_i^2$ ; optimum : $D\approx\dfrac1{12N^2}\Big(\int f_X^{1/3}\Big)^3$` },
    { front: r`Loi $\mu$ (compresseur)`, back: r`$c(x)=\operatorname{sgn}(x)\dfrac{\ln(1+\mu|x|)}{\ln(1+\mu)}$, $|x|\le1$, $\mu=255$` },
    { front: r`Bloqueur d'ordre 1 (causal)`, back: r`$x(nT_e+\tau)\approx x[n]+\dfrac{\tau}{T_e}\big(x[n]-x[n-1]\big)$ : droite par les deux derniers échantillons` },
    { front: r`PSNR d'un quantificateur`, back: r`$10\log_{10}\dfrac{(u_M-u_m)^2}{D}$ dB ; uniforme : $10\log_{10}(12N^2)$, soit le RSB $+\,10{,}8$ dB` },
  ],
};
