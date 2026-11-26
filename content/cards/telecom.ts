import type { CardDeck } from "@/content/types";

const r = String.raw;

export const telecomCards: Record<string, CardDeck> = {
  dg1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`Trois couches`, back: r`réseaux, informatique, données et IA` },
      { front: r`Télégraphe électrique`, back: r`1837` },
      { front: r`Téléphone`, back: r`Bell, 1876` },
      { front: r`Transistor`, back: r`1947` },
      { front: r`Détection`, back: r`$d\ge n+1$` },
      { front: r`Correction`, back: r`$d\ge 2n+1$` },
      { front: r`UIT`, back: r`UIT-R, UIT-T, UIT-D` },
      { front: r`OTT`, back: r`services fournis par-dessus le réseau` },
    ],
  },
  dg2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`Shannon (échantillonnage)`, back: r`$F_e\ge 2f_{\max}$` },
      { front: r`Débit`, back: r`$D=R\log_2M$` },
      { front: r`Capacité`, back: r`$W\log_2(1+S/N)$` },
      { front: r`ASK / FSK / PSK`, back: r`amplitude / fréquence / phase` },
      { front: r`Asynchrone`, back: r`bits Start et Stop` },
      { front: r`Half-duplex`, back: r`deux sens, en alternance` },
      { front: r`CDMA`, back: r`toute la bande, codes distincts` },
      { front: r`ETCD`, back: r`adapte le signal au support` },
    ],
  },
  dg3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`E1`, back: r`32 IT, 30 voies, 2,048 Mbit/s` },
      { front: r`T1`, back: r`193 bits, 1,544 Mbit/s` },
      { front: r`STM-1`, back: r`155,52 Mbit/s` },
      { front: r`GSM 900`, back: r`890-915 / 935-960 MHz` },
      { front: r`DECT`, back: r`1,88-1,90 GHz, TDD` },
      { front: r`FTTH / HFC`, back: r`fibre au domicile / fibre et coaxial` },
      { front: r`PABX`, back: r`commutateur privé` },
    ],
  },
  dg4: {
    title: "Flashcards — chapitre 4",
    cards: [
      { front: r`Intensité`, back: r`$I=V/T$` },
      { front: r`Erlang B`, back: r`$\dfrac{A^N/N!}{\sum A^i/i!}$` },
      { front: r`Récurrence`, back: r`$B_n=\dfrac{AB_{n-1}}{n+AB_{n-1}}$` },
      { front: r`Écoulé`, back: r`$A(1-p)$` },
      { front: r`Erlang C`, back: r`probabilité d'attente` },
      { front: r`Rigault`, back: r`$N=A+k\sqrt A$` },
      { front: r`Effet de taille`, back: r`grand faisceau : efficace mais sensible` },
    ],
  },
};
