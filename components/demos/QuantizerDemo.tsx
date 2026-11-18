"use client";

import { useMemo, useState } from "react";
import { DemoBox, Frame, Legend, Slider, fmt, fnPath } from "@/components/demos/Frame";

const MU = 255;
const compress = (x: number) => Math.sign(x) * (Math.log(1 + MU * Math.min(1, Math.abs(x))) / Math.log(1 + MU));
const expand = (y: number) => Math.sign(y) * ((Math.pow(1 + MU, Math.abs(y)) - 1) / MU);

/** Quantificateur uniforme midrise sur [−1, 1], saturé au-delà. */
function uniform(x: number, b: number) {
  const L = 2 ** b;
  const d = 2 / L;
  const i = Math.min(L - 1, Math.max(0, Math.floor((x + 1) / d)));
  return -1 + (i + 0.5) * d;
}

/** RSB mesuré pour une sinusoïde d'amplitude A (moyenne sur une période finement échantillonnée). */
function snr(A: number, b: number, law: "uniforme" | "mu") {
  const n = 4000;
  let ps = 0;
  let pe = 0;
  for (let k = 0; k < n; k++) {
    const x = A * Math.sin((2 * Math.PI * (k + 0.5)) / n);
    const q = law === "uniforme" ? uniform(x, b) : expand(uniform(compress(x), b));
    ps += x * x;
    pe += (x - q) ** 2;
  }
  return 10 * Math.log10(ps / pe);
}

export function QuantizerDemo() {
  const [b, setB] = useState(3);
  const [A, setA] = useState(1);
  const [law, setLaw] = useState<"uniforme" | "mu">("uniforme");
  const Q = (x: number) => (law === "uniforme" ? uniform(x, b) : expand(uniform(compress(x), b)));
  const X: [number, number] = [-1.4, 1.4];
  const delta = 2 / 2 ** b;
  const measured = snr(A, b, law);
  const theory = 6.02 * b + 1.76 + 20 * Math.log10(A);
  const curve = useMemo(() => {
    const pts: { a: number; u: number; m: number }[] = [];
    for (let k = 0; k <= 60; k++) {
      const a = 10 ** (-3 + (3.2 * k) / 60);
      pts.push({ a, u: snr(a, b, "uniforme"), m: snr(a, b, "mu") });
    }
    return pts;
  }, [b]);
  const near = (lg: number) => curve[Math.max(0, Math.min(60, Math.round(((lg + 3) / 3.2) * 60)))];
  return (
    <DemoBox
      title="Quantificateur : caractéristique, bruit de quantification et RSB"
      note={
        <>
          {b} bits, {2 ** b} niveaux, pas Δ = {fmt(delta, 3)} sur [−1, 1]. Sinusoïde d&apos;amplitude A = {fmt(A)} : RSB mesuré{" "}
          {fmt(measured, 1)} dB
          {law === "uniforme" && A <= 1 ? <> ; formule 6,02 b + 1,76 + 20 log A = {fmt(theory, 1)} dB</> : null}.{" "}
          {A > 1 ? <span className="txt-alert">A &gt; 1 : saturation, le bruit d&apos;écrêtage domine.</span> : null}
        </>
      }
    >
      <div className="seg" role="group" aria-label="Loi de quantification">
        <button type="button" aria-pressed={law === "uniforme"} onClick={() => setLaw("uniforme")}>
          Uniforme
        </button>
        <button type="button" aria-pressed={law === "mu"} onClick={() => setLaw("mu")}>
          Loi μ (μ = 255)
        </button>
      </div>
      <div className="plots2">
        <Frame
          width={320}
          height={200}
          x={X}
          y={[-1.4, 1.4]}
          xTicks={[-1, 0, 1]}
          yTicks={[-1, 0, 1]}
          xLabel="x"
          label="Caractéristique du quantificateur et erreur"
          readout={(x) => [`x = ${fmt(x, 3)}`, `Q(x) = ${fmt(Q(x), 3)}`, `e = ${fmt(Q(x) - x, 3)}`]}
        >
          {(sx, sy) => (
            <>
              <path className="ln s1" d={fnPath(Q, X[0], X[1], sx, sy, 1400)} />
              <path className="ln s2 dash" d={fnPath((x) => (Q(x) - x) * 4, X[0], X[1], sx, sy, 1400, [-1.4, 1.4])} />
              <line className="ln s3 dash thin" x1={sx(-A)} x2={sx(-A)} y1={sy(-1.4)} y2={sy(1.4)} />
              <line className="ln s3 dash thin" x1={sx(A)} x2={sx(A)} y1={sy(-1.4)} y2={sy(1.4)} />
            </>
          )}
        </Frame>
        <Frame
          width={320}
          height={200}
          x={[-3, 0.2]}
          y={[-20, 50]}
          xTicks={[-3, -2, -1, 0]}
          yTicks={[0, 20, 40]}
          xLabel="log₁₀ A"
          label="RSB en fonction du niveau d'entrée"
          readout={(lg) => {
            const p = near(lg);
            return [`A = ${fmt(10 ** lg, 3)}`, `uniforme : ${fmt(p.u, 1)} dB`, `loi μ : ${fmt(p.m, 1)} dB`];
          }}
        >
          {(sx, sy) => (
            <>
              <path className="ln s1" d={curve.map((p, k) => `${k ? "L" : "M"}${sx(Math.log10(p.a)).toFixed(1)},${sy(p.u).toFixed(1)}`).join("")} />
              <path className="ln s2 dash" d={curve.map((p, k) => `${k ? "L" : "M"}${sx(Math.log10(p.a)).toFixed(1)},${sy(p.m).toFixed(1)}`).join("")} />
              <circle className="dot s3" cx={sx(Math.log10(Math.min(A, 1.58)))} cy={sy(Math.max(-20, Math.min(50, measured)))} r={5} />
            </>
          )}
        </Frame>
      </div>
      <Legend
        items={[
          { cls: "s1", label: "gauche : Q(x) ; droite : RSB uniforme" },
          { cls: "s2", label: "gauche : erreur × 4 ; droite : RSB loi μ", dash: true },
          { cls: "s3", label: "amplitude A de la sinusoïde" },
        ]}
      />
      <div className="ctls">
        <Slider label="Bits b" value={b} min={1} max={8} step={1} onChange={setB} display={String(b)} />
        <Slider label="Amplitude A" value={A} min={0.01} max={1.5} step={0.01} onChange={setA} />
      </div>
    </DemoBox>
  );
}
