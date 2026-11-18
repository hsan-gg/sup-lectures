"use client";

import { useEffect, useState } from "react";

type Mode = "auto" | "light" | "dark";
const LABEL: Record<Mode, string> = { auto: "Thème : automatique", light: "Thème : clair", dark: "Thème : sombre" };
const NEXT: Record<Mode, Mode> = { auto: "dark", dark: "light", light: "auto" };

/** Script inséré dans <head> : applique le thème avant le premier rendu (pas de flash). */
export const themeScript = `(function(){try{var t=localStorage.getItem('supcom:theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("auto");
  useEffect(() => {
    const t = document.documentElement.getAttribute("data-theme");
    setMode(t === "light" || t === "dark" ? t : "auto");
  }, []);
  const cycle = () => {
    const m = NEXT[mode];
    setMode(m);
    if (m === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", m);
    try {
      if (m === "auto") window.localStorage.removeItem("supcom:theme");
      else window.localStorage.setItem("supcom:theme", m);
    } catch {
      /* rien */
    }
  };
  return (
    <button type="button" className="icon-btn" onClick={cycle} aria-label={`${LABEL[mode]} (changer)`} title={LABEL[mode]}>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        {mode === "light" ? (
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </g>
        ) : mode === "dark" ? (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        ) : (
          <g fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 3.5v17a8.5 8.5 0 0 0 0-17Z" fill="currentColor" stroke="none" />
          </g>
        )}
      </svg>
    </button>
  );
}
