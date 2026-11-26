"use client";

import { useState } from "react";
import { DemoBox, Slider } from "@/components/demos/Frame";
import { Box, Canvas, Choice } from "@/components/demos/shared";
import { Steps } from "@/components/demos/management";

export function NormesDemo() {
  return <Steps title="La hiérarchie des normes, du sommet à la base" items={[["Constitution", "norme suprême."], ["Traités", "ratifiés, au-dessus des lois."], ["Lois org.", "lois organiques."], ["Lois", "et décrets-lois."], ["Décrets", "pris par l'exécutif."], ["Arrêtés", "mesures d'application."]]} />;
}

export function ContratDemo() {
  return <Steps title="Vérifier la validité d'un contrat" items={[["Capacité", "les parties peuvent-elles s'obliger ?"], ["Volonté", "accord sur l'essentiel, sans erreur, dol ni violence ?"], ["Objet", "dans le commerce, déterminé, possible ?"], ["Cause", "existante et licite ?"]]} />;
}

export function FondsDemo() {
  return <Steps title="Ce que contient un fonds de commerce" items={[["Clientèle", "élément obligatoire, avec l'achalandage."], ["Enseigne", "et nom commercial."], ["Bail", "le droit au bail, pas l'immeuble."], ["Matériel", "outillage et marchandises."], ["Droits", "brevets, marques, dessins, droits d'auteur."]]} />;
}

export function ProcedureDemo() {
  return <Steps title="Du premier signal à la faillite" items={[["Alerte", "notification des signes précurseurs."], ["Amiable", "accord avec les créanciers, sans cessation de paiement."], ["Judiciaire", "cessation de paiement et période d'observation."], ["Faillite", "quand le redressement est impossible."]]} />;
}

const FORMS = {
  SNC: ["2 associés ou plus", "illimitée et solidaire"],
  SUARL: ["1 associé", "limitée aux apports"],
  SARL: ["2 à 50 associés", "limitée aux apports"],
  SA: ["7 actionnaires ou plus", "limitée aux apports"],
} as const;

export function SocieteDemo() {
  const names = Object.keys(FORMS) as (keyof typeof FORMS)[];
  const [name, setName] = useState<keyof typeof FORMS>("SARL");
  return (
    <DemoBox title="Comparer les formes de société" note={<>{name} : {FORMS[name][0]} ; responsabilité {FORMS[name][1]}.</>}>
      <Choice label="Forme" options={names} value={name} onChange={setName} />
      <Canvas height={80} label="Associés et responsabilité">
        <Box x={40} y={20} w={260} h={40} text={FORMS[name][0]} tone="c1" />
        <Box x={340} y={20} w={260} h={40} text={FORMS[name][1]} tone="c2" />
      </Canvas>
    </DemoBox>
  );
}

export function RetractationDemo() {
  const [day, setDay] = useState(5);
  return (
    <DemoBox title="Délai de rétractation : 10 jours ouvrables" note={<>Jour ouvrable n° {day} après le point de départ : {day <= 10 ? "rétractation encore possible (hors exceptions)." : "délai expiré."}</>}>
      <Canvas height={70} label="Jours ouvrables écoulés">
        {Array.from({ length: 15 }, (_, i) => <Box key={i} x={5 + i * 42} y={14} w={38} h={38} text={i + 1} tone={i + 1 === day ? "c1" : i < 10 ? "c3" : undefined} />)}
      </Canvas>
      <div className="ctls"><Slider label="Jour" value={day} min={1} max={15} step={1} onChange={setDay} display={String(day)} /></div>
    </DemoBox>
  );
}
