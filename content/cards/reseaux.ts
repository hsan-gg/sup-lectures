import type { CardDeck } from "@/content/types";

const r = String.raw;

export const reseauxCards: Record<string, CardDeck> = {
  ar1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`Quatre qualités d'un réseau fiable`, back: r`tolérance aux pannes, évolutivité, QoS, sécurité` },
      { front: r`Maillage complet`, back: r`$N(N-1)/2$ liaisons` },
      { front: r`LAN / WAN`, back: r`local, une entité / étendu, fournisseurs` },
      { front: r`Topologie logique`, back: r`circulation des données` },
      { front: r`Sécurité`, back: r`confidentialité, intégrité, disponibilité` },
      { front: r`Périphérique intermédiaire`, back: r`commutateur, routeur, point d'accès, pare-feu` },
      { front: r`Intranet / extranet`, back: r`interne / ouvert à des partenaires` },
    ],
  },
  ar2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`Commutation de circuits`, back: r`lien dédié, 3 phases` },
      { front: r`Store and forward`, back: r`recevoir entièrement avant de retransmettre` },
      { front: r`Délai en pipeline`, back: r`$(L+K-1)t$` },
      { front: r`Cellule ATM`, back: r`$5+48=53$ octets` },
      { front: r`Mode connecté`, back: r`établir, transférer, libérer` },
      { front: r`Datagramme`, back: r`indépendant, sans garantie` },
      { front: r`ETTD / ETCD`, back: r`terminal / adaptation au support` },
      { front: r`Délai d'injection (transmission)`, back: r`$t_i=L/D$ : taille du message sur débit du lien` },
      { front: r`Délai de propagation`, back: r`$t_p=d/v$ : distance sur vitesse du signal, indépendant de la taille` },
      { front: r`Latence`, back: r`temps total d'un point à un autre : injection, propagation, traitement et attente` },
      { front: r`Classes de service ATM`, back: r`CBR (E1, T1), RT-VBR (visioconférence), NRT-VBR (multimédia), ABR et UBR (fichiers)` },
    ],
  },
  ar3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`Sept couches`, back: r`physique, liaison, réseau, transport, session, présentation, application` },
      { front: r`PDU`, back: r`segment, paquet, trame, bits` },
      { front: r`TCP/IP`, back: r`accès réseau, internet, transport, application` },
      { front: r`CSMA/CD`, back: r`Ethernet : détecter et abandonner` },
      { front: r`CSMA/CA`, back: r`Wi-Fi : éviter` },
      { front: r`Jeton`, back: r`accès déterministe, sans collision` },
      { front: r`Service / protocole`, back: r`entre couches / entre homologues` },
    ],
  },
  ar4: {
    title: "Flashcards — chapitre 4",
    cards: [
      { front: r`Rendement`, back: r`$m/(m+k)$` },
      { front: r`VRC / LRC`, back: r`parité par caractère / par colonne` },
      { front: r`CRC émis`, back: r`$x^kM+R$` },
      { front: r`HDLC`, back: r`$x^{16}+x^{12}+x^5+1$` },
      { front: r`Envoyer et attendre`, back: r`$\eta=1/(1+2a)$` },
      { front: r`Rejet total`, back: r`réémettre à partir de l'erreur` },
      { front: r`Rejet sélectif`, back: r`réémettre la seule trame, avec tampons` },
      { front: r`Doublon`, back: r`détecté par le numéro, détruit` },
    ],
  },
  ar5: {
    title: "Flashcards — chapitre 5",
    cards: [
      { front: r`ALOHA pur`, back: r`$S=Ge^{-2G}$, max $18{,}4\ \%$` },
      { front: r`S-ALOHA`, back: r`$S=Ge^{-G}$, max $36{,}8\ \%$` },
      { front: r`1-persistant`, back: r`émet dès que libre` },
      { front: r`p-persistant`, back: r`émet avec probabilité $p$, $Np<1$` },
      { front: r`DIFS`, back: r`SIFS $+2$ slots` },
      { front: r`CW`, back: r`$15\to31\to\dots\to1023$` },
      { front: r`NAV`, back: r`écoute virtuelle` },
      { front: r`R-ALOHA`, back: r`slot gagné = réservé` },
    ],
  },
  ar6: {
    title: "Flashcards — chapitre 6",
    cards: [
      { front: r`IPv4 / IPv6`, back: r`32 / 128 bits` },
      { front: r`Commutation / routage`, back: r`MAC / IP` },
      { front: r`TCP`, back: r`connecté, fiable, en-tête 20 octets` },
      { front: r`UDP`, back: r`sans connexion, temps réel` },
      { front: r`Ports`, back: r`FTP 21, SSH 22, SMTP 25, HTTP 80, POP3 110, HTTPS 443` },
      { front: r`Trame E1`, back: r`$125$ µs, 32 IT, $2{,}048$ Mbit/s` },
      { front: r`PDH Europe`, back: r`$2, 8, 34, 140$ Mbit/s` },
      { front: r`SDH`, back: r`modules STM-N` },
      { front: r`STM-1`, back: r`$155{,}52$ Mbit/s : $1$ AUG et son SOH, soit $3\times7\times3=63$ trains à $2$ Mbit/s ; STM-$N$ : $N$ AUG` },
    ],
  },
};
