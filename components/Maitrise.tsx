"use client";

import { useId } from "react";
import { useMastered } from "@/lib/progress";

/** Case « maîtrisé » enregistrée dans le navigateur (localStorage). */
export function Maitrise({ k, label }: { k: string; label: string }) {
  const [on, set] = useMastered(k);
  const id = useId();
  return (
    <label className={`maitrise${on ? " is-on" : ""}`} htmlFor={id}>
      <input id={id} type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}
