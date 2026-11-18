import type { CardDeck } from "@/content/types";

const r = String.raw;

export const ip3: CardDeck = {
  title: "Flashcards — chapitre 3 (sous-réseaux, VLSM, routage)",
  cards: [
    { front: r`Intérêt des sous-réseaux`, back: r`Contenir les diffusions et réduire le trafic ; un routeur relie les sous-réseaux` },
    { front: r`Nombre de sous-réseaux`, back: r`$2^b$ avec $b$ bits empruntés à la partie hôte` },
    { front: r`Nombre de machines`, back: r`$2^h-2$ avec $h$ bits d'hôte` },
    { front: r`Taille du bloc`, back: r`$256-$ valeur du masque dans l'octet de coupure (ex. $255.255.252.0$ : blocs de $4$)` },
    { front: r`Masques usuels`, back: r`$/25=.128$, $/26=.192$, $/27=.224$, $/28=.240$, $/29=.248$, $/30=.252$` },
    { front: r`Liaison point à point`, back: r`$/30$ : $4$ adresses, $2$ utilisables` },
    { front: r`VLSM`, back: r`Sous-réseaux de tailles différentes : on les trie par taille décroissante et on les place à la suite` },
    { front: r`Sous-réseaux à compter`, back: r`LAN **et** liaisons WAN (ex. $5$ LAN $+\ 4$ WAN $=9$)` },
    { front: r`Local ou distant ?`, back: r`Masque appliqué à l'IP de destination : même réseau, envoi direct ; sinon, passerelle par défaut` },
    { front: r`Table de routage d'un hôte`, back: r`Bouclage, réseau local, route par défaut $0.0.0.0/0$ via la passerelle` },
    { front: r`Ligne de table de routeur`, back: r`Origine (C, L, S, D, O...), réseau, $\texttt{[distance/métrique]}$, saut suivant, interface de sortie` },
    { front: r`Routeur et diffusions`, back: r`Un routeur sépare les domaines de diffusion : une requête ARP ne le traverse pas` },
  ],
};
