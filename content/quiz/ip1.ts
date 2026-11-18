import type { QuizData } from "@/content/types";

const r = String.raw;

export const ip1: QuizData = {
  title: "Quiz — chapitre 1 (Ethernet)",
  questions: [
    {
      kind: "rappel",
      q: r`Quelle est la taille minimale d'une trame Ethernet (de l'adresse destination au FCS) ?`,
      choices: [r`$32$ octets`, r`$46$ octets`, r`$64$ octets`, r`$128$ octets`],
      answer: 2,
      explain: r`Minimum $64$ octets (maximum $1518$). Le chiffre $46$ est le minimum du champ de données : $46+6+6+2+4=64$.`,
    },
    {
      kind: "rappel",
      q: r`À $10$ Mb/s, le slot time d'Ethernet vaut :`,
      choices: [r`$51{,}2\ \mu\text{s}$`, r`$5{,}12\ \mu\text{s}$`, r`$25{,}6\ \mu\text{s}$`, r`$512\ \mu\text{s}$`],
      answer: 0,
      explain: r`$64$ octets $=512$ bits émis à $10$ Mb/s : $512/10^7=51{,}2\ \mu\text{s}$, soit $2\,t_p$ ; le temps de propagation maximal est donc $25{,}6\ \mu\text{s}$.`,
    },
    {
      kind: "rappel",
      q: r`Pour remplir sa table d'adresses, un commutateur Ethernet examine :`,
      choices: [r`l'adresse MAC destination des trames reçues`, r`l'adresse IP source des paquets`, r`l'adresse IP destination des paquets`, r`l'adresse MAC source des trames reçues`],
      answer: 3,
      explain: r`Il apprend avec l'adresse source (quelle machine est derrière quel port) et décide avec l'adresse destination. Un switch de couche 2 ne regarde pas les adresses IP.`,
    },
    {
      kind: "compréhension",
      q: r`Pourquoi CSMA/CD impose-t-il une taille minimale de trame ?`,
      choices: [r`pour limiter le nombre de trames sur le réseau`, r`pour que l'émetteur écoute encore quand une collision revient (aller-retour)`, r`pour que le CRC puisse être calculé`, r`pour raccourcir le temps de backoff`],
      answer: 1,
      explain: r`Si la trame est plus courte que $2\,t_p$, l'émetteur a fini et a cessé d'écouter quand la collision lui revient : il ne détecte rien. D'où $L\ge2CD/V$.`,
    },
    {
      kind: "compréhension",
      q: r`Un switch reçoit une trame dont l'adresse MAC destination est absente de sa table. Il :`,
      choices: [r`la détruit`, r`l'envoie sur tous les ports sauf celui d'arrivée`, r`la renvoie sur le port d'arrivée`, r`l'envoie seulement vers le routeur`],
      answer: 1,
      explain: r`Destination inconnue (ou diffusion) : inondation sur tous les ports sauf le port d'entrée. Le switch n'apprend l'adresse destination que quand la machine répond.`,
    },
    {
      kind: "application",
      q: r`Réseau en bus de $D=2{,}5$ km, $C=10$ Mb/s, $V=10^5$ km/s. Quelle longueur de trame minimale pour que CSMA/CD fonctionne ?`,
      choices: [r`$250$ bits`, r`$1000$ bits`, r`$5000$ bits`, r`$500$ bits`],
      answer: 3,
      explain: r`$L\ge2CD/V=2\cdot10^7\cdot2{,}5/10^5=500$ bits. Le minimum normalisé ($512$ bits) convient.`,
    },
    {
      kind: "application",
      q: r`Dans une trame, le champ Type/Longueur vaut $\texttt{0x0019}$. La trame est :`,
      choices: [r`une trame IEEE 802.3 avec $25$ octets de données et $21$ octets de bourrage`, r`une trame Ethernet II qui encapsule IPv4`, r`une trame Ethernet II avec $25$ octets de bourrage`, r`invalide car $25<64$`],
      answer: 0,
      explain: r`$25\le1500$ : c'est une **longueur** (802.3). Le champ de données doit faire au moins $46$ octets : $46-25=21$ octets de bourrage. IPv4 serait signalé par $\texttt{0x0800}$ ($\ge1536$).`,
    },
    {
      kind: "application",
      q: r`PC-A et PC-B sont reliés au switch S1, S1 est relié à S2, et S2 à PC-C. Combien de domaines de collision ?`,
      choices: [r`$1$`, r`$2$`, r`$4$`, r`$3$`],
      answer: 2,
      explain: r`Chaque liaison est un domaine de collision : A–S1, B–S1, S1–S2, S2–C. Avec un hub à la place de S1, A, B et la liaison vers S2 formeraient un seul domaine.`,
    },
    {
      kind: "charnière",
      q: r`La table d'un switch montre trois adresses MAC différentes derrière le port P3. Qu'en conclure ?`,
      choices: [r`un hub ou un autre switch est branché derrière P3`, r`les trois machines ont la même adresse IP`, r`le switch est mal configuré : un port ne voit qu'une adresse MAC`, r`P3 est relié à un routeur`],
      answer: 0,
      explain: r`Plusieurs adresses sur un même port signifient qu'un équipement partageant le segment (hub ou switch) est derrière ce port.`,
      diagnostics: [r``, r`Une table de commutation contient des adresses MAC : les adresses IP n'y figurent pas.`, r`C'est un cas normal : une seule adresse par port n'est vrai que pour une machine directement branchée.`, r`Derrière un routeur, le switch ne voit que l'adresse MAC de l'interface du routeur, une seule.`],
    },
    {
      kind: "charnière",
      q: r`On remplace un hub par un switch. Le nombre de domaines de **diffusion** :`,
      choices: [r`augmente d'un par port`, r`diminue`, r`devient nul grâce au full duplex`, r`ne change pas : le switch sépare les collisions, pas les diffusions`],
      answer: 3,
      explain: r`Un switch segmente en domaines de collision (un par port) mais transmet les diffusions sur tous les ports : un seul domaine de diffusion. Seul un routeur sépare les domaines de diffusion.`,
      diagnostics: [r`Confusion collision / diffusion : un port crée un domaine de collision, pas de diffusion.`, r`Le switch ne retient pas les diffusions, il les transmet partout.`, r`Le full duplex supprime les collisions, pas les trames de diffusion.`, r``],
    },
  ],
};
