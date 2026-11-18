import type { CardDeck } from "@/content/types";

const r = String.raw;

export const pr4: CardDeck = {
  title: "Flashcards — chapitre 4 (processus de Poisson)",
  cards: [
    { front: r`Processus de comptage $N(t)$`, back: r`Nombre d'événements dans $[0,t]$ ; $N(0)=0$, à valeurs entières, trajectoire en escalier non décroissante` },
    { front: r`Définition d'un processus de Poisson`, back: r`Accroissements indépendants (intervalles disjoints) et stationnaires (loi de $N(t+h)-N(t)$ = loi de $N(h)$)` },
    { front: r`Loi de $N(t)$`, back: r`$P(N(t)=n)=e^{-\lambda t}\frac{(\lambda t)^n}{n!}$ : Poisson de paramètre $\lambda t$` },
    { front: r`Moyenne et variance de $N(t)$`, back: r`$E[N(t)]=\operatorname{var}N(t)=\lambda t$` },
    { front: r`Loi de l'accroissement $N(t+h)-N(t)$`, back: r`$\mathcal P(\lambda h)$, indépendant du passé` },
    { front: r`Loi du temps entre deux événements`, back: r`Exponentielle de paramètre $\lambda$ : $F(t)=1-e^{-\lambda t}$, $E[T]=\frac1\lambda$` },
    { front: r`Lien entre $T$ et $N(t)$`, back: r`$P(T>t)=P(N(t)=0)=e^{-\lambda t}$` },
    { front: r`Instant $T_n$ du $n$-ième événement`, back: r`Somme de $n$ exponentielles indépendantes (Erlang) : $P(T_n\le t)=P(N(t)\ge n)$` },
    { front: r`Covariance de $N(t_1)$ et $N(t_2)$`, back: r`$\lambda\min(t_1,t_2)$ ; $R_{NN}(t_1,t_2)=\lambda\min(t_1,t_2)+\lambda^2t_1t_2$` },
    { front: r`Un processus de Poisson est-il SSL ?`, back: r`Non : $E[N(t)]=\lambda t$ dépend de $t$ (seuls les accroissements sont stationnaires)` },
    { front: r`Superposition et amincissement`, back: r`$\lambda_1+\lambda_2$ pour la somme de deux processus indépendants ; $p\lambda$ si on garde chaque événement avec probabilité $p$` },
    { front: r`Absence de mémoire de l'exponentielle`, back: r`$P(T>s+t\mid T>s)=P(T>t)$` },
  ],
};
