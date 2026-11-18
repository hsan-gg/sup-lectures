import type { QuizData } from "@/content/types";

const r = String.raw;

export const pr4: QuizData = {
  title: "Quiz — chapitre 4 (processus de Poisson)",
  questions: [
    {
      kind: "rappel",
      q: r`Pour un processus de Poisson d'intensité $\lambda$, $N(t)$ suit :`,
      choices: [r`une loi de Poisson de paramètre $\lambda t$`, r`une loi de Poisson de paramètre $\lambda$`, r`une loi exponentielle de paramètre $\lambda$`, r`une loi binomiale $\mathcal B(t,\lambda)$`],
      answer: 0,
      explain: r`$P(N(t)=n)=e^{-\lambda t}\frac{(\lambda t)^n}{n!}$ : le paramètre est le nombre moyen d'événements sur la durée $t$, soit $\lambda t$.`,
    },
    {
      kind: "rappel",
      q: r`Les deux propriétés qui définissent un processus de Poisson sont :`,
      choices: [r`accroissements indépendants et accroissements stationnaires`, r`moyenne constante et autocorrélation fonction de $\tau$`, r`absence de mémoire et variance égale à la moyenne`, r`trajectoire continue et croissante`],
      answer: 0,
      explain: r`Accroissements indépendants sur des intervalles disjoints, et loi de $N(t+h)-N(t)$ ne dépendant que de $h$. Les autres propriétés en découlent (ou concernent un autre type de processus).`,
    },
    {
      kind: "rappel",
      q: r`Le temps entre deux événements successifs d'un processus de Poisson d'intensité $\lambda$ suit :`,
      choices: [r`une loi exponentielle de paramètre $\lambda$ (moyenne $\frac1\lambda$)`, r`une loi de Poisson de paramètre $\lambda$`, r`une loi uniforme sur $[0,\frac1\lambda]$`, r`une loi exponentielle de moyenne $\lambda$`],
      answer: 0,
      explain: r`$P(T>t)=P(N(t)=0)=e^{-\lambda t}$ : fonction de répartition $1-e^{-\lambda t}$, densité $\lambda e^{-\lambda t}$, moyenne $\frac1\lambda$.`,
    },
    {
      kind: "application",
      q: r`Des clients arrivent à raison de $\lambda=3$ par unité de temps. La probabilité d'avoir exactement un client dans $[0,2]$ vaut :`,
      choices: [r`$6\,e^{-6}\approx0{,}0149$`, r`$3\,e^{-3}\approx0{,}149$`, r`$e^{-6}\approx0{,}0025$`, r`$6\,e^{-3}\approx0{,}299$`],
      answer: 0,
      explain: r`$N(2)\sim\mathcal P(\lambda t)=\mathcal P(6)$, donc $P(N(2)=1)=e^{-6}\frac{6^1}{1!}=6e^{-6}\approx0{,}0149$. L'erreur classique est d'utiliser $\lambda=3$ au lieu de $\lambda t=6$.`,
    },
    {
      kind: "application",
      q: r`Même processus ($\lambda=3$). La probabilité qu'il n'arrive aucun client pendant une demi-unité de temps est :`,
      choices: [r`$e^{-1{,}5}\approx0{,}223$`, r`$e^{-3}\approx0{,}050$`, r`$\frac12e^{-3}$`, r`$1-e^{-1{,}5}\approx0{,}777$`],
      answer: 0,
      explain: r`$P(N(0{,}5)=0)=e^{-\lambda\cdot0{,}5}=e^{-1{,}5}$. C'est aussi $P(T>0{,}5)$ pour le temps d'attente exponentiel.`,
    },
    {
      kind: "application",
      q: r`$\lambda=2$. Quelle est la covariance de $N(1)$ et $N(3)$ ?`,
      choices: [r`$2$`, r`$6$`, r`$4$`, r`$8$`],
      answer: 0,
      explain: r`$\operatorname{cov}(N(t_1),N(t_2))=\lambda\min(t_1,t_2)=2\cdot1=2$ : $N(3)=N(1)+[N(3)-N(1)]$ avec un accroissement indépendant de $N(1)$, donc la covariance est $\operatorname{var}N(1)=\lambda\cdot1$.`,
    },
    {
      kind: "application",
      q: r`Le temps d'attente du $3^e$ événement, avec $\lambda=2$, dépasse $1{,}5$ avec probabilité :`,
      choices: [r`$P(N(1{,}5)\le2)=e^{-3}\big(1+3+\tfrac92\big)\approx0{,}423$`, r`$P(N(1{,}5)\ge3)\approx0{,}577$`, r`$e^{-3}\approx0{,}050$`, r`$1-e^{-3}$`],
      answer: 0,
      explain: r`$T_3>1{,}5$ signifie qu'il y a eu au plus $2$ événements avant $1{,}5$ : $P=\sum_{k=0}^2e^{-3}\frac{3^k}{k!}\approx0{,}423$. La probabilité $0{,}577$ est celle de $T_3\le1{,}5$.`,
    },
    {
      kind: "compréhension",
      q: r`Un processus de Poisson est-il stationnaire au sens large ?`,
      choices: [r`Non : sa moyenne $\lambda t$ dépend de $t$ (seuls ses accroissements sont stationnaires)`, r`Oui, car ses accroissements sont stationnaires`, r`Oui, avec $R_{NN}(\tau)=\lambda\tau$`, r`Oui, si $\lambda$ est constant`],
      answer: 0,
      explain: r`Stationnarité des accroissements et stationnarité du processus sont deux notions différentes. $E[N(t)]=\lambda t$ varie avec $t$, donc $N$ n'est pas SSL.`,
    },
    {
      kind: "charnière",
      q: r`Des événements arrivent selon un processus de Poisson d'intensité $\lambda$. Quelle affirmation est correcte ?`,
      choices: [r`Le nombre d'événements dans $[0,t]$ suit $\mathcal P(\lambda t)$ et le temps entre deux événements suit $\mathcal E(\lambda)$`, r`Le nombre d'événements dans $[0,t]$ suit $\mathcal E(\lambda)$ et le temps entre deux événements suit $\mathcal P(\lambda t)$`, r`Les deux suivent une loi de Poisson`, r`Les deux suivent une loi exponentielle`],
      answer: 0,
      explain: r`Un comptage (entier) suit une loi de Poisson ; une durée (réelle positive) suit une loi exponentielle. Elles sont liées par $P(T>t)=P(N(t)=0)$.`,
      diagnostics: [r`Tu inverses les rôles. Une loi de Poisson est à valeurs entières : elle compte, elle ne mesure pas une durée.`, "", r`Une durée prend des valeurs réelles : une loi de Poisson (entière) ne peut pas la décrire.`, r`Un nombre d'événements prend des valeurs entières : une loi exponentielle (continue) ne peut pas le décrire.`],
    },
    {
      kind: "charnière",
      q: r`Dans $[0,2]$, il arrive exactement $2$ clients ($\lambda=3$). Dans $[5,7]$, il arrive aussi exactement $2$ clients. Quelle est la probabilité des deux événements simultanément ?`,
      choices: [r`$\big(e^{-6}\frac{6^2}{2!}\big)^2$ : produit, car les intervalles sont disjoints`, r`$e^{-12}\frac{12^4}{4!}$ : on additionne les durées et on compte $4$ clients`, r`$e^{-6}\frac{6^2}{2!}$ : le second intervalle est identique au premier`, r`$2\,e^{-6}\frac{6^2}{2!}$`],
      answer: 0,
      explain: r`Les accroissements sur des intervalles disjoints sont indépendants : $P=P(N(2)=2)\cdot P(N(2)=2)=\big(18e^{-6}\big)^2\approx0{,}00199$. Le calcul « Poisson sur $4$ unités avec $4$ clients » donne $0{,}0053$ : c'est la probabilité d'avoir $4$ clients au total, répartis comme on veut entre les deux intervalles.`,
      diagnostics: [r`$e^{-12}\frac{12^4}{4!}$ est la probabilité d'avoir $4$ clients au total sur $4$ unités de temps, sans condition sur leur répartition entre les deux intervalles.`, "", r`Les deux événements concernent des intervalles différents : indépendants, mais pas « identiques ». Il faut multiplier leurs probabilités.`, r`Une probabilité de l'intersection d'événements indépendants se multiplie ; elle ne s'additionne pas.`],
    },
  ],
};
