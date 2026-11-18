"use client";

import { useEffect, useState } from "react";

type Mode = "light" | "dark";
const LABEL: Record<Mode, string> = { light: "Thème : clair", dark: "Thème : sombre" };

/** Script inséré dans <head> : applique le thème avant le premier rendu (pas de flash). Clair par défaut. */
export const themeScript = `(function(){var t='light';try{if(localStorage.getItem('supcom:theme')==='dark')t='dark';}catch(e){}document.documentElement.setAttribute('data-theme',t);})();`;

export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("light");
  useEffect(() => {
    setMode(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
  }, []);
  const toggle = () => {
    const m: Mode = mode === "light" ? "dark" : "light";
    setMode(m);
    document.documentElement.setAttribute("data-theme", m);
    try {
      window.localStorage.setItem("supcom:theme", m);
    } catch {
      /* stockage indisponible : le thème vaut pour la session seulement */
    }
  };
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={`${LABEL[mode]} (changer)`} title={LABEL[mode]}>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        {mode === "light" ? (
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </g>
        ) : (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  );
}
