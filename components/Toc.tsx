"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Item = { id: string; html: string; level: number };

/** Table des matières construite depuis les titres de l'article ; la section visible est surlignée. */
export function Toc() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  const nav = useRef<HTMLElement>(null);
  // sur les longues pages, l'entrée en cours reste visible dans le sommaire
  useEffect(() => {
    const box = open ? nav.current?.querySelector(".toc-panel") : nav.current;
    const link = box?.querySelector("a.is-active");
    if (!box || !link) return;
    const b = box.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    if (l.top < b.top || l.bottom > b.bottom) box.scrollTop += l.top - b.top - b.height / 2;
  }, [active, open]);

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
    <nav
      ref={nav}
      className={`toc${open ? " is-open" : ""}`}
      aria-label="Sur cette page"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      {/* écrans étroits : le sommaire se replie derrière un bouton flottant */}
      <button ref={toggle} type="button" className="toc-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? "Fermer" : "Sommaire"}
      </button>
      <div className="toc-panel">
        <p className="toc-h">Sur cette page</p>
        <a className="toc-top" href="#contenu" onClick={() => setOpen(false)}>
          Haut de la page
        </a>
        <ul>
          {items.map((it) => (
            <li key={it.id} className={`toc-l${it.level}`}>
              <a
                href={`#${it.id}`}
                aria-current={active === it.id ? "location" : undefined}
                className={active === it.id ? "is-active" : undefined}
                onClick={() => setOpen(false)}
                dangerouslySetInnerHTML={{ __html: it.html }}
              />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
