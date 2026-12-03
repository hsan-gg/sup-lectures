import type { QuizData } from "@/content/types";

const r = String.raw;

export const mathsQuiz: Record<string, QuizData> = {
  mt1: {
    title: "Quiz — chapitre 1 (maths pour les TIC)",
    questions: [
      { kind: "rappel", q: r`Quel ensemble n'est pas dénombrable ?`, choices: [r`$\mathbb Q$`, r`$\mathbb R$`, r`$\mathbb Z$`, r`$\mathbb N^2$`], answer: 1, explain: r`$\mathbb R$ n'est pas en bijection avec une partie de $\mathbb N$.` },
      { kind: "rappel", q: r`Une tribu doit être stable par :`, choices: [r`complémentaire et réunion dénombrable`, r`complémentaire et réunion quelconque`, r`réunion finie seulement`, r`intersection quelconque`], answer: 0, explain: r`La stabilité n'est demandée que pour les familles dénombrables.` },
      { kind: "compréhension", q: r`Que vaut $\lambda(\mathbb Q\cap[0,1])$ ?`, choices: [r`$1$`, r`$1/2$`, r`non défini`, r`$0$`], answer: 3, explain: r`Ensemble dénombrable : réunion dénombrable de points de mesure nulle.` },
      { kind: "compréhension", q: r`Pourquoi la fonction de Dirichlet n'est-elle pas Riemann-intégrable ?`, choices: [r`elle n'est pas bornée`, r`elle n'est pas mesurable`, r`les intégrales inférieure (0) et supérieure (1) diffèrent`, r`son intégrale est infinie`], answer: 2, explain: r`Tout intervalle contient des rationnels et des irrationnels.` },
      { kind: "application", q: r`$\mu$ mesure de comptage, $A_n=\{n,n+1,\dots\}$. Que valent $\mu(\bigcap A_n)$ et $\lim\mu(A_n)$ ?`, choices: [r`$+\infty$ et $+\infty$`, r`$0$ et $+\infty$`, r`$0$ et $0$`, r`$1$ et $+\infty$`], answer: 1, explain: r`La continuité décroissante exige $\mu(A_0)<\infty$.` },
      { kind: "application", q: r`$\delta_2$ mesure de Dirac. $\delta_2([0,1]\cup\{2\})$ vaut :`, choices: [r`$1$`, r`$0$`, r`$2$`, r`$3$`], answer: 0, explain: r`Le point $2$ appartient à l'ensemble.` },
      { kind: "charnière", q: r`Quelle différence fondamentale entre Lebesgue et Riemann ?`, choices: [r`Lebesgue utilise des rectangles plus fins`, r`Lebesgue exige la continuité`, r`Lebesgue découpe seulement le départ`, r`Lebesgue découpe l'ensemble d'arrivée et mesure les ensembles de niveau`], answer: 3, diagnostics: [r`Des rectangles plus fins, c'est encore Riemann.`, r`Lebesgue intègre des fonctions très discontinues.`, r`C'est Riemann qui découpe le départ.`, r``], explain: r`Diagnostic : « des rectangles plus fins » reste du Riemann.` },
      { kind: "charnière", q: r`La limite simple d'une suite de fonctions mesurables :`, choices: [r`n'est mesurable que si la convergence est uniforme`, r`est continue`, r`est mesurable`, r`peut ne pas être mesurable`], answer: 2, diagnostics: [r`La convergence simple suffit.`, r`Une limite simple de fonctions continues peut être discontinue.`, r``, r`Confusion avec Riemann : la mesurabilité passe à la limite simple.`], explain: r`Diagnostic : l'uniformité est nécessaire pour conserver la continuité ou Riemann, pas la mesurabilité.` },
    ],
  },
  mt2: {
    title: "Quiz — chapitre 2 (maths pour les TIC)",
    questions: [
      { kind: "rappel", q: r`Les hypothèses de Beppo-Levi sont :`, choices: [r`suite dominée par une constante`, r`suite uniformément convergente`, r`suite croissante de fonctions mesurables positives`, r`suite décroissante quelconque`], answer: 2, explain: r`Aucune domination n'est demandée.` },
      { kind: "rappel", q: r`Dans la convergence dominée, la fonction $g$ doit être :`, choices: [r`bornée`, r`intégrable et indépendante de $n$`, r`dépendante de $n$`, r`continue`], answer: 1, explain: r`$|f_n|\le g$ p.p. pour tout $n$.` },
      { kind: "compréhension", q: r`$\int_{\mathbb R}\chi_{\mathbb Q}\,d\lambda$ vaut :`, choices: [r`$0$`, r`$1$`, r`$+\infty$`, r`non défini`], answer: 0, explain: r`La fonction est nulle p.p.` },
      { kind: "application", q: r`$\lim_n\int_0^\infty n^2xe^{-nx}dx$ vaut :`, choices: [r`$0$`, r`$+\infty$`, r`$n$`, r`$1$`], answer: 3, explain: r`L'intégrale vaut $1$ pour tout $n$, alors que la limite simple est $0$.` },
      { kind: "application", q: r`$\lim_n\int_{\mathbb R}\dfrac{n}{1+n^2x^2}dx$ vaut :`, choices: [r`$0$`, r`$+\infty$`, r`$\pi$`, r`$\pi/2$`], answer: 2, explain: r`$y=nx$ donne $\int dy/(1+y^2)=\pi$.` },
      { kind: "compréhension", q: r`$f(x)=x$ si $x\in\mathbb Z$, $1$ sinon. $\|f\|_\infty$ vaut :`, choices: [r`$+\infty$`, r`$1$`, r`$0$`, r`$2$`], answer: 1, explain: r`$f=1$ presque partout.` },
      { kind: "charnière", q: r`$f_n\to0$ simplement. A-t-on toujours $\int f_n\to0$ ?`, choices: [r`non, il faut une domination ou la monotonie`, r`oui`, r`oui si les fonctions sont positives`, r`oui si elles sont continues`], answer: 0, diagnostics: [r``, r`Contre-exemple : $f_n=n\,\chi_{]0,1/n[}$, d'intégrale 1.`, r`Les $f_n$ du contre-exemple sont positives.`, r`On peut lisser le contre-exemple en fonctions continues.`], explain: r`Diagnostic : $n^2xe^{-nx}$ est positive, continue, et son intégrale reste $1$.` },
      { kind: "charnière", q: r`Avant d'échanger deux intégrales avec Fubini, on vérifie :`, choices: [r`que les deux intégrales itérées existent seulement`, r`que f est continue`, r`rien`, r`que $\iint|f|<\infty$`], answer: 3, diagnostics: [r`Les itérées peuvent exister et différer si $\iint|f|=\infty$.`, r`La continuité ne suffit pas sur un domaine non borné.`, r`Sans hypothèse, l'échange peut être faux.`, r``], explain: r`Diagnostic : l'existence des intégrales itérées ne suffit pas.` },
    ],
  },
  mt3: {
    title: "Quiz — chapitre 3 (maths pour les TIC)",
    questions: [
      { kind: "rappel", q: r`$(f*g)(x)$ est égal à :`, choices: [r`$\int f(y-x)g(y)\,dy$`, r`$\int f(y)g(y+x)\,dy$`, r`$f(x)\int g$`, r`$\int f(x-y)g(y)\,dy$`], answer: 3, explain: r`L'une des fonctions est retournée et translatée.` },
      { kind: "rappel", q: r`Si $f,g\in L^1$, alors :`, choices: [r`$\|f*g\|_1\le\|f\|_1+\|g\|_1$`, r`$f*g$ est bornée`, r`$\|f*g\|_1\le\|f\|_1\|g\|_1$`, r`$f*g$ est continue`], answer: 2, explain: r`Conséquence de Fubini-Tonelli.` },
      { kind: "compréhension", q: r`Pour $f,g\in L^2$, $f*g$ est :`, choices: [r`seulement dans L¹`, r`définie partout, continue et bornée`, r`définie presque partout, sans autre propriété`, r`jamais définie`], answer: 1, explain: r`Cauchy-Schwarz.` },
      { kind: "application", q: r`$\Pi=\chi_{[-1/2,1/2]}$. $(\Pi*\Pi)(0)$ vaut :`, choices: [r`$1$`, r`$0$`, r`$1/2$`, r`$2$`], answer: 0, explain: r`Recouvrement total, de longueur 1.` },
      { kind: "application", q: r`$(\Pi*\Pi)(1/2)$ vaut :`, choices: [r`$1$`, r`$0$`, r`$1/4$`, r`$1/2$`], answer: 3, explain: r`Triangle $1-|x|$.` },
      { kind: "compréhension", q: r`Si $g\in C^1$ avec $g,g'$ bornées et $f\in L^1$ :`, choices: [r`$(f*g)'=f'*g'$`, r`$(f*g)'=f'*g+f*g'$`, r`$(f*g)'=f*g'$`, r`$f*g$ n'est pas dérivable`], answer: 2, explain: r`Dérivation sous l'intégrale ; ce n'est pas la règle du produit.` },
      { kind: "charnière", q: r`L'intégrale $\int(f*g)$ pour $f,g\in L^1$ vaut :`, choices: [r`$\int fg$`, r`$\big(\int f\big)\big(\int g\big)$`, r`$\int f+\int g$`, r`$\|f\|_1\|g\|_1$ toujours`], answer: 1, diagnostics: [r`La convolution n'est pas un produit simple.`, r``, r`Une intégrale de produit ne donne pas une somme.`, r`C'est seulement une majoration de $\int|f*g|$.`], explain: r`Diagnostic : les normes ne coïncident que si les fonctions sont positives.` },
      { kind: "charnière", q: r`Le décalage $f*g(\cdot-x_0)$ est égal à :`, choices: [r`$(f*g)(\cdot-x_0)$`, r`$(f*g)(\cdot+x_0)$`, r`$(f*g)(\cdot-2x_0)$`, r`$(f*g)(\cdot)$`], answer: 0, diagnostics: [r``, r`Le signe du décalage est conservé.`, r`Le décalage ne s'applique qu'une fois.`, r`Le décalage ne disparaît pas.`], explain: r`Un seul décalage se reporte sur le résultat.` },
    ],
  },
  mt4: {
    title: "Quiz — chapitre 4 (maths pour les TIC)",
    questions: [
      { kind: "rappel", q: r`Une fonction de $\mathcal D(\mathbb R)$ est :`, choices: [r`$C^\infty$ à support borné`, r`continue à support borné`, r`$C^\infty$ intégrable`, r`$C^\infty$ bornée`], answer: 0, explain: r`Les deux propriétés sont exigées.` },
      { kind: "rappel", q: r`$\langle T',\varphi\rangle$ vaut :`, choices: [r`$\langle T,\varphi'\rangle$`, r`$\langle T,\varphi\rangle'$`, r`$-\langle T',\varphi'\rangle$`, r`$-\langle T,\varphi'\rangle$`], answer: 3, explain: r`Intégration par parties formelle.` },
      { kind: "compréhension", q: r`$\delta$ est-elle une distribution régulière ?`, choices: [r`oui, associée à une fonction infinie en 0`, r`oui, associée à la fonction nulle p.p.`, r`non`, r`oui, associée à H`], answer: 2, explain: r`Aucune fonction localement intégrable ne la représente.` },
      { kind: "application", q: r`$x\,\delta'$ vaut :`, choices: [r`$0$`, r`$-\delta$`, r`$\delta$`, r`$\delta'$`], answer: 1, explain: r`$t\delta^{(n)}=-n\delta^{(n-1)}$.` },
      { kind: "application", q: r`$x\,\delta''$ vaut :`, choices: [r`$-2\delta'$`, r`$2\delta'$`, r`$-\delta'$`, r`$0$`], answer: 0, explain: r`$n=2$.` },
      { kind: "application", q: r`$(\lvert x\rvert)''$ au sens des distributions vaut :`, choices: [r`$0$`, r`$\delta$`, r`$\operatorname{sgn}$`, r`$2\delta$`], answer: 3, explain: r`$|x|'=\operatorname{sgn}$, qui saute de $2$ en $0$.` },
      { kind: "charnière", q: r`La dent de scie de période 1 ($f(t)=t$ sur $[0,1[$) a pour dérivée :`, choices: [r`$1$`, r`$1+\sum_n\delta_n$`, r`$1-\sum_n\delta_n$`, r`$-\sum_n\delta_n$`], answer: 2, diagnostics: [r`On oublie les sauts de $-1$ aux entiers.`, r`Le saut vaut $f(n^+)-f(n^-)=0-1=-1$, pas $+1$.`, r``, r`On oublie la pente $1$ entre les sauts.`], explain: r`Diagnostic : répondre 1 oublie les sauts ; le saut vaut −1.` },
      { kind: "charnière", q: r`$g\,\delta_a$ vaut :`, choices: [r`$g\,(a)$`, r`$g(a)\,\delta_a$`, r`$g(0)\,\delta_a$`, r`$\delta_{g(a)}$`], answer: 1, diagnostics: [r`$g\,\delta_a$ est une distribution, pas un nombre.`, r``, r`On évalue $g$ au point $a$, pas en $0$.`, r`Le point d'application ne change pas.`], explain: r`Diagnostic : c'est une distribution, évaluée au point de la masse.` },
    ],
  },
  mt5: {
    title: "Quiz — chapitre 5 (maths pour les TIC)",
    questions: [
      { kind: "rappel", q: r`$T_n\to T$ dans $\mathcal D'$ signifie :`, choices: [r`convergence uniforme`, r`$\langle T_n,\varphi\rangle\to\langle T,\varphi\rangle$ pour toute $\varphi$`, r`convergence presque partout`, r`convergence des supports`], answer: 1, explain: r`Convergence testée sur les fonctions tests.` },
      { kind: "application", q: r`$\lim_n\delta_n$ (masse au point $n$) vaut :`, choices: [r`$0$`, r`$\delta$`, r`$+\infty$`, r`n'existe pas`], answer: 0, explain: r`$\varphi(n)=0$ pour $n$ grand.` },
      { kind: "rappel", q: r`Les solutions de $tT=0$ sont :`, choices: [r`$0$ seulement`, r`$k\,\delta'$`, r`$k\,H$`, r`$k\,\delta$`], answer: 3, explain: r`Théorème du cours.` },
      { kind: "application", q: r`La solution générale de $t^2T=0$ est :`, choices: [r`$A\delta$`, r`$A\delta'$`, r`$A\delta+B\delta'$`, r`$At+B$`], answer: 2, explain: r`$n$ constantes pour $t^n$.` },
      { kind: "application", q: r`$\delta_2*\delta_3$ vaut :`, choices: [r`$\delta_6$`, r`$\delta_5$`, r`$\delta_{-1}$`, r`$0$`], answer: 1, explain: r`Les positions s'ajoutent.` },
      { kind: "compréhension", q: r`$\delta'*T$ vaut :`, choices: [r`$T'$`, r`$T$`, r`$-T'$`, r`$\delta'$`], answer: 0, explain: r`$\delta^{(n)}*T=T^{(n)}$.` },
      { kind: "charnière", q: r`$T*S$ existe-t-elle toujours ?`, choices: [r`oui`, r`seulement si les deux sont régulières`, r`seulement si les deux sont paires`, r`non : support compact d'un côté, ou les deux causales`], answer: 3, diagnostics: [r`Contre-exemple : $1*1$ n'existe pas.`, r`Des fonctions régulières peuvent ne pas se convoler ($1*1$).`, r`La parité n'intervient pas.`, r``], explain: r`Diagnostic : la convolution de deux constantes diverge.` },
      { kind: "charnière", q: r`Multiplier un signal par un peigne de Dirac revient à :`, choices: [r`le périodiser`, r`le dériver`, r`l'échantillonner`, r`l'intégrer`], answer: 2, diagnostics: [r`Périodiser, c'est convoler par le peigne.`, r`La dérivée n'a rien à voir avec le peigne.`, r``, r`Intégrer n'est pas multiplier.`], explain: r`Diagnostic : c'est la convolution qui périodise.` },
    ],
  },
};
