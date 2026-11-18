import type { QuizData } from "@/content/types";

const r = String.raw;

export const pr3: QuizData = {
  title: "Quiz — chapitre 3 (processus aléatoires)",
  questions: [
    {
      kind: "rappel",
      q: r`Un processus $X(t)$ est stationnaire au sens large si :`,
      choices: [r`$m_X(t)$ est constante et $R_{XX}(t_1,t_2)$ ne dépend que de $t_2-t_1$`, r`$m_X(t)$ est constante, c'est tout`, r`toutes ses lois temporelles sont invariantes par translation`, r`$R_{XX}(t,t)$ est constante, c'est tout`],
      answer: 0,
      explain: r`SSL = stationnarité d'ordre 1 (moyenne constante) et d'ordre 2 (autocorrélation fonction de $\tau=t_2-t_1$ seulement). L'invariance de toutes les lois est la stationnarité au sens strict.`,
    },
    {
      kind: "rappel",
      q: r`Le théorème de Wiener-Khintchine dit que la DSP d'un processus SSL est :`,
      choices: [r`la transformée de Fourier de son autocorrélation $R_{XX}(\tau)$`, r`la transformée de Fourier de sa moyenne $m_X$`, r`le carré de la transformée de Fourier d'une trajectoire`, r`la transformée de Fourier de $R_{XX}(t,t)$`],
      answer: 0,
      explain: r`$S_{XX}(f)=\mathrm{TF}\big(R_{XX}(\tau)\big)$. Pour une trajectoire déterministe on parle plutôt de densité spectrale d'énergie $|X(f)|^2$ ; la DSP d'un processus est une grandeur moyenne.`,
    },
    {
      kind: "rappel",
      q: r`Pour un processus SSL réel, l'autocorrélation vérifie :`,
      choices: [r`$R_{XX}$ est paire et $|R_{XX}(\tau)|\le R_{XX}(0)$`, r`$R_{XX}$ est impaire et $R_{XX}(\tau)\ge R_{XX}(0)$`, r`$R_{XX}$ est paire et $R_{XX}(0)=0$`, r`$R_{XX}(\tau)=m_X$ pour tout $\tau$`],
      answer: 0,
      explain: r`Pour un processus réel, $R_{XX}(\tau)=R_{XX}(-\tau)$ ; l'inégalité de Cauchy-Schwarz donne $|R_{XX}(\tau)|\le R_{XX}(0)=P_X$, la puissance.`,
    },
    {
      kind: "application",
      q: r`$X(t)=a\cos(\omega t)+b\sin(\omega t)$ avec $a,b$ non corrélées, centrées, de variance $1$. Son autocorrélation est :`,
      choices: [r`$\cos(\omega\tau)$`, r`$\sin(\omega\tau)$`, r`$\cos(\omega t)\cos(\omega\tau)$`, r`$\cos(\omega\tau)+\sin(\omega\tau)$`],
      answer: 0,
      explain: r`$R_{XX}(t,t+\tau)=\cos\omega t\cos\omega(t+\tau)+\sin\omega t\sin\omega(t+\tau)=\cos(\omega\tau)$ (formule de $\cos(A-B)$) : indépendante de $t$, donc SSL.`,
    },
    {
      kind: "application",
      q: r`$Y(t)=r\,X(t)\cos(2\pi f_pt+\varphi)$, avec $X$ SSL centré, $\varphi$ uniforme indépendante de $X$. Sa DSP est :`,
      choices: [r`$\dfrac{r^2}{4}\big[S_{XX}(f-f_p)+S_{XX}(f+f_p)\big]$`, r`$\dfrac{r^2}{2}\big[S_{XX}(f-f_p)+S_{XX}(f+f_p)\big]$`, r`$r^2S_{XX}(f)\cos(2\pi f_pf)$`, r`$\dfrac{r}{2}S_{XX}(f-f_p)$`],
      answer: 0,
      explain: r`$R_{YY}(\tau)=\frac{r^2}2R_{XX}(\tau)\cos(2\pi f_p\tau)$ et $\cos(2\pi f_p\tau)\leftrightarrow\frac12[\delta(f-f_p)+\delta(f+f_p)]$ : le facteur total est $\frac{r^2}{2}\cdot\frac12=\frac{r^2}{4}$.`,
    },
    {
      kind: "application",
      q: r`Un bruit blanc discret centré de variance $\sigma^2$ a pour DSP :`,
      choices: [r`$\sigma^2$ pour tout $f$ (constante)`, r`$\sigma^2\delta(f)$`, r`$\sigma^2/|f|$`, r`$0$ pour $f\neq0$`],
      answer: 0,
      explain: r`$R_{XX}(n)=\sigma^2\delta[n]$ donc $S_{XX}(f)=\sum_nR_{XX}(n)e^{-j2\pi fn}=\sigma^2$ : toutes les fréquences ont la même puissance (d'où « blanc »).`,
    },
    {
      kind: "application",
      q: r`$X_n=a\cos(2\pi f_0n+\theta)$, $\theta$ uniforme sur $[0,2\pi]$, $f_0=\frac14$. Que vaut la moyenne temporelle $\lim\frac1{2N+1}\sum_{n=-N}^NX_n$ ?`,
      choices: [r`$0$, égale à $m_X$ : ergodique pour la moyenne`, r`$a\cos\theta$, différente de $m_X$`, r`$a/2$`, r`elle n'existe pas`],
      answer: 0,
      explain: r`Pour $f_0=\frac14$, $\cos(\frac{\pi n}2+\theta)$ prend quatre valeurs de somme nulle sur une période : la moyenne temporelle tend vers $0=E[X_n]$. Si $f_0$ était entier, $X_n$ serait constant $=a\cos\theta$ et le processus ne serait pas ergodique.`,
    },
    {
      kind: "compréhension",
      q: r`Un processus gaussien SSL est-il SSS ?`,
      choices: [r`Oui : sa loi est entièrement déterminée par sa moyenne et sa covariance, qui sont invariantes par translation`, r`Non : la SSS est toujours strictement plus forte que la SSL`, r`Seulement s'il est centré`, r`Seulement s'il est ergodique`],
      answer: 0,
      explain: r`Les lois conjointes $(X(t_1),\dots,X(t_n))$ sont gaussiennes, donc fixées par leurs moments d'ordre 1 et 2. Si ceux-ci sont invariants par translation, toutes les lois le sont. C'est une particularité du cas gaussien.`,
    },
    {
      kind: "charnière",
      q: r`$X(t)=A$ où $A$ est une variable aléatoire centrée de variance $1$ (la même valeur à tous les instants). Ce processus est :`,
      choices: [r`SSL et ergodique`, r`SSL mais pas ergodique`, r`pas SSL`, r`ergodique mais pas SSL`],
      answer: 1,
      explain: r`$m_X=E[A]=0$ et $R_{XX}(t_1,t_2)=E[A^2]=1$ : SSL. Mais la moyenne temporelle d'une trajectoire vaut $A$, variable aléatoire, différente de $m_X=0$ : pas d'ergodicité. Un processus ergodique est forcément SSL ; l'inverse est faux.`,
      diagnostics: [r`Ergodique voudrait dire que la moyenne temporelle de la trajectoire est égale à $m_X=0$ ; ici elle vaut $A\ne0$. Une seule trajectoire ne « voit » pas les autres valeurs de $A$.`, "", r`Si : la moyenne est constante et $R_{XX}(t_1,t_2)=1$ ne dépend pas des instants, donc ne dépend que de $t_2-t_1$ (trivialement).`, r`Un processus ergodique est nécessairement SSL (l'ergodicité demande que $m_X$ et $R_{XX}(\tau)$ soient bien définies comme moyennes temporelles).`],
    },
    {
      kind: "charnière",
      q: r`$X(t)=a+bt$ où $a$ et $b$ sont indépendantes, $E[b]=0$, $\operatorname{var}(b)=\sigma_b^2>0$. Sa moyenne $m_X(t)=E[a]$ est constante. Est-il SSL ?`,
      choices: [r`Oui, une moyenne constante suffit`, r`Non : $R_{XX}(t_1,t_2)$ contient un terme $\sigma_b^2t_1t_2$ qui ne dépend pas seulement de $t_2-t_1$`, r`Oui, car $a$ et $b$ sont indépendantes`, r`Non, car $m_X$ n'est pas nulle`],
      answer: 1,
      explain: r`$R_{XX}(t_1,t_2)=\sigma_a^2+m_a^2+\sigma_b^2t_1t_2$ (avec $E[b]=0$ et $\operatorname{cov}(a,b)=0$). Le produit $t_1t_2$ n'est pas fonction de $t_2-t_1$ : pas de stationnarité à l'ordre 2, même avec une moyenne constante.`,
      diagnostics: [r`La SSL exige les **deux** conditions : moyenne constante et autocorrélation fonction de $\tau$ seulement.`, "", r`L'indépendance de $a$ et $b$ simplifie le calcul (covariance nulle) mais ne rend pas $R_{XX}$ dépendante de $\tau$ seulement.`, r`Une moyenne non nulle est permise en SSL (il suffit qu'elle soit constante). Le problème est le terme $t_1t_2$.`],
    },
  ],
};
