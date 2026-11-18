import type { QuizData } from "@/content/types";

const r = String.raw;

export const ch3: QuizData = {
  title: "Quiz — chapitre 3",
  questions: [
    {
      kind: "rappel",
      q: r`Condition de Shannon pour un signal passe-bas de fréquence maximale $f_{\max}$ :`,
      choices: [r`$f_e\ge f_{\max}$`, r`$f_e\ge2f_{\max}$`, r`$f_e\le2f_{\max}$`, r`$T_e\ge\frac{1}{2f_{\max}}$`],
      answer: 1,
      explain: r`Les répliques de $X$ centrées en $kf_e$ ne se recouvrent pas si $f_e-f_{\max}\ge f_{\max}$. La bande de garde vaut $f_e-2f_{\max}$.`,
    },
    {
      kind: "application",
      q: r`$x(t)=\cos(2\pi\cdot300\,t)$ est échantillonné à $f_e=400$ Hz puis reconstruit idéalement. Quelle fréquence entend-on ?`,
      choices: [r`$300$ Hz`, r`$100$ Hz`, r`$200$ Hz`, r`$700$ Hz`],
      answer: 1,
      explain: r`Les répliques sont en $\pm300+400k$ ; dans $[-200,200]$ il reste $\pm100$ Hz. Repliement.`,
    },
    {
      kind: "rappel",
      q: r`Distorsion (puissance du bruit) d'un quantificateur uniforme de pas $\Delta$, en haute résolution :`,
      choices: [r`$\Delta/12$`, r`$\Delta^2/12$`, r`$\Delta^2/4$`, r`$\Delta^2/2$`],
      answer: 1,
      explain: r`L'erreur est uniforme sur $[-\frac\Delta2,\frac\Delta2]$ : $\mathbb E[e^2]=\frac1\Delta\int e^2de=\frac{\Delta^2}{12}$.`,
    },
    {
      kind: "application",
      q: r`RSB d'un quantificateur uniforme 8 bits pour une sinusoïde pleine échelle ?`,
      choices: [r`$48{,}2$ dB`, r`$49{,}9$ dB`, r`$16$ dB`, r`$54{,}2$ dB`],
      answer: 1,
      explain: r`$\text{RSB}=6{,}02\,b+1{,}76=6{,}02\times8+1{,}76\approx49{,}9$ dB : 6 dB par bit.`,
    },
    {
      kind: "compréhension",
      q: r`Conditions nécessaires d'un quantificateur optimal (Lloyd-Max) :`,
      choices: [
        r`seuils équirépartis, niveaux aux milieux`,
        r`seuils aux milieux des niveaux, niveaux aux centroïdes $\mathbb E[X\mid X\in I_i]$`,
        r`niveaux aux maxima de la densité`,
        r`seuils aux centroïdes, niveaux aux milieux des seuils`,
      ],
      answer: 1,
      explain: r`À niveaux fixés, le plus proche voisin donne $s_i=\frac{c_{i-1}+c_i}2$ ; à seuils fixés, la moyenne conditionnelle minimise l'erreur quadratique.`,
    },
    {
      kind: "application",
      q: r`Signal passe-bande occupant $[3,4]$ kHz. Plus petite fréquence d'échantillonnage sans repliement ?`,
      choices: [r`$8$ kHz`, r`$2$ kHz`, r`$6$ kHz`, r`$1$ kHz`],
      answer: 1,
      explain: r`$B=1$ kHz, $k_{\max}=\lfloor f_{\max}/B\rfloor=4$ : $f_e\ge\frac{2f_{\max}}{4}=2$ kHz $=2B$, valeur limite admissible (bande entière). La démo du chapitre montre les autres plages.`,
    },
    {
      kind: "charnière",
      q: r`On reconstruit avec un bloqueur d'ordre 0 (escalier) au lieu du filtre idéal. Quel est l'effet sur le spectre utile ?`,
      choices: [
        r`Aucun : l'escalier passe par tous les échantillons`,
        r`Il est multiplié par $\operatorname{sinc}(fT_e)\,e^{-j\pi fT_e}$ : atténuation des hautes fréquences et retard de $T_e/2$`,
        r`Il est replié autour de $f_e/2$`,
        r`Il est décalé de $f_e$`,
      ],
      answer: 1,
      explain: r`Le bloqueur a pour réponse $\operatorname{rect}\big(\frac{t-T_e/2}{T_e}\big)$, de TF $T_e\operatorname{sinc}(fT_e)e^{-j\pi fT_e}$ : il faut un égaliseur en $1/\operatorname{sinc}$ et un postfiltre anti-images.`,
      diagnostics: [
        r`Passer par les échantillons ne suffit pas : entre deux instants, l'escalier diffère de $x(t)$, et le spectre le montre.`,
        "",
        r`Le repliement vient de l'échantillonnage, pas du reconstructeur.`,
        r`Les images en $kf_e$ sont atténuées par le sinc mais pas supprimées ; le spectre utile, lui, ne se décale pas.`,
      ],
    },
    {
      kind: "charnière",
      q: r`On échantillonne $\sin(2\pi f_0t)$ à exactement $f_e=2f_0$, avec un échantillon en $t=0$. Qu'obtient-on ?`,
      choices: [
        r`une reconstruction parfaite, car $f_e=2f_{\max}$`,
        r`des échantillons tous nuls : l'information est perdue`,
        r`une sinusoïde de fréquence $f_0/2$`,
        r`une sinusoïde de fréquence $2f_0$`,
      ],
      answer: 1,
      explain: r`$x(nT_e)=\sin(\pi n)=0$ pour tout $n$. Pour une raie pure, il faut $f_e>2f_0$ strictement.`,
      diagnostics: [
        r`L'égalité est le cas limite : une raie en $f_0=f_e/2$ tombe pile sur la frontière de Nyquist, où le sinus est annulé.`,
        "",
        r`Rien n'apparaît en $f_0/2$ : calcule directement $\sin(\pi n)$.`,
        r`Échantillonner ne crée pas de fréquence plus haute dans la bande de Nyquist.`,
      ],
    },
    {
      kind: "compréhension",
      q: r`Différence entre quantificateurs « midtread » et « midrise » :`,
      choices: [
        r`le midtread a un niveau de sortie en $0$, le midrise a un seuil en $0$`,
        r`le midrise a un niveau en $0$, le midtread un seuil en $0$`,
        r`le midtread est non uniforme`,
        r`aucune, ce sont deux noms du même quantificateur`,
      ],
      answer: 0,
      explain: r`« Tread » (marche) : une marche plate passe par $0$, sortie nulle possible. « Rise » (contremarche) : la discontinuité est en $0$, sorties $\pm\Delta/2$.`,
    },
    {
      kind: "rappel",
      q: r`À quoi sert la compression-expansion (loi $\mu$ ou loi A) ?`,
      choices: [
        r`à réduire le débit binaire à résolution égale`,
        r`à rendre le RSB presque indépendant du niveau du signal`,
        r`à supprimer le repliement`,
        r`à augmenter la fréquence d'échantillonnage`,
      ],
      answer: 1,
      explain: r`Elle met des pas fins près de $0$ et larges aux fortes amplitudes : le RSB reste à peu près constant sur une grande dynamique (voir la démo du quantificateur).`,
    },
  ],
};
