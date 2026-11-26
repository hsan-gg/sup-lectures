"use client";

import { useState } from "react";
import { DemoBox, Frame, Legend, Slider, fmt, fnPath } from "@/components/demos/Frame";
import { Box, Canvas, Choice, useStepper } from "@/components/demos/shared";

/** Boîtes mises en avant une à une, avec leur explication. */
export function Steps({ title, items }: { title: string; items: [string, string][] }) {
  const { step, controls } = useStepper(items.length);
  const w = 630 / items.length;
  return (
    <DemoBox title={title} note={<>{items[step][0]} : {items[step][1]}</>}>
      <Canvas height={70} label={title}>
        {items.map(([name], i) => <Box key={name} x={5 + i * w} y={14} w={w - 6} h={40} text={name} tone={i === step ? "c1" : undefined} />)}
      </Canvas>
      {controls}
    </DemoBox>
  );
}

export function SwotDemo() {
  return <Steps title="Les quatre cases du SWOT" items={[["Forces", "interne et favorable."], ["Faiblesses", "interne et défavorable."], ["Opportunités", "externe et favorable (souvent issu de PESTEL)."], ["Menaces", "externe et défavorable."]]} />;
}

export function DecisionDemo() {
  return <Steps title="Le processus de décision" items={[["Problème", "l'identifier."], ["Options", "recenser les solutions."], ["Analyse", "étudier chacune."], ["Choix", "décider."], ["Action", "mettre en œuvre."], ["Retour", "évaluer le résultat."]]} />;
}

export function EcolesDemo() {
  return <Steps title="Les courants de la pensée en gestion" items={[["Taylor", "organiser scientifiquement le travail."], ["Fayol", "administrer selon des principes."], ["Mayo", "tenir compte des relations humaines."], ["Système", "relier l'entreprise à son environnement."]]} />;
}

const SHAPES = {
  "Hiérarchique": ["Direction", ["Chef A", "Chef B"], "Chaque salarié a un seul chef."],
  "Fonctionnelle": ["Direction", ["Production", "Marketing", "Finance"], "Un salarié reçoit des ordres de plusieurs spécialistes."],
  "Divisionnelle": ["Direction", ["Produit A", "Produit B", "Produit C"], "Chaque division est presque autonome."],
  "Matricielle": ["Direction", ["Métiers", "Projets"], "Deux autorités se croisent."],
} as const;

export function StructureDemo() {
  const names = Object.keys(SHAPES) as (keyof typeof SHAPES)[];
  const [name, setName] = useState<keyof typeof SHAPES>("Hiérarchique");
  const [top, units, note] = SHAPES[name];
  const w = 600 / units.length;
  return (
    <DemoBox title="Comparer les organigrammes" note={note}>
      <Choice label="Structure" options={names} value={name} onChange={setName} />
      <Canvas height={130} label={`Structure ${name}`}>
        <Box x={250} y={8} w={140} h={36} text={top} tone="c1" />
        {units.map((u, i) => (
          <g key={u}>
            <line x1={320} y1={44} x2={20 + i * w + w / 2} y2={80} stroke="var(--c2)" />
            <Box x={26 + i * w} y={80} w={w - 12} h={36} text={u} />
          </g>
        ))}
      </Canvas>
    </DemoBox>
  );
}

export function SeuilDemo() {
  const [fixed, setFixed] = useState(6000);
  const [price, setPrice] = useState(50);
  const unit = 30;
  const point = fixed / (price - unit);
  return (
    <DemoBox title="Seuil de rentabilité (coût variable unitaire : 30)" note={<>Q* = {fixed} / ({price} − {unit}) = {fmt(point, 0)} unités ; CA* = {fmt(point * price, 0)}.</>}>
      <Frame height={210} x={[0, 800]} y={[0, 48000]} xTicks={[0, 200, 400, 600, 800]} yTicks={[0, 20000, 40000]} xLabel="Q" label="Chiffre d'affaires et coût total">
        {(sx, sy) => (
          <>
            <path className="ln s1" d={fnPath((q) => price * q, 0, 800, sx, sy)} />
            <path className="ln s2" d={fnPath((q) => fixed + unit * q, 0, 800, sx, sy)} />
            {point <= 800 ? <circle className="dot s3" cx={sx(point)} cy={sy(point * price)} r={5} /> : null}
          </>
        )}
      </Frame>
      <Legend items={[{ cls: "s1", label: "chiffre d'affaires" }, { cls: "s2", label: "coût total" }]} />
      <div className="ctls">
        <Slider label="Coûts fixes" value={fixed} min={1000} max={12000} step={500} onChange={setFixed} display={String(fixed)} />
        <Slider label="Prix" value={price} min={40} max={60} step={1} onChange={setPrice} display={String(price)} />
      </div>
    </DemoBox>
  );
}

export function CritereDemo() {
  const [alpha, setAlpha] = useState(0.5);
  const h1 = 40 + 25 * alpha;
  const h2 = 20 + 70 * alpha;
  return (
    <DemoBox title="Critère de Hurwicz : E1 (65 ; 40) contre E2 (90 ; 20)" note={<>α = {fmt(alpha)} : H1 = {fmt(h1)}, H2 = {fmt(h2)} ; choisir {h1 >= h2 ? "E1" : "E2"}.</>}>
      <Frame height={190} x={[0, 1]} y={[0, 100]} xTicks={[0, 0.5, 1]} yTicks={[0, 50, 100]} xLabel="α" label="Valeur de Hurwicz selon l'optimisme">
        {(sx, sy) => (
          <>
            <path className="ln s1" d={fnPath((a) => 40 + 25 * a, 0, 1, sx, sy)} />
            <path className="ln s2" d={fnPath((a) => 20 + 70 * a, 0, 1, sx, sy)} />
            <circle className="dot s3" cx={sx(alpha)} cy={sy(Math.max(h1, h2))} r={5} />
          </>
        )}
      </Frame>
      <Legend items={[{ cls: "s1", label: "E1" }, { cls: "s2", label: "E2" }]} />
      <div className="ctls"><Slider label="Optimisme α" value={alpha} min={0} max={1} step={0.05} onChange={setAlpha} /></div>
    </DemoBox>
  );
}
