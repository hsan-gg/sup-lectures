"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Item = { id: string; html: string; level: number };

/** Table des matières construite depuis les titres de l'article ; la section visible est surlignée. */
export function Toc() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const hs = Array.from(document.querySelectorAll<HTMLElement>("article h2[id], article h3[id]"));
    setItems(
      hs.map((h) => {
        const c = h.cloneNode(true) as HTMLElement;
        c.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
        c.querySelectorAll(".katex-mathml").forEach((e) => e.remove());
        return { id: h.id, html: c.innerHTML, level: h.tagName === "H2" ? 2 : 3 };
      }),
    );
    if (!hs.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-72px 0px -65% 0px", threshold: 0 },
    );
    hs.forEach((h) => obs.observe(h));
    return () => obs.disconnect();
  }, [pathname]);

  if (items.length < 2) return null;
  return (
    <nav className="toc" aria-label="Sur cette page">
      <p className="toc-h">Sur cette page</p>
      <ul>
        {items.map((it) => (
          <li key={it.id} className={`toc-l${it.level}`}>
            <a
              href={`#${it.id}`}
              aria-current={active === it.id ? "location" : undefined}
              className={active === it.id ? "is-active" : undefined}
              dangerouslySetInnerHTML={{ __html: it.html }}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
