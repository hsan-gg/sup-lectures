import type { CardDeck } from "@/content/types";

const r = String.raw;

export const pr3: CardDeck = {
  title: "Flashcards — chapitre 3 (processus aléatoires)",
  cards: [
    { front: r`Section et trajectoire d'un processus $X(t,\omega)$`, back: r`$t$ fixé : variable aléatoire (section) ; $\omega$ fixé : fonction du temps (trajectoire)` },
    { front: r`Processus gaussien`, back: r`Pour tous instants $t_1..t_n$, $(X(t_1),..,X(t_n))$ est un vecteur gaussien` },
    { front: r`Autocorrélation et autocovariance`, back: r`$R_{XX}(t_1,t_2)=E[X(t_1)X(t_2)^*]$ ; $R^c_{XX}=R_{XX}-m_X(t_1)m_X(t_2)^*$` },
    { front: r`$R_{XX}(t,t)$ en fonction de la variance`, back: r`$R_{XX}(t,t)=\operatorname{var}X(t)+|m_X(t)|^2$` },
    { front: r`Définition SSL`, back: r`$m_X$ constante et $R_{XX}(t_1,t_2)=R_{XX}(\tau)$ avec $\tau=t_2-t_1$` },
    { front: r`SSS et SSL : lien`, back: r`SSS $\Rightarrow$ SSL (moments d'ordre 2 finis) ; réciproque vraie pour un processus gaussien` },
    { front: r`Propriétés de $R_{XX}(\tau)$ (SSL réel)`, back: r`Paire ; $|R_{XX}(\tau)|\le R_{XX}(0)=P_X$ ; positive (somme $\sum a_ka_m^*R(m-k)\ge0$)` },
    { front: r`Puissance d'un processus SSL`, back: r`$P_X=E[|X|^2]=R_{XX}(0)=R^c_{XX}(0)+|m_X|^2$` },
    { front: r`Ergodicité au second ordre`, back: r`Moyennes temporelles $=$ moyennes statistiques : $\overline{x}=m_X$ et $\overline{x\,x^*(t+\tau)}=R_{XX}(\tau)$` },
    { front: r`Wiener-Khintchine`, back: r`$S_{XX}(f)=\mathrm{TF}\{R_{XX}(\tau)\}$ ; en discret $\sum_nR_{XX}(n)e^{-j2\pi fn}$ (période $1$)` },
    { front: r`Bruit blanc discret centré, variance $\sigma^2$`, back: r`$R_{XX}(n)=\sigma^2\delta[n]$ ; $S_{XX}(f)=\sigma^2$ (constante)` },
    { front: r`$a\cos(2\pi f_0t+\theta)$ est SSL si et seulement si`, back: r`$\Phi_\theta(1)=0$ et $\Phi_\theta(2)=0$ (vrai pour $\theta$ uniforme sur $[0,2\pi]$)` },
    { front: r`DSP de $rX(t)\cos(2\pi f_pt+\varphi)$`, back: r`$\frac{r^2}{4}\big[S_{XX}(f-f_p)+S_{XX}(f+f_p)\big]$ ($\varphi$ uniforme, indépendante)` },
    { front: r`Sortie d'un filtre $H$ (entrée SSL)`, back: r`$m_Y=H(0)m_X$ ; $S_{YY}(f)=|H(f)|^2S_{XX}(f)$` },
  ],
};
