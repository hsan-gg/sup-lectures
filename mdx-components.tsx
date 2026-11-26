import type { MDXComponents } from "mdx/types";
import {
  Card,
  Cards,
  Corrige,
  Def,
  Enonce,
  Exercice,
  Figure,
  Indice,
  Indices,
  Lacune,
  Methode,
  Note,
  PdfDoc,
  Piege,
  Ressource,
  Ressources,
  Reponse,
  TableWrap,
  Thm,
} from "@/components/mdx/blocks";
import { Quiz } from "@/components/quiz/Quiz";
import { Flashcards } from "@/components/quiz/Flashcards";
import { Frequence } from "@/components/Frequence";
import { GaussBell } from "@/components/figures/Gauss";
import { EthFrame, IcmpHeader, Ipv4Header } from "@/components/figures/Fields";
import { SolTools } from "@/components/SolTools";
import { Maitrise } from "@/components/Maitrise";
import { ConvolutionDemo } from "@/components/demos/ConvolutionDemo";
import { AliasDemo } from "@/components/demos/AliasDemo";
import { LloydDemo } from "@/components/demos/LloydDemo";
import { AutocorrDemo } from "@/components/demos/AutocorrDemo";
import { FourierDemo } from "@/components/demos/FourierDemo";
import { DftDemo } from "@/components/demos/DftDemo";
import { QuantizerDemo } from "@/components/demos/QuantizerDemo";
import { BitsDemo, TableauDemo, PointeurDemo, StructDemo, ListeDemo, PileFileDemo, ArbreDemo, DijkstraDemo } from "@/components/demos/structures";
import { CycleDemo, EtatsDemo, OrdonnancementDemo, PaginationDemo, SousReseauDemo } from "@/components/demos/systemes";
import { DiagrammeDemo, ReseauDemo, LiaisonDemo } from "@/components/demos/ondes";
import { ConvergenceDemo, TrajectoireDemo, PoissonDemo, MarkovDemo } from "@/components/demos/aleatoire";
import { KarnaughDemo, CompteurDemo, Fsm101Demo, AdditionneurDemo, LutDemo } from "@/components/demos/logique";

const components: MDXComponents = {
  BitsDemo,
  TableauDemo,
  PointeurDemo,
  StructDemo,
  ListeDemo,
  PileFileDemo,
  ArbreDemo,
  DijkstraDemo,
  CycleDemo,
  EtatsDemo,
  OrdonnancementDemo,
  PaginationDemo,
  SousReseauDemo,
  DiagrammeDemo,
  ReseauDemo,
  LiaisonDemo,
  ConvergenceDemo,
  TrajectoireDemo,
  PoissonDemo,
  MarkovDemo,
  KarnaughDemo,
  CompteurDemo,
  Fsm101Demo,
  AdditionneurDemo,
  LutDemo,
  Def,
  Thm,
  Piege,
  Note,
  Methode,
  PdfDoc,
  Reponse,
  Ressource,
  Ressources,
  Frequence,
  GaussBell,
  EthFrame,
  Ipv4Header,
  IcmpHeader,
  Lacune,
  Enonce,
  Exercice,
  Corrige,
  Indices,
  Indice,
  Figure,
  Cards,
  Card,
  TableWrap,
  Quiz,
  Flashcards,
  SolTools,
  Maitrise,
  ConvolutionDemo,
  AliasDemo,
  LloydDemo,
  AutocorrDemo,
  FourierDemo,
  DftDemo,
  QuantizerDemo,
};

export function useMDXComponents(inherited: MDXComponents = {}): MDXComponents {
  return { ...inherited, ...components };
}
