"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { defaultPeriod, findPage, periods } from "@/lib/nav";

/** « 4 cours, 3 TD, 11 examens » : le contenu réel d'une matière, d'après son menu. */
function contents(slug: string) {
  const pages = findPage(`/${slug}`)?.subject.pages ?? [];
  const cours = pages.filter((p) => p.track).length;
  const td = pages.filter((p) => p.group === "TD").length;
  const exams = pages.filter((p) => p.group === "Examens" && !p.href.endsWith("/examens")).length;
  return [cours && `${cours} cours`, td && `${td} TD`, exams && `${exams} examen${exams > 1 ? "s" : ""}`].filter(Boolean).join(", ");
}

function useCurrentPeriod() {
  const id = useSearchParams().get("p");
  const slug = usePathname().split("/")[1];
  return (
    periods.find((p) => p.id === id) ??
    periods.find((p) => p.subjects.some((s) => s.slug === slug)) ??
    periods.find((p) => p.id === defaultPeriod)!
  );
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
  const [, semester, period] = /s(\d+)p(\d+)/.exec(current.id) ?? [];
  return (
    <>
      <h1 className="home-title">
        Semestre {semester}, période {period}
      </h1>
      {current.subjects.length ? (
        <ul className="tiles">
          {current.subjects.map((s) => {
            const body = (
              <>
                <span className="tile-icon" aria-hidden="true">
                  {s.icon}
                </span>
                <span className="tile-text">
                  <span className="tile-name">{s.name}</span>
                  <span className="tile-meta">{s.slug ? contents(s.slug) : "bientôt"}</span>
                </span>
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
      ) : (
        <p className="home-empty">Aucune matière ajoutée pour {current.label}.</p>
      )}
    </>
  );
}
