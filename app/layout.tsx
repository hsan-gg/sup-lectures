import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { Search } from "@/components/Search";
import { ThemeToggle, themeScript } from "@/components/ThemeToggle";
import { PeriodNav } from "@/components/Periods";
import { PrintHelper } from "@/components/PrintHelper";

const serif = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Sup'Com Révisions INDP1", template: "%s · Sup'Com Révisions" },
  description: "Cours complets, TD et examens corrigés pour l'INDP1 de Sup'Com, matière par matière.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6f9" },
    { media: "(prefers-color-scheme: dark)", color: "#141821" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#contenu">
          Aller au contenu
        </a>
        <header className="topbar">
          <Link href="/" className="brand" aria-label="Sup'Com Révisions, accueil">
            <span className="brand-mark" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 26 26">
                <rect x="1" y="1" width="24" height="24" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M4 15c2.2 0 2.2-6 4.4-6s2.2 8 4.4 8 2.2-10 4.4-10 2.2 8 4.4 8" fill="none" stroke="var(--blue)" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            <span className="brand-txt">
              Sup&apos;Com <b>Révisions</b>
            </span>
          </Link>
          <Suspense>
            <PeriodNav />
          </Suspense>
          <div className="topbar-tools">
            <Search />
            <ThemeToggle />
          </div>
        </header>
        {children}
        <footer className="site-foot">
          Site de révision personnel · contenus tirés des cours, TD et examens de Sup&apos;Com, corrigés rédigés pour
          l&apos;entraînement et vérifiés en Python · vérifie toujours avec tes enseignants.
        </footer>
        <PrintHelper />
      </body>
    </html>
  );
}
