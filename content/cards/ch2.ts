import type { CardDeck } from "@/content/types";

const r = String.raw;

export const ch2: CardDeck = {
  title: "Flashcards — chapitre 2",
  cards: [
    { front: r`Intercorrélation (signaux à énergie)`, back: r`$\Gamma_{xy}(\tau)=\int x^*(t)\,y(t+\tau)\,dt$` },
    { front: r`Lien corrélation et convolution`, back: r`$\Gamma_{xy}(\tau)=x^*(-\tau)*y(\tau)$` },
    { front: r`Propriétés de $\Gamma_{xx}$`, back: r`Symétrie hermitienne, maximum en $0$ : $|\Gamma_{xx}(\tau)|\le\Gamma_{xx}(0)=E_x$` },
    { front: r`Support de $x*y$`, back: r`Les bornes s'additionnent : $[a,b]$ et $[c,d]$ donnent $[a+c,b+d]$` },
    { front: r`Parseval (TF) et Plancherel`, back: r`$\int|x|^2dt=\int|X|^2df$ ; $\mathcal F\{x*y\}=XY$ et $\mathcal F\{xy\}=X*Y$` },
    { front: r`Wiener-Khintchine`, back: r`$S_{xx}(f)=\mathcal F\{\Gamma_{xx}\}=|X(f)|^2$` },
    { front: r`TF de la porte et du triangle`, back: r`$\operatorname{rect}(t/T)\leftrightarrow T\operatorname{sinc}(fT)$ ; $\operatorname{tri}(t/T)\leftrightarrow T\operatorname{sinc}^2(fT)$` },
    { front: r`TF de $e^{-at}\varepsilon(t)$ et de $e^{-a|t|}$`, back: r`$\dfrac1{a+j2\pi f}$ ; $\dfrac{2a}{a^2+4\pi^2f^2}$` },
    { front: r`Retard et modulation`, back: r`$x(t-t_0)\leftrightarrow X(f)e^{-j2\pi ft_0}$ ; $x(t)e^{j2\pi f_0t}\leftrightarrow X(f-f_0)$` },
    { front: r`Changement d'échelle`, back: r`$x(at)\leftrightarrow\dfrac1{|a|}X\big(\dfrac fa\big)$` },
    { front: r`TF du peigne`, back: r`$\Sha_T(t)\leftrightarrow\dfrac1T\Sha_{1/T}(f)$` },
    { front: r`TF de l'échelon et du signe`, back: r`$\varepsilon(t)\leftrightarrow\frac12\delta(f)+\frac1{j2\pi f}$ ; $\operatorname{sgn}(t)\leftrightarrow\frac1{j\pi f}$` },
    { front: r`Série de Fourier et Parseval`, back: r`$X_n=\frac1T\int_Tx(t)e^{-j2\pi nt/T}dt$ ; $P_x=\sum_n|X_n|^2$` },
    { front: r`Transformée de Hilbert`, back: r`$\tilde X(f)=-j\operatorname{sgn}(f)X(f)$ : déphasage de $-90^\circ$ des fréquences positives ; $\cos\to\sin$, $\sin\to-\cos$` },
    { front: r`Signal analytique`, back: r`$z=x+j\tilde x$ ; $Z(f)=2X(f)$ pour $f>0$, $0$ pour $f<0$ ; enveloppe $|z|$, fréquence instantanée $\frac1{2\pi}\frac{d\varphi}{dt}$` },
  ],
};
