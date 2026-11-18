import createMDX from "@next/mdx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Site 100 % statique : `next build` produit le dossier `out/`.
  output: "export",
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  images: { unoptimized: true },
  // Le lint tourne à part (`npm run lint`) pour ne pas bloquer un déploiement.
  eslint: { ignoreDuringBuilds: true },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [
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
