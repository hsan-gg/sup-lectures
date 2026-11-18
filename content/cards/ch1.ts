import type { CardDeck } from "@/content/types";

const r = String.raw;

export const ch1: CardDeck = {
  title: "Flashcards — chapitre 1",
  cards: [
    { front: r`Énergie et puissance moyenne d'un signal continu`, back: r`$E_x=\int|x|^2dt$ ; $P_x=\lim\limits_{T\to\infty}\frac1{2T}\int_{-T}^{T}|x|^2dt$` },
    { front: r`Signal à énergie / à puissance : que vaut l'autre grandeur ?`, back: r`$0<E_x<\infty\Rightarrow P_x=0$ ; $0<P_x<\infty\Rightarrow E_x=\infty$` },
    { front: r`Valeur efficace, facteur de crête, PAPR`, back: r`$x_{\text{RMS}}=\sqrt{P_x}$ ; $\text{CF}=\frac{\max|x|}{x_{\text{RMS}}}$ ; $\text{PAPR}=\text{CF}^2$` },
    { front: r`CF et PAPR d'une sinusoïde`, back: r`$\text{CF}=\sqrt2$, $\text{PAPR}=2$ (3 dB)` },
    { front: r`Propriété de crible du Dirac`, back: r`$\int x(t)\,\delta(t-t_0)\,dt=x(t_0)$` },
    { front: r`Produit par un Dirac`, back: r`$x(t)\,\delta(t-t_0)=x(t_0)\,\delta(t-t_0)$` },
    { front: r`Changement d'échelle du Dirac`, back: r`$\delta(at)=\frac1{|a|}\delta(t)$` },
    { front: r`Liens échelon, rampe, Dirac`, back: r`$\varepsilon'=\delta$ ; $r(t)=t\,\varepsilon(t)$ ; $r'=\varepsilon$` },
    { front: r`Peigne de Dirac de période $T$`, back: r`$\Sha_T(t)=\sum_k\delta(t-kT)=\frac1T\Sha\big(\frac tT\big)$` },
    { front: r`Périodicité d'une somme de sinusoïdes continues`, back: r`Périodique si et seulement si $T_1/T_2\in\mathbb Q$ ; période $=$ PPCM` },
    { front: r`Périodicité de $\cos(2\pi\nu_0k)$`, back: r`Périodique si et seulement si $\nu_0$ est rationnel ; $\nu_0=p/N$ irréductible donne la période $N$` },
    { front: r`Où va le bord $t_0$ de $x(t)$ dans $x(at+b)$ ?`, back: r`En $t=\dfrac{t_0-b}{a}$` },
  ],
};
