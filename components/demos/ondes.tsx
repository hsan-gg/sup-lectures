"use client";

import { useState } from "react";
import { DemoBox, Frame, Slider, fmt, fnPath } from "@/components/demos/Frame";
import { Canvas, Choice } from "@/components/demos/shared";
import { arrayFactor, friisDbm } from "@/lib/demo-logic";

/** Tracé polaire : θ compté depuis l'axe vertical, rayon normalisé. */
function Polar({ r, label }: { r: (thetaDeg: number) => number; label: string }) {
  const d = Array.from({ length: 721 }, (_, i) => {
    const t = i / 2;
    const a = (t * Math.PI) / 180;
    const v = 125 * r(t > 180 ? 360 - t : t);
    return `${i ? "L" : "M"}${(320 + v * Math.sin(a)).toFixed(1)},${(145 - v * Math.cos(a)).toFixed(1)}`;
  }).join("");
  return (
    <Canvas height={290} label={label}>
      {[0.25, 0.5, 0.707, 1].map((k) => <circle key={k} cx="320" cy="145" r={125 * k} fill="none" stroke="var(--line)" strokeDasharray={k === 0.707 ? "4 4" : undefined} />)}
      <line x1="320" x2="320" y1="10" y2="280" stroke="var(--line)" />
      <line x1="185" x2="455" y1="145" y2="145" stroke="var(--line)" />
      <text x="326" y="18" fontSize="12" fill="var(--muted)">θ = 0°</text>
      <text x="460" y="149" fontSize="12" fill="var(--muted)">90°</text>
      <path d={d} fill="var(--c1)" fillOpacity="0.18" stroke="var(--c1)" strokeWidth="2.2" />
    </Canvas>
  );
}

const TYPES = ["Isotrope", "Doublet de Hertz", "Dipôle λ/2", "cosⁿ θ"] as const;

export function DiagrammeDemo() {
  const [type, setType] = useState<(typeof TYPES)[number]>("Doublet de Hertz");
  const [n, setN] = useState(4);
  const field = (t: number) => {
    const a = (t * Math.PI) / 180;
    if (type === "Isotrope") return 1;
    if (type === "Doublet de Hertz") return Math.sin(a);
    if (type === "Dipôle λ/2") return Math.sin(a) < 1e-6 ? 0 : Math.abs(Math.cos((Math.PI / 2) * Math.cos(a)) / Math.sin(a));
    return t < 90 ? Math.sqrt(Math.cos(a) ** n) : 0;
  };
  const info = {
    Isotrope: "D = 1 (0 dBi).",
    "Doublet de Hertz": "D = 1,5 (1,76 dBi), ouverture à −3 dB : 90°.",
    "Dipôle λ/2": "D = 1,64 (2,15 dBi), ouverture à −3 dB : 78°.",
    "cosⁿ θ": `Densité en cosⁿθ sur le demi-espace : D = 2(n+1) = ${2 * (n + 1)}, ouverture ${fmt((2 * Math.acos(2 ** (-1 / n)) * 180) / Math.PI, 1)}°.`,
  }[type];
  return (
    <DemoBox title="Diagrammes de rayonnement en champ (plan vertical)" note={<>{info} Le cercle pointillé marque 1/√2 (−3 dB).</>}>
      <Choice label="Antenne" options={TYPES} value={type} onChange={setType} />
      <Polar r={field} label={`Diagramme de rayonnement : ${type}`} />
      {type === "cosⁿ θ" ? <div className="ctls"><Slider label="n" value={n} min={1} max={12} step={1} onChange={setN} display={String(n)} /></div> : null}
    </DemoBox>
  );
}

export function ReseauDemo() {
  const [n, setN] = useState(4);
  const [d, setD] = useState(0.5);
  const [beta, setBeta] = useState(0);
  const cos = -beta / (360 * d);
  return (
    <DemoBox title="Facteur de réseau d'un alignement uniforme" note={Math.abs(cos) <= 1 ? <>Lobe principal à θ = {fmt((Math.acos(cos) * 180) / Math.PI, 1)}° de l&apos;axe du réseau (vertical).{d >= 1 ? " Avec d ≥ λ, des lobes de réseau apparaissent." : ""}</> : "Aucune direction ne remet les sources en phase."}>
      <Polar r={(t) => arrayFactor(n, d, beta, t)} label={`Réseau de ${n} sources`} />
      <div className="ctls">
        <Slider label="Sources N" value={n} min={2} max={16} step={1} onChange={setN} display={String(n)} />
        <Slider label="Pas d/λ" value={d} min={0.1} max={1.5} step={0.05} onChange={setD} display={fmt(d)} />
        <Slider label="Déphasage β (°)" value={beta} min={-180} max={180} step={5} onChange={setBeta} display={`${beta}°`} />
      </div>
    </DemoBox>
  );
}

export function LiaisonDemo() {
  const [pt, setPt] = useState(30);
  const [gain, setGain] = useState(10);
  const [mhz, setMhz] = useState(900);
  const at = (km: number) => friisDbm(pt, gain, gain, Math.max(km, 0.1), mhz);
  return (
    <DemoBox title="Puissance reçue en espace libre (Friis)" note={<>À 2 km : {fmt(at(2), 1)} dBm. Doubler la distance ou la fréquence coûte 6 dB.</>}>
      <Frame height={220} x={[0, 20]} y={[-130, 0]} xTicks={[0, 5, 10, 15, 20]} yTicks={[-120, -80, -40, 0]} xLabel="km" label="Puissance reçue en dBm selon la distance" readout={(km) => [`d = ${fmt(km, 1)} km`, `Pr = ${fmt(at(km), 1)} dBm`]}>
        {(sx, sy) => <path className="ln s1" d={fnPath((km) => Math.min(0, at(km)), 0.1, 20, sx, sy, 400)} />}
      </Frame>
      <div className="ctls">
        <Slider label="Puissance émise (dBm)" value={pt} min={0} max={46} step={1} onChange={setPt} display={String(pt)} />
        <Slider label="Gain de chaque antenne (dBi)" value={gain} min={0} max={30} step={1} onChange={setGain} display={String(gain)} />
        <Slider label="Fréquence (MHz)" value={mhz} min={100} max={6000} step={100} onChange={setMhz} display={String(mhz)} />
      </div>
    </DemoBox>
  );
}
