"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavPage, Subject } from "@/lib/nav";
import { pageKey } from "@/lib/nav";
import { useProgress } from "@/lib/progress";
import manifest from "@/lib/generated/manifest.json";

const exercises = manifest as Record<string, string[]>;

/** Clés de progression d'une page : la page elle-même + ses exercices. */
function keysFor(href: string) {
  const k = pageKey(href);
  return [k, ...(exercises[k] ?? []).map((id) => `${k}#${id}`)];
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

const isOverview = (href: string) => /\/examens$/.test(href);

/** "Ch. 7" -> "Ch. 7 — Pointeurs", named after the course page of the same chapter. */
function chapterLabel(label: string, pages: NavPage[]) {
  if (!label.startsWith("Ch.") || label.includes(" — ")) return label;
  const cours = pages.find((p) => p.group === "Cours" && (p.label === label || p.label.startsWith(`${label} — `)));
  if (!cours) return label;
  if (cours.label.includes(" — ")) return cours.label;
  return cours.title.startsWith(`${label} — `) ? cours.title : label;
}

export function Sidebar({ subject }: { subject: Subject }) {
  const pathname = usePathname().replace(/\/$/, "");
  const [open, setOpen] = useState(false);
  const aside = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  // dans un long menu, la page courante doit être visible (sans faire défiler la fenêtre)
  useEffect(() => {
    const box = open ? aside.current?.querySelector("nav") : aside.current;
    const link = box?.querySelector('[aria-current="page"]');
    if (!box || !link) return;
    const b = box.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    if (l.top < b.top || l.bottom > b.bottom) box.scrollTop += l.top - b.top - b.height / 2;
  }, [pathname, open]);
  const groups = ["Accueil", "Cours", "TD", "Examens", "Résumés"] as const;
  return (
    <aside
      ref={aside}
      className={`sidebar${open ? " is-open" : ""}`}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <button ref={toggle} type="button" className="sidebar-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? "Fermer le menu" : `Menu · ${subject.name}`}
      </button>
      <nav
        className="sidebar-nav"
        aria-label={subject.name}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <p className="sidebar-subject">{subject.name}</p>
        {groups.map((g) => {
          const pages = subject.pages.filter((p) => p.group === g);
          if (!pages.length) return null;
          const chips = g === "Examens"; // exams as buttons, everything else as list rows
          return (
            <div key={g} className="sidebar-group">
              {g !== "Accueil" ? <p className="sidebar-h">{g}</p> : null}
              <ul>
                {pages.map((p) => (
                  <li key={p.href} className={chips && !isOverview(p.href) ? "is-short" : undefined}>
                    <Link href={p.href} aria-current={pathname === p.href ? "page" : undefined}>
                      {chapterLabel(p.label, subject.pages)}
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
