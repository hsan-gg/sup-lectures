"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Pas à pas commun : rien ne bouge sans action ; « Lecture » est masquée si l'utilisateur réduit les animations. */
export function useStepper(count: number, delay = 900) {
  const [raw, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [canPlay, setCanPlay] = useState(false);
  const step = Math.min(raw, count - 1);
  useEffect(() => setCanPlay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!playing) return;
    if (step >= count - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStep(step + 1), delay);
    return () => window.clearTimeout(id);
  }, [playing, step, count, delay]);
  const go = (n: number) => {
    setPlaying(false);
    setStep(n);
  };
  const controls = (
    <div className="ctls">
      <button type="button" className="btn btn-ghost" disabled={step === 0} onClick={() => go(step - 1)}>Précédent</button>
      <button type="button" className="btn" disabled={step >= count - 1} onClick={() => go(step + 1)}>Suivant</button>
      {canPlay ? (
        <button type="button" className="btn btn-ghost" onClick={() => { if (step >= count - 1) setStep(0); setPlaying(!playing); }}>
          {playing ? "Pause" : "Lecture"}
        </button>
      ) : null}
      <button type="button" className="btn btn-ghost" onClick={() => go(0)}>Début</button>
      <output className="ctl-out">{step + 1} / {count}</output>
    </div>
  );
  return { step, controls, reset: () => go(0) };
}

export function Choice<T extends string | number>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  );
}

/** Dessin SVG adaptable, avec description pour les lecteurs d'écran. */
export function Canvas({ height, label, children, width = 640 }: { height: number; label: string; children: ReactNode; width?: number }) {
  return (
    // sous 520 px le dessin défile au lieu de rétrécir jusqu'à être illisible (focalisable pour le clavier)
    <div className="canvas-scroll" tabIndex={0} role="group" aria-label="Schéma">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} style={{ width: "100%", minWidth: Math.min(width, 520), height: "auto", fontFamily: "var(--font-ui)" }}>
        {children}
      </svg>
    </div>
  );
}

export function Box({ x, y, w, h, text, tone, sub }: { x: number; y: number; w: number; h: number; text: ReactNode; tone?: "c1" | "c2" | "c3"; sub?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="5" fill={tone ? `var(--${tone})` : "var(--paper)"} fillOpacity={tone ? 0.22 : 1} stroke={tone ? `var(--${tone})` : "var(--line)"} strokeWidth="1.6" />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="14" fill="var(--ink)">{text}</text>
      {sub ? <text x={x + w / 2} y={y + h + 15} textAnchor="middle" fontSize="11" fill="var(--muted)">{sub}</text> : null}
    </g>
  );
}

export function Arrow({ x1, y1, x2, y2, tone = "c1" }: { x1: number; y1: number; x2: number; y2: number; tone?: "c1" | "c2" | "c3" }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const tip = (d: number) => `${x2 - 8 * Math.cos(a + d)},${y2 - 8 * Math.sin(a + d)}`;
  return (
    <g stroke={`var(--${tone})`} strokeWidth="1.8" fill={`var(--${tone})`}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polygon points={`${x2},${y2} ${tip(0.45)} ${tip(-0.45)}`} />
    </g>
  );
}
