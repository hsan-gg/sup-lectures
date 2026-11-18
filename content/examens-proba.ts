/**
 * Classement par thème des exercices des examens de probabilités et processus stochastiques de la période 2
 * (fait à la main, d'après les énoncés du Drive).
 */
export type ThemeProba = "gauss" | "conv" | "proc" | "poisson" | "markov";

export const THEMES_PROBA: Record<ThemeProba, { label: string; chapitre: 1 | 2 | 3 | 4 | 5 }> = {
  gauss: { label: "Vecteurs gaussiens", chapitre: 1 },
  conv: { label: "Convergences et théorèmes limites", chapitre: 2 },
  proc: { label: "Processus : SSL, ergodicité, DSP", chapitre: 3 },
  poisson: { label: "Processus de Poisson", chapitre: 4 },
  markov: { label: "Chaînes de Markov", chapitre: 5 },
};

export type ExerciceProba = { annee: string; titre: string; themes: ThemeProba[] };

/** Du plus récent au plus ancien. */
export const exercicesProba: ExerciceProba[] = [
  { annee: "2025", titre: "Maximum de lois uniformes", themes: ["conv"] },
  { annee: "2025", titre: "Vecteur gaussien et processus $W(t)$", themes: ["gauss", "proc"] },
  { annee: "2025", titre: "Construction du processus de Poisson", themes: ["poisson"] },
  { annee: "2024", titre: "Fonction caractéristique d'un vecteur", themes: ["gauss", "conv"] },
  { annee: "2024", titre: "Processus $t-W$", themes: ["proc"] },
  { annee: "2024", titre: "Pannes de composants", themes: ["poisson"] },
  { annee: "2023", titre: "Vecteurs gaussiens", themes: ["gauss"] },
  { annee: "2023", titre: "Exponentielle décalée", themes: ["conv"] },
  { annee: "2023", titre: "Processus $a+bt$", themes: ["proc", "gauss"] },
  { annee: "2023", titre: "Clients d'une grande surface", themes: ["poisson"] },
  { annee: "2022", titre: "Vecteurs gaussiens", themes: ["gauss"] },
  { annee: "2022", titre: "Suites gaussiennes", themes: ["conv"] },
  { annee: "2022", titre: "Processus $AX(n)$", themes: ["proc"] },
  { annee: "2022", titre: "Clients d'une banque", themes: ["poisson"] },
  { annee: "2021", titre: "Vecteur gaussien", themes: ["gauss"] },
  { annee: "2021", titre: "Somme de lois de Poisson", themes: ["conv"] },
  { annee: "2021", titre: "Processus $Ae^{-tB}$", themes: ["proc"] },
  { annee: "2021", titre: "Contrôle douanier", themes: ["poisson"] },
  { annee: "2020", titre: "Fonction caractéristique et sommes gaussiennes", themes: ["gauss", "conv"] },
  { annee: "2020", titre: "Processus $tAB$", themes: ["proc"] },
  { annee: "2020", titre: "Messages d'un serveur", themes: ["poisson"] },
  { annee: "2020", titre: "Le cycliste", themes: ["markov"] },
  { annee: "2017", titre: "Vecteur gaussien", themes: ["gauss"] },
  { annee: "2017", titre: "Processus $An+Be^n$", themes: ["proc", "gauss"] },
  { annee: "2017", titre: "Patients aux urgences", themes: ["poisson"] },
  { annee: "2016 mai", titre: "Vecteur gaussien", themes: ["gauss"] },
  { annee: "2016 mai", titre: "Clients", themes: ["poisson"] },
  { annee: "2016 mai", titre: "Climat", themes: ["markov"] },
  { annee: "2016 rat.", titre: "Vecteur gaussien", themes: ["gauss"] },
  { annee: "2016 rat.", titre: "Processus modulé", themes: ["proc"] },
  { annee: "2016 rat.", titre: "Clients", themes: ["poisson"] },
  { annee: "2016 rat.", titre: "Climat", themes: ["markov"] },
  { annee: "2013", titre: "Signaux aléatoires et stationnarité", themes: ["proc", "gauss"] },
  { annee: "2013", titre: "Pannes (Poisson)", themes: ["poisson"] },
  { annee: "2013", titre: "Jeu de pile ou face", themes: ["markov"] },
];

export const nbSujetsProba = new Set(exercicesProba.map((e) => e.annee)).size;

export function frequencesProba(themes?: ThemeProba[]) {
  return (Object.keys(THEMES_PROBA) as ThemeProba[])
    .filter((t) => !themes || themes.includes(t))
    .map((t) => {
      const ex = exercicesProba.filter((e) => e.themes.includes(t));
      return { theme: t, label: THEMES_PROBA[t].label, exercices: ex, annees: [...new Set(ex.map((e) => e.annee))] as (string | number)[] };
    });
}
