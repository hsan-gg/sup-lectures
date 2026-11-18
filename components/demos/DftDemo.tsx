"use client";

import { useState } from "react";
import { DemoBox, Frame, Legend, Slider, fmt, fnPath } from "@/components/demos/Frame";

/** |D_L(ν)| = |sin(πLν) / sin(πν)| (module du noyau de Dirichlet). */
function dirichlet(nu: number, L: number) {
  const s = Math.sin(Math.PI * nu);
  if (Math.abs(s) < 1e-9) return L;
  return Math.abs(Math.sin(Math.PI * L * nu) / s);
}

/**
 * x[n] = e^{j2πν0 n}, n = 0..L−1. Sa TFTD a pour module |D_L(ν − ν0)| ;
 * la TFD sur N ≥ L points en prend les échantillons aux fréquences k/N.
 */
export function DftDemo() {
  const [nu0, setNu0] = useState(0.2);
  const [L, setL] = useState(8);
  const [N, setN] = useState(8);
  const n = Math.max(N, L);
  const X: [number, number] = [0, 1];
  const bins = Array.from({ length: n }, (_, k) => ({ k, nu: k / n, v: dirichlet(k / n - nu0, L) }));
  const onGrid = Math.abs(nu0 * n - Math.round(nu0 * n)) < 1e-6;
  const nonzero = bins.filter((b) => b.v > 1e-6).length;
  return (
    <DemoBox
      title="TFD, TFTD et noyau de Dirichlet"
      note={
        <>
          Exponentielle complexe de fréquence ν0 = {fmt(nu0, 3)} sur L = {L} points, TFD sur N = {n} points.{" "}
          {onGrid && n === L ? (
            <>ν0 tombe sur la grille k/N : un seul coefficient non nul (X[{Math.round(nu0 * n)}] = L).</>
          ) : (
            <>
              {onGrid ? "ν0 est sur la grille mais N > L (zéro-padding)" : "ν0 n'est pas un multiple de 1/N"} :{" "}
              {nonzero} coefficients non nuls. C&apos;est la fuite spectrale ; le zéro-padding ne fait qu&apos;échantillonner
              plus finement la même TFTD.
            </>
          )}
        </>
      }
    >
      <Frame
        height={220}
        x={X}
        y={[-0.5, L * 1.12]}
        xTicks={[0, 0.25, 0.5, 0.75, 1]}
        yTicks={[0, L]}
        xLabel="ν"
        label="Module de la TFTD (noyau de Dirichlet) et échantillons de la TFD"
        readout={(nu) => {
          const k = Math.round(nu * n) % n;
          return [`ν = ${fmt(nu, 3)}`, `|X(ν)| = ${fmt(dirichlet(nu - nu0, L))}`, `bin k = ${k} : ${fmt(bins[k].v)}`];
        }}
      >
        {(sx, sy) => (
          <>
            <path className="ln s1" d={fnPath((nu) => dirichlet(nu - nu0, L), 0, 1, sx, sy, 1200)} />
            {bins.map((b) => (
              <g key={b.k}>
                <line className="ln s3" x1={sx(b.nu)} x2={sx(b.nu)} y1={sy(0)} y2={sy(b.v)} />
                <circle className="dot s3" cx={sx(b.nu)} cy={sy(b.v)} r={4} />
              </g>
            ))}
          </>
        )}
      </Frame>
      <Legend
        items={[
          { cls: "s1", label: "|X(ν)|, TFTD (période 1)" },
          { cls: "s3", label: "|X[k]|, TFD aux ν = k/N" },
        ]}
      />
      <div className="ctls">
        <Slider label="ν0" value={nu0} min={0} max={0.5} step={0.005} onChange={setNu0} display={fmt(nu0, 3)} />
        <Slider label="Durée L" value={L} min={2} max={32} step={1} onChange={setL} display={String(L)} />
        <Slider label="Points N" value={N} min={2} max={64} step={1} onChange={setN} display={N < L ? `${N} → ${L}` : String(N)} />
      </div>
    </DemoBox>
  );
}
