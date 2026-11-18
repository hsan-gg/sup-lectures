import type { ReactNode } from "react";
import Link from "next/link";
import { Maitrise } from "@/components/Maitrise";
import { HintLadder } from "@/components/mdx/HintLadder";

type Children = { children?: ReactNode };

function Callout({ kind, label, children }: Children & { kind: string; label: string }) {
  return (
    <aside className={`callout callout-${kind}`} aria-label={label}>
      <p className="callout-label">{label}</p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

export function Def({ children, titre }: Children & { titre?: string }) {
  return <Callout kind="def" label={titre ? `Définition — ${titre}` : "Définition"}>{children}</Callout>;
}

export function Thm({ children, titre }: Children & { titre?: string }) {
  return <Callout kind="thm" label={titre ?? "À retenir"}>{children}</Callout>;
}

export function Piege({ children, titre }: Children & { titre?: string }) {
  return <Callout kind="piege" label={titre ?? "Piège"}>{children}</Callout>;
}

export function Note({ children, titre }: Children & { titre?: string }) {
  return <Callout kind="note" label={titre ?? "Exemple"}>{children}</Callout>;
}

/** Ligne « méthode à retenir » en fin de corrigé. */
export function Methode({ children }: Children) {
  return (
    <div className="methode">
      <span className="methode-label">Méthode à retenir</span> {children}
    </div>
  );
}

/** Réponse finale encadrée. */
export function Reponse({ children }: Children) {
  return (
    <div className="reponse">
      <span className="reponse-label">Réponse</span>
      <div>{children}</div>
    </div>
  );
}

/** Information manquante dans les sources : on le dit au lieu d'inventer. */
export function Lacune({ children }: Children) {
  return <Callout kind="lacune" label="Source incomplète">{children}</Callout>;
}

export function Enonce({ children }: Children) {
  return <div className="enonce">{children}</div>;
}

/**
 * Un exercice : énoncé, indices, corrigé, et case « maîtrisé ».
 * `page` + `id` forment la clé de progression (ex. "signal/td1#ex3").
 */
export function Exercice({ children, page, id }: Children & { page?: string; id?: string }) {
  return (
    <section className="ex">
      {children}
      {page && id ? (
        <div className="ex-foot">
          <Maitrise k={`${page}#${id}`} label="Exercice maîtrisé" />
        </div>
      ) : null}
    </section>
  );
}

export function Corrige({ children, label }: Children & { label?: string }) {
  return (
    <details className="sol">
      <summary>{label ?? "Corrigé"}</summary>
      <div className="sol-body">{children}</div>
    </details>
  );
}

export function Indices({ children }: Children) {
  return <HintLadder>{children}</HintLadder>;
}

export function Indice({ children }: Children) {
  return <div className="indice">{children}</div>;
}

export function Figure({
  src,
  alt,
  width,
  height,
  children,
}: Children & { src: string; alt: string; width?: number; height?: number }) {
  return (
    <figure className="fig-wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="fig" src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}

export function Cards({ children }: Children) {
  return <div className="cards">{children}</div>;
}

export function Card({ href, titre, children }: Children & { href: string; titre: string }) {
  return (
    <Link className="card" href={href}>
      <span className="card-title">{titre}</span>
      <span className="card-desc">{children}</span>
    </Link>
  );
}

export function TableWrap({ children }: Children) {
  return <div className="table-wrap">{children}</div>;
}

/** Un PDF affiché dans la page, avec lien de téléchargement. */
export function PdfDoc({ src, titre }: { src: string; titre: string }) {
  return (
    <figure className="pdfdoc">
      <figcaption>
        <b>{titre}</b> · <a href={src} download>télécharger</a> · <a href={src} target="_blank" rel="noreferrer">ouvrir dans un onglet</a>
      </figcaption>
      <iframe src={src} title={titre} loading="lazy" />
    </figure>
  );
}

const TYPES_RESSOURCE = { cours: "Cours", video: "Vidéo", article: "Article", simulation: "Simulation", livre: "Livre" } as const;

/** Une ressource externe : le type sert de badge, le lien s'ouvre dans un nouvel onglet. */
export function Ressource({ type, href, titre, children }: Children & { type: keyof typeof TYPES_RESSOURCE; href?: string; titre: string }) {
  return (
    <li className="ressource">
      <span className="ressource-type">{TYPES_RESSOURCE[type]}</span>
      <span>
        {href ? (
          <a href={href} target="_blank" rel="noreferrer">
            {titre}
          </a>
        ) : (
          <b>{titre}</b>
        )}
        {children ? <> — {children}</> : null}
      </span>
    </li>
  );
}

export function Ressources({ children }: Children) {
  return <ul className="ressources">{children}</ul>;
}
