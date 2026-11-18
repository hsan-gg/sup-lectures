/**
 * Classement par thème des exercices des examens d'Architecture et systèmes d'exploitation (fait à la main).
 * Les sujets de 2024 et 2025 ne sont disponibles que sous forme de copies annotées : classement partiel.
 */
export type ThemeSo = "archi" | "intro" | "sched" | "mem";

export const THEMES_SO: Record<ThemeSo, { label: string; chapitre: 1 | 2 | 3 | 4 }> = {
  archi: { label: "Architecture : processeur, registres, cycle d'exécution", chapitre: 1 },
  intro: { label: "Introduction aux SE : noyau, interruptions, commutation", chapitre: 2 },
  sched: { label: "Processus et ordonnancement (tourniquet, E/S)", chapitre: 3 },
  mem: { label: "Mémoire paginée virtuelle, traduction d'adresses", chapitre: 4 },
};

export type ExerciceSo = { annee: string; titre: string; themes: ThemeSo[] };

/** Du plus récent au plus ancien. */
export const exercicesSo: ExerciceSo[] = [
  { annee: "janv. 2025", titre: "Interruption et commutation de processus", themes: ["intro"] },
  { annee: "janv. 2025", titre: "Ordonnancement avec E/S : tableau d'événements", themes: ["sched"] },
  { annee: "janv. 2024", titre: "Composants du processeur", themes: ["archi"] },
  { annee: "janv. 2024", titre: "Ordonnancement : tableau d'exécution des processus", themes: ["sched"] },
  { annee: "2022", titre: "Tourniquet avec E/S sur un disque (4 processus)", themes: ["sched"] },
  { annee: "2022", titre: "Mémoire paginée : table des pages et adresses physiques", themes: ["mem"] },
  { annee: "2017", titre: "Tourniquet sur deux processeurs avec E/S", themes: ["sched"] },
  { annee: "2017", titre: "Pagination : bits d'adresse, fragmentation interne, traduction", themes: ["mem"] },
];

export const nbSujetsSo = new Set(exercicesSo.map((e) => e.annee)).size;

export function frequencesSo(themes?: ThemeSo[]) {
  return (Object.keys(THEMES_SO) as ThemeSo[])
    .filter((t) => !themes || themes.includes(t))
    .map((t) => {
      const ex = exercicesSo.filter((e) => e.themes.includes(t));
      return { theme: t, label: THEMES_SO[t].label, exercices: ex, annees: [...new Set(ex.map((e) => e.annee))] as (string | number)[] };
    });
}
