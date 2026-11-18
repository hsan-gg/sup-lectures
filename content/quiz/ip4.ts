import type { QuizData } from "@/content/types";

const r = String.raw;

export const ip4: QuizData = {
  title: "Quiz — chapitre 4 (ARP et ICMP)",
  questions: [
    {
      kind: "rappel",
      q: r`Le protocole ARP permet de :`,
      choices: [r`trouver l'adresse MAC correspondant à une adresse IP du réseau local`, r`trouver l'adresse IP correspondant à une adresse MAC`, r`traduire un nom de domaine en adresse IP`, r`attribuer dynamiquement une adresse IP`],
      answer: 0,
      explain: r`ARP : IP $\to$ MAC. L'opération inverse est RARP ; l'attribution dynamique est faite par DHCP.`,
    },
    {
      kind: "rappel",
      q: r`Quelle est l'adresse MAC destination d'une requête ARP ?`,
      choices: [r`$\texttt{00:00:00:00:00:00}$`, r`$\texttt{01-00-5E-00-00-01}$`, r`$\texttt{FF:FF:FF:FF:FF:FF}$`, r`l'adresse MAC de la cible`],
      answer: 2,
      explain: r`La requête est une diffusion de couche 2 puisque la MAC de la cible est justement inconnue ; seule la cible répond, en monodiffusion.`,
    },
    {
      kind: "rappel",
      q: r`Quel est le type ICMP d'une réponse d'écho (echo reply) ?`,
      choices: [r`$3$`, r`$0$`, r`$8$`, r`$11$`],
      answer: 1,
      explain: r`Echo request : type $8$ code $0$ ; echo reply : type $0$ code $0$ ; destination inaccessible : $3$ ; temps dépassé : $11$.`,
    },
    {
      kind: "compréhension",
      q: r`Un message ARP est transporté dans :`,
      choices: [r`un paquet IP de protocole $1$`, r`un datagramme UDP`, r`un paquet IP de protocole $6$`, r`une trame Ethernet de type $\texttt{0806}$, sans passer par IP`],
      answer: 3,
      explain: r`ARP fonctionne sous IP : il sert justement à trouver la MAC nécessaire pour envoyer des paquets IP. Le champ Type de la trame vaut $\texttt{0806}$.`,
    },
    {
      kind: "compréhension",
      q: r`Parmi ces affirmations sur ICMP, laquelle est vraie ?`,
      choices: [r`il corrige les erreurs de transmission`, r`il est transporté directement dans la trame, sans IP`, r`une erreur ICMP peut déclencher à son tour un message ICMP`, r`il signale les erreurs à l'émetteur initial mais ne les corrige pas`],
      answer: 3,
      explain: r`ICMP est encapsulé dans un datagramme IP (protocole $1$) ; une erreur ICMP ne peut pas générer un autre message ICMP (pour éviter l'effet cumulatif).`,
    },
    {
      kind: "application",
      q: r`Une trame Ethernet commence par $\texttt{ff ff ff ff ff ff 08 00 20 18 d5 f9 08 06}$. Elle contient :`,
      choices: [r`un paquet IPv4 en diffusion`, r`un message ARP diffusé par la station $\texttt{08:00:20:18:d5:f9}$`, r`un message ICMP echo request`, r`une trame IEEE 802.3 de longueur $2054$`],
      answer: 1,
      explain: r`Destination = diffusion, source = $\texttt{08:00:20:18:d5:f9}$, Type $=0806$ : ARP. Un paquet IPv4 aurait le type $\texttt{0800}$, et $\texttt{0x0806}=2054>1500$ est un type, pas une longueur.`,
    },
    {
      kind: "application",
      q: r`Dans une requête ARP, l'adresse IP de l'émetteur vaut $\texttt{d1 3e 4d 4c}$. En notation décimale pointée :`,
      choices: [r`$209.62.76.77$`, r`$209.64.77.76$`, r`$209.62.77.76$`, r`$208.62.77.76$`],
      answer: 2,
      explain: r`$\texttt{d1}=209$, $\texttt{3e}=62$, $\texttt{4d}=77$, $\texttt{4c}=76$.`,
    },
    {
      kind: "application",
      q: r`Un $\texttt{traceroute}$ reçoit de chaque routeur un message ICMP de type $11$, code $0$. Pourquoi ?`,
      choices: [r`le TTL du paquet de sonde est tombé à $0$ chez ce routeur`, r`la destination est inaccessible`, r`le port destination est fermé`, r`le paquet était trop gros et le bit DF positionné`],
      answer: 0,
      explain: r`Traceroute envoie des paquets de TTL $1,2,3,\dots$ ; chaque routeur qui détruit un paquet à TTL $0$ répond « temps dépassé » (type $11$, code $0$) et révèle ainsi son adresse.`,
    },
    {
      kind: "charnière",
      q: r`PC1 ($200.10.10.2/24$) veut joindre PC3 ($200.20.20.2/24$) à travers le routeur RT1 et envoie une requête ARP. Que se passe-t-il ?`,
      choices: [r`RT1 transfère la requête ARP à PC3`, r`PC3 répond avec sa propre adresse MAC`, r`RT1 répond avec l'adresse MAC de son interface Fa0/0 (côté PC1)`, r`RT1 répond avec l'adresse MAC de son interface Fa0/1`],
      answer: 2,
      explain: r`PC1 résout l'IP de sa passerelle ($200.10.10.1$, interface Fa0/0 de RT1). La requête ne franchit pas le routeur.`,
      diagnostics: [r`Une diffusion de couche 2 n'est jamais transmise par un routeur.`, r`PC3 ne reçoit jamais la requête : il est sur un autre réseau.`, r``, r`Fa0/1 est sur le réseau de PC3 : PC1 n'a aucun besoin de cette adresse.`],
    },
    {
      kind: "charnière",
      q: r`Lors d'un ping vers une machine d'un autre réseau, que change à chaque routeur traversé ?`,
      choices: [r`les adresses IP source et destination`, r`les adresses MAC (la trame est refaite) ; les adresses IP restent identiques`, r`seulement l'adresse IP destination`, r`aucune adresse ne change`],
      answer: 1,
      explain: r`Chaque réseau a sa propre trame, donc ses adresses MAC. L'adresse IP identifie les extrémités de bout en bout ; seul le TTL est décrémenté (sans NAT).`,
      diagnostics: [r`Sans NAT les adresses IP identifient les extrémités et ne sont pas réécrites.`, r``, r`L'adresse IP destination reste celle de la machine finale.`, r`La trame est reconstruite à chaque saut : les adresses MAC changent.`],
    },
  ],
};
