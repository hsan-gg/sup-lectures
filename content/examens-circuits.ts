/**
 * Classement par thème des exercices d'examen de « Circuits et systèmes numériques » (parties numériques des sujets du Drive).
 * Les parties analogiques des examens « Circuits et fonctions électroniques » ne sont pas comptées.
 */
export type ThemeCircuits = "comb" | "arith" | "cptr" | "reg";

export const THEMES_CIRCUITS: Record<ThemeCircuits, { label: string; chapitre: 1 | 2 }> = {
  comb: { label: "Logique combinatoire (tables, simplification, multiplexeurs)", chapitre: 1 },
  arith: { label: "Arithmétique : additionneur, soustracteur", chapitre: 1 },
  cptr: { label: "Compteurs synchrones à bascules JK ou D", chapitre: 2 },
  reg: { label: "Registres à décalage et chargement parallèle", chapitre: 2 },
};

export type ExerciceCircuits = { annee: string; titre: string; themes: ThemeCircuits[] };

/** Du plus récent au plus ancien. */
export const exercicesCircuits: ExerciceCircuits[] = [
  { annee: "2025/26", titre: "Additionneur complet à base de multiplexeurs", themes: ["arith", "comb"] },
  { annee: "2025/26", titre: "Compteur multifonction à bascules JK (cycle 1-3-4-6-7)", themes: ["cptr"] },
  { annee: "2025/26", titre: "Analyse d'un compteur à bascules JK (modulo 7)", themes: ["cptr"] },
  { annee: "oct. 2024", titre: "Contrôle de qualité de boîtes", themes: ["comb"] },
  { annee: "oct. 2024", titre: "Compteur à bascules JK (modulo 10)", themes: ["cptr"] },
  { annee: "oct. 2024", titre: "Multiplexeur 2 vers 1 et registre à chargement parallèle", themes: ["reg", "comb"] },
  { annee: "janv. 2024", titre: "Moteur pas à pas : compteur à bascules D", themes: ["cptr"] },
  { annee: "janv. 2023", titre: "Reste de la division par 4 et multiplexeurs", themes: ["comb"] },
  { annee: "janv. 2023", titre: "Compteur synchrone à bascules JK (modulo 12)", themes: ["cptr"] },
];

export const nbSujetsCircuits = new Set(exercicesCircuits.map((e) => e.annee)).size;

export function frequencesCircuits(themes?: ThemeCircuits[]) {
  return (Object.keys(THEMES_CIRCUITS) as ThemeCircuits[])
    .filter((t) => !themes || themes.includes(t))
    .map((t) => {
      const ex = exercicesCircuits.filter((e) => e.themes.includes(t));
      return { theme: t, label: THEMES_CIRCUITS[t].label, exercices: ex, annees: [...new Set(ex.map((e) => e.annee))] as (string | number)[] };
    });
}
