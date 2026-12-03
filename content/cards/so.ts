import type { CardDeck } from "@/content/types";

const r = String.raw;

export const soCards: Record<string, CardDeck> = {
  so1: {
    title: "Flashcards — chapitre 1",
    cards: [
      { front: r`CO / PC`, back: r`adresse de la prochaine instruction` },
      { front: r`RI`, back: r`instruction en cours` },
      { front: r`RA (MAR) et RD (MBR)`, back: r`adresse accédée ; donnée en transit` },
      { front: r`ACC`, back: r`résultat de l'UAL ; opérande implicite` },
      { front: r`PSW`, back: r`indicateurs S, Z, P, C, O, I et mode noyau/utilisateur` },
      { front: r`SP`, back: r`sommet de la pile (LIFO)` },
      { front: r`Cycle d'instruction`, back: r`recherche, décodage, exécution, CO mis à jour` },
      { front: r`Mémoire de $n$ bits d'adresse`, back: r`$2^n$ cases` },
      { front: r`Localité`, back: r`temporelle (réutilisation) et spatiale (voisinage)` },
      { front: r`DMA`, back: r`transfert sans le CPU, une seule interruption à la fin` },
    ],
  },
  so2: {
    title: "Flashcards — chapitre 2",
    cards: [
      { front: r`Rôles du SE`, back: r`machine virtuelle et gestionnaire de ressources` },
      { front: r`Mode noyau / utilisateur`, back: r`noyau : tout ; utilisateur : instructions ordinaires` },
      { front: r`Passage en mode noyau`, back: r`interruption, exception, appel système` },
      { front: r`BCP`, back: r`identificateur, état, priorité, contexte, tables` },
      { front: r`États d'un processus`, back: r`nouveau, prêt, en exécution, en attente, terminé` },
      { front: r`Fin d'E/S`, back: r`en attente $\to$ prêt` },
      { front: r`Fin de quantum`, back: r`en exécution $\to$ prêt` },
      { front: r`Commutation`, back: r`sauver le contexte, choisir, charger` },
      { front: r`Démarrage`, back: r`firmware (POST), chargeur d'amorçage, noyau, init` },
    ],
  },
  so3: {
    title: "Flashcards — chapitre 3",
    cards: [
      { front: r`FCFS`, back: r`ordre d'arrivée ; effet de convoi` },
      { front: r`SJF`, back: r`plus court d'abord ; optimal si arrivées simultanées` },
      { front: r`Priorité`, back: r`petit numéro = forte priorité ; famine` },
      { front: r`Tourniquet`, back: r`quantum $q$, file FIFO` },
      { front: r`Temps de séjour`, back: r`$t_{\text{fin}}-t_{\text{arrivée}}$` },
      { front: r`Temps d'attente`, back: r`séjour $-$ durée d'exécution` },
      { front: r`Taux d'occupation du CPU`, back: r`CPU utile / durée totale` },
      { front: r`Piège du tourniquet`, back: r`arrivée simultanée à une fin de quantum : l'arrivant passe avant` },
    ],
  },
  so4: {
    title: "Flashcards — chapitre 4",
    cards: [
      { front: r`Chaîne de production d'un programme`, back: r`Compilation (modules objets, adresses à partir de $0$) $\to$ édition de liens (carte d'implantation : un module commence à la somme des tailles des précédents) $\to$ chargement (on ajoute $A_0$) ; la MMU traduit à l'exécution` },
      { front: r`Page, déplacement`, back: r`$p=\lfloor a/T\rfloor$, $d=a\bmod T$` },
      { front: r`Adresse physique`, back: r`cadre $\times T+d$` },
      { front: r`Nombre de cadres`, back: r`taille MP / taille de page` },
      { front: r`Entrées de la table`, back: r`$2^{n-d}$` },
      { front: r`Défaut de page`, back: r`bit de présence $0$ : charger, mettre à jour, relancer` },
      { front: r`FIFO`, back: r`évince la plus ancienne` },
      { front: r`LRU`, back: r`évince la moins récemment utilisée` },
      { front: r`Seconde chance`, back: r`FIFO avec bit de référence` },
      { front: r`Belady`, back: r`FIFO : plus de cadres peut donner plus de défauts` },
    ],
  },
};
