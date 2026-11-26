"use client";

import { useState } from "react";

/**
 * Un PDF de la page : liens directs, et aperçu chargé seulement sur demande
 * (plusieurs lecteurs empilés ralentissent la page et capturent le défilement).
 */
export function PdfDoc({ src, titre }: { src: string; titre: string }) {
  const [open, setOpen] = useState(false);
  return (
    <figure className="pdfdoc">
      <figcaption>
        <b>{titre}</b>
        <span className="pdfdoc-actions">
          <button type="button" className="btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? "Masquer l'aperçu" : "Aperçu"}
            <span className="sr-only"> : {titre}</span>
          </button>
          <a href={src} target="_blank" rel="noreferrer">
            ouvrir dans un onglet
          </a>
          <a href={src} download>
            télécharger
          </a>
        </span>
      </figcaption>
      {open ? <iframe src={`${src}#view=FitH&navpanes=0&pagemode=none`} title={titre} /> : null}
    </figure>
  );
}
