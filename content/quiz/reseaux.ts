import type { QuizData } from "@/content/types";

const r = String.raw;

export const reseauxQuiz: Record<string, QuizData> = {
  ar1: {
    title: "Quiz — chapitre 1 (Architectures des réseaux)",
    questions: [
      { kind: "rappel", q: r`Lequel est un périphérique intermédiaire ?`, choices: [r`une imprimante réseau`, r`un routeur`, r`un téléphone VoIP`, r`une caméra`], answer: 1, explain: r`Les autres sont des périphériques finaux.` },
      { kind: "rappel", q: r`Un réseau géré par une seule entité sur une petite étendue est :`, choices: [r`un LAN`, r`un WAN`, r`Internet`, r`un extranet`], answer: 0, explain: r`Étendue limitée et administration locale.` },
      { kind: "application", q: r`Nombre de liaisons d'un maillage complet de $8$ nœuds :`, choices: [r`$56$`, r`$8$`, r`$16$`, r`$28$`], answer: 3, explain: r`$8\times7/2=28$.` },
      { kind: "compréhension", q: r`Dans une étoile, la panne qui arrête tout est celle :`, choices: [r`d'un hôte quelconque`, r`d'un câble d'hôte`, r`du nœud central`, r`d'une imprimante`], answer: 2, explain: r`Point de panne unique.` },
      { kind: "compréhension", q: r`Donner la priorité à la voix sur le web relève de :`, choices: [r`la tolérance aux pannes`, r`la qualité de service`, r`l'évolutivité`, r`la confidentialité`], answer: 1, explain: r`Gestion des priorités.` },
      { kind: "application", q: r`Une attaque par déni de service vise surtout :`, choices: [r`la disponibilité`, r`la confidentialité`, r`l'intégrité`, r`l'évolutivité`], answer: 0, explain: r`Le service devient inaccessible.` },
      { kind: "charnière", q: r`La topologie logique décrit :`, choices: [r`la disposition des câbles`, r`la taille du réseau`, r`le fournisseur d'accès`, r`la manière dont les données sont transférées`], answer: 3, explain: r`Diagnostic : la disposition des câbles est la topologie physique.` },
      { kind: "charnière", q: r`Un extranet est :`, choices: [r`le réseau privé interne seul`, r`un autre nom d'Internet`, r`un accès sécurisé offert à des partenaires extérieurs`, r`un réseau sans fil`], answer: 2, explain: r`Diagnostic : le réseau strictement interne est l'intranet.` },
    ],
  },
  ar2: {
    title: "Quiz — chapitre 2 (Architectures des réseaux)",
    questions: [
      { kind: "rappel", q: r`Taille d'une cellule ATM :`, choices: [r`$48$ octets`, r`$64$ octets`, r`$53$ octets`, r`$1500$ octets`], answer: 2, explain: r`5 d'en-tête et 48 de données.` },
      { kind: "rappel", q: r`Quelle technique dédie un lien physique à la communication ?`, choices: [r`la commutation de paquets`, r`la commutation de circuits`, r`la commutation de messages`, r`la diffusion`], answer: 1, explain: r`Le lien n'est libéré qu'à la fin.` },
      { kind: "application", q: r`$K=4$ paquets, $t=1$ ms, $3$ liens :`, choices: [r`$6$ ms`, r`$12$ ms`, r`$4$ ms`, r`$7$ ms`], answer: 0, explain: r`$(3+4-1)\times1=6$.` },
      { kind: "application", q: r`Même volume en un seul bloc ($4$ ms) sur $3$ liens :`, choices: [r`$4$ ms`, r`$6$ ms`, r`$3$ ms`, r`$12$ ms`], answer: 3, explain: r`Le bloc entier est réémis sur chaque lien.` },
      { kind: "compréhension", q: r`En mode non connecté, les paquets :`, choices: [r`suivent un circuit virtuel`, r`sont toujours acquittés`, r`peuvent arriver dans le désordre`, r`réservent des ressources`], answer: 2, explain: r`Aucune garantie de séquence.` },
      { kind: "compréhension", q: r`Un ETCD sert à :`, choices: [r`stocker les paquets`, r`adapter les données au support`, r`choisir la route`, r`chiffrer les fichiers`], answer: 1, explain: r`Exemple : un modem.` },
      { kind: "charnière", q: r`La commutation de cellules combine :`, choices: [r`circuit virtuel et paquets de taille fixe`, r`messages et diffusion`, r`circuit physique et datagrammes`, r`paquets variables sans connexion`], answer: 0, explain: r`Diagnostic : la taille fixe seule ne suffit pas, ATM établit un circuit virtuel.` },
      { kind: "charnière", q: r`Pourquoi découper un message réduit-il le délai ?`, choices: [r`les liens deviennent plus rapides`, r`il y a moins d'octets à envoyer`, r`la propagation disparaît`, r`les liens travaillent en parallèle sur des paquets différents`], answer: 3, explain: r`Diagnostic : le débit ne change pas ; c'est le pipeline.` },
    ],
  },
  ar3: {
    title: "Quiz — chapitre 3 (Architectures des réseaux)",
    questions: [
      { kind: "rappel", q: r`L'unité de la couche liaison est :`, choices: [r`le paquet`, r`le segment`, r`le bit`, r`la trame`], answer: 3, explain: r`Segment (transport), paquet (réseau), trame (liaison).` },
      { kind: "rappel", q: r`Le routage relève de la couche :`, choices: [r`transport`, r`liaison`, r`réseau`, r`session`], answer: 2, explain: r`Couche 3.` },
      { kind: "application", q: r`TCP et UDP appartiennent à la couche :`, choices: [r`réseau`, r`transport`, r`application`, r`liaison`], answer: 1, explain: r`Couche 4.` },
      { kind: "compréhension", q: r`La méthode du jeton :`, choices: [r`évite les collisions`, r`écoute puis émet au hasard`, r`est celle du Wi-Fi`, r`détecte les collisions`], answer: 0, explain: r`Seul le détenteur du jeton émet.` },
      { kind: "compréhension", q: r`La couche Application de TCP/IP couvre les couches OSI :`, choices: [r`7 seule`, r`4 et 5`, r`1 et 2`, r`5, 6 et 7`], answer: 3, explain: r`Application, présentation, session.` },
      { kind: "application", q: r`Chiffrement et compression sont rangés par OSI dans :`, choices: [r`session`, r`transport`, r`présentation`, r`physique`], answer: 2, explain: r`Couche 6.` },
      { kind: "charnière", q: r`Deux entités homologues communiquent selon :`, choices: [r`un service`, r`un protocole`, r`une interface`, r`un support`], answer: 1, explain: r`Diagnostic : le service est rendu à la couche supérieure du même système.` },
      { kind: "charnière", q: r`CSMA, comparé à ALOHA :`, choices: [r`réduit les collisions sans les éviter`, r`supprime toute collision`, r`utilise un jeton`, r`n'écoute pas le canal`], answer: 0, explain: r`Diagnostic : le délai de propagation permet encore des collisions.` },
    ],
  },
  ar4: {
    title: "Quiz — chapitre 4 (Architectures des réseaux)",
    questions: [
      { kind: "rappel", q: r`La parité simple détecte :`, choices: [r`un nombre impair d'erreurs`, r`toutes les erreurs`, r`un nombre pair d'erreurs`, r`les pertes de trames`], answer: 0, explain: r`Deux inversions rétablissent la parité.` },
      { kind: "application", q: r`Bit de parité paire de 1011001 :`, choices: [r`1`, r`10`, r`aucun`, r`0`], answer: 3, explain: r`Quatre bits à 1 : déjà pair.` },
      { kind: "application", q: r`Rendement avec $m=8$ bits utiles et $k=8$ bits de contrôle :`, choices: [r`$1$`, r`$0{,}33$`, r`$0{,}5$`, r`$2$`], answer: 2, explain: r`$m/(m+k)$.` },
      { kind: "rappel", q: r`Avec $G$ de degré $k$, le CRC comporte :`, choices: [r`$k+1$ bits`, r`$k$ bits`, r`$k-1$ bits`, r`$2k$ bits`], answer: 1, explain: r`Le reste est de degré au plus k−1.` },
      { kind: "application", q: r`$M=110111$, $G=111$ : message émis ?`, choices: [r`11011111`, r`11011100`, r`11011101`, r`11011110`], answer: 0, explain: r`Reste 11.` },
      { kind: "application", q: r`$a=2$, envoyer et attendre : efficacité ?`, choices: [r`$1/2$`, r`$1/3$`, r`$1$`, r`$1/5$`], answer: 3, explain: r`$1/(1+2a)$.` },
      { kind: "charnière", q: r`Un reste CRC nul signifie :`, choices: [r`message forcément exact`, r`une erreur corrigée`, r`aucune erreur détectée, sans certitude absolue`, r`une erreur localisée`], answer: 2, explain: r`Diagnostic : une erreur multiple de G passe.` },
      { kind: "charnière", q: r`En rejet total, la trame 3 est perdue parmi 0 à 6 : on réémet`, choices: [r`la trame 3 seule`, r`les trames 3 à 6`, r`les trames 0 à 6`, r`la trame 4 seule`], answer: 1, explain: r`Diagnostic : la trame seule correspond au rejet sélectif.` },
    ],
  },
  ar5: {
    title: "Quiz — chapitre 5 (Architectures des réseaux)",
    questions: [
      { kind: "rappel", q: r`Débit maximal d'ALOHA pur :`, choices: [r`$36{,}8\ \%$`, r`$18{,}4\ \%$`, r`$50\ \%$`, r`$100\ \%$`], answer: 1, explain: r`$1/(2e)$.` },
      { kind: "application", q: r`S-ALOHA : $S$ est maximal pour`, choices: [r`$G=1$`, r`$G=0{,}5$`, r`$G=2$`, r`$G=0$`], answer: 0, explain: r`$(Ge^{-G})'=0$.` },
      { kind: "compréhension", q: r`La fenêtre de vulnérabilité d'ALOHA pur vaut :`, choices: [r`$T$`, r`$T/2$`, r`$\tau$`, r`$2T$`], answer: 3, explain: r`Un recouvrement au début ou à la fin suffit.` },
      { kind: "rappel", q: r`Le Wi-Fi utilise :`, choices: [r`CSMA/CD`, r`le jeton`, r`CSMA/CA`, r`ALOHA pur`], answer: 2, explain: r`802.11, mode DCF.` },
      { kind: "application", q: r`Backoff binaire après la 3ᵉ collision : $k$ est tiré dans`, choices: [r`$[0,3]$`, r`$[0,7]$`, r`$[0,8]$`, r`$[1,6]$`], answer: 1, explain: r`$0$ à $2^3-1$.` },
      { kind: "compréhension", q: r`Pourquoi pas de détection de collision en radio ?`, choices: [r`l'émetteur est aveuglé par son propre signal`, r`la radio est trop lente`, r`il n'y a jamais de collision`, r`les trames sont chiffrées`], answer: 0, explain: r`D'où l'ACK obligatoire.` },
      { kind: "charnière", q: r`Au-delà du maximum, augmenter le trafic offert :`, choices: [r`augmente le débit`, r`ne change rien`, r`supprime les collisions`, r`fait baisser le débit utile`], answer: 3, explain: r`Diagnostic : les réémissions emballent les collisions.` },
      { kind: "charnière", q: r`RTS/CTS protège du terminal caché grâce :`, choices: [r`au RTS entendu par tous`, r`à la détection de collision`, r`au CTS entendu par les voisins du récepteur`, r`à un jeton`], answer: 2, explain: r`Diagnostic : le terminal caché n'entend pas l'émetteur, donc pas le RTS.` },
    ],
  },
  ar6: {
    title: "Quiz — chapitre 6 (Architectures des réseaux)",
    questions: [
      { kind: "rappel", q: r`Taille d'une adresse IPv6 :`, choices: [r`32 bits`, r`48 bits`, r`128 bits`, r`64 bits`], answer: 2, explain: r`Huit groupes de 16 bits.` },
      { kind: "rappel", q: r`Port par défaut de HTTPS :`, choices: [r`80`, r`443`, r`22`, r`25`], answer: 1, explain: r`HTTP est en 80.` },
      { kind: "application", q: r`Débit d'une voie MIC ($8$ kHz, $8$ bits) :`, choices: [r`$64$ kbit/s`, r`$8$ kbit/s`, r`$32$ kbit/s`, r`$2048$ kbit/s`], answer: 0, explain: r`$8000\times8$.` },
      { kind: "application", q: r`Débit E1 ($32$ voies) :`, choices: [r`$1{,}544$ Mbit/s`, r`$8{,}448$ Mbit/s`, r`$64$ kbit/s`, r`$2{,}048$ Mbit/s`], answer: 3, explain: r`$32\times64$ kbit/s.` },
      { kind: "compréhension", q: r`Pour une visioconférence on préfère :`, choices: [r`TCP`, r`FTP`, r`UDP`, r`SMTP`], answer: 2, explain: r`Le temps réel supporte mal les retransmissions.` },
      { kind: "compréhension", q: r`Un commutateur aiguille selon :`, choices: [r`l'adresse IP`, r`l'adresse MAC`, r`le port TCP`, r`le nom de domaine`], answer: 1, explain: r`Couche 2.` },
      { kind: "charnière", q: r`Pourquoi $8{,}448>4\times2{,}048$ ?`, choices: [r`des bits de synchronisation et de justification sont ajoutés`, r`les affluents sont compressés`, r`il y a cinq affluents`, r`l'horloge est plus précise`], answer: 0, explain: r`Diagnostic : 4 × 2,048 = 8,192.` },
      { kind: "charnière", q: r`Inconvénient majeur de la PDH :`, choices: [r`elle ne transporte pas la voix`, r`elle est limitée à 64 kbit/s`, r`elle exige la fibre`, r`un affluent n'est accessible qu'après démultiplexages successifs`], answer: 3, explain: r`Diagnostic : c'est le problème que la SDH traite.` },
    ],
  },
};
