"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Entry = { url: string; page: string; section: string; text: string };
type Hit = Entry & { score: number; snippet: string };

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

function search(index: Entry[], query: string): Hit[] {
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
    input.current?.focus();
    if (index || failed) return;
    fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: Entry[]) => setIndex(d))
      .catch(() => setFailed(true));
  }, [open, index, failed]);

  const hits = useMemo(() => (index ? search(index, q) : []), [index, q]);
  useEffect(() => setSel(0), [q]);

  const go = (h: Hit) => {
    setOpen(false);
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
        <div
          className="search-overlay"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="search-panel" role="dialog" aria-modal="true" aria-label="Recherche dans le site">
            <input
              ref={input}
              type="search"
              className="search-input"
              placeholder="Parseval, Lloyd-Max, passe-bande, 2023…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-controls="search-results"
              onKeyDown={(e) => {
                if (e.key === "Escape") setOpen(false);
                else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setSel((s) => Math.min(s + 1, hits.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setSel((s) => Math.max(s - 1, 0));
                } else if (e.key === "Enter" && hits[sel]) go(hits[sel]);
              }}
            />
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
          </div>
        </div>
      ) : null}
    </>
  );
}
