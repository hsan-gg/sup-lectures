"use client";

import { useState } from "react";
import { DemoBox, Slider } from "@/components/demos/Frame";
import { Box, Canvas, Choice } from "@/components/demos/shared";
import { Steps } from "@/components/demos/management";
import { classerInfraction } from "@/lib/demo-logic";

export function NormesDemo() {
  return <Steps title="La hiérarchie des normes, du sommet à la base" items={[["Constitution", "norme suprême."], ["Conventions", "internationales ratifiées, au-dessus des lois."], ["Lois", "référendaires, organiques, ordinaires."], ["Décrets-lois", "pris par le chef de l'exécutif."], ["Décrets", "pris par l'exécutif."], ["Arrêtés", "mesures d'application."]]} />;
}

export function ContratDemo() {
  return <Steps title="Vérifier la validité d'un contrat de société" items={[["Consentement", "libre et éclairé : sans erreur, dol, lésion ni violence."], ["Capacité", "commerciale pour les associés de SNC et les commandités."], ["Objet", "une activité licite."], ["Cause", "la raison concrète de l'association, licite."], ["Apports", "en numéraire, en nature ou en industrie."], ["Bénéfices", "partage des bénéfices et contribution aux pertes."], ["Affectio societatis", "la volonté de collaborer à égalité."]]} />;
}

export function FondsDemo() {
  return <Steps title="Ce que contient un fonds de commerce" items={[["Clientèle", "élément obligatoire, avec l'achalandage."], ["Enseigne", "et nom commercial."], ["Bail", "le droit au bail, pas l'immeuble."], ["Matériel", "outillage et marchandises."], ["Droits", "brevets, marques, dessins, droits d'auteur."]]} />;
}

const FORMS = {
  EI: ["1 personne physique", "tout son patrimoine"],
  SNC: ["2 associés ou plus", "illimitée et solidaire"],
  SCS: ["2 commandités + 2 commanditaires au moins", "commandités : illimitée ; commanditaires : apports"],
  SA: ["7 actionnaires ou plus", "limitée aux apports"],
  SCA: ["commandités + commanditaires actionnaires", "commandités : illimitée ; commanditaires : apports"],
  SARL: ["2 à 50 associés", "limitée aux apports"],
  SUARL: ["1 associé", "limitée aux apports"],
} as const;

export function SocieteDemo() {
  const names = Object.keys(FORMS) as (keyof typeof FORMS)[];
  const [name, setName] = useState<keyof typeof FORMS>("SARL");
  return (
    <DemoBox title="Comparer les formes de société" note={<>{name} : {FORMS[name][0]} ; responsabilité {FORMS[name][1]}.</>}>
      <Choice label="Forme" options={names} value={name} onChange={setName} />
      <Canvas height={80} label="Associés et responsabilité">
        <Box x={10} y={20} w={300} h={40} text={FORMS[name][0]} tone="c1" />
        <Box x={330} y={20} w={300} h={40} text={FORMS[name][1]} tone="c2" />
      </Canvas>
    </DemoBox>
  );
}

const DUREES = [1, 7, 15, 16, 90, 365, 3 * 365, 5 * 365, 5 * 365 + 1, 10 * 365, 20 * 365];

function duree(j: number) {
  if (j < 365) return `${j} jour${j > 1 ? "s" : ""}`;
  const ans = Math.floor(j / 365);
  return j % 365 ? `${ans} ans et ${j % 365} jour` : `${ans} an${ans > 1 ? "s" : ""}`;
}

export function InfractionDemo() {
  const [i, setI] = useState(4);
  const j = DUREES[i];
  const c = classerInfraction(j);
  return (
    <DemoBox title="Classer une infraction selon la peine d'emprisonnement" note={<>Peine de {duree(j)} : <b>{c}</b>.</>}>
      <Canvas height={70} label="Contravention, délit, crime">
        <Box x={10} y={15} w={190} h={40} text="contravention : 1 à 15 jours" tone={c === "contravention" ? "c1" : undefined} />
        <Box x={215} y={15} w={210} h={40} text="délit : 16 jours à 5 ans" tone={c === "délit" ? "c1" : undefined} />
        <Box x={440} y={15} w={190} h={40} text="crime : plus de 5 ans" tone={c === "crime" ? "c1" : undefined} />
      </Canvas>
      <div className="ctls"><Slider label="Peine" value={i} min={0} max={DUREES.length - 1} step={1} onChange={setI} display={duree(j)} /></div>
    </DemoBox>
  );
}
