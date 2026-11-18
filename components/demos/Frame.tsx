"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

export type Scale = (v: number) => number;

export type FrameProps = {
  width?: number;
  height: number;
  x: [number, number];
  y: [number, number];
  xTicks?: number[];
  yTicks?: number[];
  xLabel?: string;
  /** texte des lignes de l'infobulle pour l'abscisse survolée */
  readout?: (x: number) => string[];
  label: string;
  children: (sx: Scale, sy: Scale) => ReactNode;
};

const PAD = { l: 34, r: 12, t: 10, b: 24 };

export function fmt(v: number, d = 2) {
  if (!Number.isFinite(v)) return "—";
  return v.toFixed(d).replace("-", "−").replace(".", ",");
}

/** Repère SVG commun aux démos : axes discrets, graduations, réticule + infobulle au survol. */
export function Frame({ width = 640, height, x, y, xTicks = [], yTicks = [], xLabel, readout, label, children }: FrameProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [hx, setHx] = useState<number | null>(null);
  const sx: Scale = (v) => PAD.l + ((v - x[0]) / (x[1] - x[0])) * (width - PAD.l - PAD.r);
  const sy: Scale = (v) => PAD.t + ((y[1] - v) / (y[1] - y[0])) * (height - PAD.t - PAD.b);
  const inv = (px: number) => x[0] + ((px - PAD.l) / (width - PAD.l - PAD.r)) * (x[1] - x[0]);

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!readout || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * width;
    const v = inv(px);
    setHx(v >= x[0] && v <= x[1] ? v : null);
  };

  const lines = hx !== null && readout ? readout(hx) : [];
  const tipX = hx !== null ? sx(hx) : 0;
  const tipLeft = tipX > width * 0.6;

  return (
    <svg
      ref={ref}
      className="plot"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      onPointerMove={onMove}
      onPointerLeave={() => setHx(null)}
    >
      <g className="plot-grid">
        {xTicks.map((t) => (
          <line key={`gx${t}`} x1={sx(t)} x2={sx(t)} y1={PAD.t} y2={height - PAD.b} />
        ))}
        {yTicks.map((t) => (
          <line key={`gy${t}`} x1={PAD.l} x2={width - PAD.r} y1={sy(t)} y2={sy(t)} />
        ))}
      </g>
      <g className="plot-axis">
        {y[0] <= 0 && y[1] >= 0 ? <line x1={PAD.l} x2={width - PAD.r} y1={sy(0)} y2={sy(0)} /> : null}
        {x[0] <= 0 && x[1] >= 0 ? <line x1={sx(0)} x2={sx(0)} y1={PAD.t} y2={height - PAD.b} /> : null}
      </g>
      <g className="plot-ticks">
        {xTicks.map((t) => (
          <text key={`tx${t}`} x={sx(t)} y={height - 6} textAnchor="middle">
            {fmt(t, Number.isInteger(t) ? 0 : 1)}
          </text>
        ))}
        {yTicks.map((t) => (
          <text key={`ty${t}`} x={PAD.l - 6} y={sy(t) + 4} textAnchor="end">
            {fmt(t, Number.isInteger(t) ? 0 : 1)}
          </text>
        ))}
        {xLabel ? (
          <text x={width - PAD.r} y={height - PAD.b - 6} textAnchor="end" className="plot-xlabel">
            {xLabel}
          </text>
        ) : null}
      </g>
      {children(sx, sy)}
      {hx !== null && lines.length ? (
        <g className="plot-hover" pointerEvents="none">
          <line x1={tipX} x2={tipX} y1={PAD.t} y2={height - PAD.b} />
          <g transform={`translate(${tipLeft ? tipX - 8 : tipX + 8},${PAD.t + 4})`}>
            <rect
              x={tipLeft ? -(Math.max(...lines.map((l) => l.length)) * 6.6 + 12) : 0}
              y={0}
              width={Math.max(...lines.map((l) => l.length)) * 6.6 + 12}
              height={lines.length * 16 + 8}
              rx={4}
            />
            {lines.map((l, k) => (
              <text key={k} x={tipLeft ? -6 : 6} y={17 + k * 16} textAnchor={tipLeft ? "end" : "start"}>
                {l}
              </text>
            ))}
          </g>
        </g>
      ) : null}
    </svg>
  );
}

/** Chemin SVG d'une fonction échantillonnée (les NaN coupent le tracé). */
export function fnPath(f: (x: number) => number, x0: number, x1: number, sx: Scale, sy: Scale, n = 600, clip?: [number, number]) {
  let d = "";
  let pen = false;
  for (let k = 0; k <= n; k++) {
    const xv = x0 + ((x1 - x0) * k) / n;
    let yv = f(xv);
    if (!Number.isFinite(yv)) {
      pen = false;
      continue;
    }
    if (clip) yv = Math.max(clip[0], Math.min(clip[1], yv));
    d += `${pen ? "L" : "M"}${sx(xv).toFixed(1)},${sy(yv).toFixed(1)}`;
    pen = true;
  }
  return d;
}

/** Aire sous une fonction, de la base y=0. */
export function areaPath(f: (x: number) => number, x0: number, x1: number, sx: Scale, sy: Scale, n = 300) {
  if (x1 <= x0) return "";
  let d = `M${sx(x0).toFixed(1)},${sy(0).toFixed(1)}`;
  for (let k = 0; k <= n; k++) {
    const xv = x0 + ((x1 - x0) * k) / n;
    d += `L${sx(xv).toFixed(1)},${sy(f(xv)).toFixed(1)}`;
  }
  d += `L${sx(x1).toFixed(1)},${sy(0).toFixed(1)}Z`;
  return d;
}

export function Legend({ items }: { items: { cls: string; label: string; dash?: boolean }[] }) {
  return (
    <ul className="legend">
      {items.map((it) => (
        <li key={it.label}>
          <svg width="22" height="10" aria-hidden="true">
            <line x1="1" x2="21" y1="5" y2="5" className={`ln ${it.cls}${it.dash ? " dash" : ""}`} />
          </svg>
          {it.label}
        </li>
      ))}
    </ul>
  );
}

export function DemoBox({ title, children, note }: { title: string; children: ReactNode; note?: ReactNode }) {
  return (
    <figure className="demo">
      <figcaption className="demo-title">{title}</figcaption>
      {children}
      {note ? <p className="demo-note">{note}</p> : null}
    </figure>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display?: string;
}) {
  return (
    <label className="ctl">
      <span className="ctl-label">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <output className="ctl-out">{display ?? fmt(value)}</output>
    </label>
  );
}
