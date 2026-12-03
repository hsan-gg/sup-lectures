/**
 * Classement par thème des questions et exercices des examens d'hyperfréquences (fait à la main, d'après les sujets du Drive).
 * Un QCM compte pour une entrée, un exercice pour une autre. Le DS 2018 est un extrait de 15 questions ; le sujet 2025 est une
 * copie annotée, lue sur image.
 */
export type ThemeHf = "db" | "ligne" | "smith" | "adapt" | "s";

export const THEMES_HF: Record<ThemeHf, { label: string; chapitre: 1 | 2 | 3 | 4 | 5 }> = {
  db: { label: "Décibels, dBm, Np : atténuation, gain, bilans de puissance", chapitre: 1 },
  ligne: { label: "Lignes : Zc, vitesse, λ, Γ, ROS, impédance ramenée, minima et maxima", chapitre: 2 },
  smith: { label: "Abaque de Smith : points, déplacements, impédances et admittances", chapitre: 3 },
  adapt: { label: "Adaptation : éléments L et C, stub, quart d'onde", chapitre: 4 },
  s: { label: "Paramètres S : coupleurs, Wilkinson, amplificateurs, filtres", chapitre: 5 },
};

export type ExerciceHf = { annee: string; titre: string; themes: ThemeHf[] };

/** Du plus récent au plus ancien. */
export const exercicesHf: ExerciceHf[] = [
  { annee: "2025", titre: "QCM (20) : schéma de ligne, atténuation, quart d'onde, stubs, abaque, paramètres S (coupleurs 90° et 180°, filtre)", themes: ["ligne", "db", "adapt", "smith", "s"] },
  { annee: "2024", titre: "QCM (20) : points sur l'abaque, lignes courtes, Np/m, mesures Zcc et Zco, circulateur, coupleur 10 dB, stub et L-C", themes: ["smith", "ligne", "db", "s", "adapt"] },
  { annee: "2024 rat.", titre: "QCM (10) : ROS, tronçon court, retard, deux amplificateurs et Wilkinson, filtre, Γin", themes: ["ligne", "db", "s"] },
  { annee: "2024 rat.", titre: "Exercice 1 : charge Γ = 0,57∠−144° et composant série", themes: ["smith", "adapt"] },
  { annee: "2024 rat.", titre: "Exercice 2 : ligne de 145 cm, ROS 2,3, minimum à 34,8 cm, puissance réfléchie", themes: ["ligne", "smith", "db"] },
  { annee: "2023", titre: "QCM (20) : impédances sur l'abaque, quart d'onde, Np/m, adaptation par ligne et réactances, ligne L-C, diviseur de puissance", themes: ["smith", "ligne", "db", "adapt", "s"] },
  { annee: "2022", titre: "QCM (10) : ligne longue, Zc·ROS, deux amplificateurs et Wilkinson, puissance réfléchie, filtre, Γin, matrice S", themes: ["ligne", "db", "s"] },
  { annee: "2022", titre: "Exercice 1 : placer des impédances sur l'abaque", themes: ["smith", "ligne"] },
  { annee: "2022", titre: "Exercice 2 : 20+j20 Ω sur 100 Ω par circuit LC, stub, ligne et condensateur", themes: ["adapt", "smith"] },
  { annee: "2021 rat.", titre: "Exercice 1 : tronçon court, Zcc et Zco", themes: ["ligne"] },
  { annee: "2021 rat.", titre: "Exercice 2 : ROS 3 et premier minimum à λ/8", themes: ["ligne", "smith"] },
  { annee: "2021 rat.", titre: "Exercice 3 : 30+j80 Ω sur 50 Ω par éléments réactifs", themes: ["smith", "adapt"] },
  { annee: "2021 rat.", titre: "Exercice 4 : radar à 25 GHz, ligne de 2 mm, ondes et puissances en dBm", themes: ["ligne", "db"] },
  { annee: "2021", titre: "Dix questions : quart d'onde, ROS, minima, antenne, abaque, stubs, bobine et condensateur", themes: ["ligne", "smith", "adapt"] },
  { annee: "2020 déc.", titre: "QCM (10) : quart d'onde, ROS, antenne, cascade de quadripôles, faibles pertes, amplificateur 30 dB", themes: ["ligne", "db", "s"] },
  { annee: "2020 déc.", titre: "Exercice 1 : 15+j45 Ω sur 50 Ω par deux condensateurs", themes: ["smith", "adapt"] },
  { annee: "2020 déc.", titre: "Exercice 2 : adaptation par simple stub", themes: ["adapt", "smith"] },
  { annee: "2020 juil.", titre: "QCM de la partie hyperfréquences (10) : Zc, ROS, ligne téléphonique, faibles pertes, abaque", themes: ["ligne", "db", "smith"] },
  { annee: "2018", titre: "Extrait du DS (15) : coaxial, mesure sur ligne, adaptation de 100 Ω, paramètres primaires, coupleur hybride, L-C, atténuateur", themes: ["ligne", "db", "adapt", "s"] },
  { annee: "2017", titre: "DS (20) : charge RC et abaque, adaptation L-C, dB et dBm, déphaseur, coupleurs, Γin", themes: ["ligne", "smith", "adapt", "db", "s"] },
  { annee: "2016", titre: "QCM (10) : période de Γ, abaque, ligne λ/8, Zc, cascade, amplificateurs et Wilkinson", themes: ["ligne", "smith", "db", "s"] },
  { annee: "2016", titre: "Exercice 1 : paramètres primaires et secondaires d'un coaxial", themes: ["ligne"] },
  { annee: "2016", titre: "Exercice 2 : adaptation par L et C", themes: ["adapt", "smith"] },
  { annee: "2016", titre: "Exercice 3 : adaptation par simple stub", themes: ["ligne", "adapt", "smith"] },
  { annee: "2016", titre: "Exercice 4 : jonction hybride 180°", themes: ["s"] },
  { annee: "2014", titre: "QCM (5) : Zc par Zcc et Zco, Γin, matrice S d'une ligne, amplificateur 20 dB, coaxial", themes: ["ligne", "s"] },
  { annee: "2014", titre: "Exercice I : 25+j100 Ω sur 50 Ω, abaque, stub, composants discrets", themes: ["smith", "adapt"] },
  { annee: "2014", titre: "Exercice II : jonction hybride 90°", themes: ["s"] },
];

export const nbSujetsHf = new Set(exercicesHf.map((e) => e.annee)).size;

export function frequencesHf(themes?: ThemeHf[]) {
  return (Object.keys(THEMES_HF) as ThemeHf[])
    .filter((t) => !themes || themes.includes(t))
    .map((t) => {
      const ex = exercicesHf.filter((e) => e.themes.includes(t));
      return { theme: t, label: THEMES_HF[t].label, exercices: ex, annees: [...new Set(ex.map((e) => e.annee))] as (string | number)[] };
    });
}
