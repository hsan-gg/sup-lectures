"use client";

import { useState } from "react";
import { DemoBox, Frame, Slider, areaPath, fmt, fnPath } from "@/components/demos/Frame";
import { Choice } from "@/components/demos/shared";
import { lebesgueLower, riemannMid, tailMass } from "@/lib/demo-logic";

const bump = (x: number) => 4 * x * (1 - x);
const METHODS = ["Riemann", "Lebesgue"] as const;

export function RiemannLebesgueDemo() {
  const [n, setN] = useState(6);
  const [method, setMethod] = useState<(typeof METHODS)[number]>("Lebesgue");
  const value = method === "Riemann" ? riemannMid(n) : lebesgueLower(n);
  return (
    <DemoBox
      title="Découper le départ (Riemann) ou l'arrivée (Lebesgue)"
      note={<>{method}, {n} tranches : {fmt(value, 4)} pour une intégrale exacte de 2/3 ≈ 0,6667.</>}
    >
      <Choice label="Méthode" options={METHODS} value={method} onChange={setMethod} />
      <Frame height={220} x={[-0.05, 1.05]} y={[-0.08, 1.1]} xTicks={[0, 0.5, 1]} yTicks={[0, 1]} label="Découpage de l'aire sous 4x(1−x)">
        {(sx, sy) => (
          <>
            {Array.from({ length: n }, (_, k) => {
              if (method === "Riemann") {
                const x = k / n;
                return <path key={k} className="area f3" d={areaPath(() => bump(x + 0.5 / n), x, x + 1 / n, sx, sy, 1)} />;
              }
              if (k === 0) return null;
              const half = Math.sqrt(1 - k / n) / 2;
              return <rect key={k} className="area f3" x={sx(0.5 - half)} width={sx(0.5 + half) - sx(0.5 - half)} y={sy(k / n)} height={Math.max(sy((k - 1) / n) - sy(k / n) - 1, 1)} />;
            })}
            <path className="ln s1" d={fnPath(bump, 0, 1, sx, sy)} />
          </>
        )}
      </Frame>
      <div className="ctls">
        <Slider label="Tranches n" value={n} min={2} max={40} step={1} onChange={setN} display={String(n)} />
      </div>
    </DemoBox>
  );
}

export function SuiteDemo() {
  const [n, setN] = useState(3);
  const f = (x: number) => n * n * x * Math.exp(-n * x);
  return (
    <DemoBox
      title="La suite n²x·e^(−nx) : limite nulle, aire constante"
      note={<>Aire sur [0, +∞[ : 1 pour tout n. Aire sur [0,5 ; +∞[ : {fmt(tailMass(n, 0.5), 4)}. Le maximum n/e = {fmt(n / Math.E)} part vers 0 en grandissant : aucune domination intégrable.</>}
    >
      <Frame height={220} x={[0, 2]} y={[0, 8]} xTicks={[0, 0.5, 1, 2]} yTicks={[0, 2, 4, 6, 8]} xLabel="x" label="Courbe de la suite pour n choisi">
        {(sx, sy) => (
          <>
            <path className="area f3" d={areaPath(f, 0.5, 2, sx, sy)} />
            <path className="ln s1" d={fnPath(f, 0, 2, sx, sy)} />
          </>
        )}
      </Frame>
      <div className="ctls">
        <Slider label="Indice n" value={n} min={1} max={20} step={1} onChange={setN} display={String(n)} />
      </div>
    </DemoBox>
  );
}

export function SautDemo() {
  const [x, setX] = useState(1.5);
  const saw = (t: number) => t - Math.floor(t);
  return (
    <DemoBox
      title="Dériver au sens des distributions : la dent de scie"
      note={<>En x = {fmt(x)} : pente usuelle 1, et {Math.floor(x + 2)} saut(s) rencontré(s) depuis −2, chacun donnant −δₙ dans la dérivée.</>}
    >
      <Frame height={200} x={[-2, 3]} y={[-1.2, 1.2]} xTicks={[-2, -1, 0, 1, 2, 3]} yTicks={[-1, 0, 1]} xLabel="t" label="Dent de scie et sa dérivée : constante 1 et impulsions négatives">
        {(sx, sy) => (
          <>
            {[-2, -1, 0, 1, 2].map((k) => <path key={k} className="ln s1" d={fnPath(saw, k, k + 0.999, sx, sy, 2)} />)}
            <path className="ln s3 dash" d={fnPath(() => 1, -2, 3, sx, sy, 2)} />
            {[-1, 0, 1, 2].filter((k) => k <= x).map((k) => (
              <g key={k}>
                <line className="ln s2 thick" x1={sx(k)} x2={sx(k)} y1={sy(0)} y2={sy(-1)} />
                <circle className="dot s2" cx={sx(k)} cy={sy(-1)} r={4} />
              </g>
            ))}
            <circle className="dot s1" cx={sx(x)} cy={sy(saw(x))} r={5} />
          </>
        )}
      </Frame>
      <div className="ctls">
        <Slider label="Position x" value={x} min={-2} max={2.9} step={0.01} onChange={setX} />
      </div>
    </DemoBox>
  );
}

export function DiracDemo() {
  const [n, setN] = useState(2);
  const g = (x: number) => (n / Math.sqrt(Math.PI)) * Math.exp(-((n * x) ** 2));
  return (
    <DemoBox
      title="Une suite de fonctions qui converge vers δ"
      note={<>gₙ(x) = (n/√π)·e^(−n²x²) : aire 1, hauteur {fmt(g(0))}. Elle se concentre en 0, donc ⟨gₙ, φ⟩ → φ(0).</>}
    >
      <Frame height={220} x={[-3, 3]} y={[0, 6]} xTicks={[-3, -2, -1, 0, 1, 2, 3]} yTicks={[0, 2, 4, 6]} xLabel="x" label="Gaussienne de plus en plus concentrée">
        {(sx, sy) => (
          <>
            <path className="area f3" d={areaPath(g, -3, 3, sx, sy)} />
            <path className="ln s1" d={fnPath(g, -3, 3, sx, sy)} />
          </>
        )}
      </Frame>
      <div className="ctls">
        <Slider label="Indice n" value={n} min={0.5} max={10} step={0.5} onChange={setN} />
      </div>
    </DemoBox>
  );
}
