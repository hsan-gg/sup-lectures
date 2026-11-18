import { frequences, exercices, nbSujets, type Theme } from "@/content/examens";

/** Fréquence des thèmes dans les exercices d'examen (calculée depuis content/examens.ts). */
export function Frequence({ themes }: { themes?: Theme[] }) {
  const rows = frequences(themes);
  const max = Math.max(...frequences().map((r) => r.exercices.length));
  return (
    <>
      <TableFrequence rows={rows} max={max} />
      <p className="muted">
        Sur {exercices.length} exercices de {nbSujets} sujets (2012 à 2025, certains partiels). Un exercice peut compter dans plusieurs thèmes ;
        classement fait à la main d&apos;après les énoncés.
      </p>
    </>
  );
}

function TableFrequence({ rows, max }: { rows: ReturnType<typeof frequences>; max: number }) {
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
