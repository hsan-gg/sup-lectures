import type { Metadata } from "next";
import { OpenAll } from "@/components/OpenAll";

// Source des corrigés PDF (imprimée par scripts/make-pdfs.mjs) : pas indexée, pas dans la navigation.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PrintLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="contenu" className="main">
      <OpenAll />
      <article className="prose print-src">{children}</article>
    </main>
  );
}
