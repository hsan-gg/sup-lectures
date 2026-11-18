/** Courbe de Gauss $N(0,1)$ avec les bandes à ±1σ, ±2σ et ±3σ (SVG statique, couleurs du thème). */
export function GaussBell() {
  const W = 640;
  const H = 230;
  const x0 = 40;
  const x1 = W - 40;
  const base = H - 36;
  const top = 24;
  const sx = (z: number) => x0 + ((z + 4) / 8) * (x1 - x0);
  const sy = (p: number) => base - (p / 0.4) * (base - top);
  const f = (z: number) => Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI);
  const pts = (a: number, b: number) => {
    let d = "";
    const n = 80;
    for (let i = 0; i <= n; i++) {
      const z = a + ((b - a) * i) / n;
      d += `${i ? "L" : "M"}${sx(z).toFixed(1)},${sy(f(z)).toFixed(1)}`;
    }
    return d;
  };
  const band = (k: number, opacity: number) => (
    <path key={k} d={`${pts(-k, k)}L${sx(k)},${base}L${sx(-k)},${base}Z`} fill="var(--blue)" opacity={opacity} />
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Loi normale centrée réduite : 68 % des valeurs à moins d'un écart-type, 95,4 % à moins de deux, 99,7 % à moins de trois">
      {band(3, 0.12)}
      {band(2, 0.18)}
      {band(1, 0.28)}
      <path d={pts(-4, 4)} fill="none" stroke="var(--c1)" strokeWidth="2.4" />
      <line x1={x0} x2={x1} y1={base} y2={base} stroke="var(--line)" />
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
        <g key={k}>
          <line x1={sx(k)} x2={sx(k)} y1={base} y2={base + 5} stroke="var(--muted)" />
          <text x={sx(k)} y={base + 20} textAnchor="middle" fontSize="13" fill="var(--muted)">
            {k === 0 ? "m" : `m${k > 0 ? "+" : "−"}${Math.abs(k)}σ`}
          </text>
        </g>
      ))}
      <text x={sx(0)} y={sy(f(0.5)) + 6} textAnchor="middle" fontSize="14" fill="var(--ink)">
        68,3 %
      </text>
      <text x={sx(1.55)} y={sy(f(1.55)) - 8} textAnchor="start" fontSize="13" fill="var(--ink-2)">
        95,4 %
      </text>
      <text x={sx(2.55)} y={sy(f(2.55)) - 8} textAnchor="start" fontSize="13" fill="var(--ink-2)">
        99,7 %
      </text>
    </svg>
  );
}
