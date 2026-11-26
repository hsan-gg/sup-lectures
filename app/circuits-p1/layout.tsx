import { Sidebar } from "@/components/Sidebar";
import { Toc } from "@/components/Toc";
import { Breadcrumb, PrevNext } from "@/components/PageChrome";
import { subjectP1 } from "@/lib/nav-p1";

export default function CircuitsP1Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <Sidebar subject={subjectP1("circuits-p1")} />
      <main id="contenu" className="main">
        <Breadcrumb />
        <article className="prose">{children}</article>
        <PrevNext />
      </main>
      <div className="toc-col">
        <Toc />
      </div>
    </div>
  );
}
