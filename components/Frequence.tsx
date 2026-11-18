import { frequences, exercices, nbSujets, type Theme } from "@/content/examens";
import { frequencesProba, exercicesProba, nbSujetsProba, type ThemeProba } from "@/content/examens-proba";

type Rows = { theme: string; label: string; exercices: unknown[]; annees: (string | number)[] }[];

/** Fréquence des thèmes dans les exercices d'examen (données : content/examens.ts ou content/examens-proba.ts). */
export function Frequence({ themes, source = "signal" }: { themes?: (Theme | ThemeProba)[]; source?: "signal" | "proba" }) {
  const proba = source === "proba";
  const all: Rows = proba ? frequencesProba() : frequences();
  const rows: Rows = proba ? frequencesProba(themes as ThemeProba[] | undefined) : frequences(themes as Theme[] | undefined);
  const max = Math.max(...all.map((r) => r.exercices.length));
  const nbEx = proba ? exercicesProba.length : exercices.length;
  const nbSu = proba ? nbSujetsProba : nbSujets;
  const periode = proba ? "2013 à 2025" : "2012 à 2025, certains partiels";
  return (
    <>
      <TableFrequence rows={rows} max={max} />
      <p className="muted">
        Sur {nbEx} exercices de {nbSu} sujets ({periode}). Un exercice peut compter dans plusieurs thèmes ; classement fait à la main
        d&apos;après les énoncés.
      </p>
    </>
  );
}

function TableFrequence({ rows, max }: { rows: Rows; max: number }) {
  return (
    <div className="table-wrap">
      <table className="freq">
        <thead>
          <tr>
            <th>Thème</th>
            <th>Exercices</th>
            <th>Sujets</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.theme}>
              <td>{r.label}</td>
              <td>
                <span className="freq-bar" aria-hidden="true">
                  <span style={{ width: `${(100 * r.exercices.length) / max}%` }} />
                </span>
                {r.exercices.length}
              </td>
              <td>{r.annees.join(", ") || "aucun"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
