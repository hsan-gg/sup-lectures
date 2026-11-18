"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { defaultPeriod, periods } from "@/lib/nav";

function useCurrentPeriod() {
  const id = useSearchParams().get("p");
  return periods.find((p) => p.id === id) ?? periods.find((p) => p.id === defaultPeriod)!;
}

export function PeriodNav() {
  const current = useCurrentPeriod();
  return (
    <nav className="period-nav" aria-label="Semestre et période">
      {periods.map((p) => (
        <Link key={p.id} href={`/?p=${p.id}`} aria-current={p.id === current.id ? "true" : undefined}>
          {p.label}
        </Link>
      ))}
    </nav>
  );
}

export function SubjectTiles() {
  const current = useCurrentPeriod();
  if (!current.subjects.length) return <p className="home-empty">Aucune matière ajoutée pour {current.label}.</p>;
  return (
    <ul className="tiles">
      {current.subjects.map((s) => {
        const body = (
          <>
            <span className="tile-icon" aria-hidden="true">
              {s.icon}
            </span>
            <span className="tile-name">{s.name}</span>
            {s.slug ? null : <span className="tile-soon">bientôt</span>}
          </>
        );
        return (
          <li key={s.name}>
            {s.slug ? (
              <Link className="tile" href={`/${s.slug}`}>
                {body}
              </Link>
            ) : (
              <div className="tile is-off" aria-disabled="true">
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
