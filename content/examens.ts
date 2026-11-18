/**
 * Classement par thème des exercices des sujets disponibles dans le Drive (fait à la main, d'après les énoncés).
 * Les sujets 2012 (DS), 2014, 2016 et 2017 sont partiels : seuls les exercices partagés sont comptés.
 */
export type Theme = "energie" | "corr" | "fourier" | "ech" | "quant" | "tftd" | "tfd";

export const THEMES: Record<Theme, { label: string; chapitre: 1 | 2 | 3 | 4 }> = {
  energie: { label: "Énergie, puissance, signaux de base", chapitre: 1 },
  corr: { label: "Corrélation et convolution", chapitre: 2 },
  fourier: { label: "Séries et transformée de Fourier, spectres", chapitre: 2 },
  ech: { label: "Échantillonnage et reconstruction", chapitre: 3 },
  quant: { label: "Quantification", chapitre: 3 },
  tftd: { label: "TFTD", chapitre: 4 },
  tfd: { label: "TFD et FFT", chapitre: 4 },
};

export type ExerciceExamen = { annee: number; titre: string; themes: Theme[] };

export const exercices: ExerciceExamen[] = [
  { annee: 2012, titre: "Autocorrélation et radar", themes: ["corr"] },
  { annee: 2013, titre: "Créneau biphasé", themes: ["corr"] },
  { annee: 2013, titre: "Deux signaux discrets", themes: ["corr", "energie"] },
  { annee: 2013, titre: "Fenêtres rectangulaire et de Hann", themes: ["tftd"] },
  { annee: 2014, titre: "Échantillonnage par une porte", themes: ["ech"] },
  { annee: 2015, titre: "Deux exponentielles causales", themes: ["corr", "fourier"] },
  { annee: 2015, titre: "Signal discret symétrique", themes: ["tftd"] },
  { annee: 2015, titre: "Spectre en escalier", themes: ["tftd"] },
  { annee: 2015, titre: "TFTD contre TFD d'une exponentielle", themes: ["tftd", "tfd"] },
  { annee: 2016, titre: "Somme de sinusoïdes (ECH 5)", themes: ["ech"] },
  { annee: 2016, titre: "Créneau biphasé et triangle", themes: ["corr"] },
  { annee: 2016, titre: "Direction d'arrivée par intercorrélation", themes: ["corr"] },
  { annee: 2017, titre: "Signal périodique à partir de son spectre", themes: ["fourier", "energie"] },
  { annee: 2018, titre: "Vitesse de propagation dans un câble", themes: ["corr", "fourier", "energie"] },
  { annee: 2018, titre: "Numérisation d'une sinusoïde amortie", themes: ["ech", "quant"] },
  { annee: 2018, titre: "Deux TFD réelles avec une FFT", themes: ["tfd"] },
  { annee: 2021, titre: "Trois créneaux", themes: ["corr", "fourier"] },
  { annee: 2021, titre: "Quantification à 1 bit", themes: ["quant"] },
  { annee: 2021, titre: "TFD et périodicité", themes: ["tfd"] },
  { annee: 2022, titre: "Signe, signal analytique, échantillonnage", themes: ["fourier", "ech", "energie"] },
  { annee: 2022, titre: "Quantification d'une source uniforme", themes: ["quant"] },
  { annee: 2022, titre: "Lire un spectre", themes: ["tftd"] },
  { annee: 2023, titre: "Écho sur un mur", themes: ["corr"] },
  { annee: 2023, titre: "Échantillonneur imparfait", themes: ["ech"] },
  { annee: 2023, titre: "Quantification optimale à 2 niveaux", themes: ["quant"] },
  { annee: 2023, titre: "TFD par décimation", themes: ["tfd"] },
  { annee: 2025, titre: "Autocorrélation", themes: ["corr"] },
  { annee: 2025, titre: "TFTD et TFD", themes: ["tftd", "tfd"] },
  { annee: 2025, titre: "Échantillonnage d'un signal modulé", themes: ["ech"] },
];

/** Sujets avec questions de cours ou QCM (tous chapitres), non classés par thème. */
export const sujetsAvecCours = [2021, 2022, 2023];

export const nbSujets = new Set(exercices.map((e) => e.annee)).size;

export function frequences(themes?: Theme[]) {
  return (Object.keys(THEMES) as Theme[])
    .filter((t) => !themes || themes.includes(t))
    .map((t) => {
      const ex = exercices.filter((e) => e.themes.includes(t));
      return { theme: t, label: THEMES[t].label, exercices: ex, annees: [...new Set(ex.map((e) => e.annee))].sort((a, b) => b - a) };
    });
}
