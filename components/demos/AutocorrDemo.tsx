"use client";

import { useMemo, useState } from "react";
import { DemoBox, Frame, Legend, Slider, areaPath, fmt, fnPath } from "@/components/demos/Frame";

type Sig = { name: string; f: (t: number) => number; note: string };

const SIGNALS: Record<string, Sig> = {
  porte: {
    name: "Porte rect(t)",
    f: (t) => (Math.abs(t) < 0.5 ? 1 : 0),
    note: "Autocorrélation d'une porte : un triangle de base 2 et de sommet E = 1.",
  },
  impair: {
    name: "Créneau impair",
    f: (t) => (t > -1 && t < 0 ? -1 : t >= 0 && t < 1 ? 1 : 0),
    note: "Créneau ±1 sur [−1, 1] : Γ(0) = E = 2, Γ(±1) = −1 (les deux marches de signes opposés se recouvrent), Γ = 0 pour |τ| ≥ 2.",
  },
  marche: {
    name: "Double marche",
    f: (t) => (t >= 0 && t < 1 ? 1 : t >= 1 && t < 2 ? 0.5 : 0),
    note: "Marche 1 puis 1/2 : Γ(0) = E = 1,25 ; l'autocorrélation reste paire même si le signal ne l'est pas.",
  },
};

const T0 = -3;
const T1 = 3;
const N = 1200;

/** Γ(τ) = ∫ x(t) x(t + τ) dt (signal réel), par la méthode des rectangles. */
function gamma(f: (t: number) => number, tau: number) {
  const h = (T1 - T0) / N;
  let s = 0;
  for (let k = 0; k < N; k++) {
    const t = T0 + (k + 0.5) * h;
    s += f(t) * f(t + tau);
  }
  return s * h;
}

export function AutocorrDemo() {
  const [key, setKey] = useState<keyof typeof SIGNALS>("impair");
  const [tau, setTau] = useState(0.6);
  const sig = SIGNALS[key];
  const curve = useMemo(() => {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 240; k++) {
      const t = -3 + (6 * k) / 240;
      pts.push([t, gamma(sig.f, t)]);
    }
    return pts;
  }, [sig]);
  const g = (t: number) => {
    const k = Math.round(((t + 3) / 6) * 240);
    return curve[Math.max(0, Math.min(240, k))][1];
  };
  const prod = (t: number) => sig.f(t) * sig.f(t + tau);
  const X: [number, number] = [-3, 3];
  return (
    <DemoBox
      title="Autocorrélation de signaux en créneaux"
      note={
        <>
          {sig.note} Valeur courante : Γ({fmt(tau)}) = {fmt(gamma(sig.f, tau), 3)}.
        </>
      }
    >
      <div className="seg" role="group" aria-label="Signal">
        {Object.entries(SIGNALS).map(([k, s]) => (
          <button key={k} type="button" aria-pressed={key === k} onClick={() => setKey(k as keyof typeof SIGNALS)}>
            {s.name}
          </button>
        ))}
      </div>
      <Frame
        height={170}
        x={X}
        y={[-1.3, 1.3]}
        xTicks={[-3, -2, -1, 0, 1, 2, 3]}
        yTicks={[-1, 0, 1]}
        xLabel="t"
        label="Signal et sa copie avancée de τ, avec le produit"
        readout={(t) => [`t = ${fmt(t)}`, `x(t) = ${fmt(sig.f(t))}`, `x(t+τ) = ${fmt(sig.f(t + tau))}`]}
      >
        {(sx, sy) => (
          <>
            <path className="area f3" d={areaPath(prod, X[0], X[1], sx, sy, 1200)} />
            <path className="ln s1" d={fnPath(sig.f, X[0], X[1], sx, sy, 1200)} />
            <path className="ln s2 dash" d={fnPath((t) => sig.f(t + tau), X[0], X[1], sx, sy, 1200)} />
          </>
        )}
      </Frame>
      <Frame
        height={160}
        x={X}
        y={[-1.3, 2.3]}
        xTicks={[-3, -2, -1, 0, 1, 2, 3]}
        yTicks={[-1, 0, 1, 2]}
        xLabel="τ"
        label="Fonction d'autocorrélation"
        readout={(t) => [`τ = ${fmt(t)}`, `Γ(τ) = ${fmt(g(t), 3)}`]}
      >
        {(sx, sy) => (
          <>
            <path className="ln s3 thick" d={fnPath(g, X[0], X[1], sx, sy, 480)} />
            <circle className="dot s3" cx={sx(tau)} cy={sy(gamma(sig.f, tau))} r={5} />
          </>
        )}
      </Frame>
      <Legend
        items={[
          { cls: "s1", label: "x(t)" },
          { cls: "s2", label: "x(t + τ)", dash: true },
          { cls: "s3", label: "Γxx(τ) = aire signée du produit" },
        ]}
      />
      <div className="ctls">
        <Slider label="Décalage τ" value={tau} min={-3} max={3} step={0.01} onChange={setTau} />
      </div>
    </DemoBox>
  );
}
