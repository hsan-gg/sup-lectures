"use client";

import { useState } from "react";
import { DemoBox } from "@/components/demos/Frame";
import { Arrow, Box, Canvas, Choice, useStepper } from "@/components/demos/shared";
import { TREE, dijkstra, traverse, type Edge, type Order } from "@/lib/demo-logic";

const BITS_OPS = ["a & b", "a | b", "a ^ b", "a << 1", "a >> 1"] as const;

export function BitsDemo() {
  const [a, setA] = useState(5);
  const [b, setB] = useState(9);
  const [op, setOp] = useState<(typeof BITS_OPS)[number]>("a ^ b");
  const r = { "a & b": a & b, "a | b": a | b, "a ^ b": a ^ b, "a << 1": (a << 1) & 255, "a >> 1": a >> 1 }[op];
  const rows: [string, number][] = [["a", a], ["b", b], [op, r]];
  return (
    <DemoBox title="Opérateurs bit à bit (8 bits)" note={<>Cliquer sur un bit de a ou b pour l&apos;inverser. {op} = {r}.</>}>
      {rows.map(([name, value], i) => (
        <div className="ctls" key={name}>
          <code style={{ minWidth: "5.5em" }}>{name}</code>
          <div className="seg" role="group" aria-label={`bits de ${name}`}>
            {Array.from({ length: 8 }, (_, k) => 7 - k).map((k) => (
              <button key={k} type="button" disabled={i === 2} aria-pressed={Boolean((value >> k) & 1)} onClick={() => (i ? setB : setA)(value ^ (1 << k))}>{(value >> k) & 1}</button>
            ))}
          </div>
          <output className="ctl-out">{value}</output>
        </div>
      ))}
      <Choice label="Opération" options={BITS_OPS} value={op} onChange={setOp} />
    </DemoBox>
  );
}

export function TableauDemo() {
  const word = "SUPCOM";
  const { step, controls } = useStepper(word.length + 1);
  return (
    <DemoBox title="Parcourir une chaîne : s[i] et *(s + i)" note={step < word.length ? <>i = {step} : s[{step}] = &apos;{word[step]}&apos; (adresse s + {step}).</> : <>i = {step} : le caractère &apos;\0&apos; termine la boucle ; strlen vaut {word.length}.</>}>
      <Canvas height={110} label="Tableau de caractères avec l'indice courant">
        {[...word, "\\0"].map((c, i) => <Box key={i} x={40 + i * 80} y={30} w={72} h={44} text={c} tone={i === step ? "c1" : undefined} sub={`s[${i}]`} />)}
        <Arrow x1={76 + step * 80} y1={4} x2={76 + step * 80} y2={28} />
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const POINTER_STEPS = [
  { code: "int x = 3, y = 8;", x: 3, y: 8, p: "", note: "Deux variables, chacune à son adresse." },
  { code: "int *p = &x;", x: 3, y: 8, p: "x", note: "p contient l'adresse de x : il « pointe » sur x." },
  { code: "*p = 5;", x: 5, y: 8, p: "x", note: "*p désigne x : x change." },
  { code: "p = &y;", x: 5, y: 8, p: "y", note: "On change l'adresse contenue dans p ; x et y ne bougent pas." },
  { code: "*p = *p + 1;", x: 5, y: 9, p: "y", note: "Lecture puis écriture à travers p : y vaut 9." },
  { code: "p = NULL;", x: 5, y: 9, p: "NULL", note: "p ne désigne plus rien : *p serait une erreur." },
];

const POINTER_ALGO = ["x ← 3 ; y ← 8", "p ← @x", "p^ ← 5", "p ← @y", "p^ ← p^ + 1", "p ← Nil"];

export function PointeurDemo({ algo = false }: { algo?: boolean }) {
  const { step, controls } = useStepper(POINTER_STEPS.length);
  const s = POINTER_STEPS[step];
  const nil = algo ? "Nil" : "NULL";
  return (
    <DemoBox title="Pointeurs pas à pas" note={<><code>{algo ? POINTER_ALGO[step] : s.code}</code> — {algo ? s.note.replaceAll("*p", "p^") : s.note}</>}>
      <Canvas height={150} label="Mémoire : variables x, y et pointeur p">
        <Box x={80} y={50} w={110} h={44} text={s.p === "NULL" ? nil : s.p ? `&${s.p}` : "—"} tone="c2" sub="p (0x30)" />
        <Box x={380} y={14} w={110} h={40} text={s.x} tone={s.p === "x" ? "c1" : undefined} sub="x (0x10)" />
        <Box x={380} y={90} w={110} h={40} text={s.y} tone={s.p === "y" ? "c1" : undefined} sub="y (0x20)" />
        {s.p === "x" || s.p === "y" ? <Arrow x1={192} y1={72} x2={376} y2={s.p === "x" ? 34 : 110} /> : null}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function StructDemo() {
  const fields = [
    { name: "char sexe", size: 1, pad: 3 },
    { name: "int num", size: 4, pad: 0 },
    { name: "char initiale", size: 1, pad: 7 },
    { name: "double moyenne", size: 8, pad: 0 },
  ];
  const { step, controls } = useStepper(fields.length + 1);
  const shown = fields.slice(0, step);
  const used = shown.reduce((n, f) => n + f.size + f.pad, 0);
  let offset = 0;
  return (
    <DemoBox title="Une structure en mémoire (alignement usuel sur machine 64 bits)" note={<>Après {step} champ(s) : {used} octets, dont {shown.reduce((n, f) => n + f.pad, 0)} de remplissage. L&apos;ordre des champs change sizeof.</>}>
      <Canvas height={90} label="Disposition des champs d'une structure, un octet par case">
        {shown.flatMap((f, i) => {
          const start = offset;
          offset += f.size + f.pad;
          return Array.from({ length: f.size + f.pad }, (_, k) => (
            <rect key={`${i}-${k}`} x={20 + (start + k) * 25} y={20} width="23" height="34" rx="3" fill={k < f.size ? `var(--c${(i % 3) + 1})` : "var(--line)"} fillOpacity={k < f.size ? 0.5 : 0.6} />
          )).concat(<text key={`t${i}`} x={20 + start * 25} y={i % 2 ? 80 : 68} fontSize="11" fill="var(--ink)">{f.name}</text>);
        })}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const LIST_STEPS = [
  { op: "liste vide : la tête ne désigne rien", cells: [] as number[], hot: -1 },
  { op: "insertion en tête de 20", cells: [20], hot: 0 },
  { op: "insertion en tête de 10", cells: [10, 20], hot: 0 },
  { op: "insertion en queue de 40 (parcours jusqu'au dernier)", cells: [10, 20, 40], hot: 2 },
  { op: "insertion de 30 entre 20 et 40 : d'abord le lien de la nouvelle cellule, puis celui de la précédente", cells: [10, 20, 30, 40], hot: 2 },
  { op: "suppression de 20 : relier 10 à 30, puis libérer la cellule", cells: [10, 30, 40], hot: 0 },
  { op: "suppression en tête : la tête passe au suivant, puis on libère l'ancienne", cells: [30, 40], hot: 0 },
];

export function ListeDemo({ double = false, algo = false }: { double?: boolean; algo?: boolean }) {
  const { step, controls } = useStepper(LIST_STEPS.length, 1400);
  const s = LIST_STEPS[step];
  return (
    <DemoBox title={double ? "Liste doublement chaînée" : "Liste simplement chaînée"} note={s.op}>
      <Canvas height={90} label={`Liste contenant ${s.cells.join(", ") || "aucun élément"}`}>
        <text x="14" y="45" fontSize="14" fill="var(--ink)">L</text>
        <Arrow x1={28} y1={40} x2={58} y2={40} />
        {s.cells.map((v, i) => (
          <g key={v}>
            <Box x={60 + i * 120} y={20} w={80} h={40} text={v} tone={i === s.hot ? "c2" : "c1"} />
            <Arrow x1={140 + i * 120} y1={double ? 32 : 40} x2={178 + i * 120} y2={double ? 32 : 40} />
            {double && i < s.cells.length - 1 ? <Arrow x1={178 + i * 120} y1={50} x2={142 + i * 120} y2={50} tone="c3" /> : null}
          </g>
        ))}
        <text x={62 + s.cells.length * 120} y="45" fontSize="13" fill="var(--muted)">{algo ? "Nil" : "NULL"}</text>
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const QUEUE_OPS = ["+A", "+B", "+C", "−", "+D", "−", "−"];

export function PileFileDemo() {
  const [mode, setMode] = useState<"Pile" | "File">("Pile");
  const { step, controls, reset } = useStepper(QUEUE_OPS.length + 1);
  let items: string[] = [];
  const out: string[] = [];
  for (const op of QUEUE_OPS.slice(0, step)) {
    if (op.startsWith("+")) items = [...items, op[1]];
    else {
      out.push(mode === "Pile" ? items[items.length - 1] : items[0]);
      items = mode === "Pile" ? items.slice(0, -1) : items.slice(1);
    }
  }
  const op = QUEUE_OPS[step - 1];
  return (
    <DemoBox title="Pile (LIFO) et file (FIFO) sur la même suite d'opérations" note={<>{op ? (op === "−" ? (mode === "Pile" ? "dépiler" : "défiler") : `${mode === "Pile" ? "empiler" : "enfiler"} ${op[1]}`) : "vide"}. Sorties : {out.join(", ") || "aucune"}.</>}>
      <Choice label="Structure" options={["Pile", "File"] as const} value={mode} onChange={(m) => { setMode(m); reset(); }} />
      <Canvas height={90} label={`${mode} contenant ${items.join(", ") || "rien"}`}>
        {items.map((v, i) => <Box key={v} x={100 + i * 80} y={20} w={70} h={40} text={v} tone="c1" sub={mode === "Pile" ? (i === items.length - 1 ? "sommet" : undefined) : i === 0 ? "tête" : i === items.length - 1 ? "queue" : undefined} />)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const ORDERS = ["préfixe", "infixe", "postfixe", "largeur"] as const;
const NODE_XY = [[320, 28], [170, 90], [470, 90], [95, 152], [245, 152], [395, 152], [545, 152]];

export function ArbreDemo() {
  const [order, setOrder] = useState<Order>("préfixe");
  const visit = traverse(order);
  const { step, controls, reset } = useStepper(visit.length);
  const seen = visit.slice(0, step + 1);
  return (
    <DemoBox title="Parcours d'un arbre binaire de recherche" note={<>Parcours {order} : {seen.join(", ")}</>}>
      <Choice label="Parcours" options={ORDERS} value={order} onChange={(o) => { setOrder(o); reset(); }} />
      <Canvas height={180} label={`Arbre binaire ; nœud courant ${visit[step]}`}>
        {NODE_XY.slice(1).map(([x, y], i) => <line key={i} x1={x} y1={y} x2={NODE_XY[Math.floor(i / 2)][0]} y2={NODE_XY[Math.floor(i / 2)][1]} stroke="var(--line)" strokeWidth="2" />)}
        {NODE_XY.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="21" fill="var(--paper)" />
            <circle cx={x} cy={y} r="21" fill={TREE[i] === visit[step] ? "var(--c2)" : seen.includes(TREE[i]) ? "var(--c1)" : "var(--paper)"} fillOpacity="0.35" stroke="var(--c1)" />
            <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fill="var(--ink)">{TREE[i]}</text>
          </g>
        ))}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

const NODES = "ABCDEFG".split("");
const EDGES: Edge[] = [["A", "B", 1], ["A", "C", 2], ["B", "D", 2], ["B", "F", 3], ["C", "D", 3], ["C", "E", 4], ["D", "F", 3], ["D", "G", 3], ["D", "E", 2], ["E", "G", 5], ["F", "G", 4]];
const POS: Record<string, [number, number]> = { A: [60, 110], B: [200, 35], C: [200, 190], D: [330, 110], E: [470, 190], F: [470, 35], G: [590, 110] };

export function DijkstraDemo() {
  const steps = dijkstra(NODES, EDGES, "A");
  const { step, controls } = useStepper(steps.length, 1300);
  const s = steps[step];
  return (
    <DemoBox title="Dijkstra depuis A (graphe du TD 10, exercice 3)" note={s.current ? <>On fixe {s.current} (distance {s.dist[s.current]}) puis on met à jour ses voisins.</> : "Au départ : distance 0 pour A, infinie ailleurs."}>
      <Canvas height={230} label={`Graphe ; sommets fixés : ${s.done.join(", ") || "aucun"}`}>
        {EDGES.map(([a, b, w]) => {
          const tree = s.parent[a] === b || s.parent[b] === a;
          return (
            <g key={a + b}>
              <line x1={POS[a][0]} y1={POS[a][1]} x2={POS[b][0]} y2={POS[b][1]} stroke={tree ? "var(--c1)" : "var(--line)"} strokeWidth={tree ? 3.5 : 1.5} />
              <text x={(POS[a][0] + POS[b][0]) / 2 + 6} y={(POS[a][1] + POS[b][1]) / 2 - 4} fontSize="13" fill="var(--ink)">{w}</text>
            </g>
          );
        })}
        {NODES.map((n) => (
          <g key={n}>
            <circle cx={POS[n][0]} cy={POS[n][1]} r="19" fill="var(--paper)" />
            <circle cx={POS[n][0]} cy={POS[n][1]} r="19" fill={s.current === n ? "var(--c2)" : s.done.includes(n) ? "var(--c3)" : "var(--paper)"} fillOpacity="0.4" stroke="var(--c1)" />
            <text x={POS[n][0]} y={POS[n][1] + 5} textAnchor="middle" fontSize="14" fill="var(--ink)">{n}</text>
            <text x={POS[n][0]} y={POS[n][1] + 34} textAnchor="middle" fontSize="12" fill="var(--muted)">{Number.isFinite(s.dist[n]) ? s.dist[n] : "∞"}</text>
          </g>
        ))}
      </Canvas>
      {controls}
    </DemoBox>
  );
}
