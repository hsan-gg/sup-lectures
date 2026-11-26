import type { CardDeck } from "@/content/types";

const r = String.raw;

export const mathsCards: Record<string, CardDeck> = {
  mt1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`Tribu`, back: r`contient $\emptyset$, stable par complémentaire et réunion dénombrable` },
      { front: r`Mesure`, back: r`$\mu(\emptyset)=0$ et σ-additivité` },
      { front: r`Tribu de Borel`, back: r`engendrée par les ouverts` },
      { front: r`$\lambda(\{x\})$`, back: r`$0$ ; tout dénombrable est négligeable` },
      { front: r`f mesurable`, back: r`$\{f>a\}$ mesurable pour tout $a$` },
      { front: r`Fonction étagée`, back: r`$\sum a_i\chi_{E_i}$` },
      { front: r`Approximation`, back: r`mesurable positive = limite croissante d'étagées` },
      { front: r`Continuité décroissante`, back: r`exige $\mu(A_0)<\infty$` },
    ],
  },
  mt2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`Beppo-Levi`, back: r`$0\le f_n\nearrow f\Rightarrow\int f_n\to\int f$` },
      { front: r`Convergence dominée`, back: r`$f_n\to f$ p.p., $|f_n|\le g\in L^1$` },
      { front: r`Norme $L^p$`, back: r`$(\int|f|^p)^{1/p}$` },
      { front: r`$\|f\|_\infty$`, back: r`plus petit majorant presque partout` },
      { front: r`Dérivation sous l'intégrale`, back: r`$|\partial_tf|\le g$ intégrable` },
      { front: r`Fubini`, back: r`$\iint|f|<\infty$ puis échange` },
      { front: r`Contre-exemple`, back: r`$n^2xe^{-nx}$ : limite $0$, aire $1$` },
    ],
  },
  mt3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`Convolution`, back: r`$\int f(x-y)g(y)dy$` },
      { front: r`$L^1*L^1$`, back: r`$L^1$, $\|f*g\|_1\le\|f\|_1\|g\|_1$` },
      { front: r`$L^2*L^2$`, back: r`continue et bornée` },
      { front: r`$L^1*L^2$`, back: r`$L^2$` },
      { front: r`Dérivée`, back: r`$(f*g)^{(n)}=f*g^{(n)}$` },
      { front: r`$\Pi*\Pi$`, back: r`triangle $\max(0,1-|x|)$` },
      { front: r`Propriétés`, back: r`commutative, associative, distributive (si défini)` },
    ],
  },
  mt4: {
    title: "Flashcards — chapitre 4",
    cards: [
      { front: r`Dirac`, back: r`$\langle\delta_a,\varphi\rangle=\varphi(a)$` },
      { front: r`Dérivée`, back: r`$\langle T',\varphi\rangle=-\langle T,\varphi'\rangle$` },
      { front: r`$H'$`, back: r`$\delta$` },
      { front: r`Formule des sauts`, back: r`$T_f'=T_{f'}+\sum\Delta f(a_n)\delta_{a_n}$` },
      { front: r`$g\delta_a$`, back: r`$g(a)\delta_a$` },
      { front: r`$t^n\delta^{(n)}$`, back: r`$(-1)^nn!\,\delta$` },
      { front: r`$t^p\delta^{(q)}$, $p>q$`, back: r`$0$` },
      { front: r`Support`, back: r`complémentaire du plus grand ouvert d'annulation` },
    ],
  },
  mt5: {
    title: "Flashcards — chapitre 5",
    cards: [
      { front: r`Convergence $\mathcal D'$`, back: r`test par test` },
      { front: r`$t^nT=0$`, back: r`$\sum_{k<n}A_k\delta^{(k)}$` },
      { front: r`Élément neutre`, back: r`$\delta*T=T$` },
      { front: r`$\delta_a*T$`, back: r`$\tau_aT$` },
      { front: r`Dérivée d'une convolution`, back: r`$(S*T)'=S'*T=S*T'$` },
      { front: r`Primitive d'une causale`, back: r`$H*T$` },
      { front: r`Périodiser / échantillonner`, back: r`convoler / multiplier par $\Sha$` },
      { front: r`Tempérées`, back: r`formes linéaires continues sur $\mathcal S$` },
    ],
  },
};
