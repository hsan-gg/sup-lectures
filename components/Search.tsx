"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { findPage } from "@/lib/nav";

const subjectOf = (url: string) => findPage(url.split("#")[0])?.subject;

type Entry = { url: string; page: string; section: string; text: string };
type Hit = Entry & { score: number; snippet: string };

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

function search(index: Entry[], query: string, here: string | undefined): Hit[] {
  const terms = norm(query).split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  const hits: Hit[] = [];
  for (const e of index) {
    const title = norm(`${e.page} ${e.section}`);
    const body = norm(e.text);
    let score = 0;
    let first = -1;
    let ok = true;
    for (const t of terms) {
      const inTitle = title.includes(t);
      const at = body.indexOf(t);
      if (!inTitle && at < 0) {
        ok = false;
        break;
      }
      score += inTitle ? 5 : 1;
      if (at >= 0) {
        let n = 0;
        for (let k = body.indexOf(t); k >= 0 && n < 5; k = body.indexOf(t, k + 1)) n++;
        score += n * 0.4;
        if (first < 0 || at < first) first = at;
      }
    }
    if (!ok) continue;
    // à score proche, la matière en cours de révision passe devant
    if (here && e.url.startsWith(`/${here}/`)) score += 4;
    const from = Math.max(0, first - 50);
    const snippet = first < 0 ? e.text.slice(0, 120) : `${from ? "…" : ""}${e.text.slice(from, from + 150)}…`;
    hits.push({ ...e, score, snippet });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 20);
}

/** Recherche plein texte côté client ; l'index est généré au build (public/search-index.json). */
export function Search() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [index, setIndex] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const here = subjectOf(usePathname())?.slug;
  const dialog = useRef<HTMLDialogElement>(null);

  const show = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    // showModal retient le focus dans la fenêtre et le rend au bouton à la fermeture
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.focus();
    input.current?.select(); // l'ancienne requête reste visible, la saisie la remplace
    if (index || failed) return;
    fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: Entry[]) => setIndex(d))
      .catch(() => setFailed(true));
  }, [open, index, failed]);

  const hits = useMemo(() => (index ? search(index, q, here) : []), [index, q, here]);
  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    // accolades : les navigateurs récents renvoient une promesse, que React prendrait pour un nettoyage
    dialog.current?.querySelector(".is-sel")?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const close = () => dialog.current?.close();

  const go = (h: Hit) => {
    close();
    setQ("");
    router.push(h.url);
  };

  return (
    <>
      <button type="button" className="search-btn" onClick={show} aria-label="Rechercher (Ctrl+K)">
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="search-btn-text">Rechercher</span>
        <kbd>Ctrl K</kbd>
      </button>
      {open ? (
        <dialog
          ref={dialog}
          className="search-panel"
          aria-label="Recherche dans le site"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            // clic sur le fond : la cible est la boîte elle-même
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="search-bar">
            <input
              ref={input}
              type="search"
              className="search-input"
              placeholder="Parseval, Lloyd-Max, passe-bande, 2023…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-controls="search-results"
              onKeyDown={(e) => {
                if (e.key === "Escape") close();
                else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setSel((s) => Math.min(s + 1, hits.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setSel((s) => Math.max(s - 1, 0));
                } else if (e.key === "Enter" && hits[sel]) {
                  // sans cela, Entrée « clique » le bouton qui reprend le focus à la fermeture
                  e.preventDefault();
                  go(hits[sel]);
                }
              }}
            />
            <button type="button" className="btn btn-ghost search-close" onClick={close}>
              Fermer
            </button>
          </div>
          <p className="sr-only" role="status">
            {index && q.trim().length > 1 ? `${hits.length} résultat${hits.length > 1 ? "s" : ""}` : ""}
          </p>
          <ul id="search-results" className="search-results">
            {failed ? <li className="search-empty">Index de recherche indisponible.</li> : null}
            {!failed && !index ? <li className="search-empty">Chargement de l&apos;index…</li> : null}
            {index && q.trim().length > 1 && hits.length === 0 ? <li className="search-empty">Aucun résultat.</li> : null}
            {hits.map((h, k) => (
              <li key={`${h.url}-${k}`}>
                <a
                  href={h.url}
                  className={k === sel ? "is-sel" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(h);
                  }}
                  onMouseEnter={() => setSel(k)}
                >
                  <span className="search-where">
                    {subjectOf(h.url) ? <span className="search-subject">{subjectOf(h.url)!.name}</span> : null}
                    {h.page}
                    {h.section ? <> › {h.section}</> : null}
                  </span>
                  <span className="search-snippet">{h.snippet}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="search-help">
            <kbd>↑</kbd> <kbd>↓</kbd> pour choisir, <kbd>Entrée</kbd> pour ouvrir, <kbd>Échap</kbd> pour fermer.
          </p>
        </dialog>
      ) : null}
    </>
  );
}
