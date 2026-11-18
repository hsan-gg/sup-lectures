"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "supcom:progress:v1";
const EVENT = "supcom-progress";

type Store = Record<string, true>;

function read(): Store {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Store) : {};
  } catch {
    return {};
  }
}

function write(store: Store) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* stockage indisponible (navigation privée…) : on garde l'état en mémoire */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Tout l'état « maîtrisé », mis à jour quand une case change n'importe où. */
export function useProgress(): Store {
  const [store, setStore] = useState<Store>({});
  useEffect(() => {
    const sync = () => setStore(read());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return store;
}

/** Une case « maîtrisé » identifiée par sa clé. */
export function useMastered(key: string): [boolean, (v: boolean) => void] {
  const store = useProgress();
  const set = useCallback(
    (v: boolean) => {
      const s = read();
      if (v) s[key] = true;
      else delete s[key];
      write(s);
    },
    [key],
  );
  return [Boolean(store[key]), set];
}

export function resetProgress(prefix: string) {
  const s = read();
  for (const k of Object.keys(s)) if (k.startsWith(prefix)) delete s[k];
  write(s);
}
