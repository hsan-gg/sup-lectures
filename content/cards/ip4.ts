import type { CardDeck } from "@/content/types";

const r = String.raw;

export const ip4: CardDeck = {
  title: "Flashcards — chapitre 4 (ARP et ICMP)",
  cards: [
    { front: r`ARP`, back: r`Résout une adresse IP en adresse MAC sur le réseau local ; tient un cache ARP` },
    { front: r`Requête ARP`, back: r`Diffusion $\texttt{FF:FF:FF:FF:FF:FF}$, Type $\texttt{0806}$, MAC cible à zéros ; seule la cible répond en monodiffusion` },
    { front: r`Message ARP`, back: r`Matériel $\texttt{0001}$, protocole $\texttt{0800}$, longueurs $6$ et $4$, opération $1$ (requête) ou $2$ (réponse), puis MAC et IP de l'émetteur et de la cible` },
    { front: r`Destination hors du réseau`, back: r`ARP pour l'IP de la passerelle : la trame porte la MAC du routeur, le paquet l'IP de la destination finale` },
    { front: r`Cache ARP`, back: r`Table IP vers MAC propre à chaque équipement ; entrées supprimées après inactivité ou à la main` },
    { front: r`RARP`, back: r`Fonction inverse (MAC vers IP) ; requête en diffusion, réponse d'un serveur RARP` },
    { front: r`ICMP`, back: r`Messages de contrôle et d'erreur, dans des paquets IP (protocole $1$) ; signale sans corriger` },
    { front: r`Format ICMP`, back: r`Type, code, somme de contrôle, puis données selon le type` },
    { front: r`Types ICMP à connaître`, back: r`$0$ echo reply, $3$ destination inaccessible, $5$ redirect, $8$ echo request, $11$ temps dépassé, $12$ problème de paramètre` },
    { front: r`Destination inaccessible (type $3$)`, back: r`Code $0$ réseau, $1$ machine, $2$ protocole, $3$ port, $4$ fragmentation nécessaire (DF)` },
    { front: r`Temps dépassé (type $11$)`, back: r`Code $0$ : TTL expiré (utilisé par traceroute) ; code $1$ : réassemblage trop long` },
    { front: r`Ping`, back: r`Echo request (type $8$, code $0$) puis echo reply (type $0$, code $0$) ; ARP d'abord si le cache est vide` },
  ],
};
