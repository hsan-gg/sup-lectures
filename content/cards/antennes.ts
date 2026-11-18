import type { CardDeck } from "@/content/types";

const r = String.raw;

export const antennesCards: Record<string, CardDeck> = {
  an1: {
    title: "Flashcards — chapitre 1 (paramètres)",
    cards: [
      { front: r`Densité de puissance`, back: r`$S=E^2/\eta$, $\eta=120\pi\approx377\ \Omega$ ; $H=E/\eta$` },
      { front: r`Intensité de rayonnement`, back: r`$U=r^2S$ (W/sr) ; $P_{ray}=\oint U\,d\Omega$` },
      { front: r`Directivité`, back: r`$D=4\pi U_{max}/P_{ray}$` },
      { front: r`Gain et efficacité`, back: r`$G=\eta D$ ; $\eta=R_r/(R_r+R_p)$` },
      { front: r`$\cos^n\theta$ sur l'hémisphère`, back: r`$D_{max}=2(n+1)$ ; $\theta_{3dB}=\arccos(2^{-1/n})$` },
      { front: r`Ouverture à mi-puissance`, back: r`Angle entre les deux directions à $-3$ dB (champ $\times0{,}707$)` },
      { front: r`Coefficient de réflexion et ROS`, back: r`$\Gamma=\frac{Z_{in}-Z_0}{Z_{in}+Z_0}$ ; $\text{ROS}=\frac{1+|\Gamma|}{1-|\Gamma|}$` },
      { front: r`$-10$ dB de réflexion`, back: r`$|\Gamma|^2=0{,}1$ : $10\ \%$ réfléchi, ROS $1{,}92$` },
      { front: r`Surface effective`, back: r`$A_e=\frac{\lambda^2}{4\pi}G$ ; ouverture circulaire : $\eta_a\pi d^2/4$` },
      { front: r`Perte de polarisation`, back: r`$\text{PLF}=|\hat\rho_w\cdot\hat\rho_a|^2$` },
    ],
  },
  an2: {
    title: "Flashcards — chapitre 2 (antennes élémentaires)",
    cards: [
      { front: r`Doublet de Hertz`, back: r`$E\propto\sin\theta$ ; $D=1{,}5$ ; $R_r=80\pi^2(h/\lambda)^2$` },
      { front: r`Dipôle court (courant triangulaire)`, back: r`Champ moitié, $R_r=20\pi^2(h/\lambda)^2$` },
      { front: r`Dipôle demi-onde`, back: r`$D=1{,}64$ ($2{,}15$ dBi), $R_r=73\ \Omega$, ouverture $78^{\circ}$` },
      { front: r`Champ du dipôle demi-onde`, back: r`$E=\frac{60I_0}{r}\frac{\cos(\frac\pi2\cos\theta)}{\sin\theta}$` },
      { front: r`Monopôle $\lambda/4$ sur plan de masse`, back: r`$R_r\approx36{,}6\ \Omega$, $D=3{,}28$` },
      { front: r`Méthode des images`, back: r`Plan conducteur parfait $\to$ image ; dipôle parallèle : image en opposition de phase` },
      { front: r`Antenne patch`, back: r`Imprimée, plane, $D\approx7$ à $8$ ; $\int_0^\pi\sin^3\theta\,d\theta=4/3$` },
      { front: r`Résonance`, back: r`Annuler $X_{in}$ par un élément en série (condensateur si $X>0$)` },
      { front: r`Ligne quart d'onde`, back: r`$Z_t=\sqrt{Z_0R}$` },
      { front: r`Puissance rayonnée`, back: r`$P_{ray}=\frac12R_rI_0^2$ (crête) ou $R_rI_{eff}^2$` },
    ],
  },
  an3: {
    title: "Flashcards — chapitre 3 (réseaux)",
    cards: [
      { front: r`Deux sources`, back: r`$E=2E_1|\cos(\psi/2)|$, $\psi=kd\cos\theta+\varphi$` },
      { front: r`$N$ sources`, back: r`$F=\frac1N\left|\frac{\sin(N\psi/2)}{\sin(\psi/2)}\right|$` },
      { front: r`Direction du maximum`, back: r`$\psi=0$ : $\cos\theta_0=-\varphi/(kd)$` },
      { front: r`Transversal / longitudinal`, back: r`$\varphi=0$ : broadside ; $\varphi=\mp kd$ : end-fire` },
      { front: r`Ouverture d'un alignement`, back: r`$\Delta\theta_{3dB}\approx0{,}886\lambda/(Nd)$ ; entre nuls $\approx2\lambda/(Nd)$` },
      { front: r`Lobes secondaires`, back: r`Premier à $\approx-13$ dB ; pondérer les amplitudes pour les réduire` },
      { front: r`Lobes de réseau`, back: r`Apparaissent pour $d\ge\lambda$` },
      { front: r`Multiplication des diagrammes`, back: r`Champ $=$ élément $\times$ facteur de réseau` },
      { front: r`Gain d'un réseau`, back: r`$G=NG_e$ ; $N$ isotropes espacés de $\lambda/2$ : $D=N$` },
      { front: r`$N_{min}$ pour $10^{\circ}$, $d=\lambda/2$`, back: r`$11$ sources, longueur $(N-1)\lambda/2=15$ cm à $10$ GHz` },
    ],
  },
  an4: {
    title: "Flashcards — chapitre 4 (bilan de liaison)",
    cards: [
      { front: r`PIRE`, back: r`$P_{alim}G$ ; en dB : $P_{dBm}+G_{dBi}-$pertes` },
      { front: r`Champ à la distance $r$`, back: r`$E=\sqrt{30\,\text{PIRE}}/r$ (efficace)` },
      { front: r`Équation de Friis`, back: r`$P_r=P_tG_tG_r(\lambda/4\pi r)^2$` },
      { front: r`Espace libre en dB`, back: r`$L_p=32{,}4+20\log f_{MHz}+20\log d_{km}$` },
      { front: r`$P_r$ avec la surface effective`, back: r`$P_r=S\,A_e$` },
      { front: r`Pluie`, back: r`Atténuation en dB/km $\times$ longueur du lien` },
      { front: r`Désadaptation`, back: r`$-10\log(1-|\Gamma|^2)$ dB` },
      { front: r`dBi et dBd`, back: r`$G_{dBi}=G_{dBd}+2{,}15$` },
      { front: r`Marge de liaison`, back: r`$P_r-$ sensibilité ; positive : lien maintenu` },
      { front: r`Distance doublée`, back: r`$-6$ dB en espace libre` },
    ],
  },
};
