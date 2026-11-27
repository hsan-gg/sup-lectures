import createMDX from "@next/mdx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import { all } from "lowlight";
import { ciscoIos } from "./lib/highlight-ios.mjs";

// seulement les langages présents dans les pages : charger tous les langages sature la mémoire de build
const languages = { c: all.c, vhdl: all.vhdl, tcl: all.tcl, plaintext: all.plaintext, ciscoIos };

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Site 100 % statique : `next build` produit le dossier `out/`.
  output: "export",
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  images: { unoptimized: true },
  // plusieurs centaines de pages MDX : la machine de build (8 Go) doit rester sous sa limite
  experimental: { webpackMemoryOptimizations: true, webpackBuildWorker: true, cpus: 2 },
  // le cache webpack garde toutes les pages en mémoire (et gonfle .next/cache) : inutile pour un build complet
  webpack: (config, { dev }) => (dev ? config : { ...config, cache: false }),
  // Le lint tourne à part (`npm run lint`) pour ne pas bloquer un déploiement.
  eslint: { ignoreDuringBuilds: true },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      // coloration syntaxique au build (VHDL, C, IOS…) ; les blocs sans langage restent bruts
      [rehypeHighlight, { languages, aliases: { ciscoIos: ["ios", "cisco"], plaintext: ["text"] } }],
      [
        rehypeKatex,
        {
          strict: false,
          macros: { "\\Sha": "\\text{Ш}" },
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
