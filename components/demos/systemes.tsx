"use client";

import { useState } from "react";
import { DemoBox, Slider, fmt } from "@/components/demos/Frame";
import { Arrow, Box, Canvas, Choice, useStepper } from "@/components/demos/shared";
import { paging, schedule, subnet, type Algo, type Policy } from "@/lib/demo-logic";

const CYCLE = [
  { part: "CO", text: "Le compteur ordinal donne l'adresse de l'instruction." },
  { part: "MEM", text: "La mémoire renvoie l'instruction à cette adresse." },
  { part: "RI", text: "Elle est placée dans le registre d'instruction." },
  { part: "UC", text: "L'unité de commande la décode ; le compteur ordinal avance." },
  { part: "UAL", text: "L'unité arithmétique et logique exécute ; le registre d'état est mis à jour." },
];

export function CycleDemo() {
  const { step, controls } = useStepper(CYCLE.length, 1300);
  const on = (p: string) => (CYCLE[step].part === p ? "c2" : undefined);
  return (
    <DemoBox title="Cycle d'une instruction" note={CYCLE[step].text}>
      <Canvas height={170} label="Processeur et mémoire pendant le cycle d'instruction">
        <rect x="10" y="10" width="400" height="150" rx="8" fill="none" stroke="var(--line)" />
        <text x="22" y="30" fontSize="12" fill="var(--muted)">Processeur</text>
        <Box x={30} y={45} w={100} h={38} text="CO" tone={on("CO")} />
        <Box x={30} y={105} w={100} h={38} text="RI" tone={on("RI")} />
        <Box x={160} y={105} w={110} h={38} text="Commande" tone={on("UC")} />
        <Box x={295} y={105} w={95} h={38} text="UAL" tone={on("UAL")} />
        <Box x={500} y={45} w={120} h={98} text="Mémoire" tone={on("MEM")} />
        <Arrow x1={132} y1={64} x2={496} y2={64} />
        <Arrow x1={496} y1={92} x2={132} y2={116} tone="c3" />
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const STATES: Record<string, [number, number]> = { Nouveau: [20, 20], Prêt: [150, 80], "En exécution": [390, 80], Attente: [270, 160], Terminé: [520, 20] };
const MOVES = [
  { from: "Nouveau", to: "Prêt", why: "création : le processus est admis" },
  { from: "Prêt", to: "En exécution", why: "l'ordonnanceur le choisit, le répartiteur lui donne le CPU" },
  { from: "En exécution", to: "Prêt", why: "réquisition : fin de quantum ou processus plus prioritaire" },
  { from: "Prêt", to: "En exécution", why: "il est choisi de nouveau" },
  { from: "En exécution", to: "Attente", why: "demande d'entrée/sortie" },
  { from: "Attente", to: "Prêt", why: "fin d'entrée/sortie : jamais directement en exécution" },
  { from: "Prêt", to: "En exécution", why: "dernier passage sur le CPU" },
  { from: "En exécution", to: "Terminé", why: "terminaison" },
];

export function EtatsDemo() {
  const { step, controls } = useStepper(MOVES.length, 1400);
  const m = MOVES[step];
  const center = (n: string) => [STATES[n][0] + 55, STATES[n][1] + 20];
  const [x1, y1] = center(m.from);
  const [x2, y2] = center(m.to);
  return (
    <DemoBox title="États d'un processus" note={<>{m.from} → {m.to} : {m.why}.</>}>
      <Canvas height={215} label={`Transition de ${m.from} vers ${m.to}`}>
        <Arrow x1={x1 + (x2 - x1) * 0.2} y1={y1 + (y2 - y1) * 0.2} x2={x1 + (x2 - x1) * 0.76} y2={y1 + (y2 - y1) * 0.76} tone="c2" />
        {Object.entries(STATES).map(([n, [x, y]]) => <Box key={n} x={x} y={y} w={110} h={40} text={n} tone={n === m.to ? "c2" : n === m.from ? "c1" : undefined} />)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const PROCS = [{ id: "P1", arrival: 0, burst: 8 }, { id: "P2", arrival: 1, burst: 4 }, { id: "P3", arrival: 2, burst: 9 }, { id: "P4", arrival: 3, burst: 2 }];
const ALGOS = ["FCFS", "SJF", "SRTF", "Tourniquet"] as const;

export function OrdonnancementDemo() {
  const [algo, setAlgo] = useState<Algo>("FCFS");
  const [q, setQ] = useState(3);
  const { slots, meanWait } = schedule(PROCS, algo, q);
  const total = slots.at(-1)!.end;
  const { step, controls, reset } = useStepper(slots.length, 700);
  const shown = slots.slice(0, step + 1);
  const x = (t: number) => 40 + (t / total) * 580;
  return (
    <DemoBox title="Diagramme de Gantt" note={<>(arrivée, durée) : {PROCS.map((p) => `${p.id} (${p.arrival}, ${p.burst})`).join(" ; ")}. Attente moyenne en {algo} : {fmt(meanWait)}.</>}>
      <Choice label="Algorithme" options={ALGOS} value={algo} onChange={(a) => { setAlgo(a); reset(); }} />
      {algo === "Tourniquet" ? <div className="ctls"><Slider label="Quantum" value={q} min={1} max={9} step={1} onChange={(v) => { setQ(v); reset(); }} display={String(q)} /></div> : null}
      <Canvas height={185} label={`Gantt ${algo}`}>
        {PROCS.map((p, i) => (
          <g key={p.id}>
            <text x="8" y={30 + i * 36} fontSize="13" fill="var(--ink)">{p.id}</text>
            {shown.filter((s) => s.id === p.id).map((s) => <rect key={s.start} x={x(s.start)} y={14 + i * 36} width={x(s.end) - x(s.start) - 1} height="24" rx="3" fill={`var(--c${(i % 3) + 1})`} fillOpacity="0.6" />)}
          </g>
        ))}
        {[0, ...shown.map((s) => s.end)].map((t) => <text key={t} x={x(t)} y="175" fontSize="11" textAnchor="middle" fill="var(--muted)">{t}</text>)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const POLICIES = ["FIFO", "LRU", "Seconde chance", "OPT"] as const;
const REFS = [0, 1, 0, 1, 2, 3, 4, 2, 3, 4, 5, 6, 4, 7];

export function PaginationDemo() {
  const [policy, setPolicy] = useState<Policy>("FIFO");
  const steps = paging(REFS, 3, policy);
  const { step, controls, reset } = useStepper(steps.length);
  const s = steps[step];
  return (
    <DemoBox title="Remplacement de pages, 3 cadres (suite de l'examen 2024)" note={<>Accès à la page {s.page} : {s.fault ? "défaut de page" : "présente"}. Défauts : {s.faults} sur {step + 1} accès. Bilan final {policy} : {steps.at(-1)!.faults} défauts.</>}>
      <Choice label="Politique" options={POLICIES} value={policy} onChange={(p) => { setPolicy(p); reset(); }} />
      <Canvas height={150} label="Contenu des cadres au fil des accès">
        {REFS.map((r, i) => <Box key={i} x={20 + i * 43} y={8} w={36} h={28} text={r} tone={i === step ? (s.fault ? "c2" : "c3") : undefined} />)}
        {steps.slice(0, step + 1).map((st, i) => st.frames.map((f, k) => <Box key={`${i}-${k}`} x={20 + i * 43} y={48 + k * 32} w={36} h={26} text={f} tone={st.fault && f === st.page ? "c2" : undefined} />))}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function SousReseauDemo() {
  const [address, setAddress] = useState("192.168.10.77");
  const [prefix, setPrefix] = useState(26);
  const r = subnet(address, prefix);
  return (
    <DemoBox title="Calculatrice de sous-réseau" note={r ? "Réseau = adresse ET masque ; diffusion = réseau avec tous les bits hôte à 1." : "Adresse IPv4 invalide : quatre nombres de 0 à 255."}>
      <div className="ctls">
        <label className="ctl"><span className="ctl-label">Adresse IPv4</span><input value={address} inputMode="decimal" onChange={(e) => setAddress(e.target.value)} /></label>
        <Slider label="Préfixe" value={prefix} min={8} max={30} step={1} onChange={setPrefix} display={`/${prefix}`} />
      </div>
      {r ? (
        <table>
          <tbody>
            {([["Masque", r.mask], ["Adresse réseau", r.network], ["Première hôte", r.first], ["Dernière hôte", r.last], ["Diffusion", r.broadcast], ["Hôtes utilisables", r.hosts]] as const).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td><code>{v}</code></td></tr>)}
          </tbody>
        </table>
      ) : null}
    </DemoBox>
  );
}
