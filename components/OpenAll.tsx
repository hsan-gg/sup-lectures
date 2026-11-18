"use client";

import { useEffect } from "react";

/** Déplie tous les corrigés : la page sert de source à l'impression PDF. */
export function OpenAll() {
  useEffect(() => {
    document.querySelectorAll<HTMLDetailsElement>("details").forEach((d) => (d.open = true));
  }, []);
  return null;
}
