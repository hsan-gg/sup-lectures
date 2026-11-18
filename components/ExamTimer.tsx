"use client";

import { useEffect, useState } from "react";

const KEY = "supcom:examen-blanc:v1";
type Saved = { endsAt: number | null; left: number };

function load(total: number): Saved {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as Saved;
      if (typeof s.left === "number") return s;
    }
  } catch {
    /* rien */
  }
  return { endsAt: null, left: total };
}

function save(s: Saved) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* rien */
  }
}

const mmss = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

/** Chronomètre d'examen (compte à rebours), conservé si on recharge la page. */
export function ExamTimer({ minutes = 90 }: { minutes?: number }) {
  const total = minutes * 60 * 1000;
  const [st, setSt] = useState<Saved>({ endsAt: null, left: total });
  const [now, setNow] = useState(0);

  useEffect(() => {
    setSt(load(total));
    setNow(Date.now());
  }, [total]);

  useEffect(() => {
    if (st.endsAt === null) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [st.endsAt]);

  const left = st.endsAt !== null ? Math.max(0, st.endsAt - now) : st.left;
  const running = st.endsAt !== null && left > 0;
  const over = left <= 0;

  const update = (s: Saved) => {
    setSt(s);
    setNow(Date.now());
    save(s);
  };

  return (
    <div className="timer" role="timer" aria-live="off">
      <span className={`timer-clock${left < 10 * 60 * 1000 ? " is-low" : ""}`}>{mmss(left)}</span>
      {over ? (
        <span className="timer-state txt-alert">Temps écoulé : pose le stylo et corrige-toi.</span>
      ) : running ? (
        <button type="button" className="btn btn-ghost" onClick={() => update({ endsAt: null, left })}>
          Pause
        </button>
      ) : (
        <button type="button" className="btn" onClick={() => update({ endsAt: Date.now() + st.left, left: st.left })}>
          {st.left === total ? "Démarrer (1 h 30)" : "Reprendre"}
        </button>
      )}
      <button type="button" className="btn btn-ghost" onClick={() => update({ endsAt: null, left: total })}>
        Réinitialiser
      </button>
      <span className="timer-state">{running ? "En cours" : over ? "" : st.left === total ? "Prêt" : "En pause"}</span>
    </div>
  );
}
