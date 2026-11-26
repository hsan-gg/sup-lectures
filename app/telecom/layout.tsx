import { Sidebar } from "@/components/Sidebar";
import { Toc } from "@/components/Toc";
import { Breadcrumb, PrevNext } from "@/components/PageChrome";
import { subjectP1 } from "@/lib/nav-p1";

export default function TelecomLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <Sidebar subject={subjectP1("telecom")} />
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
