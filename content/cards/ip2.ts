import type { CardDeck } from "@/content/types";

const r = String.raw;

export const ip2: CardDeck = {
  title: "Flashcards — chapitre 2 (IPv4)",
  cards: [
    { front: r`Caractéristiques d'IP`, back: r`Sans connexion, acheminement au mieux (aucune garantie), indépendant du support` },
    { front: r`En-tête IPv4 minimal`, back: r`$20$ octets (IHL $=5$ mots de $32$ bits) ; longueur totale en octets ; TTL, Protocole, somme de contrôle de l'en-tête` },
    { front: r`Valeurs du champ Protocole`, back: r`ICMP $=1$, TCP $=6$, UDP $=17$` },
    { front: r`TTL`, back: r`Décrémenté de $1$ à chaque routeur ; à $0$, paquet détruit et ICMP « temps dépassé »` },
    { front: r`Champs modifiés par un routeur`, back: r`TTL et somme de contrôle ; adresses IP inchangées (sans NAT)` },
    { front: r`Adresse IPv4 et masque`, back: r`$32$ bits ; bits à $1$ du masque = partie réseau ; adresse réseau $=$ IP ET masque` },
    { front: r`Adresses réseau, machine, diffusion`, back: r`Hôte tout à $0$ : réseau ; tout à $1$ : diffusion ; sinon machine ; $2^n-2$ machines` },
    { front: r`Classes`, back: r`A : $1$–$127$ ($/8$) ; B : $128$–$191$ ($/16$) ; C : $192$–$223$ ($/24$) ; D : $224$–$239$ multicast ; E : $240$–$255$` },
    { front: r`Blocs privés`, back: r`$10.0.0.0/8$, $172.16.0.0/12$, $192.168.0.0/16$ ; NAT/PAT vers l'extérieur` },
    { front: r`Adresses spéciales`, back: r`$127.0.0.0/8$ bouclage ; $169.254.0.0/16$ link-local ; $255.255.255.255$ diffusion limitée` },
    { front: r`Unicast, broadcast, multicast`, back: r`Un hôte, tous les hôtes du réseau, un groupe (classe D, MAC en $\texttt{01-00-5E}$) ; les routeurs ne transmettent pas la diffusion limitée` },
    { front: r`DHCP`, back: r`Attribution dynamique des adresses : réduit la charge d'administration et les erreurs de saisie` },
  ],
};
