"use client";

import { useState } from "react";
import { DemoBox, Legend, Slider, fmt } from "@/components/demos/Frame";
import { Arrow, Box, Canvas, Choice, useStepper } from "@/components/demos/shared";
import { priceIndices } from "@/lib/demo-logic";

const FLOWS = [
  "Les ménages fournissent leur travail aux entreprises.",
  "Les entreprises versent des revenus aux ménages.",
  "Les ménages dépensent : consommation C.",
  "Les entreprises livrent les biens et services.",
];

export function CircuitDemo() {
  const { step, controls } = useStepper(FLOWS.length);
  const rightward = step === 0 || step === 2;
  const y = step < 2 ? 45 : 115;
  return (
    <DemoBox title="Le circuit économique entre ménages et entreprises" note={FLOWS[step]}>
      <Canvas height={160} label="Flux entre ménages et entreprises">
        <Box x={30} y={50} w={160} h={60} text="Ménages" tone={rightward ? "c1" : undefined} />
        <Box x={450} y={50} w={160} h={60} text="Entreprises" tone={rightward ? undefined : "c1"} />
        <Arrow x1={rightward ? 200 : 440} y1={y} x2={rightward ? 440 : 200} y2={y} tone={step === 0 || step === 3 ? "c1" : "c2"} />
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const OIL = [
  { year: "2022", price: 17.6, quantity: 217 },
  { year: "2023", price: 26.5, quantity: 220 },
  { year: "2024", price: 26.4, quantity: 210 },
  { year: "2025", price: 13.6, quantity: 340 },
];

export function PibDemo() {
  const { step, controls } = useStepper(OIL.length);
  const o = OIL[step];
  return (
    <DemoBox title="Huile d'olive : valeur nominale et valeur réelle (MDT, prix de 2022)" note={<>{o.year} : nominal {fmt(o.price * o.quantity, 1)}, réel {fmt(17.6 * o.quantity, 1)}.</>}>
      <Canvas height={190} label="Barres des valeurs nominale et réelle par année">
        {OIL.slice(0, step + 1).map((v, i) => (
          <g key={v.year}>
            <rect x={60 + i * 140} y={165 - (v.price * v.quantity) / 40} width={44} height={(v.price * v.quantity) / 40} fill="var(--c1)" />
            <rect x={108 + i * 140} y={165 - (17.6 * v.quantity) / 40} width={44} height={(17.6 * v.quantity) / 40} fill="var(--c2)" />
            <text x={106 + i * 140} y={184} textAnchor="middle" fill="currentColor">{v.year}</text>
          </g>
        ))}
      </Canvas>
      <Legend items={[{ cls: "s1", label: "nominal" }, { cls: "s2", label: "réel" }]} />
      {controls}
    </DemoBox>
  );
}

const BASKETS = {
  "2021": [[60, 90], [12, 85], [18, 65]],
  "2022": [[75, 80], [15, 90], [22, 70]],
};
const YEARS = ["2021", "2022"] as const;

export function IndiceDemo() {
  const [year, setYear] = useState<(typeof YEARS)[number]>("2022");
  const r = priceIndices([[50, 100], [10, 80], [15, 60]], BASKETS[year]);
  const bars = [["Laspeyres", r.laspeyres], ["Paasche", r.paasche], ["Fisher", r.fisher]] as const;
  return (
    <DemoBox title="Trois indices de prix (base 2020 = 100)" note={<>En {year} : L = {fmt(r.laspeyres)}, P = {fmt(r.paasche)}, F = {fmt(r.fisher)}.</>}>
      <Choice label="Année" options={YEARS} value={year} onChange={setYear} />
      <Canvas height={130} label="Comparaison des indices">
        {bars.map(([name, v], i) => (
          <g key={name}>
            <text x={10} y={30 + i * 40} fill="currentColor">{name}</text>
            <rect x={110} y={12 + i * 40} width={v * 3} height={26} fill="var(--c1)" />
            <text x={118 + v * 3} y={30 + i * 40} fill="currentColor">{fmt(v)}</text>
          </g>
        ))}
      </Canvas>
    </DemoBox>
  );
}

export function TravailDemo() {
  const [employed, setEmployed] = useState(37.5);
  const [jobless, setJobless] = useState(4.5);
  const active = employed + jobless;
  const parts = [["Occupés", employed], ["Chômeurs", jobless], ["Inactifs", 60 - active]] as const;
  return (
    <DemoBox title="Population en âge de travailler : 60 millions" note={<>Actifs {fmt(active, 1)} M ; activité {fmt((100 * active) / 60, 1)} % ; chômage {fmt((100 * jobless) / active, 1)} %.</>}>
      <Canvas height={80} label="Répartition entre occupés, chômeurs et inactifs">
        {parts.map(([name, v], i) => {
          const x = 10 + parts.slice(0, i).reduce((s, p) => s + p[1], 0) * 10.3;
          return (
            <g key={name}>
              <rect x={x} y={20} width={v * 10.3 - 2} height={34} fill={["var(--c1)", "var(--c2)", "var(--c3)"][i]} />
              <text x={x} y={72} fill="currentColor">{name}</text>
            </g>
          );
        })}
      </Canvas>
      <div className="ctls">
        <Slider label="Occupés (M)" value={employed} min={20} max={45} step={0.5} onChange={setEmployed} display={fmt(employed, 1)} />
        <Slider label="Chômeurs (M)" value={jobless} min={0.5} max={15} step={0.5} onChange={setJobless} display={fmt(jobless, 1)} />
      </div>
    </DemoBox>
  );
}
