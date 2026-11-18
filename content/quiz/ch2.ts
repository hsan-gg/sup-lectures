import type { QuizData } from "@/content/types";

const r = String.raw;

export const ch2: QuizData = {
  title: "Quiz — chapitre 2",
  questions: [
    {
      kind: "rappel",
      q: r`Pour un signal à énergie finie, $\Gamma_{xx}(0)$ vaut :`,
      choices: [r`$0$`, r`$E_x$`, r`$\sqrt{E_x}$`, r`$P_x$`],
      answer: 1,
      explain: r`$\Gamma_{xx}(0)=\int|x(t)|^2dt=E_x$, et c'est le maximum de $|\Gamma_{xx}|$ (Cauchy-Schwarz).`,
    },
    {
      kind: "rappel",
      q: r`La transformée de Fourier de $\operatorname{rect}(t/T)$ est :`,
      choices: [r`$\operatorname{sinc}(fT)$`, r`$T\operatorname{sinc}(fT)$`, r`$T\operatorname{sinc}^2(fT)$`, r`$\frac1T\operatorname{sinc}(f/T)$`],
      answer: 1,
      explain: r`$\int_{-T/2}^{T/2}e^{-j2\pi ft}dt=\frac{\sin\pi fT}{\pi f}=T\operatorname{sinc}(fT)$ ; vérification : $X(0)=\int x=T$.`,
    },
    {
      kind: "compréhension",
      q: r`$x$ est nul hors de $[a,b]$ et $y$ hors de $[c,d]$. Le support de $x*y$ est inclus dans :`,
      choices: [r`$[a+c,\,b+d]$`, r`$[a-d,\,b-c]$`, r`$[\max(a,c),\,\min(b,d)]$`, r`$[ac,\,bd]$`],
      answer: 0,
      explain: r`$(x*y)(t)=\int x(u)y(t-u)du$ n'est non nul que si $u\in[a,b]$ et $t-u\in[c,d]$, donc $t\in[a+c,b+d]$. Les durées s'additionnent.`,
    },
    {
      kind: "application",
      q: r`TF de $x(t)=\operatorname{rect}\big(\frac{t-1}{2}\big)$ ?`,
      choices: [
        r`$2\operatorname{sinc}(2f)\,e^{-j2\pi f}$`,
        r`$2\operatorname{sinc}(2f)\,e^{+j2\pi f}$`,
        r`$\frac12\operatorname{sinc}(f/2)\,e^{-j2\pi f}$`,
        r`$2\operatorname{sinc}(2f)\,e^{-j4\pi f}$`,
      ],
      answer: 0,
      explain: r`Porte de largeur $2$ : $2\operatorname{sinc}(2f)$ ; retard de $1$ : facteur $e^{-j2\pi f\cdot1}$.`,
    },
    {
      kind: "rappel",
      q: r`Théorème de Wiener-Khintchine : pour un signal à énergie, la DSE $S_{xx}(f)$ est :`,
      choices: [r`$X(f)^2$`, r`$|X(f)|^2=\mathcal F\{\Gamma_{xx}\}(f)$`, r`$\mathcal F\{x^2\}(f)$`, r`$X(f)X(-f)$`],
      answer: 1,
      explain: r`$\Gamma_{xx}=x^*(-\tau)*x(\tau)$ a pour TF $X^*(f)X(f)=|X(f)|^2$ : réelle, positive, d'intégrale $E_x$.`,
    },
    {
      kind: "application",
      q: r`Que vaut $\displaystyle\int_{-\infty}^{\infty}\operatorname{sinc}^2(t)\,dt$ ?`,
      choices: [r`$\frac12$`, r`$1$`, r`$\pi$`, r`$2$`],
      answer: 1,
      explain: r`Par Parseval, $\int\operatorname{sinc}^2=\int|\operatorname{rect}(f)|^2df=1$ (ou : $\operatorname{sinc}^2\leftrightarrow\operatorname{tri}$, évalué en $f=0$).`,
    },
    {
      kind: "charnière",
      q: r`$y(t)=x(t-t_0)$. Comment se comparent $\Gamma_{yy}$ et $\Gamma_{xx}$ ?`,
      choices: [
        r`$\Gamma_{yy}(\tau)=\Gamma_{xx}(\tau-t_0)$`,
        r`$\Gamma_{yy}(\tau)=\Gamma_{xx}(\tau)$`,
        r`$\Gamma_{yy}(\tau)=\Gamma_{xx}(\tau)\,e^{-j2\pi t_0\tau}$`,
        r`$\Gamma_{yy}(\tau)=\Gamma_{xx}(\tau+2t_0)$`,
      ],
      answer: 1,
      explain: r`$\int x^*(t-t_0)x(t-t_0+\tau)dt=\Gamma_{xx}(\tau)$ par changement de variable : l'autocorrélation ignore la position. (C'est l'intercorrélation $\Gamma_{xy}$ qui se décale de $t_0$.)`,
      diagnostics: [
        r`Tu as appliqué la règle de l'intercorrélation $\Gamma_{xy}$ : avec deux copies décalées du même retard, il se compense.`,
        "",
        r`Le facteur de phase apparaît dans le domaine fréquentiel ($X(f)e^{-j2\pi ft_0}$), et il disparaît dans $|X|^2$.`,
        r`Le retard ne se double pas : il apparaît dans les deux facteurs et se simplifie.`,
      ],
    },
    {
      kind: "compréhension",
      q: r`La TF de $\cos(2\pi f_0t)$ est :`,
      choices: [
        r`$\delta(f-f_0)$`,
        r`$\frac12\big[\delta(f-f_0)+\delta(f+f_0)\big]$`,
        r`$\frac1{2j}\big[\delta(f-f_0)-\delta(f+f_0)\big]$`,
        r`$\operatorname{sinc}(f-f_0)$`,
      ],
      answer: 1,
      explain: r`Euler : $\cos=\frac12(e^{j2\pi f_0t}+e^{-j2\pi f_0t})$ et $e^{j2\pi f_0t}\leftrightarrow\delta(f-f_0)$. La réponse C est celle du sinus.`,
    },
    {
      kind: "charnière",
      q: r`Que vaut $x(t)*\delta(t-t_0)$ ?`,
      choices: [r`$x(t_0)\,\delta(t-t_0)$`, r`$x(t-t_0)$`, r`$x(t_0)$`, r`$x(t+t_0)$`],
      answer: 1,
      explain: r`$\int x(u)\delta(t-u-t_0)du=x(t-t_0)$ : convoler par un Dirac décalé retarde le signal.`,
      diagnostics: [
        r`C'est le résultat du **produit** $x(t)\delta(t-t_0)$ (échantillonnage), pas de la convolution.`,
        "",
        r`C'est l'**intégrale** $\int x(t)\delta(t-t_0)dt$ (propriété de crible), qui donne un nombre et non un signal.`,
        r`Attention au signe : $\delta(t-t_0)$ est centré en $+t_0$, c'est un retard.`,
      ],
    },
    {
      kind: "application",
      q: r`TF de $x(t)=e^{-at}\varepsilon(t)$, $a>0$ ?`,
      choices: [r`$\dfrac{1}{a+j2\pi f}$`, r`$\dfrac{1}{a-j2\pi f}$`, r`$\dfrac{2a}{a^2+4\pi^2f^2}$`, r`$\dfrac{1}{a^2+4\pi^2f^2}$`],
      answer: 0,
      explain: r`$\int_0^\infty e^{-(a+j2\pi f)t}dt=\frac1{a+j2\pi f}$. La réponse C est la TF de $e^{-a|t|}$.`,
    },
  ],
};
