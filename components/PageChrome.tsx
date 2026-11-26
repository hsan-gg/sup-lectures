"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { findPage, pageKey, periods, type NavPage, type Subject } from "@/lib/nav";
import { Maitrise } from "@/components/Maitrise";

/** Passer du cours au résumé, aux TD, aux flashcards et aux examens sans repasser par le menu. */
function ChapterNav({ subject, page }: { subject: Subject; page: NavPage }) {
  const [hasCards, setHasCards] = useState(false);
  useEffect(() => setHasCards(Boolean(document.getElementById("flashcards"))), [page.href]);
  const chapter = /^(.*\/)(?:cours|resume)-([^/]+)$/.exec(page.href);
  if (!chapter) return null;
  const links = (["cours", "resume"] as const).flatMap((kind) => {
    const href = `${chapter[1]}${kind}-${chapter[2]}`;
    return subject.pages.some((p) => p.href === href) ? [{ href, label: kind === "cours" ? "Cours" : "Résumé" }] : [];
  });
  const exams = subject.pages.find((p) => p.href === `/${subject.slug}/examens`);
  // Les TD ne suivent pas le découpage en chapitres : on ouvre le premier de la matière.
  const td = subject.pages.find((p) => p.group === "TD");
  const all = [
    ...links,
    ...(td ? [{ href: td.href, label: "TD" }] : []),
    ...(hasCards ? [{ href: "#flashcards", label: "Flashcards" }] : []),
    ...(exams ? [{ href: exams.href, label: "Examens" }] : []),
  ];
  if (all.length < 2) return null;
  return (
    <nav className="chapnav" aria-label="Ce chapitre">
      <ul>
        {all.map((l) => (
          <li key={l.href}>
            <Link href={l.href} aria-current={l.href === page.href ? "page" : undefined}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Breadcrumb() {
  const found = findPage(usePathname());
  if (!found) return null;
  const { subject, page, index } = found;
  const period = periods.find((p) => p.subjects.some((s) => s.slug === subject.slug));
  return (
    <>
      <nav className="crumbs" aria-label="Fil d'Ariane">
        <ol>
          <li>
            <Link href={period ? `/?p=${period.id}` : "/"}>Accueil</Link>
          </li>
          {index > 0 ? (
            <li>
              <Link href={`/${subject.slug}`}>{subject.name}</Link>
            </li>
          ) : null}
          {page.group === "Examens" && page.href !== `/${subject.slug}/examens` ? (
            <li>
              <Link href={`/${subject.slug}/examens`}>Examens</Link>
            </li>
          ) : null}
          <li aria-current="page">{index > 0 ? page.title : subject.name}</li>
        </ol>
      </nav>
      <ChapterNav subject={subject} page={page} />
    </>
  );
}

export function PrevNext() {
  const found = findPage(usePathname());
  if (!found) return null;
  const { subject, index, page } = found;
  const prev = index > 0 ? subject.pages[index - 1] : null;
  const next = index < subject.pages.length - 1 ? subject.pages[index + 1] : null;
  return (
    <div className="page-end">
      {page.track ? (
        <div className="page-mastery">
          <Maitrise k={pageKey(page.href)} label={page.group === "Cours" ? "Chapitre maîtrisé" : "Sujet maîtrisé"} />
        </div>
      ) : null}
      <nav className="prevnext" aria-label="Pages précédente et suivante">
        {prev ? (
          <Link href={prev.href} className="pn pn-prev">
            <span className="pn-dir">Précédent</span>
            <span className="pn-title">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={next.href} className="pn pn-next">
            <span className="pn-dir">Suivant</span>
            <span className="pn-title">{next.title}</span>
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
