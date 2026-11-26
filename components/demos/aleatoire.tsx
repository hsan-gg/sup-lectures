"use client";

import { useState } from "react";
import { DemoBox, Frame, Slider, fmt, fnPath } from "@/components/demos/Frame";
import { Choice, useStepper } from "@/components/demos/shared";
import { binomialMeanHistogram, rng, stationary, stepChain } from "@/lib/demo-logic";

export function ConvergenceDemo() {
  const [n, setN] = useState(5);
  const bars = binomialMeanHistogram(n);
  const width = 2 / Math.sqrt(n);
  return (
    <DemoBox title="Théorème central limite : somme de n lancers de pièce, centrée réduite" note={<>n = {n} : l&apos;histogramme (aire 1) se rapproche de la densité de N(0, 1).</>}>
      <Frame height={220} x={[-4, 4]} y={[0, 0.5]} xTicks={[-3, -2, -1, 0, 1, 2, 3]} yTicks={[0, 0.2, 0.4]} xLabel="z" label="Histogramme et loi normale">
        {(sx, sy) => (
          <>
            {bars.filter((b) => Math.abs(b.z) < 4).map((b) => <rect key={b.z} x={sx(b.z - width / 2)} y={sy(Math.min(0.5, b.p / width))} width={Math.max(0.5, sx(b.z + width / 2) - sx(b.z - width / 2) - 1)} height={sy(0) - sy(Math.min(0.5, b.p / width))} fill="var(--c1)" fillOpacity="0.35" />)}
            <path className="ln s2" d={fnPath((z) => Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI), -4, 4, sx, sy, 300)} />
          </>
        )}
      </Frame>
      <div className="ctls"><Slider label="n" value={n} min={1} max={100} step={1} onChange={setN} display={String(n)} /></div>
    </DemoBox>
  );
}

export function TrajectoireDemo() {
  const [seed, setSeed] = useState(1);
  const random = rng(seed);
  const phases = [0, 1, 2].map(() => 2 * Math.PI * random());
  return (
    <DemoBox title="Trois réalisations de X(t) = cos(2πt + Φ), Φ uniforme" note={<>Chaque courbe est une trajectoire (un tirage de Φ). À t fixé, X(t) est une variable aléatoire de moyenne nulle ; R(τ) = cos(2πτ)/2.</>}>
      <Frame height={220} x={[0, 3]} y={[-1.2, 1.2]} xTicks={[0, 1, 2, 3]} yTicks={[-1, 0, 1]} xLabel="t" label="Trajectoires du processus">
        {(sx, sy) => phases.map((p, i) => <path key={i} className={`ln s${i + 1}`} d={fnPath((t) => Math.cos(2 * Math.PI * t + p), 0, 3, sx, sy, 400)} />)}
      </Frame>
      <div className="ctls"><button type="button" className="btn" onClick={() => setSeed(seed + 1)}>Nouveaux tirages</button></div>
    </DemoBox>
  );
}

export function PoissonDemo() {
  const [lambda, setLambda] = useState(1);
  const [seed, setSeed] = useState(1);
  const T = 10;
  const random = rng(seed);
  const times: number[] = [];
  for (let t = -Math.log(1 - random()) / lambda; t < T; t += -Math.log(1 - random()) / lambda) times.push(t);
  const yMax = Math.max(lambda * T * 1.6, times.length + 1);
  const path = (sx: (v: number) => number, sy: (v: number) => number) => times.reduce((d, t, i) => `${d}H${sx(t)}V${sy(i + 1)}`, `M${sx(0)},${sy(0)}`) + `H${sx(T)}`;
  return (
    <DemoBox title="Processus de Poisson : N(t)" note={<>{times.length} arrivées sur [0, {T}] ; espérance λT = {fmt(lambda * T, 1)}. Les durées entre arrivées suivent une loi exponentielle de moyenne 1/λ.</>}>
      <Frame height={220} x={[0, T]} y={[0, yMax]} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={[0, Math.round(yMax / 2), Math.floor(yMax)]} xLabel="t" label="Fonction de comptage">
        {(sx, sy) => (
          <>
            <path className="ln s2 dash" d={`M${sx(0)},${sy(0)}L${sx(T)},${sy(lambda * T)}`} />
            <path className="ln s1" d={path(sx, sy)} />
            {times.map((t) => <line key={t} className="ln s3" x1={sx(t)} x2={sx(t)} y1={sy(0)} y2={sy(yMax * 0.04)} />)}
          </>
        )}
      </Frame>
      <div className="ctls">
        <Slider label="Intensité λ" value={lambda} min={0.2} max={4} step={0.2} onChange={setLambda} display={fmt(lambda, 1)} />
        <button type="button" className="btn" onClick={() => setSeed(seed + 1)}>Nouvelle trajectoire</button>
      </div>
    </DemoBox>
  );
}

export function MarkovDemo() {
  const [a, setA] = useState(0.1);
  const [b, setB] = useState(0.5);
  const [start, setStart] = useState<"état 1" | "état 2">("état 1");
  const P = [[1 - a, a], [b, 1 - b]];
  const rows = Array.from({ length: 16 }).reduce<number[][]>((acc) => [...acc, stepChain(acc[acc.length - 1], P)], [start === "état 1" ? [1, 0] : [0, 1]]);
  const { step, controls } = useStepper(rows.length, 600);
  const pi = stationary(P);
  return (
    <DemoBox title="Chaîne de Markov à deux états : π(n) = π(0) Pⁿ" note={<>n = {step} : π(n) = ({fmt(rows[step][0], 3)} ; {fmt(rows[step][1], 3)}). Loi stationnaire (b, a)/(a+b) = ({fmt(pi[0], 3)} ; {fmt(pi[1], 3)}).</>}>
      <Choice label="Départ" options={["état 1", "état 2"] as const} value={start} onChange={setStart} />
      <Frame height={200} x={[0, 16]} y={[0, 1]} xTicks={[0, 4, 8, 12, 16]} yTicks={[0, 0.5, 1]} xLabel="n" label="Probabilité de l'état 1 selon n">
        {(sx, sy) => (
          <>
            <path className="ln s2 dash" d={`M${sx(0)},${sy(pi[0])}H${sx(16)}`} />
            {rows.slice(0, step + 1).map((r, n) => <circle key={n} className="dot s1" cx={sx(n)} cy={sy(r[0])} r="4" />)}
          </>
        )}
      </Frame>
      <div className="ctls">
        <Slider label="a = P(1→2)" value={a} min={0.05} max={0.95} step={0.05} onChange={setA} display={fmt(a)} />
        <Slider label="b = P(2→1)" value={b} min={0.05} max={0.95} step={0.05} onChange={setB} display={fmt(b)} />
      </div>
      {controls}
    </DemoBox>
  );
}
