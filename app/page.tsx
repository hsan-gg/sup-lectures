import { Suspense } from "react";
import { SubjectTiles } from "@/components/Periods";

export default function Home() {
  return (
    <main id="contenu" className="home">
      <h1 className="sr-only">Matières</h1>
      <Suspense>
        <SubjectTiles />
      </Suspense>
    </main>
  );
}
