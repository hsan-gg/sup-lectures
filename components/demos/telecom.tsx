"use client";

import { useState } from "react";
import { DemoBox, Frame, Slider, fmt, fnPath } from "@/components/demos/Frame";
import { Box, Canvas, Choice, useStepper } from "@/components/demos/shared";
import { erlangB } from "@/lib/demo-logic";

const MILESTONES = [
  ["1837", "Télégraphe électrique"], ["1876", "Téléphone"], ["1896", "TSF"], ["1947", "Transistor"],
  ["1969", "ARPANET"], ["1983", "Internet"], ["2010", "4G"], ["2020", "5G"],
];

export function FriseDemo() {
  const { step, controls } = useStepper(MILESTONES.length);
  return (
    <DemoBox title="Frise des télécommunications" note={<>{MILESTONES[step][0]} : {MILESTONES[step][1]}.</>}>
      <Canvas height={70} label="Dates marquantes">
        {MILESTONES.map(([year], i) => <Box key={year} x={6 + i * 79} y={14} w={72} h={40} text={year} tone={i === step ? "c1" : undefined} />)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function EchantillonDemo() {
  const [fe, setFe] = useState(10);
  const f = 3;
  const signal = (t: number) => Math.sin(2 * Math.PI * f * t);
  const alias = f - fe * Math.round(f / fe);
  return (
    <DemoBox title="Échantillonner une sinusoïde de 3 Hz" note={<>Fe = {fe} Hz : {fe > 2 * f ? "condition respectée" : <>repliement, les points décrivent aussi une sinusoïde de {Math.abs(alias)} Hz</>}.</>}>
      <Frame height={190} x={[0, 1]} y={[-1.2, 1.2]} xTicks={[0, 0.5, 1]} yTicks={[-1, 0, 1]} xLabel="t (s)" label="Signal, échantillons et signal apparent">
        {(sx, sy) => (
          <>
            <path className="ln s1" d={fnPath(signal, 0, 1, sx, sy)} />
            {fe <= 2 * f ? <path className="ln s2 dash" d={fnPath((t) => Math.sin(2 * Math.PI * alias * t), 0, 1, sx, sy)} /> : null}
            {Array.from({ length: fe + 1 }, (_, k) => <circle key={k} className="dot s2" cx={sx(k / fe)} cy={sy(signal(k / fe))} r={4} />)}
          </>
        )}
      </Frame>
      <div className="ctls"><Slider label="Fe (Hz)" value={fe} min={2} max={24} step={1} onChange={setFe} display={String(fe)} /></div>
    </DemoBox>
  );
}

const KINDS = ["ASK", "FSK", "PSK"] as const;
const BITS = [1, 0, 1, 1, 0];

export function ModulationDemo() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("ASK");
  const wave = (t: number) => {
    const bit = BITS[Math.min(BITS.length - 1, Math.floor(t))];
    const amplitude = kind === "ASK" && !bit ? 0.35 : 1;
    const frequency = kind === "FSK" && bit ? 4 : 2;
    return amplitude * Math.sin(2 * Math.PI * frequency * t + (kind === "PSK" && !bit ? Math.PI : 0));
  };
  return (
    <DemoBox title={`Modulations de la suite ${BITS.join("")}`} note={<>{kind} : le bit modifie {kind === "ASK" ? "l'amplitude" : kind === "FSK" ? "la fréquence" : "la phase"}.</>}>
      <Choice label="Modulation" options={KINDS} value={kind} onChange={setKind} />
      <Frame height={170} x={[0, BITS.length]} y={[-1.2, 1.2]} xTicks={[0, 1, 2, 3, 4, 5]} yTicks={[0]} label="Porteuse modulée">
        {(sx, sy) => <path className="ln s1" d={fnPath(wave, 0, BITS.length - 0.001, sx, sy, 800)} />}
      </Frame>
    </DemoBox>
  );
}

export function TrameDemo() {
  const { step, controls } = useStepper(32, 300);
  const role = step === 0 ? "synchronisation" : step === 16 ? "signalisation" : "voie utile";
  return (
    <DemoBox title="La trame E1 : 32 intervalles en 125 µs" note={<>IT{step} : {role}.</>}>
      <Canvas height={100} label="Les 32 intervalles de temps">
        {Array.from({ length: 32 }, (_, i) => <Box key={i} x={4 + (i % 16) * 40} y={8 + Math.floor(i / 16) * 46} w={36} h={36} text={i} tone={i === step ? "c1" : i === 0 || i === 16 ? "c2" : undefined} />)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function ErlangDemo() {
  const [a, setA] = useState(4);
  const [n, setN] = useState(7);
  return (
    <DemoBox title="Erlang B : blocage selon le nombre de circuits" note={<>A = {fmt(a, 1)} erlangs, N = {n} : B = {fmt(100 * erlangB(a, n))} %.</>}>
      <Frame height={200} x={[1, 30]} y={[0, 1]} xTicks={[1, 5, 10, 20, 30]} yTicks={[0, 0.5, 1]} xLabel="N" label="Probabilité de blocage">
        {(sx, sy) => (
          <>
            <path className="ln s1" d={fnPath((v) => erlangB(a, Math.round(v)), 1, 30, sx, sy, 290)} />
            <circle className="dot s1" cx={sx(n)} cy={sy(erlangB(a, n))} r={5} />
          </>
        )}
      </Frame>
      <div className="ctls">
        <Slider label="Trafic A" value={a} min={0.5} max={20} step={0.5} onChange={setA} />
        <Slider label="Circuits N" value={n} min={1} max={30} step={1} onChange={setN} display={String(n)} />
      </div>
    </DemoBox>
  );
}
