"use client";

import { Children, isValidElement, useState, type ReactNode } from "react";

/** Échelle d'indices : on révèle un indice à la fois, avant d'ouvrir le corrigé. */
export function HintLadder({ children }: { children?: ReactNode }) {
  const hints = Children.toArray(children).filter((c) => isValidElement(c));
  const [shown, setShown] = useState(0);
  if (hints.length === 0) return null;
  return (
    <div className="hints" data-shown={shown}>
      <ol className="hints-list">
        {hints.map((h, i) => (
          <li key={i} className="hint" hidden={i >= shown} data-print-show>
            <span className="hint-n">Indice {i + 1}</span>
            {h}
          </li>
        ))}
      </ol>
      <div className="hints-ctl">
        {shown < hints.length ? (
          <button type="button" className="btn btn-ghost" onClick={() => setShown(shown + 1)}>
            {shown === 0 ? "Un indice ?" : `Indice suivant (${shown + 1}/${hints.length})`}
          </button>
        ) : (
          <span className="hints-done">Tous les indices sont affichés. Essaie encore avant d&apos;ouvrir le corrigé.</span>
        )}
        {shown > 0 ? (
          <button type="button" className="btn btn-ghost" onClick={() => setShown(0)}>
            Masquer
          </button>
        ) : null}
      </div>
    </div>
  );
}
