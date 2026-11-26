import { Suspense } from "react";
import { SubjectTiles } from "@/components/Periods";

export default function Home() {
  return (
    <main id="contenu" className="home">
      <Suspense>
        <SubjectTiles />
      </Suspense>
    </main>
  );
}
