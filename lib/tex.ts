import katex from "katex";

const MACROS = { "\\Sha": "\\text{Ш}" };

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderMath(src: string, displayMode: boolean) {
  return katex.renderToString(src, {
    displayMode,
    throwOnError: false,
    strict: false,
    macros: { ...MACROS },
  });
}

/**
 * Rend au build une chaîne mêlant texte et LaTeX (`$…$` en ligne, `$$…$$` en bloc).
 * Le texte hors formules est échappé ; `**gras**` est accepté.
 * Utilisé pour les quiz et les flashcards (données TypeScript, pas MDX).
 */
export function tex(input: string): string {
  const out: string[] = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(input))) {
    out.push(text(input.slice(last, m.index)));
    if (m[1] !== undefined) out.push(renderMath(m[1], true));
    else out.push(renderMath(m[2], false));
    last = re.lastIndex;
  }
  out.push(text(input.slice(last)));
  return out.join("");
}

function text(s: string) {
  return escapeHtml(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
}

const SYMBOLS: Record<string, string> = {
  le: "inférieur ou égal à", leq: "inférieur ou égal à", ge: "supérieur ou égal à", geq: "supérieur ou égal à",
  neq: "différent de", approx: "environ", infty: "infini", to: "tend vers", Rightarrow: "implique", Longrightarrow: "implique",
  Leftrightarrow: "équivaut à", Longleftrightarrow: "équivaut à", cdot: "fois", times: "fois", pm: "plus ou moins", sum: "somme",
  int: "intégrale", frac: "", dfrac: "", tfrac: "", sqrt: "racine", mathbb: "", mathbf: "", mathcal: "", operatorname: "", text: "", mathrm: "",
  left: "", right: "", texttt: "", wedge: "ET", mu: "mu", big: "", Big: "", quad: " ", qquad: " ", displaystyle: "", xrightarrow: "tend vers", sim: "suit", in: "dans",
};

/** Version lisible par un lecteur d'écran d'une chaîne mêlant texte et LaTeX (nom accessible des boutons à formules). */
export function plainText(input: string): string {
  return input
    .replace(/\$+/g, "")
    .replace(/\\([A-Za-z]+)/g, (_, c: string) => ` ${SYMBOLS[c] ?? c} `)
    .replace(/\^/g, " puissance ")
    .replace(/_/g, " indice ")
    .replace(/[{}\\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
