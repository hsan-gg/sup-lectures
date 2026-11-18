import Link from "next/link";
import { ProgressBar } from "@/components/Sidebar";
import { signal, upcoming } from "@/lib/nav";
import manifest from "@/lib/generated/manifest.json";

const nbExercices = Object.values(manifest as Record<string, string[]>).reduce((s, v) => s + v.length, 0);

/** Petit tracé statique : un signal, ses échantillons et le maintien d'ordre 0. */
function HeroPlot() {
  const W = 420;
  const H = 170;
  const f = (t: number) => 0.55 * Math.sin(2 * Math.PI * 0.9 * t) + 0.3 * Math.sin(2 * Math.PI * 2.1 * t + 0.6);
  const sx = (t: number) => 16 + (t / 3) * (W - 32);
  const sy = (v: number) => H / 2 - v * 62;
  let d = "";
  for (let k = 0; k <= 300; k++) {
    const t = (3 * k) / 300;
    d += `${k ? "L" : "M"}${sx(t).toFixed(1)},${sy(f(t)).toFixed(1)}`;
  }
  const Te = 0.2;
  const samples = Array.from({ length: 16 }, (_, n) => n * Te);
  let stairs = "";
  samples.forEach((t, n) => {
    const y = sy(f(t)).toFixed(1);
    stairs += `${n ? "L" : "M"}${sx(t).toFixed(1)},${y}L${sx(Math.min(3, t + Te)).toFixed(1)},${y}`;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Un signal continu, ses échantillons et le bloqueur d'ordre zéro">
      <line x1="16" x2={W - 16} y1={H / 2} y2={H / 2} stroke="var(--line)" />
      <path d={stairs} fill="none" stroke="var(--c2)" strokeWidth="1.5" strokeDasharray="5 4" />
      <path d={d} fill="none" stroke="var(--c1)" strokeWidth="2.2" />
      {samples.map((t) => (
        <g key={t}>
          <line x1={sx(t)} x2={sx(t)} y1={H / 2} y2={sy(f(t))} stroke="var(--c3)" strokeWidth="1.5" />
          <circle cx={sx(t)} cy={sy(f(t))} r="3.6" fill="var(--c3)" stroke="var(--sheet)" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}

export default function Home() {
  const chapitres = signal.pages.filter((p) => p.group === "Cours" && p.track).length;
  const sujets = signal.pages.filter((p) => p.group === "Examens" && p.track).length;
  return (
    <main id="contenu" className="home">
      <section className="home-hero">
        <div>
          <h1>Réviser l&apos;INDP1, une matière à la fois.</h1>
          <p>
            Cours complets, TD et examens corrigés pas à pas, avec indices, quiz de rappel, flashcards et démos
            interactives. Chaque résultat chiffré des corrigés a été recalculé en Python.
          </p>
        </div>
        <figure className="hero-plot">
          <HeroPlot />
          <figcaption className="hero-cap">x(t) · échantillons x(nTe) · bloqueur d&apos;ordre 0</figcaption>
        </figure>
      </section>

      <p className="section-label">Matière disponible</p>
      <section className="subject-main">
        <div>
          <h2>Théorie du signal</h2>
          <p>
            Cours de M. Siala (chapitres 1 à 4, avec FFT et transformée en Z), TD 1 à 3 et examens de 2012 à 2025, tous
            corrigés. Les erreurs repérées dans les corrigés officiels sont signalées.
          </p>
          <div className="subject-links">
            <Link className="btn" href="/signal">
              Ouvrir la matière
            </Link>
            <Link className="btn btn-ghost" href="/signal/cours-ch1">
              Chapitre 1
            </Link>
            <Link className="btn btn-ghost" href="/signal/examen-blanc">
              Examen blanc
            </Link>
          </div>
        </div>
        <div className="subject-stats">
          <div className="stat">
            <b>{chapitres}</b>
            <span>chapitres</span>
          </div>
          <div className="stat">
            <b>{nbExercices}</b>
            <span>exercices corrigés</span>
          </div>
          <div className="stat">
            <b>{sujets}</b>
            <span>sujets d&apos;examen</span>
          </div>
          <ProgressBar subject={signal} />
        </div>
      </section>

      <p className="section-label">À venir</p>
      <div className="cards">
        {upcoming.map((u) => (
          <div key={u} className="card is-off" aria-disabled="true">
            <span className="card-title">{u}</span>
            <span className="card-desc">En préparation</span>
          </div>
        ))}
      </div>

      <p className="section-label">Méthode</p>
      <ol className="method">
        <li>
          <b>Lire</b> le chapitre en s&apos;arrêtant sur les encadrés « À retenir » et « Piège ».
        </li>
        <li>
          <b>Se tester</b> avec le quiz et les flashcards du chapitre, avant de relire : c&apos;est le rappel qui fixe.
        </li>
        <li>
          <b>S&apos;entraîner</b> sur les TD : chercher, demander un indice, puis seulement ouvrir le corrigé.
        </li>
        <li>
          <b>Simuler l&apos;examen</b> en 1 h 30 avec l&apos;examen blanc chronométré, puis s&apos;auto-corriger.
        </li>
      </ol>
      <p className="muted">
        Raccourcis : <kbd>Ctrl K</kbd> ou <kbd>/</kbd> pour chercher. Le bouton de thème alterne automatique, sombre et
        clair. Chaque page s&apos;imprime avec les corrigés dépliés.
      </p>
    </main>
  );
}
