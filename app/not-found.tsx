import Link from "next/link";

export default function NotFound() {
  return (
    <main id="contenu" className="home">
      <h1>Page introuvable</h1>
      <p>
        Cette page n&apos;existe pas (ou plus). Retour à l&apos;<Link href="/">accueil</Link> ou à la{" "}
        <Link href="/signal">théorie du signal</Link>.
      </p>
    </main>
  );
}
