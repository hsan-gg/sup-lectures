import type { QuizData } from "@/content/types";

const r = String.raw;

export const ip2: QuizData = {
  title: "Quiz — chapitre 2 (IPv4)",
  questions: [
    {
      kind: "rappel",
      q: r`Quelle valeur du champ Protocole de l'en-tête IP désigne TCP ?`,
      choices: [r`$1$`, r`$6$`, r`$17$`, r`$4$`],
      answer: 1,
      explain: r`TCP $=6$, UDP $=17$, ICMP $=1$.`,
    },
    {
      kind: "rappel",
      q: r`Une adresse IPv4 est codée sur :`,
      choices: [r`$16$ bits`, r`$48$ bits`, r`$128$ bits`, r`$32$ bits`],
      answer: 3,
      explain: r`$32$ bits (4 octets). $48$ bits est la taille d'une adresse MAC et $128$ celle d'une adresse IPv6.`,
    },
    {
      kind: "rappel",
      q: r`Quels blocs sont des adresses privées ?`,
      choices: [r`$10.0.0.0/8$, $172.16.0.0/12$, $192.168.0.0/16$`, r`$10.0.0.0/8$, $172.0.0.0/8$, $192.168.0.0/16$`, r`$127.0.0.0/8$, $169.254.0.0/16$, $224.0.0.0/4$`, r`$10.0.0.0/8$, $172.16.0.0/16$, $192.0.0.0/8$`],
      answer: 0,
      explain: r`Le bloc privé de classe B est $172.16.0.0/12$ (de $172.16.0.0$ à $172.31.255.255$) : $172.32.x.x$ n'est pas privé.`,
    },
    {
      kind: "compréhension",
      q: r`Que modifie un routeur dans l'en-tête IPv4 qu'il transmet (sans NAT) ?`,
      choices: [r`les adresses IP source et destination`, r`la longueur totale et le protocole`, r`le TTL et la somme de contrôle`, r`l'adresse IP source seulement`],
      answer: 2,
      explain: r`Le TTL est décrémenté de $1$, donc la somme de contrôle de l'en-tête est recalculée. Les adresses IP ne changent pas de bout en bout.`,
    },
    {
      kind: "compréhension",
      q: r`Pourquoi $127.34.25.189$ n'est-elle pas une adresse de machine valide ?`,
      choices: [r`un de ses octets dépasse $255$`, r`c'est l'adresse de diffusion de son réseau`, r`elle appartient au bloc de bouclage $127.0.0.0/8$`, r`elle est privée`],
      answer: 2,
      explain: r`Tout le bloc $127.0.0.0/8$ est réservé au bouclage (la machine s'adresse à elle-même).`,
    },
    {
      kind: "application",
      q: r`Classe et masque par défaut de $172.22.0.0$ :`,
      choices: [r`classe B, $255.255.0.0$`, r`classe A, $255.0.0.0$`, r`classe C, $255.255.255.0$`, r`classe B, $255.255.255.0$`],
      answer: 0,
      explain: r`Premier octet $172\in[128,191]$ : classe B, $/16$.`,
    },
    {
      kind: "application",
      q: r`Un en-tête IPv4 commence par $\texttt{45 00 00 3C}$. Que peut-on dire ?`,
      choices: [r`en-tête de $45$ octets`, r`en-tête de $5$ octets, longueur totale $0$`, r`en-tête de $60$ octets`, r`en-tête de $20$ octets sans option, longueur totale $60$ octets`],
      answer: 3,
      explain: r`$\texttt{4}$ : version ; $\texttt{5}$ : IHL en mots de $32$ bits, soit $20$ octets (pas d'option). $\texttt{00 3C}$ $=60$ est la longueur **totale** (en-tête + données).`,
    },
    {
      kind: "application",
      q: r`$172.22.0.126$ et $172.22.0.129$ avec le masque $255.255.255.128$ :`,
      choices: [r`sont dans le même sous-réseau $172.22.0.0/25$`, r`sont dans deux sous-réseaux différents : $172.22.0.0/25$ et $172.22.0.128/25$`, r`sont dans le même sous-réseau $172.22.0.0/24$`, r`$172.22.0.129$ est l'adresse de diffusion`],
      answer: 1,
      explain: r`$126<128$ reste dans $172.22.0.0/25$ ; $129\ge128$ passe dans $172.22.0.128/25$. Avec $255.255.255.0$, ils seraient dans le même réseau $/24$.`,
    },
    {
      kind: "charnière",
      q: r`Un hôte envoie un paquet à une machine B d'un autre réseau. Quelle adresse IP destination porte le paquet ?`,
      choices: [r`l'adresse IP de la passerelle par défaut`, r`l'adresse de diffusion du réseau local`, r`$127.0.0.1$`, r`l'adresse IP de B ; la passerelle n'apparaît que dans l'adresse MAC de la trame`],
      answer: 3,
      explain: r`La passerelle est le prochain saut : on la joint par son adresse MAC (trouvée par ARP). L'adresse IP destination du paquet reste celle de B de bout en bout.`,
      diagnostics: [r`La passerelle est choisie pour la trame (adresse MAC), pas pour l'adresse IP destination du paquet.`, r`Une diffusion limitée n'est pas routée et n'atteindrait pas B.`, r`$127.0.0.1$ est le bouclage : le paquet ne quitterait pas la machine.`, r``],
    },
    {
      kind: "charnière",
      q: r`Avec le masque $255.255.0.0$, l'adresse $150.100.255.255$ est :`,
      choices: [r`l'adresse de diffusion du réseau $150.100.0.0$, donc pas une adresse de machine`, r`une adresse de machine valide (la dernière du réseau)`, r`une adresse privée`, r`invalide, car $255$ est interdit dans un octet`],
      answer: 0,
      explain: r`Les bits d'hôte sont tous à $1$ : diffusion. La dernière machine valide est $150.100.255.254$.`,
      diagnostics: [r``, r`La dernière machine valide est $150.100.255.254$ : l'adresse tout à $1$ est réservée à la diffusion.`, r`Les blocs privés sont $10/8$, $172.16/12$ et $192.168/16$.`, r`$255$ est une valeur d'octet autorisée (c'est $256$ ou plus qui est invalide) ; ici ce sont les bits d'hôte qui sont tous à $1$.`],
    },
  ],
};
