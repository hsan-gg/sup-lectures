import type { QuizData } from "@/content/types";

const r = String.raw;

export const pr1: QuizData = {
  title: "Quiz — chapitre 1 (loi gaussienne)",
  questions: [
    {
      kind: "rappel",
      q: r`La fonction caractéristique de $X\sim\mathcal N(m,\sigma^2)$ est :`,
      choices: [r`$e^{imw}\,e^{+\sigma^2w^2/2}$`, r`$e^{mw}\,e^{-\sigma^2w^2/2}$`, r`$e^{imw}\,e^{-\sigma^2w^2/2}$`, r`$e^{imw}\,e^{-\sigma w^2/2}$`],
      answer: 2,
      explain: r`$\Phi_X(w)=E[e^{iwX}]=e^{imw-\sigma^2w^2/2}$ : la phase vient de la moyenne, la gaussienne en $w$ de la variance (et non de l'écart-type).`,
    },
    {
      kind: "rappel",
      q: r`Si $X\sim\mathcal N(m_X,C_X)$ et $A$ est une matrice $p\times n$, alors $AX$ suit :`,
      choices: [r`$\mathcal N(Am_X,\ AC_XA^T)$`, r`$\mathcal N(Am_X,\ AC_X)$`, r`$\mathcal N(Am_X,\ A^2C_X)$`, r`$\mathcal N(Am_X,\ A^TC_XA)$`],
      answer: 0,
      explain: r`$\operatorname{cov}(AX)=E[A(X-m)(X-m)^TA^T]=AC_XA^T$ : la matrice est de taille $p\times p$, ce que les autres formules ne donnent pas.`,
    },
    {
      kind: "rappel",
      q: r`Pour $X\sim\mathcal N(m,\sigma^2)$, la probabilité $P(|X-m|\le2\sigma)$ vaut environ :`,
      choices: [r`$0{,}683$`, r`$0{,}997$`, r`$0{,}500$`, r`$0{,}954$`],
      answer: 3,
      explain: r`C'est $\operatorname{erf}(2/\sqrt2)=0{,}9545$. Les trois valeurs à connaître : $0{,}683$ pour $\sigma$, $0{,}954$ pour $2\sigma$, $0{,}997$ pour $3\sigma$.`,
    },
    {
      kind: "application",
      q: r`$X\sim\mathcal N(1,4)$ et $Y\sim\mathcal N(-2,9)$ sont indépendantes. La loi de $Z=2X-Y$ est :`,
      choices: [r`$\mathcal N(4,\ 7)$`, r`$\mathcal N(4,\ 25)$`, r`$\mathcal N(0,\ 25)$`, r`$\mathcal N(4,\ 5)$`],
      answer: 1,
      explain: r`Moyenne : $2\cdot1-(-2)=4$. Variance : $2^2\cdot4+(-1)^2\cdot9=16+9=25$ (l'indépendance supprime le terme croisé, et le signe de $-Y$ disparaît au carré).`,
    },
    {
      kind: "application",
      q: r`$(X_1,X_2)$ est gaussien de covariance $\begin{pmatrix}4&2\\2&3\end{pmatrix}$. Pour quel $a$ les variables $X_1$ et $X_2-aX_1$ sont-elles indépendantes ?`,
      choices: [r`$a=2$`, r`$a=\tfrac12$`, r`$a=\tfrac23$`, r`$a=\tfrac43$`],
      answer: 1,
      explain: r`$\operatorname{cov}(X_1,X_2-aX_1)=2-4a=0$ donne $a=\frac{C_{12}}{C_{11}}=\frac12$. Le couple est gaussien : décorrélées signifie indépendantes.`,
    },
    {
      kind: "application",
      q: r`Même vecteur : la variance conditionnelle de $X_2$ sachant $X_1=x_1$ est :`,
      choices: [r`$3$`, r`$1$`, r`$\tfrac52$`, r`$2$`],
      answer: 3,
      explain: r`$C_{22}-\frac{C_{12}^2}{C_{11}}=3-\frac44=2$. Elle ne dépend pas de $x_1$ et elle est inférieure à la variance $3$ : connaître $X_1$ réduit l'incertitude.`,
    },
    {
      kind: "application",
      q: r`Un vecteur centré $(X_1,X_2)$ a pour fonction caractéristique $\exp\big(-w_1^2-2w_2^2\big)$. Que valent $\operatorname{var}(X_1)$ et la corrélation de $X_1,X_2$ ?`,
      choices: [r`$\operatorname{var}(X_1)=2$, covariance nulle`, r`$\operatorname{var}(X_1)=1$, covariance nulle`, r`$\operatorname{var}(X_1)=2$, covariance non nulle`, r`$\operatorname{var}(X_1)=1$, covariance non nulle`],
      answer: 0,
      explain: r`On identifie $-\frac12w^TCw=-w_1^2-2w_2^2$, donc $C=\operatorname{diag}(2,4)$ : $\operatorname{var}(X_1)=2$ et pas de terme croisé, donc covariance nulle.`,
    },
    {
      kind: "compréhension",
      q: r`Un vecteur gaussien dont la matrice de covariance n'est pas inversible :`,
      choices: [r`n'existe pas`, r`n'est plus gaussien`, r`existe, mais n'a pas de densité par rapport à la mesure de Lebesgue de $\mathbb R^n$`, r`a une densité infinie en son centre`],
      answer: 2,
      explain: r`Une combinaison linéaire des composantes est alors constante : le vecteur vit dans un sous-espace. Il reste gaussien (défini par sa fonction caractéristique) mais sans densité.`,
    },
    {
      kind: "charnière",
      q: r`$X$ et $Y$ sont deux variables gaussiennes de covariance nulle. A-t-on forcément $X$ et $Y$ indépendantes ?`,
      choices: [r`Oui, toujours`, r`Non, jamais`, r`Oui, à condition qu'elles aient la même variance`, r`Oui, à condition que $(X,Y)$ soit un vecteur gaussien`],
      answer: 3,
      explain: r`Il faut que $X$ et $Y$ soient **conjointement** gaussiennes. Contre-exemple : $Y=WX$ avec $W=\pm1$ indépendante : $Y$ est gaussienne, $\operatorname{cov}(X,Y)=0$, mais $|Y|=|X|$.`,
      diagnostics: [r`Tu confonds « chacune est gaussienne » et « le couple est gaussien ». Les lois marginales ne déterminent pas la loi du couple.`, r`Si : pour un vecteur gaussien la décorrélation donne bien l'indépendance. L'erreur est de croire que cela échoue partout.`, r`La variance n'intervient pas : le contre-exemple $Y=WX$ a la même variance que $X$ et pourtant les deux sont dépendantes.`, ""],
    },
    {
      kind: "charnière",
      q: r`$X\sim\mathcal N(0,1)$ et $Y\sim\mathcal N(0,1)$ (sans autre hypothèse). La loi de $X+Y$ est-elle $\mathcal N(0,2)$ ?`,
      choices: [r`Oui, une somme de gaussiennes est gaussienne`, r`Pas nécessairement : cela exige l'indépendance ou que $(X,Y)$ soit gaussien`, r`Non, c'est $\mathcal N(0,4)$`, r`Oui, car les variances s'ajoutent toujours`],
      answer: 1,
      explain: r`Avec $Y=WX$ ($W=\pm1$ indépendante), $X+Y=(1+W)X$ vaut $0$ avec probabilité $\frac12$ : ce n'est pas une loi gaussienne. Pour des variables indépendantes (ou conjointement gaussiennes), on a bien $\mathcal N(0,2)$.`,
      diagnostics: [r`Une somme de gaussiennes **indépendantes** est gaussienne, mais pas une somme de gaussiennes quelconques.`, "", r`$\mathcal N(0,4)$ serait le cas $Y=X$ ($\operatorname{var}(2X)=4$). Ici rien ne fixe la dépendance entre $X$ et $Y$.`, r`$\operatorname{var}(X+Y)=\operatorname{var}X+\operatorname{var}Y+2\operatorname{cov}(X,Y)$ : les variances ne s'ajoutent que si la covariance est nulle, et la loi n'est gaussienne que sous des hypothèses supplémentaires.`],
    },
  ],
};
