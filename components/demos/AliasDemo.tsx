"use client";

import { useState } from "react";
import { DemoBox, Frame, Legend, Slider, fmt, fnPath } from "@/components/demos/Frame";

const tri = (f: number) => Math.max(0, 1 - Math.abs(f));

// Signal passe-bande : bande [FMIN, FMAX], spectre en rampe (pour voir les répliques inversées).
const FMIN = 3;
const FMAX = 4;
const BW = FMAX - FMIN;
const band = (f: number) => {
  const a = Math.abs(f);
  return a > FMIN && a < FMAX ? 0.35 + (0.65 * (a - FMIN)) / BW : 0;
};

/** Plages admissibles de fe pour la bande [FMIN, FMAX] : 2fmax/k ≤ fe ≤ 2fmin/(k−1). */
function bandRanges() {
  const out: { k: number; lo: number; hi: number }[] = [];
  const kmax = Math.floor(FMAX / BW);
  for (let k = 1; k <= kmax; k++) {
    const lo = (2 * FMAX) / k;
    const hi = k === 1 ? Infinity : (2 * FMIN) / (k - 1);
    if (lo <= hi + 1e-9) out.push({ k, lo, hi });
  }
  return out;
}

/** Recouvrement entre la bande positive décalée de k·fe et la bande négative. */
function bandOverlap(fe: number) {
  if (fe < BW) return true;
  for (let k = -20; k <= 20; k++) {
    const lo = FMIN + k * fe;
    const hi = FMAX + k * fe;
    if (Math.min(hi, -FMIN) - Math.max(lo, -FMAX) > 1e-9) return true;
  }
  return false;
}

export function AliasDemo() {
  const [mode, setMode] = useState<"bas" | "bande">("bas");
  const [feLow, setFeLow] = useState(2.6);
  const [feBand, setFeBand] = useState(5);
  const fe = mode === "bas" ? feLow : feBand;
  const X: [number, number] = mode === "bas" ? [-5, 5] : [-10, 10];
  const shape = mode === "bas" ? tri : band;
  const K = 30;
  const sum = (f: number) => {
    let s = 0;
    for (let k = -K; k <= K; k++) s += shape(f - k * fe);
    return s;
  };
  const aliasing = mode === "bas" ? fe < 2 : bandOverlap(fe);
  const ranges = bandRanges();
  const ticks = mode === "bas" ? [-4, -2, 0, 2, 4] : [-8, -4, 0, 4, 8];

  return (
    <DemoBox
      title={mode === "bas" ? "Répliques spectrales d'un signal passe-bas (B = 1)" : `Échantillonnage passe-bande : bande [${FMIN} ; ${FMAX}]`}
      note={
        mode === "bas" ? (
          fe >= 2 ? (
            <>fe ≥ 2B : pas de repliement, bande de garde fe − 2B = {fmt(fe - 2)}.</>
          ) : (
            <span className="txt-alert">fe &lt; 2B : repliement. Les répliques se recouvrent sur {fmt(2 - fe)}.</span>
          )
        ) : (
          <>
            {aliasing ? (
              <span className="txt-alert">fe = {fmt(fe)} : les répliques se chevauchent.</span>
            ) : (
              <>fe = {fmt(fe)} : aucune réplique ne se chevauche, alors que fe &lt; 2 fmax = {2 * FMAX}.</>
            )}{" "}
            Plages admissibles :{" "}
            {ranges.map((r, i) => (
              <span key={r.k}>
                {i ? " ; " : ""}k = {r.k} : {fmt(r.lo)} ≤ fe{Number.isFinite(r.hi) ? ` ≤ ${fmt(r.hi)}` : ""}
              </span>
            ))}
            .
          </>
        )
      }
    >
      <div className="seg" role="group" aria-label="Type de signal">
        <button type="button" aria-pressed={mode === "bas"} onClick={() => setMode("bas")}>
          Passe-bas
        </button>
        <button type="button" aria-pressed={mode === "bande"} onClick={() => setMode("bande")}>
          Passe-bande
        </button>
      </div>
      <Frame
        height={200}
        x={X}
        y={[-0.1, mode === "bas" ? 1.6 : 1.4]}
        xTicks={ticks}
        yTicks={[0, 1]}
        xLabel="f"
        label="Spectre original, répliques et somme"
        readout={(f) => [`f = ${fmt(f)}`, `X(f) = ${fmt(shape(f))}`, `somme = ${fmt(sum(f))}`]}
      >
        {(sx, sy) => (
          <>
            <rect
              className="nyq"
              x={sx(-fe / 2)}
              y={sy(mode === "bas" ? 1.6 : 1.4)}
              width={sx(fe / 2) - sx(-fe / 2)}
              height={sy(-0.1) - sy(mode === "bas" ? 1.6 : 1.4)}
            />
            {Array.from({ length: 2 * K + 1 }, (_, i) => i - K)
              .filter((k) => k !== 0)
              .map((k) => (
                <path key={k} className="ln s2 dash thin" d={fnPath((f) => shape(f - k * fe), X[0], X[1], sx, sy, 800)} />
              ))}
            <path className="ln s1" d={fnPath(shape, X[0], X[1], sx, sy, 800)} />
            <path className={`ln ${aliasing ? "s4" : "s3"} thick`} d={fnPath(sum, X[0], X[1], sx, sy, 1200)} />
          </>
        )}
      </Frame>
      <Legend
        items={[
          { cls: "s1", label: "X(f), spectre original" },
          { cls: "s2", label: "répliques X(f − k fe)", dash: true },
          { cls: aliasing ? "s4" : "s3", label: "somme : Te · Xe(f)" },
        ]}
      />
      <div className="ctls">
        {mode === "bas" ? (
          <Slider label="fe / B" value={feLow} min={0.8} max={4} step={0.01} onChange={setFeLow} />
        ) : (
          <Slider label="fe" value={feBand} min={1.5} max={9} step={0.01} onChange={setFeBand} />
        )}
      </div>
    </DemoBox>
  );
}
