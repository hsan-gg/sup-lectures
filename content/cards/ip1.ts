import type { CardDeck } from "@/content/types";

const r = String.raw;

export const ip1: CardDeck = {
  title: "Flashcards — chapitre 1 (Ethernet)",
  cards: [
    { front: r`Modèles OSI et TCP/IP`, back: r`OSI : $7$ couches ; TCP/IP : $4$ (application = couches $7$, $6$, $5$ ; transport ; Internet = couche $3$ ; accès réseau = couches $2$ et $1$) ; Ethernet vit dans les couches $1$ et $2$` },
    { front: r`Sous-couches de la liaison (IEEE)`, back: r`LLC (802.2, dialogue avec la couche réseau) et MAC (encapsulation, accès au support)` },
    { front: r`CSMA/CD en trois temps`, back: r`Écouter avant d'émettre, écouter pendant l'émission, en cas de collision : arrêt, signal jam, backoff` },
    { front: r`Slot time à $10$ Mb/s`, back: r`$51{,}2\ \mu\text{s}=2t_p$ ; correspond à $64$ octets, la trame minimale` },
    { front: r`Condition de détection de collision`, back: r`$L\ge2CD/V$ (durée d'émission $\ge$ aller-retour)` },
    { front: r`Algorithme de backoff`, back: r`$R\in\{0,\dots,2^i-1\}$, $i=\min(n,10)$ ; attente $R\times51{,}2\ \mu\text{s}$ ; la fenêtre double à chaque collision` },
    { front: r`Trame Ethernet : tailles`, back: r`Minimum $64$ octets, maximum $1518$ ; données $46$ à $1500$ ; FCS $=4$ octets (CRC)` },
    { front: r`Type ou longueur ?`, back: r`Valeur $\le1500$ : longueur (IEEE 802.3) ; valeur $\ge1536$ : type (Ethernet II) ; $\texttt{0800}$ IPv4, $\texttt{0806}$ ARP` },
    { front: r`Adresse MAC`, back: r`$48$ bits, $12$ chiffres hexa ; $3$ premiers octets = OUI du constructeur ; diffusion $\texttt{FF:FF:FF:FF:FF:FF}$ ; multidiffusion $\texttt{01-00-5E...}$` },
    { front: r`Hub`, back: r`Couche $1$ ; répète sur tous les ports ; un seul domaine de collision ; half duplex` },
    { front: r`Switch : apprentissage et décision`, back: r`Apprend avec l'adresse MAC source, décide avec la destination ; inconnue ou diffusion : inondation sauf port d'entrée ; même port : abandon` },
    { front: r`Domaines de collision / de diffusion`, back: r`Switch : un domaine de collision par port, un seul domaine de diffusion ; seul le routeur sépare les diffusions` },
    { front: r`Pont ou commutateur ?`, back: r`Même principe (table MAC, couche $2$) ; le pont relie des segments et augmente la latence ; le commutateur donne un domaine de collision par port (microsegmentation) avec une latence faible ; ni l'un ni l'autre ne sépare les diffusions` },
    { front: r`Méthodes de commutation`, back: r`Store-and-forward (vérifie le CRC), cut-through fast-forward (adresse destination lue), fragment-free ($64$ premiers octets)` },
  ],
};
