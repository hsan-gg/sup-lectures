"use client";

/** Boutons « tout afficher / tout masquer » pour les corrigés de la page. */
export function SolTools() {
  const toggle = (open: boolean) => {
    document.querySelectorAll<HTMLDetailsElement>("article details.sol").forEach((d) => {
      d.open = open;
    });
  };
  return (
    <div className="soltools">
      <button type="button" className="btn btn-ghost" onClick={() => toggle(true)}>
        Afficher tous les corrigés
      </button>
      <button type="button" className="btn btn-ghost" onClick={() => toggle(false)}>
        Masquer tous les corrigés
      </button>
    </div>
  );
}
