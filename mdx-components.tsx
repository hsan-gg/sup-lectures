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
  Reponse,
  TableWrap,
  Thm,
} from "@/components/mdx/blocks";
import { Quiz } from "@/components/quiz/Quiz";
import { Flashcards } from "@/components/quiz/Flashcards";
import { SolTools } from "@/components/SolTools";
import { Maitrise } from "@/components/Maitrise";
import { ConvolutionDemo } from "@/components/demos/ConvolutionDemo";
import { AliasDemo } from "@/components/demos/AliasDemo";
import { LloydDemo } from "@/components/demos/LloydDemo";
import { AutocorrDemo } from "@/components/demos/AutocorrDemo";
import { FourierDemo } from "@/components/demos/FourierDemo";
import { DftDemo } from "@/components/demos/DftDemo";
import { QuantizerDemo } from "@/components/demos/QuantizerDemo";
import { ExamTimer } from "@/components/ExamTimer";

const components: MDXComponents = {
  Def,
  Thm,
  Piege,
  Note,
  Methode,
  PdfDoc,
  Reponse,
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
  ExamTimer,
};

export function useMDXComponents(inherited: MDXComponents = {}): MDXComponents {
  return { ...inherited, ...components };
}
