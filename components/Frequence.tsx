import { frequences, exercices, nbSujets, type Theme } from "@/content/examens";
import { frequencesProba, exercicesProba, nbSujetsProba, type ThemeProba } from "@/content/examens-proba";
import { frequencesSo, exercicesSo, nbSujetsSo, type ThemeSo } from "@/content/examens-so";
import { frequencesAntennes, exercicesAntennes, nbSujetsAntennes, type ThemeAntennes } from "@/content/examens-antennes";
import { frequencesCircuits, exercicesCircuits, nbSujetsCircuits, type ThemeCircuits } from "@/content/examens-circuits";
import { frequencesIp, exercicesIp, nbSujetsIp, type ThemeIp } from "@/content/examens-ip";
import { frequencesHf, exercicesHf, nbSujetsHf, type ThemeHf } from "@/content/examens-hf";

type Rows = { theme: string; label: string; exercices: unknown[]; annees: (string | number)[] }[];

/** Fréquence des thèmes dans les exercices d'examen (données : content/examens*.ts). */
export function Frequence({ themes, source = "signal" }: { themes?: (Theme | ThemeProba | ThemeIp | ThemeCircuits | ThemeAntennes | ThemeSo | ThemeHf)[]; source?: "signal" | "proba" | "ip" | "circuits" | "antennes" | "so" | "hf" }) {
  const data = {
    signal: { all: frequences(), rows: frequences(themes as Theme[] | undefined), nbEx: exercices.length, nbSu: nbSujets, periode: "2012 à 2025, certains partiels" },
    proba: { all: frequencesProba(), rows: frequencesProba(themes as ThemeProba[] | undefined), nbEx: exercicesProba.length, nbSu: nbSujetsProba, periode: "2013 à 2025" },
    so: { all: frequencesSo(), rows: frequencesSo(themes as ThemeSo[] | undefined), nbEx: exercicesSo.length, nbSu: nbSujetsSo, periode: "2017 à 2025, sujets disponibles" },
    antennes: { all: frequencesAntennes(), rows: frequencesAntennes(themes as ThemeAntennes[] | undefined), nbEx: exercicesAntennes.length, nbSu: nbSujetsAntennes, periode: "2017 à 2025" },
    circuits: { all: frequencesCircuits(), rows: frequencesCircuits(themes as ThemeCircuits[] | undefined), nbEx: exercicesCircuits.length, nbSu: nbSujetsCircuits, periode: "2023 à 2026, parties numériques" },
    ip: { all: frequencesIp(), rows: frequencesIp(themes as ThemeIp[] | undefined), nbEx: exercicesIp.length, nbSu: nbSujetsIp, periode: "2021 à 2025" },
    hf: { all: frequencesHf(), rows: frequencesHf(themes as ThemeHf[] | undefined), nbEx: exercicesHf.length, nbSu: nbSujetsHf, periode: "2014 à 2025, rattrapages compris" },
  }[source];
  const all: Rows = data.all;
  const rows: Rows = data.rows;
  const max = Math.max(...all.map((r) => r.exercices.length));
  const { nbEx, nbSu, periode } = data;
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
