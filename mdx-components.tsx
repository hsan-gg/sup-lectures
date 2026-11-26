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
import { BoucleDemo, TriDemo, ParametreDemo, PileAppelsDemo, FiboDemo, EnregistrementDemo, FichierDemo } from "@/components/demos/algobase";
import { NormesDemo, ContratDemo, FondsDemo, ProcedureDemo, SocieteDemo, RetractationDemo } from "@/components/demos/droit";
import { SwotDemo, DecisionDemo, EcolesDemo, StructureDemo, SeuilDemo, CritereDemo } from "@/components/demos/management";
import { FriseDemo, EchantillonDemo, ModulationDemo, TrameDemo, ErlangDemo } from "@/components/demos/telecom";
import { CircuitDemo, PibDemo, IndiceDemo, TravailDemo } from "@/components/demos/macro";
import { MaillageDemo, CommutationDemo, EncapsulationDemo, CrcDemo, AlohaDemo, FenetreDemo, DebitsDemo } from "@/components/demos/reseaux";
import { RiemannLebesgueDemo, SuiteDemo, SautDemo, DiracDemo } from "@/components/demos/maths";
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
  RiemannLebesgueDemo, SuiteDemo, SautDemo, DiracDemo,
  MaillageDemo, CommutationDemo, EncapsulationDemo, CrcDemo, AlohaDemo, FenetreDemo, DebitsDemo,
  CircuitDemo, PibDemo, IndiceDemo, TravailDemo,
  FriseDemo, EchantillonDemo, ModulationDemo, TrameDemo, ErlangDemo,
  SwotDemo, DecisionDemo, EcolesDemo, StructureDemo, SeuilDemo, CritereDemo,
  NormesDemo, ContratDemo, FondsDemo, ProcedureDemo, SocieteDemo, RetractationDemo,
  BoucleDemo, TriDemo, ParametreDemo, PileAppelsDemo, FiboDemo, EnregistrementDemo, FichierDemo,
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
