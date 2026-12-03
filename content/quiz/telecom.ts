import type { QuizData } from "@/content/types";

const r = String.raw;

export const telecomQuiz: Record<string, QuizData> = {
  dg1: {
    title: "Quiz — chapitre 1 (Introduction au monde digital)",
    questions: [
      { kind: "rappel", q: r`Qui a formalisé la théorie de l'information en 1948 ?`, choices: [r`Marconi`, r`Shannon`, r`Bell`, r`Moore`], answer: 1, explain: r`Modèle de communication et codage.` },
      { kind: "rappel", q: r`La commutation automatique de 1892 est due à :`, choices: [r`Strowger`, r`Hertz`, r`Pupin`, r`Cooper`], answer: 0, explain: r`Premier commutateur automatique.` },
      { kind: "application", q: r`Distance de Hamming entre 1000111 et 1001001 :`, choices: [r`2`, r`4`, r`1`, r`3`], answer: 3, explain: r`Positions 4, 5 et 6.` },
      { kind: "application", q: r`Distance minimale 5 : combien d'erreurs corrigeables ?`, choices: [r`4`, r`5`, r`2`, r`1`], answer: 2, explain: r`2n+1 = 5.` },
      { kind: "compréhension", q: r`La signalisation sémaphore :`, choices: [r`utilise la voie parole`, r`utilise un canal distinct de la conversation`, r`disparaît pendant l'appel`, r`est réservée au mobile`], answer: 1, explain: r`Hors bande.` },
      { kind: "rappel", q: r`La loi de Moore porte sur :`, choices: [r`la densité de transistors`, r`le débit des fibres`, r`le nombre d'abonnés`, r`la portée radio`], answer: 0, explain: r`Doublement tous les 18 mois selon le cours.` },
      { kind: "charnière", q: r`Un code de distance minimale 3 peut :`, choices: [r`corriger 3 erreurs`, r`détecter 3 erreurs`, r`corriger 2 erreurs`, r`détecter 2 erreurs ou en corriger 1`], answer: 3, diagnostics: [r`Il faudrait $d\ge7$ pour corriger 3 erreurs.`, r`Il faudrait $d\ge4$ pour détecter 3 erreurs.`, r`Corriger 2 erreurs demande $d\ge5$.`, r``], explain: r`Diagnostic : appliquer les deux inégalités.` },
      { kind: "charnière", q: r`La couche qui crée aujourd'hui le plus de valeur selon le cours :`, choices: [r`la transmission`, r`la commutation`, r`le traitement des données`, r`le câblage`], answer: 2, diagnostics: [r`La transmission se banalise.`, r`La commutation n'est pas la couche citée par le cours.`, r``, r`Le câblage est l'infrastructure la moins valorisée.`], explain: r`Diagnostic : la valeur s'est déplacée vers les données et l'IA.` },
    ],
  },
  dg2: {
    title: "Quiz — chapitre 2 (Introduction au monde digital)",
    questions: [
      { kind: "rappel", q: r`Les trois étapes de la numérisation :`, choices: [r`modulation, codage, multiplexage`, r`codage, chiffrement, modulation`, r`échantillonnage, quantification, codage`, r`filtrage, modulation, détection`], answer: 2, explain: r`Temps, amplitude, bits.` },
      { kind: "application", q: r`$f_{\max}=4$ kHz : fréquence d'échantillonnage minimale`, choices: [r`$4$ kHz`, r`$8$ kHz`, r`$2$ kHz`, r`$16$ kHz`], answer: 1, explain: r`$2f_{\max}$.` },
      { kind: "application", q: r`$R=2400$ bauds, 16 états : débit`, choices: [r`$9600$ bit/s`, r`$2400$ bit/s`, r`$38400$ bit/s`, r`$600$ bit/s`], answer: 0, explain: r`$4\times2400$.` },
      { kind: "application", q: r`$W=3$ kHz, $P_s/P_b=1023$ : capacité`, choices: [r`$3$ kbit/s`, r`$3069$ kbit/s`, r`$60$ kbit/s`, r`$30$ kbit/s`], answer: 3, explain: r`$3000\log_2 1024$.` },
      { kind: "compréhension", q: r`Le MP3 relève du :`, choices: [r`codage canal`, r`multiplexage`, r`codage source`, r`codage en ligne`], answer: 2, explain: r`Il retire de la redondance.` },
      { kind: "rappel", q: r`Le multiplexage par longueurs d'onde est :`, choices: [r`le TDM`, r`le WDM`, r`le CDMA`, r`le FDMA`], answer: 1, explain: r`Sur fibre optique.` },
      { kind: "charnière", q: r`Un SNR de $20$ dB correspond au rapport :`, choices: [r`$100$`, r`$20$`, r`$10$`, r`$400$`], answer: 0, diagnostics: [r``, r`Confusion entre dB et rapport.`, r`10 correspond à 10 dB.`, r`400 correspondrait à 26 dB.`], explain: r`Diagnostic : $10^{20/10}$.` },
      { kind: "charnière", q: r`Le codage canal :`, choices: [r`supprime la redondance`, r`chiffre le message`, r`change la porteuse`, r`ajoute une redondance utile`], answer: 3, diagnostics: [r`Supprimer la redondance, c'est le codage source.`, r`Chiffrer relève de la sécurité.`, r`C'est la modulation qui choisit la porteuse.`, r``], explain: r`Diagnostic : l'inverse du codage source.` },
    ],
  },
  dg3: {
    title: "Quiz — chapitre 3 (Introduction au monde digital)",
    questions: [
      { kind: "rappel", q: r`Dans la trame E1, la signalisation est en :`, choices: [r`IT0`, r`IT1`, r`IT31`, r`IT16`], answer: 3, explain: r`IT0 sert à la synchronisation.` },
      { kind: "application", q: r`Débit T1 ($193$ bits, $8000$ trames/s) :`, choices: [r`$2{,}048$ Mbit/s`, r`$1{,}536$ Mbit/s`, r`$1{,}544$ Mbit/s`, r`$193$ kbit/s`], answer: 2, explain: r`$193\times8000$.` },
      { kind: "application", q: r`Débit STM-4 :`, choices: [r`$155{,}52$ Mbit/s`, r`$622{,}08$ Mbit/s`, r`$2488{,}32$ Mbit/s`, r`$466{,}56$ Mbit/s`], answer: 1, explain: r`$4\times155{,}52$.` },
      { kind: "compréhension", q: r`Le répartiteur général se trouve :`, choices: [r`au central`, r`chez l'abonné`, r`sur un poteau`, r`dans le téléphone`], answer: 0, explain: r`Extrémité des câbles côté central.` },
      { kind: "rappel", q: r`La bande montante du GSM 900 est :`, choices: [r`935-960 MHz`, r`1880-1900 MHz`, r`2100 MHz`, r`890-915 MHz`], answer: 3, explain: r`Mobile vers station.` },
      { kind: "compréhension", q: r`DMT, en ADSL, consiste à :`, choices: [r`utiliser une seule porteuse`, r`multiplexer des longueurs d'onde`, r`répartir la bande en sous-porteuses`, r`réserver un circuit radio`], answer: 2, explain: r`256 sous-bandes.` },
      { kind: "charnière", q: r`Avantage de la SDH sur la PDH :`, choices: [r`supprimer toute horloge`, r`extraire un affluent en une seule opération`, r`utiliser moins de fibres par définition`, r`réduire la voix à 13 kbit/s`], answer: 1, diagnostics: [r`La SDH est synchrone : elle a une horloge.`, r``, r`Le nombre de fibres ne définit pas la SDH.`, r`13 kbit/s est un codec GSM.`], explain: r`Diagnostic : la PDH impose un démultiplexage complet.` },
      { kind: "charnière", q: r`La SDA d'un PABX permet :`, choices: [r`de joindre un poste sans passer par l'opératrice`, r`d'enregistrer les appels`, r`d'accéder à Internet`, r`de chiffrer la voix`], answer: 0, diagnostics: [r``, r`L'enregistrement est une autre fonction.`, r`Internet n'est pas lié à la SDA.`, r`Le chiffrement n'est pas lié à la SDA.`], explain: r`Diagnostic : un numéro public par poste.` },
    ],
  },
  dg4: {
    title: "Quiz — chapitre 4 (Introduction au monde digital)",
    questions: [
      { kind: "rappel", q: r`L'erlang mesure :`, choices: [r`une intensité de trafic`, r`un débit binaire`, r`une fréquence`, r`un délai`], answer: 0, explain: r`Nombre moyen de circuits occupés.` },
      { kind: "application", q: r`90 minutes d'occupation sur une heure :`, choices: [r`90 erlangs`, r`0,67 erlang`, r`15 erlangs`, r`1,5 erlang`], answer: 3, explain: r`90/60.` },
      { kind: "application", q: r`$A=1$, $N=1$ : $B$ vaut`, choices: [r`$1$`, r`$0$`, r`$0{,}5$`, r`$0{,}25$`], answer: 2, explain: r`$1/(1+1)$.` },
      { kind: "application", q: r`$A=2$, $N=2$ : $B$ vaut`, choices: [r`$0{,}5$`, r`$0{,}4$`, r`$0{,}2$`, r`$1$`], answer: 1, explain: r`$2/(1+2+2)$.` },
      { kind: "application", q: r`$A=10$ erlangs, perte $p=2\ \%$ : trafic écoulé`, choices: [r`$9{,}8$ erlangs`, r`$0{,}2$ erlang`, r`$10{,}2$ erlangs`, r`$8$ erlangs`], answer: 0, explain: r`$A(1-p)$.` },
      { kind: "compréhension", q: r`À nombre de circuits croissant et trafic fixé, B :`, choices: [r`augmente`, r`reste constant`, r`oscille`, r`diminue`], answer: 3, explain: r`Plus de ressources.` },
      { kind: "charnière", q: r`Fusionner deux petits faisceaux à qualité égale :`, choices: [r`écoule moins`, r`ne change rien`, r`écoule plus de trafic par circuit`, r`supprime tout blocage`], answer: 2, diagnostics: [r`Le regroupement augmente l'efficacité.`, r`La loi d'Erlang n'est pas linéaire.`, r``, r`Un blocage subsiste toujours.`], explain: r`Diagnostic : effet de mutualisation.` },
      { kind: "charnière", q: r`Quel modèle pour un centre d'appels avec file d'attente ?`, choices: [r`Erlang B`, r`Erlang C`, r`la loi de Moore`, r`le théorème de Shannon`], answer: 1, diagnostics: [r`Erlang B suppose les appels bloqués perdus, sans file.`, r``, r`La loi de Moore concerne les transistors.`, r`Shannon concerne la capacité d'un canal.`], explain: r`Diagnostic : Erlang B suppose les appels perdus.` },
    ],
  },
};
