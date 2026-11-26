"use client";

import { useState } from "react";
import { DemoBox } from "@/components/demos/Frame";
import { Arrow, Box, Canvas, useStepper } from "@/components/demos/shared";
import { nextState101 } from "@/lib/demo-logic";

const GRAY = [0, 1, 3, 2];

function Toggles({ label, bits, names, onFlip }: { label: string; bits: number[]; names: string[]; onFlip: (i: number) => void }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {bits.map((b, i) => <button key={names[i]} type="button" aria-pressed={Boolean(b)} onClick={() => onFlip(i)}>{names[i]} = {b}</button>)}
    </div>
  );
}

export function KarnaughDemo() {
  const [cells, setCells] = useState<number[]>(() => Array.from({ length: 16 }, (_, m) => ([0, 1, 2, 3, 5, 7].includes(m) ? 1 : 0)));
  const ones = cells.flatMap((v, m) => (v ? [m] : []));
  return (
    <DemoBox title="Tableau de Karnaugh (AB en lignes, CD en colonnes, code de Gray)" note={<>F = Σm({ones.join(", ")}). Cliquer une case pour la basculer ; grouper les 1 adjacents par paquets de 1, 2, 4, 8 ou 16, bords compris.</>}>
      <div className="kmap">
      <table>
        <thead><tr><th>AB \ CD</th>{GRAY.map((c) => <th key={c}>{c.toString(2).padStart(2, "0")}</th>)}</tr></thead>
        <tbody>
          {GRAY.map((row) => (
            <tr key={row}>
              <th scope="row">{row.toString(2).padStart(2, "0")}</th>
              {GRAY.map((col) => {
                const m = row * 4 + col;
                return <td key={col}><button type="button" className={cells[m] ? "btn" : "btn btn-ghost"} aria-pressed={Boolean(cells[m])} aria-label={`minterme ${m}`} onClick={() => setCells(cells.map((v, i) => (i === m ? 1 - v : v)))}>{cells[m]}</button></td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </DemoBox>
  );
}

export function CompteurDemo() {
  const { step, controls } = useStepper(17, 600);
  const x = (t: number) => 60 + t * 34;
  return (
    <DemoBox title="Compteur synchrone modulo 8 : chronogramme" note={<>Après {step} front(s) d&apos;horloge : Q2 Q1 Q0 = {(step % 8).toString(2).padStart(3, "0")} ({step % 8}). Q0 bascule à chaque front, Q1 quand Q0 = 1, Q2 quand Q1 Q0 = 11.</>}>
      <Canvas height={180} label="Chronogramme de l'horloge et des sorties">
        {["H", "Q0", "Q1", "Q2"].map((name, row) => {
          const base = 40 + row * 40;
          let d = `M${x(0)},${base}`;
          for (let t = 0; t < Math.min(step, 16); t++) {
            if (row === 0) d += `V${base - 24}H${x(t + 0.5)}V${base}H${x(t + 1)}`;
            else {
              const bit = (((t + 1) % 8) >> (row - 1)) & 1;
              d += `V${base - 24 * bit}H${x(t + 1)}`;
            }
          }
          return (
            <g key={name}>
              <text x="14" y={base - 6} fontSize="13" fill="var(--ink)">{name}</text>
              <line x1={x(0)} x2={x(16)} y1={base} y2={base} stroke="var(--line)" />
              <path d={d} fill="none" stroke={`var(--c${(row % 3) + 1})`} strokeWidth="2.2" />
            </g>
          );
        })}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function Fsm101Demo() {
  const [bits, setBits] = useState<number[]>([]);
  let state = 0;
  const outputs = bits.map((b) => {
    const r = nextState101(state, b);
    state = r.state;
    return r.output;
  });
  const names = ["S0 : rien", "S1 : « 1 »", "S2 : « 10 »"];
  return (
    <DemoBox title="Détecteur de la séquence 101 (Mealy, avec chevauchement)" note={<>Entrées : {bits.join("") || "—"} · sorties : {outputs.join("") || "—"}. État courant : {names[state]}.</>}>
      <Canvas height={80} label={`État courant ${names[state]}`}>
        {names.map((n, i) => <Box key={n} x={50 + i * 200} y={20} w={140} h={42} text={n} tone={i === state ? "c2" : undefined} />)}
        <Arrow x1={192} y1={41} x2={246} y2={41} />
        <Arrow x1={392} y1={41} x2={446} y2={41} />
      </Canvas>
      <div className="ctls">
        <button type="button" className="btn" disabled={bits.length >= 24} onClick={() => setBits([...bits, 0])}>Entrer 0</button>
        <button type="button" className="btn" disabled={bits.length >= 24} onClick={() => setBits([...bits, 1])}>Entrer 1</button>
        <button type="button" className="btn btn-ghost" onClick={() => setBits([])}>Réinitialiser</button>
      </div>
    </DemoBox>
  );
}

export function AdditionneurDemo() {
  const [bits, setBits] = useState([1, 0, 1]);
  const [a, b, c] = bits;
  const s = a ^ b ^ c;
  const carry = (a & b) | (c & (a ^ b));
  return (
    <DemoBox title="Additionneur complet : le signal se propage de port en port" note={<>S = a ⊕ b ⊕ ci = {s} ; co = a·b + ci·(a ⊕ b) = {carry}. En VHDL, ces deux affectations sont concurrentes.</>}>
      <Toggles label="Entrées" names={["a", "b", "ci"]} bits={bits} onFlip={(i) => setBits(bits.map((v, k) => (k === i ? 1 - v : v)))} />
      <Canvas height={150} label={`Sorties S = ${s} et retenue ${carry}`}>
        <Box x={40} y={30} w={90} h={40} text={`a⊕b = ${a ^ b}`} tone="c1" />
        <Box x={260} y={30} w={90} h={40} text={`S = ${s}`} tone={s ? "c3" : undefined} />
        <Box x={40} y={95} w={90} h={40} text={`a·b = ${a & b}`} tone="c1" />
        <Box x={260} y={95} w={120} h={40} text={`ci·(a⊕b) = ${c & (a ^ b)}`} tone="c1" />
        <Box x={480} y={95} w={100} h={40} text={`co = ${carry}`} tone={carry ? "c3" : undefined} />
        <Arrow x1={132} y1={50} x2={256} y2={50} />
        <Arrow x1={132} y1={62} x2={256} y2={104} />
        <Arrow x1={132} y1={127} x2={150} y2={143} />
        <Arrow x1={382} y1={115} x2={476} y2={115} />
      </Canvas>
    </DemoBox>
  );
}

export function LutDemo() {
  const [table, setTable] = useState([0, 1, 1, 0]);
  const [input, setInput] = useState([0, 0]);
  const address = input[0] * 2 + input[1];
  return (
    <DemoBox title="Une LUT à 2 entrées : la fonction est le contenu de la mémoire" note={<>Entrées {input.join("")} → case {address} → sortie {table[address]}. Les FPGA programment ainsi n&apos;importe quelle fonction logique.</>}>
      <p className="ctl-label">Contenu programmé (cases 00, 01, 10, 11)</p>
      <Toggles label="Contenu" names={["00", "01", "10", "11"]} bits={table} onFlip={(i) => setTable(table.map((v, k) => (k === i ? 1 - v : v)))} />
      <p className="ctl-label">Entrées</p>
      <Toggles label="Entrées" names={["x", "y"]} bits={input} onFlip={(i) => setInput(input.map((v, k) => (k === i ? 1 - v : v)))} />
      <Canvas height={70} label={`Sortie ${table[address]}`}>
        {table.map((v, i) => <Box key={i} x={100 + i * 80} y={15} w={70} h={38} text={v} tone={i === address ? "c2" : undefined} />)}
        <Arrow x1={425} y1={34} x2={490} y2={34} />
        <Box x={495} y={15} w={90} h={38} text={`F = ${table[address]}`} tone="c3" />
      </Canvas>
    </DemoBox>
  );
}
