"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Subject } from "@/lib/nav";
import { pageKey } from "@/lib/nav";
import { useProgress } from "@/lib/progress";
import manifest from "@/lib/generated/manifest.json";

const exercises = manifest as Record<string, string[]>;

/** Clés de progression d'une page : la page elle-même + ses exercices. */
function keysFor(href: string) {
  const k = pageKey(href);
  return [k, ...(exercises[k] ?? []).map((id) => `${k}#${id}`)];
}

export function ProgressBar({ subject }: { subject: Subject }) {
  const store = useProgress();
  const keys = subject.pages.filter((p) => p.track).flatMap((p) => keysFor(p.href));
  const done = keys.filter((k) => store[k]).length;
  const pct = keys.length ? Math.round((100 * done) / keys.length) : 0;
  return (
    <div className="progress">
      <div className="progress-txt">
        <span>Progression</span>
        <span>
          {done} / {keys.length} · {pct} %
        </span>
      </div>
      <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progression de la matière">
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function PageDot({ href }: { href: string }) {
  const store = useProgress();
  const keys = keysFor(href);
  const done = keys.filter((k) => store[k]).length;
  if (!done) return null;
  const full = done === keys.length;
  return (
    <span className={`dot-prog${full ? " full" : ""}`} title={`${done} / ${keys.length} maîtrisés`} aria-label={`${done} sur ${keys.length} maîtrisés`} />
  );
}

export function Sidebar({ subject }: { subject: Subject }) {
  const pathname = usePathname().replace(/\/$/, "");
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  const groups = ["Accueil", "Cours", "TD", "Examens", "Entraînement"] as const;
  return (
    <aside className={`sidebar${open ? " is-open" : ""}`}>
      <button type="button" className="sidebar-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? "Fermer le menu" : `Menu · ${subject.name}`}
      </button>
      <nav ref={nav} className="sidebar-nav" aria-label={subject.name}>
        <p className="sidebar-subject">{subject.name}</p>
        <ProgressBar subject={subject} />
        {groups.map((g) => {
          const pages = subject.pages.filter((p) => p.group === g);
          if (!pages.length) return null;
          return (
            <div key={g} className={`sidebar-group group-${g === "Examens" ? "exams" : "list"}`}>
              {g !== "Accueil" ? <p className="sidebar-h">{g}</p> : null}
              <ul>
                {pages.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} aria-current={pathname === p.href ? "page" : undefined}>
                      {p.label}
                      {p.track ? <PageDot href={p.href} /> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
