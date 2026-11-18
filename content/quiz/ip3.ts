import type { QuizData } from "@/content/types";

const r = String.raw;

export const ip3: QuizData = {
  title: "Quiz — chapitre 3 (sous-réseaux, VLSM, routage)",
  questions: [
    {
      kind: "rappel",
      q: r`Combien d'adresses de machines utilisables dans un sous-réseau $/26$ ?`,
      choices: [r`$64$`, r`$60$`, r`$126$`, r`$62$`],
      answer: 3,
      explain: r`$32-26=6$ bits d'hôte : $2^6-2=62$ (on retire l'adresse réseau et la diffusion).`,
    },
    {
      kind: "rappel",
      q: r`En empruntant $b$ bits à la partie hôte, on crée :`,
      choices: [r`$2b$ sous-réseaux`, r`$2^{b}$ sous-réseaux`, r`$2^{b}-2$ sous-réseaux`, r`$b^2$ sous-réseaux`],
      answer: 1,
      explain: r`Chaque bit emprunté double le nombre de sous-réseaux : $1$ bit, $2$ ; $2$ bits, $4$ ; $3$ bits, $8$.`,
    },
    {
      kind: "rappel",
      q: r`À quoi sert VLSM ?`,
      choices: [r`à augmenter le débit des liaisons`, r`à supprimer le besoin de routeur`, r`à adapter la taille de chaque sous-réseau à son besoin`, r`à obtenir des adresses publiques`],
      answer: 2,
      explain: r`Masques de longueur variable : un $/30$ pour une liaison point à point, un $/24$ pour un grand LAN, sans gaspillage.`,
    },
    {
      kind: "compréhension",
      q: r`Dans un plan VLSM, on place les sous-réseaux dans l'espace d'adresses :`,
      choices: [r`du plus grand au plus petit, les uns à la suite des autres`, r`du plus petit au plus grand`, r`dans l'ordre des sites`, r`dans un ordre quelconque`],
      answer: 0,
      explain: r`Le plus grand bloc impose l'alignement ; placé d'abord, il laisse les petits blocs s'insérer sans chevauchement ni trou inutile.`,
    },
    {
      kind: "compréhension",
      q: r`Une topologie compte $5$ LAN et $4$ liaisons point à point entre routeurs. Combien de sous-réseaux faut-il prévoir ?`,
      choices: [r`$9$`, r`$5$`, r`$4$`, r`$10$`],
      answer: 0,
      explain: r`Chaque liaison WAN est un sous-réseau (de $2$ adresses, $/30$) : $5+4=9$ (examen 2023).`,
    },
    {
      kind: "application",
      q: r`À partir de $172.16.0.0/16$, quel masque pour $100$ sous-réseaux ?`,
      choices: [r`$/22$ ($255.255.252.0$)`, r`$/24$ ($255.255.255.0$)`, r`$/23$ ($255.255.254.0$)`, r`$/25$ ($255.255.255.128$)`],
      answer: 2,
      explain: r`$2^6=64<100\le2^7=128$ : $7$ bits empruntés, $16+7=23$. Il reste $9$ bits d'hôte, soit $510$ machines.`,
    },
    {
      kind: "application",
      q: r`Quelle est l'adresse de diffusion de $148.56.64.0/22$ ?`,
      choices: [r`$148.56.64.255$`, r`$148.56.67.255$`, r`$148.56.65.255$`, r`$148.56.68.0$`],
      answer: 1,
      explain: r`Masque $255.255.252.0$ : blocs de $4$ dans le 3e octet. Le réseau couvre $64$ à $67$ ; la diffusion est $148.56.67.255$.`,
    },
    {
      kind: "application",
      q: r`Quel est le plus long préfixe (le plus petit bloc) pouvant accueillir $250$ machines ?`,
      choices: [r`$/25$`, r`$/26$`, r`$/23$`, r`$/24$ ($254$ machines)`],
      answer: 3,
      explain: r`$/25$ n'offre que $126$ adresses, $/24$ en offre $254\ge250$. $/23$ suffit aussi mais gaspille la moitié du bloc.`,
    },
    {
      kind: "charnière",
      q: r`Un LAN doit accueillir $128$ machines. Quel préfixe le plus long convient ?`,
      choices: [r`$/25$`, r`$/24$`, r`$/26$`, r`$/23$`],
      answer: 1,
      explain: r`Un $/25$ a $2^7=128$ adresses mais seulement $126$ utilisables. Il faut $8$ bits d'hôte : $/24$ ($254$ machines).`,
      diagnostics: [r`$2^7=128$ adresses, mais $128-2=126$ seulement sont attribuables : on oublie le $-2$ (réseau et diffusion).`, r``, r`Un $/26$ n'offre que $62$ machines.`, r`$/23$ convient aussi, mais le préfixe le plus long qui suffit est $/24$ : on évite de gaspiller $256$ adresses.`],
    },
    {
      kind: "charnière",
      q: r`Comment une machine A décide-t-elle si B est local ou distant ?`,
      choices: [r`elle compare les adresses MAC de A et de B`, r`elle envoie d'abord un ping vers B`, r`elle applique son masque à l'adresse IP de B et compare le réseau obtenu au sien`, r`elle cherche l'IP de B dans son cache ARP`],
      answer: 2,
      explain: r`Même réseau : envoi direct (ARP pour trouver la MAC de B). Réseau différent : envoi à la passerelle par défaut.`,
      diagnostics: [r`La notion de réseau n'existe pas dans les adresses MAC, qui sont plates (et la MAC de B n'est même pas encore connue).`, r`Le ping suppose déjà de savoir à qui envoyer la trame.`, r``, r`ARP intervient après cette décision, pour trouver la MAC de B ou de la passerelle.`],
    },
  ],
};
