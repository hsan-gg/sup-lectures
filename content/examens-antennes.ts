/**
 * Classement par thème des exercices des examens d'antennes (fait à la main, d'après les sujets du Drive).
 * 2016 (scan) et le détail du rattrapage 2018 ne sont pas classés exercice par exercice.
 */
export type ThemeAntennes = "param" | "pol" | "elem" | "reseau" | "liaison" | "datasheet";

export const THEMES_ANTENNES: Record<ThemeAntennes, { label: string; chapitre: 1 | 2 | 3 | 4 | 5 }> = {
  param: { label: "Paramètres : directivité, gain, Rr, efficacité, ROS", chapitre: 1 },
  pol: { label: "Polarisation et pertes de polarisation", chapitre: 1 },
  elem: { label: "Antennes élémentaires : doublet, dipôle, patch, adaptation", chapitre: 2 },
  reseau: { label: "Réseaux d'antennes", chapitre: 3 },
  liaison: { label: "Bilan de liaison, champ, PIRE, pluie", chapitre: 5 },
  datasheet: { label: "Lecture d'une fiche technique (S11, impédance, diagrammes)", chapitre: 1 },
};

export type ExerciceAntennes = { annee: string; titre: string; themes: ThemeAntennes[] };

/** Du plus récent au plus ancien. */
export const exercicesAntennes: ExerciceAntennes[] = [
  { annee: "2025", titre: "QCM : réseau à phase progressive, rendement, Friis, ROS, réseau linéaire, PLF, Rr", themes: ["param", "reseau", "liaison", "pol", "elem"] },
  { annee: "2025", titre: "Antenne Yagi : fiche technique et bilan de liaison à 900 MHz", themes: ["datasheet", "liaison"] },
  { annee: "2024", titre: "QCM : champ au voisinage d'un dipôle, ouverture, PLF, gain, normalisation", themes: ["param", "pol", "liaison"] },
  { annee: "2024", titre: "Antenne à guide d'ondes à fentes : fiche technique", themes: ["datasheet"] },
  { annee: "2024", titre: "Alignement de sources isotropes à 10 GHz", themes: ["reseau"] },
  { annee: "2023", titre: "QCM : patch, directivité, surface effective, ouverture, puissance rayonnée", themes: ["param", "elem"] },
  { annee: "2023", titre: "Antenne à 5 GHz : fiche technique et bilan de liaison", themes: ["datasheet", "liaison"] },
  { annee: "2023", titre: "Réseau de 4 dipôles demi-onde colinéaires", themes: ["reseau", "elem"] },
  { annee: "2022", titre: "Quiz : puissance rayonnée, surface effective, champ H, directivité, Rr, S11", themes: ["param", "liaison", "elem"] },
  { annee: "2022", titre: "Trois sources isotropes et doublets de Hertz", themes: ["reseau"] },
  { annee: "2022", titre: "Liaison à 860 MHz", themes: ["liaison"] },
  { annee: "2022", titre: "Monopole méandré à 2,4 GHz : fiche technique", themes: ["datasheet"] },
  { annee: "2021", titre: "Antenne en cos⁴θ : diagramme, directivité, Rr, ROS", themes: ["param", "elem"] },
  { annee: "2021", titre: "Antenne patch à 28 GHz : fiche technique", themes: ["datasheet"] },
  { annee: "2021", titre: "Liaison en bande X (10 GHz, 10 km)", themes: ["liaison"] },
  { annee: "2021", titre: "Deux doublets horizontaux", themes: ["reseau"] },
  { annee: "2020", titre: "QCM : dipôle demi-onde, dipôle court, patch, téléphone LTE, surface effective", themes: ["param", "elem", "liaison"] },
  { annee: "2019", titre: "QCM : bande passante, polarisation, gain", themes: ["param", "pol"] },
  { annee: "2019", titre: "Champ rayonné, doublets, densité de puissance, liaison à 100 km", themes: ["liaison", "reseau", "param"] },
  { annee: "2018 rat.", titre: "Dipôle demi-onde : ROS, résonance, PIRE", themes: ["elem", "param", "liaison"] },
  { annee: "2018 rat.", titre: "Bond à 36 GHz avec pluie", themes: ["liaison"] },
  { annee: "2018 rat.", titre: "Antenne en cos⁴θ, adaptation par ligne quart d'onde", themes: ["param", "elem"] },
  { annee: "2018", titre: "Champ à 100 m, diagramme de gain, deux doublets", themes: ["liaison", "datasheet", "reseau"] },
  { annee: "2017", titre: "QCM sur fiche technique d'une antenne, réseau de 8 éléments, microbande, FSPL", themes: ["datasheet", "reseau", "elem", "liaison"] },
];

export const nbSujetsAntennes = new Set(exercicesAntennes.map((e) => e.annee)).size;

export function frequencesAntennes(themes?: ThemeAntennes[]) {
  return (Object.keys(THEMES_ANTENNES) as ThemeAntennes[])
    .filter((t) => !themes || themes.includes(t))
    .map((t) => {
      const ex = exercicesAntennes.filter((e) => e.themes.includes(t));
      return { theme: t, label: THEMES_ANTENNES[t].label, exercices: ex, annees: [...new Set(ex.map((e) => e.annee))] as (string | number)[] };
    });
}
