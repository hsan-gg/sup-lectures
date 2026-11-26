"use client";

import { DemoBox } from "@/components/demos/Frame";
import { Arrow, Box, Canvas, useStepper } from "@/components/demos/shared";
import { bubbleSteps, factorialStack, fiboCalls } from "@/lib/demo-logic";

export function BoucleDemo() {
  const n = 5;
  const { step, controls } = useStepper(n);
  const i = step + 1;
  const values = Array.from({ length: n }, (_, k) => Array.from({ length: k + 1 }, (_, j) => j + 1).reduce((a, b) => a * b, 1));
  return (
    <DemoBox title="Trace d'une boucle : factorielle de 5" note={<>Tour i = {i} : f ← f * {i}, donc f = {values[step]}.</>}>
      <Canvas height={110} label="Valeur de f après chaque tour de boucle">
        {values.map((v, k) => <Box key={k} x={40 + k * 115} y={30} w={95} h={44} text={k <= step ? v : "?"} tone={k === step ? "c1" : undefined} sub={`i = ${k + 1}`} />)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function TriDemo() {
  const steps = bubbleSteps([5, 2, 1, 10, 7, 3]);
  const { step, controls } = useStepper(steps.length, 700);
  const s = steps[step];
  const [a, b] = s.pair ?? [-1, -1];
  return (
    <DemoBox title="Tri à bulles pas à pas" note={s.pair ? <>Comparaison des cases {a + 1} et {b + 1} : {s.swapped ? "échange" : "déjà dans l'ordre"}.</> : <>Tableau de départ.</>}>
      <Canvas height={190} label="Diagramme en barres du tableau en cours de tri">
        {s.values.map((v, i) => (
          <g key={i}>
            <rect x={80 + i * 85} y={160 - v * 14} width={60} height={v * 14} fill={i === a || i === b ? "var(--c2)" : "var(--c1)"} />
            <text x={110 + i * 85} y={180} textAnchor="middle" fill="currentColor">{v}</text>
          </g>
        ))}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const PASSING = [
  { a: null, x: 5, y: 5, note: "Avant les appels : x = 5 et y = 5." },
  { a: 5, x: 5, y: 5, note: "P1(x), par valeur : a reçoit une copie de x." },
  { a: 10, x: 5, y: 5, note: "a ← 2 * a ne modifie que la copie : x reste 5." },
  { a: 5, x: 5, y: 5, note: "P2(var y), par adresse : a désigne y lui-même." },
  { a: 10, x: 5, y: 10, note: "a ← 2 * a modifie y." },
];

export function ParametreDemo() {
  const { step, controls } = useStepper(PASSING.length);
  const s = PASSING[step];
  return (
    <DemoBox title="Passage par valeur ou par adresse" note={s.note}>
      <Canvas height={130} label="Variables x, y et paramètre a pendant les appels">
        <Box x={90} y={14} w={100} h={40} text={s.x} sub="x (P1)" />
        <Box x={90} y={76} w={100} h={40} text={s.y} tone={step === 4 ? "c1" : undefined} sub="y (P2)" />
        <Box x={430} y={44} w={100} h={40} text={s.a ?? "—"} tone="c2" sub="a" />
        {step >= 3 ? <Arrow x1={426} y1={70} x2={196} y2={96} /> : null}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function PileAppelsDemo() {
  const n = 5;
  const steps = factorialStack(n);
  const { step, controls } = useStepper(steps.length);
  const s = steps[step];
  return (
    <DemoBox title="Pile d'exécution de Fact(5)" note={s.result === null ? <>Empilement : Fact({s.stack.at(-1)}) est appelé.</> : <>Dépilement : l&apos;appel terminé retourne {s.result}.</>}>
      <Canvas height={230} label="Cadres empilés, le dernier appel en haut">
        {s.stack.map((k, i) => <Box key={k} x={240} y={192 - i * 36} w={160} h={30} text={`Fact(${k})`} tone={i === s.stack.length - 1 ? "c1" : undefined} />)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function FiboDemo() {
  const { step, controls } = useStepper(10);
  const shown = Array.from({ length: step + 1 }, (_, i) => i + 1);
  return (
    <DemoBox title="Coût de Fibonacci récursif" note={<>Fibo({step + 1}) effectue {fiboCalls(step + 1)} appel(s).</>}>
      <Canvas height={190} label="Nombre d'appels selon n">
        {shown.map((n) => {
          const h = fiboCalls(n) * 1.3;
          return (
            <g key={n}>
              <rect x={20 + (n - 1) * 62} y={165 - h} width={44} height={h} fill="var(--c1)" />
              <text x={42 + (n - 1) * 62} y={158 - h} textAnchor="middle" fill="currentColor">{fiboCalls(n)}</text>
              <text x={42 + (n - 1) * 62} y={183} textAnchor="middle" fill="currentColor">{n}</text>
            </g>
          );
        })}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function EnregistrementDemo() {
  const students = [{ nom: "Ali", moyenne: 12 }, { nom: "Sana", moyenne: 17 }, { nom: "Omar", moyenne: 10 }];
  const { step, controls } = useStepper(students.length + 1);
  const sum = students.slice(0, step).reduce((s, e) => s + e.moyenne, 0);
  return (
    <DemoBox title="Parcourir un tableau d'enregistrements" note={step ? <>s = {sum} après {step} élève(s){step === students.length ? <> : moyenne générale {sum / step}.</> : "."}</> : <>s ← 0 avant la boucle.</>}>
      <Canvas height={110} label="Trois enregistrements et la somme des moyennes">
        {students.map((e, i) => <Box key={e.nom} x={40 + i * 200} y={30} w={170} h={44} text={`${e.nom} | ${e.moyenne}`} tone={i === step - 1 ? "c1" : undefined} sub={`T[${i + 1}]`} />)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function FichierDemo() {
  const blocks = [12, 17, 10, 14];
  const { step, controls } = useStepper(blocks.length + 1);
  const end = step === blocks.length;
  return (
    <DemoBox title="Lecture séquentielle d'un fichier typé" note={end ? <>Tête après le dernier bloc : fin_de_fichier est vrai.</> : <>Tête sur le bloc {step} : lire(F, x) donne {blocks[step]} puis avance.</>}>
      <Canvas height={110} label="Blocs du fichier et tête de lecture">
        {[...blocks, "FDF"].map((b, i) => <Box key={i} x={40 + i * 118} y={36} w={100} h={40} text={b} tone={i === step ? "c1" : undefined} sub={i < blocks.length ? `bloc ${i}` : "fin"} />)}
        <Arrow x1={90 + step * 118} y1={6} x2={90 + step * 118} y2={32} />
      </Canvas>
      {controls}
    </DemoBox>
  );
}
