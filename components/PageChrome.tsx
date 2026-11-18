"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { findPage, pageKey } from "@/lib/nav";
import { Maitrise } from "@/components/Maitrise";

export function Breadcrumb() {
  const found = findPage(usePathname());
  if (!found) return null;
  const { subject, page, index } = found;
  return (
    <nav className="crumbs" aria-label="Fil d'Ariane">
      <ol>
        <li>
          <Link href="/">Accueil</Link>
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
