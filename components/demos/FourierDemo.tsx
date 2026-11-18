"use client";

import { useState } from "react";
import { DemoBox, Frame, Legend, Slider, fmt, fnPath } from "@/components/demos/Frame";

const sinc = (x: number) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));

type Kind = "rect" | "tri" | "exp";

const DEF: Record<Kind, { name: string; x: (t: number, T: number) => number; X: (f: number, T: number) => number; formula: string; spec: string }> = {
  rect: {
    name: "Porte",
    x: (t, T) => (Math.abs(t) < T / 2 ? 1 : 0),
    X: (f, T) => T * sinc(f * T),
    formula: "x(t) = rect(t/T)",
    spec: "X(f) = T sinc(fT) : premiers zéros en ±1/T",
  },
  tri: {
    name: "Triangle",
    x: (t, T) => Math.max(0, 1 - Math.abs(t) / T),
    X: (f, T) => T * sinc(f * T) ** 2,
    formula: "x(t) = tri(t/T)",
    spec: "X(f) = T sinc²(fT) : spectre positif, décroissance en 1/f²",
  },
  exp: {
    name: "Exponentielle",
    x: (t, T) => (t > 0 ? Math.exp(-t / T) : t === 0 ? 0.5 : 0),
    X: (f, T) => T / Math.sqrt(1 + (2 * Math.PI * f * T) ** 2),
    formula: "x(t) = e^(−t/T) ε(t)",
    spec: "|X(f)| = T / √(1 + (2πfT)²) : X(f) = T / (1 + j2πfT)",
  },
};

/** TF de la porte, du triangle et de l'exponentielle causale, avec un curseur de largeur. */
export function FourierDemo() {
  const [kind, setKind] = useState<Kind>("rect");
  const [T, setT] = useState(1);
  const d = DEF[kind];
  const XT: [number, number] = [-3, 3];
  const XF: [number, number] = [-4, 4];
  const yMax = Math.max(1.1, T * 1.1);
  return (
    <DemoBox
      title="Transformées de Fourier usuelles : largeur temporelle contre largeur spectrale"
      note={
        <>
          {d.formula} ; {d.spec}. Hauteur à l&apos;origine X(0) = ∫x = {fmt(d.X(0, T))}. Élargir le signal d&apos;un facteur a
          resserre le spectre du même facteur (et multiplie sa hauteur par a) : c&apos;est le principe d&apos;incertitude
          temps-fréquence.
        </>
      }
    >
      <div className="seg" role="group" aria-label="Signal">
        {(Object.keys(DEF) as Kind[]).map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
            {DEF[k].name}
          </button>
        ))}
      </div>
      <div className="plots2">
        <Frame
          width={320}
          height={170}
          x={XT}
          y={[-0.15, 1.2]}
          xTicks={[-2, 0, 2]}
          yTicks={[0, 1]}
          xLabel="t"
          label="Signal temporel"
          readout={(t) => [`t = ${fmt(t)}`, `x(t) = ${fmt(d.x(t, T))}`]}
        >
          {(sx, sy) => <path className="ln s1" d={fnPath((t) => d.x(t, T), XT[0], XT[1], sx, sy, 900)} />}
        </Frame>
        <Frame
          width={320}
          height={170}
          x={XF}
          y={[kind === "rect" ? -0.3 * T - 0.05 : -0.1, yMax]}
          xTicks={[-4, -2, 0, 2, 4]}
          yTicks={[0, 1]}
          xLabel="f"
          label="Spectre"
          readout={(f) => [`f = ${fmt(f)}`, `${kind === "exp" ? "|X(f)|" : "X(f)"} = ${fmt(d.X(f, T), 3)}`]}
        >
          {(sx, sy) => <path className="ln s3 thick" d={fnPath((f) => d.X(f, T), XF[0], XF[1], sx, sy, 900)} />}
        </Frame>
      </div>
      <Legend
        items={[
          { cls: "s1", label: "x(t)" },
          { cls: "s3", label: kind === "exp" ? "|X(f)|" : "X(f) (réel)" },
        ]}
      />
      <div className="ctls">
        <Slider label="Largeur T" value={T} min={0.25} max={2.5} step={0.05} onChange={setT} />
      </div>
    </DemoBox>
  );
}
