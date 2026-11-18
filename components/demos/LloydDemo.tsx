"use client";

import { useMemo, useState } from "react";
import { DemoBox, Frame, Legend, fmt, fnPath } from "@/components/demos/Frame";

const pdf = (x: number) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);

/** Simpson sur [a, b] tronqué à [−8, 8]. */
function integ(f: (x: number) => number, a: number, b: number) {
  const lo = Math.max(a, -8);
  const hi = Math.min(b, 8);
  if (hi <= lo) return 0;
  const n = 400;
  const h = (hi - lo) / n;
  let s = 0;
  for (let i = 0; i <= n; i++) {
    const w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2;
    s += w * f(lo + i * h);
  }
  return (s * h) / 3;
}

type State = { s: number[]; c: number[]; it: number };

function centroids(s: number[]) {
  const c: number[] = [];
  for (let i = 0; i < 4; i++) c.push(integ((x) => x * pdf(x), s[i], s[i + 1]) / integ(pdf, s[i], s[i + 1]));
  return c;
}

function start(t: number): State {
  const s = [-Infinity, -t, 0, t, Infinity];
  return { s, c: centroids(s), it: 0 };
}

function distortion({ s, c }: State) {
  let D = 0;
  for (let i = 0; i < 4; i++) D += integ((x) => (x - c[i]) ** 2 * pdf(x), s[i], s[i + 1]);
  return D;
}

/** Lloyd-Max pas à pas sur une gaussienne N(0,1) à 4 niveaux. */
export function LloydDemo() {
  const [st, setSt] = useState<State>(() => start(0.5));
  const D = useMemo(() => distortion(st), [st]);
  const step = () =>
    setSt((p) => {
      const s = [-Infinity, (p.c[0] + p.c[1]) / 2, (p.c[1] + p.c[2]) / 2, (p.c[2] + p.c[3]) / 2, Infinity];
      return { s, c: centroids(s), it: p.it + 1 };
    });
  const X: [number, number] = [-3.5, 3.5];
  return (
    <DemoBox
      title="Lloyd-Max pas à pas : gaussienne N(0, 1), N = 4 niveaux"
      note={
        <>
          Itération {st.it} · seuils ±{fmt(st.s[3], 3)} et 0 · niveaux ±{fmt(st.c[2], 3)}, ±{fmt(st.c[3], 3)} · D ={" "}
          {fmt(D, 4)} · RSB = {fmt(10 * Math.log10(1 / D))} dB. Valeurs limites connues : seuils ±0,982, niveaux ±0,453 et
          ±1,510, D ≈ 0,1175 (9,30 dB).
        </>
      }
    >
      <Frame
        height={210}
        x={X}
        y={[-0.05, 0.45]}
        xTicks={[-3, -2, -1, 0, 1, 2, 3]}
        yTicks={[0, 0.2, 0.4]}
        xLabel="x"
        label="Densité gaussienne, seuils et niveaux de quantification"
        readout={(x) => [`x = ${fmt(x)}`, `f(x) = ${fmt(pdf(x), 3)}`]}
      >
        {(sx, sy) => (
          <>
            <path className="ln s1" d={fnPath(pdf, X[0], X[1], sx, sy)} />
            {st.s.slice(1, 4).map((v, i) => (
              <line key={i} className="ln s2 dash" x1={sx(v)} x2={sx(v)} y1={sy(0.42)} y2={sy(0)} />
            ))}
            {st.c.map((v, i) => (
              <circle key={i} className="dot s3" cx={sx(v)} cy={sy(0) - 7} r={5} />
            ))}
          </>
        )}
      </Frame>
      <Legend
        items={[
          { cls: "s1", label: "densité f(x)" },
          { cls: "s2", label: "seuils (milieux des niveaux)", dash: true },
          { cls: "s3", label: "niveaux (centroïdes)" },
        ]}
      />
      <div className="ctls">
        <button type="button" className="btn" onClick={step}>
          Itération suivante
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setSt(start(0.5))}>
          Repartir de ±0,5
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setSt(start(3))}>
          Repartir de ±3
        </button>
      </div>
    </DemoBox>
  );
}
