// Génère, avant `next dev` et `next build` :
//  - public/search-index.json : index plein texte (une entrée par section de page) ;
//  - lib/generated/manifest.json : identifiants des exercices par page (barre de progression).
// Aucune dépendance : lit directement les fichiers MDX de app/.
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const APP = join(ROOT, "app");

const GREEK = {
  alpha: "α", beta: "β", gamma: "γ", Gamma: "Γ", delta: "δ", Delta: "Δ", varepsilon: "ε", epsilon: "ε", theta: "θ",
  lambda: "λ", Lambda: "Λ", mu: "μ", nu: "ν", pi: "π", Pi: "Π", rho: "ρ", sigma: "σ", tau: "τ", varphi: "φ", phi: "φ",
  omega: "ω", Sha: "Ш", infty: "∞", int: "∫", sum: "Σ", le: "≤", ge: "≥", leq: "≤", geq: "≥", approx: "≈", times: "×",
};

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    // app/print = source des corrigés PDF, hors recherche
    if (statSync(p).isDirectory()) { if (f !== "print") walk(p, out); }
    else if (f === "page.mdx") out.push(p);
  }
  return out;
}

function mathToText(m) {
  return m
    .replace(/\\(operatorname|text|mathrm|mathbf|mathcal|mathbb|textbf|boxed)\s*/g, "")
    .replace(/\\([A-Za-z]+)/g, (_, c) => GREEK[c] ?? (/^(d?frac|tfrac|left|right|big|Big|quad|qquad|displaystyle|cdot|dots|cdots)$/.test(c) ? " " : c))
    .replace(/[{}]/g, "")
    .replace(/\\,|\\!|\\;/g, " ")
    .replace(/\s+/g, " ");
}

function toText(mdx) {
  return mdx
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => ` ${mathToText(m)} `)
    .replace(/\$([^$]+)\$/g, (_, m) => mathToText(m))
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/\\([{}<>[\]*_`~\\.)#+=-])/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/^#+\s*/gm, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

const index = [];
const manifest = {};

for (const file of walk(APP).sort()) {
  const rel = relative(APP, dirname(file)).split(sep).join("/");
  const url = rel ? `/${rel}` : "/";
  let src = readFileSync(file, "utf8");
  const title = (src.match(/title:\s*"([^"]+)"/) ?? [])[1] ?? rel;
  src = src.replace(/^export const metadata[\s\S]*?\n};\n/m, "");

  const ids = [...src.matchAll(/<Exercice page="([^"]+)" id="([^"]+)"/g)];
  for (const [, page, id] of ids) (manifest[page] ??= []).push(id);

  // découpe en sections sur les titres h2 / h3 munis d'un id
  const re = /<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g;
  let last = 0;
  let current = { id: "", name: "" };
  const push = (chunk) => {
    const text = toText(chunk);
    if (text.length > 20) index.push({ url: current.id ? `${url}#${current.id}` : url, page: title, section: current.name, text });
  };
  let m;
  while ((m = re.exec(src))) {
    push(src.slice(last, m.index));
    current = { id: m[2], name: toText(m[3]) };
    last = re.lastIndex;
  }
  push(src.slice(last));
}

mkdirSync(join(ROOT, "public"), { recursive: true });
writeFileSync(join(ROOT, "public", "search-index.json"), JSON.stringify(index));
mkdirSync(join(ROOT, "lib", "generated"), { recursive: true });
writeFileSync(join(ROOT, "lib", "generated", "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`Index : ${index.length} sections · manifeste : ${Object.keys(manifest).length} pages avec exercices.`);
