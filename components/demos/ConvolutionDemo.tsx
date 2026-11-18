"use client";

import { useState } from "react";
import { DemoBox, Frame, Legend, Slider, areaPath, fmt, fnPath } from "@/components/demos/Frame";

const rect = (x: number, w: number) => (Math.abs(x) < w / 2 ? 1 : 0);
/** (rect * rect_w)(t) = longueur du recouvrement */
const conv = (t: number, w: number) => Math.max(0, Math.min(0.5, t + w / 2) - Math.max(-0.5, t - w / 2));

export function ConvolutionDemo() {
  const [t, setT] = useState(-1.2);
  const [w, setW] = useState(1);
  const a = Math.max(-0.5, t - w / 2);
  const b = Math.min(0.5, t + w / 2);
  const X: [number, number] = [-3, 3];
  const ticks = [-3, -2, -1, 0, 1, 2, 3];
  return (
    <DemoBox
      title="Convolution glissante de x = rect(t) et y = rect(t/w)"
      note={
        <>
          On retourne y, on le fait glisser de t, et on mesure l&apos;aire commune avec x. Quand w = 1, le résultat est le
          triangle tri(t) ; quand w ≠ 1, c&apos;est un trapèze de plateau min(1, w). Valeur courante : (x ∗ y)({fmt(t)}) ={" "}
          {fmt(conv(t, w), 3)}.
        </>
      }
    >
      <Frame
        height={170}
        x={X}
        y={[-0.15, 1.3]}
        xTicks={ticks}
        yTicks={[0, 1]}
        xLabel="u"
        label="x(u) et y(t − u) superposés, aire commune colorée"
        readout={(u) => [`u = ${fmt(u)}`, `x(u) = ${fmt(rect(u, 1), 0)}`, `y(t−u) = ${fmt(rect(t - u, w), 0)}`]}
      >
        {(sx, sy) => (
          <>
            <path className="area f3" d={b > a ? areaPath(() => 1, a, b, sx, sy, 2) : ""} />
            <path className="ln s1" d={fnPath((u) => rect(u, 1), X[0], X[1], sx, sy, 1200)} />
            <path className="ln s2 dash" d={fnPath((u) => rect(t - u, w), X[0], X[1], sx, sy, 1200)} />
          </>
        )}
      </Frame>
      <Frame
        height={150}
        x={X}
        y={[-0.15, 1.3]}
        xTicks={ticks}
        yTicks={[0, 1]}
        xLabel="t"
        label="Résultat (x ∗ y)(t) tracé jusqu'au décalage courant"
        readout={(s) => [`t = ${fmt(s)}`, `(x∗y)(t) = ${fmt(conv(s, w), 3)}`]}
      >
        {(sx, sy) => (
          <>
            <path className="ln s3 faint" d={fnPath((s) => conv(s, w), X[0], X[1], sx, sy)} />
            <path className="ln s3 thick" d={fnPath((s) => (s <= t ? conv(s, w) : NaN), X[0], X[1], sx, sy)} />
            <circle className="dot s3" cx={sx(t)} cy={sy(conv(t, w))} r={5} />
          </>
        )}
      </Frame>
      <Legend
        items={[
          { cls: "s1", label: "x(u) = rect(u)" },
          { cls: "s2", label: "y(t − u), retourné et décalé", dash: true },
          { cls: "s3", label: "(x ∗ y)(t) = aire commune" },
        ]}
      />
      <div className="ctls">
        <Slider label="Décalage t" value={t} min={-3} max={3} step={0.01} onChange={setT} />
        <Slider label="Largeur w" value={w} min={0.3} max={2.5} step={0.05} onChange={setW} />
      </div>
    </DemoBox>
  );
}
