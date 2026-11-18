import { Sidebar } from "@/components/Sidebar";
import { Toc } from "@/components/Toc";
import { Breadcrumb, PrevNext } from "@/components/PageChrome";
import { antennes } from "@/lib/nav";

export default function AntennesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <Sidebar subject={antennes} />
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
