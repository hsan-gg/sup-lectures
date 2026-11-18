import type { QuizData } from "@/content/types";

const r = String.raw;

export const pr5: QuizData = {
  title: "Quiz — chapitre 5 (chaînes de Markov)",
  questions: [
    {
      kind: "rappel",
      q: r`La propriété de Markov dit que :`,
      choices: [r`le futur est indépendant du présent`, r`tous les états ont la même probabilité`, r`connaissant le présent, le futur est indépendant du passé`, r`le processus est stationnaire`],
      answer: 2,
      explain: r`$P(X_n=x_n\mid X_1,\dots,X_{n-1})=P(X_n=x_n\mid X_{n-1})$ : l'état présent résume tout le passé utile pour prédire le futur.`,
    },
    {
      kind: "rappel",
      q: r`Dans une matrice de transition $\pi=[p_{ij}]$ avec $p_{ij}=P(X_{n+1}=j\mid X_n=i)$ :`,
      choices: [r`chaque colonne somme à $1$`, r`la diagonale somme à $1$`, r`la matrice entière somme à $1$`, r`chaque ligne somme à $1$`],
      answer: 3,
      explain: r`À partir de l'état $i$, le prochain état est forcément l'un des $m$ états : $\sum_jp_{ij}=1$. Les colonnes n'ont pas de raison de sommer à $1$.`,
    },
    {
      kind: "rappel",
      q: r`Le vecteur d'état à l'instant $n$ d'une chaîne homogène de loi initiale $p_0$ est :`,
      choices: [r`$p_n=p_0\,\pi^n$`, r`$p_n=p_0\,\pi\,n$`, r`$p_n=\pi^n\,p_0$ avec $p_0$ en ligne`, r`$p_n=p_0+n\pi$`],
      answer: 0,
      explain: r`$P(X_n=k)=\sum_jP(X_0=j)\,(\pi^n)_{jk}$ : vecteur ligne multiplié à droite par $\pi^n$.`,
    },
    {
      kind: "application",
      q: r`$\pi=\begin{pmatrix}0{,}7&0{,}3\\0{,}2&0{,}8\end{pmatrix}$. La loi stationnaire est :`,
      choices: [r`$(0{,}6;\ 0{,}4)$`, r`$(0{,}4;\ 0{,}6)$`, r`$(0{,}5;\ 0{,}5)$`, r`$(0{,}3;\ 0{,}7)$`],
      answer: 1,
      explain: r`Avec $a=0{,}3$, $b=0{,}2$ : $p_\infty=\big(\frac{b}{a+b},\frac{a}{a+b}\big)=(0{,}4;\ 0{,}6)$. Contrôle : $0{,}4\cdot0{,}7+0{,}6\cdot0{,}2=0{,}4$.`,
    },
    {
      kind: "application",
      q: r`Climat : états $B,P,N$ et $\pi=\begin{pmatrix}0&\frac12&\frac12\\\frac14&\frac12&\frac14\\\frac14&\frac14&\frac12\end{pmatrix}$. Premier jour beau : la probabilité qu'il neige deux jours plus tard est :`,
      choices: [r`$\frac12$`, r`$\frac14$`, r`$\frac58$`, r`$\frac38$`],
      answer: 3,
      explain: r`$p_1=(0,\frac12,\frac12)$ puis $p_2=p_1\pi$ : composante $N$ $=\frac12\cdot\frac14+\frac12\cdot\frac12=\frac18+\frac14=\frac38$.`,
    },
    {
      kind: "application",
      q: r`$\pi=\begin{pmatrix}0&1&0\\0&0&1\\\frac12&\frac12&0\end{pmatrix}$. La probabilité d'aller de l'état $1$ à l'état $3$ en exactement deux pas vaut :`,
      choices: [r`$\frac12$`, r`$1$`, r`$0$`, r`$\frac14$`],
      answer: 1,
      explain: r`Chapman-Kolmogorov : $(\pi^2)_{13}=\sum_kp_{1k}p_{k3}=p_{12}p_{23}=1\cdot1=1$ (de $1$ on va forcément en $2$, de $2$ forcément en $3$).`,
    },
    {
      kind: "application",
      q: r`Pour la même matrice, laquelle de ces lois est stationnaire ?`,
      choices: [r`$(\frac13,\frac13,\frac13)$`, r`$(0{,}5;\ 0{,}25;\ 0{,}25)$`, r`$(0{,}2;\ 0{,}4;\ 0{,}4)$`, r`$(0{,}4;\ 0{,}4;\ 0{,}2)$`],
      answer: 2,
      explain: r`On vérifie $p=p\pi$ : $p_1'=\frac12p_3=0{,}2$, $p_2'=p_1+\frac12p_3=0{,}4$, $p_3'=p_2=0{,}4$. Les autres vecteurs ne sont pas invariants.`,
    },
    {
      kind: "compréhension",
      q: r`Si la matrice de transition est régulière, alors :`,
      choices: [r`$\pi^n$ converge vers une matrice dont toutes les lignes sont égales à l'unique loi stationnaire`, r`$\pi^n$ converge vers l'identité`, r`$\pi^n$ ne converge pas`, r`il existe plusieurs lois stationnaires`],
      answer: 0,
      explain: r`C'est le théorème (admis) du cours : limite à lignes identiques $p_\infty$, loi stationnaire unique, et $p_n\to p_\infty$ quelle que soit la loi initiale.`,
    },
    {
      kind: "charnière",
      q: r`Une matrice de transition $\pi$ a pour lignes $(\frac12,\frac12)$ et $(\frac14,\frac34)$. Une collègue vérifie que les colonnes somment à $1$ : $\frac12+\frac14\neq1$. Que conclure ?`,
      choices: [r`Rien d'anormal : ce sont les lignes qui doivent sommer à $1$ (ici $1$ et $1$)`, r`$\pi$ n'est pas une matrice de transition`, r`Il faut normaliser les colonnes`, r`La chaîne n'est pas homogène`],
      answer: 0,
      explain: r`Avec la convention $p_{ij}=P(i\to j)$, les **lignes** somment à $1$. Les colonnes n'ont pas de contrainte (leur somme $\frac34$ ici est sans importance).`,
      diagnostics: [r`Ce test sur les colonnes ne s'applique pas à cette convention.`, "", r`Normaliser les colonnes changerait la chaîne : ce n'est pas nécessaire.`, r`L'homogénéité concerne l'indépendance des probabilités de transition par rapport à $n$, pas la somme des colonnes.`],
    },
    {
      kind: "charnière",
      q: r`$\pi=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ (la chaîne alterne entre $1$ et $2$). Quelle affirmation est correcte ?`,
      choices: [r`$\pi^n$ converge vers $(\frac12,\frac12)$ sur chaque ligne`, r`Il n'existe aucune loi stationnaire`, r`$(\frac12,\frac12)$ est stationnaire, mais $\pi^n$ ne converge pas (elle alterne $\pi$ et $I$)`, r`$\pi$ est régulière`],
      answer: 2,
      explain: r`$\frac12(0,1;1,0)$ donne bien $(\frac12,\frac12)\pi=(\frac12,\frac12)$. Mais $\pi^n$ vaut $\pi$ pour $n$ impair et $I$ pour $n$ pair : pas de limite. $\pi$ n'est pas régulière (aucune puissance n'a que des termes positifs). La régularité est une hypothèse nécessaire au théorème de convergence.`,
      diagnostics: ["", r`Une loi stationnaire existe toujours pour une chaîne finie ; ici $(\frac12,\frac12)$ convient.`, r`Tu supposes la convergence, mais la matrice n'est pas régulière : les puissances alternent.`, r`Toutes les puissances de $\pi$ contiennent des zéros ($\pi$ ou $I$) : elle n'est pas régulière.`],
    },
  ],
};
