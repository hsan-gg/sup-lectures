"use client";

import { useState } from "react";
import { DemoBox, Frame, Legend, Slider, fmt, fnPath } from "@/components/demos/Frame";
import { Box, Canvas, Choice, useStepper } from "@/components/demos/shared";
import { aloha, crcSteps, pipelineDelay, windowEfficiency } from "@/lib/demo-logic";

export function MaillageDemo() {
  const [n, setN] = useState(5);
  const nodes = Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * i) / n - Math.PI / 2;
    return [320 + 105 * Math.cos(t), 120 + 105 * Math.sin(t)];
  });
  return (
    <DemoBox title="Maillage complet ou étoile" note={<>{n} stations : {(n * (n - 1)) / 2} liaisons en maillage complet, contre {n} vers un nœud central.</>}>
      <Canvas height={240} label="Stations reliées deux à deux">
        {nodes.flatMap(([x, y], i) => nodes.slice(i + 1).map(([u, v], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={u} y2={v} stroke="var(--c1)" strokeWidth={1.2} />))}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="var(--c2)" />)}
      </Canvas>
      <div className="ctls"><Slider label="Stations" value={n} min={2} max={12} step={1} onChange={setN} display={String(n)} /></div>
    </DemoBox>
  );
}

export function CommutationDemo() {
  const [k, setK] = useState(5);
  const links = 3;
  const slots = links + k - 1;
  const { step, controls } = useStepper(slots + 1, 600);
  const w = 560 / slots;
  return (
    <DemoBox title="Store and forward sur trois liens (240 octets à 240 octets/s)" note={<>{k} bloc(s) : durée totale {fmt(pipelineDelay(k, links, 240, 240))} s. Instant affiché : {fmt((step * 240) / k / 240)} s.</>}>
      <Canvas height={130} label="Chronogramme des blocs sur les trois liens">
        {Array.from({ length: links }, (_, l) => (
          <g key={l}>
            <text x={4} y={30 + l * 38} fill="currentColor">lien {l + 1}</text>
            {Array.from({ length: k }, (_, b) => (b + l < step ? <rect key={b} x={70 + (b + l) * w} y={14 + l * 38} width={w - 2} height={24} fill={b % 2 ? "var(--c2)" : "var(--c1)"} /> : null))}
          </g>
        ))}
      </Canvas>
      <div className="ctls"><Slider label="Nombre de blocs" value={k} min={1} max={10} step={1} onChange={setK} display={String(k)} /></div>
      {controls}
    </DemoBox>
  );
}

const LAYERS = [
  { name: "Données", parts: ["données"] },
  { name: "Segment (transport)", parts: ["en-tête TCP", "données"] },
  { name: "Paquet (réseau)", parts: ["en-tête IP", "en-tête TCP", "données"] },
  { name: "Trame (liaison)", parts: ["en-tête liaison", "en-tête IP", "en-tête TCP", "données", "CRC"] },
];

export function EncapsulationDemo() {
  const { step, controls } = useStepper(LAYERS.length);
  const layer = LAYERS[step];
  return (
    <DemoBox title="Encapsulation, couche après couche" note={<>{layer.name}.</>}>
      <Canvas height={80} label="Champs de l'unité de données courante">
        {layer.parts.map((p, i) => <Box key={p} x={20 + i * 122} y={20} w={116} h={40} text={p} tone={p === "données" ? "c1" : "c2"} />)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function CrcDemo() {
  const steps = crcSteps("110111", "111");
  const { step, controls } = useStepper(steps.length);
  const s = steps[step];
  return (
    <DemoBox title="Division CRC : M = 110111, G = 111" note={s.at === null ? <>Reste {s.bits.slice(-2)} : on émet 110111{s.bits.slice(-2)}.</> : <>OU exclusif avec 111 à partir de la position {s.at + 1}.</>}>
      <Canvas height={100} label="Bits du dividende et position du générateur">
        {[...s.bits].map((b, i) => <Box key={i} x={80 + i * 60} y={10} w={52} h={36} text={b} tone={s.at !== null && i >= s.at && i < s.at + 3 ? "c1" : undefined} />)}
        {s.at !== null ? [..."111"].map((b, i) => <Box key={i} x={80 + (s.at! + i) * 60} y={56} w={52} h={36} text={b} tone="c2" />) : null}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const MODES = ["ALOHA pur", "S-ALOHA"] as const;

export function AlohaDemo() {
  const [g, setG] = useState(0.5);
  const [mode, setMode] = useState<(typeof MODES)[number]>("ALOHA pur");
  const s = aloha(g, mode === "S-ALOHA");
  return (
    <DemoBox title="Débit utile selon le trafic offert" note={<>{mode}, G = {fmt(g)} : S = {fmt(100 * s, 1)} %.</>}>
      <Choice label="Protocole" options={MODES} value={mode} onChange={setMode} />
      <Frame height={200} x={[0, 3]} y={[0, 0.42]} xTicks={[0, 0.5, 1, 2, 3]} yTicks={[0, 0.2, 0.4]} xLabel="G" label="Courbes de débit d'ALOHA pur et en tranches">
        {(sx, sy) => (
          <>
            <path className="ln s1" d={fnPath((v) => aloha(v, false), 0, 3, sx, sy)} />
            <path className="ln s2" d={fnPath((v) => aloha(v, true), 0, 3, sx, sy)} />
            <circle className={`dot ${mode === "ALOHA pur" ? "s1" : "s2"}`} cx={sx(g)} cy={sy(s)} r={5} />
          </>
        )}
      </Frame>
      <Legend items={[{ cls: "s1", label: "ALOHA pur" }, { cls: "s2", label: "S-ALOHA" }]} />
      <div className="ctls"><Slider label="Trafic G" value={g} min={0} max={3} step={0.05} onChange={setG} /></div>
    </DemoBox>
  );
}

export function FenetreDemo() {
  const [w, setW] = useState(1);
  const [a, setA] = useState(3);
  return (
    <DemoBox title="Efficacité d'une fenêtre d'anticipation (sans erreur)" note={<>W = {w}, a = {fmt(a, 1)} : efficacité {fmt(100 * windowEfficiency(w, a), 0)} %. Saturation dès W ≥ {fmt(1 + 2 * a, 0)}.</>}>
      <Frame height={190} x={[1, 20]} y={[0, 1.1]} xTicks={[1, 5, 10, 15, 20]} yTicks={[0, 0.5, 1]} xLabel="W" label="Efficacité selon la taille de fenêtre">
        {(sx, sy) => (
          <>
            <path className="ln s1" d={fnPath((v) => windowEfficiency(v, a), 1, 20, sx, sy)} />
            <circle className="dot s1" cx={sx(w)} cy={sy(windowEfficiency(w, a))} r={5} />
          </>
        )}
      </Frame>
      <div className="ctls">
        <Slider label="Fenêtre W" value={w} min={1} max={20} step={1} onChange={setW} display={String(w)} />
        <Slider label="a" value={a} min={0.5} max={8} step={0.5} onChange={setA} />
      </div>
    </DemoBox>
  );
}

export function DebitsDemo() {
  const levels = [{ n: "E1", d: 2.048 }, { n: "E2", d: 8.448 }, { n: "E3", d: 34.368 }, { n: "E4", d: 139.264 }];
  const { step, controls } = useStepper(levels.length);
  const l = levels[step];
  const tributaries = 4 ** step;
  return (
    <DemoBox title="Hiérarchie plésiochrone européenne" note={<>{l.n} : {fmt(l.d, 3)} Mbit/s pour {tributaries} affluent(s) E1, soit {fmt(l.d - tributaries * 2.048, 3)} Mbit/s de surdébit.</>}>
      <Canvas height={170} label="Débits des quatre niveaux">
        {levels.slice(0, step + 1).map((v, i) => (
          <g key={v.n}>
            <rect x={60} y={10 + i * 40} width={Math.max(4, v.d * 3.6)} height={26} fill="var(--c1)" />
            <text x={10} y={28 + i * 40} fill="currentColor">{v.n}</text>
            <text x={70 + v.d * 3.6} y={28 + i * 40} fill="currentColor">{fmt(v.d, 1)}</text>
          </g>
        ))}
      </Canvas>
      {controls}
    </DemoBox>
  );
}
