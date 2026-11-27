// Vérifie les liens internes de out/ (pages, ancres, PDF, images) après `npm run build`.
// Usage : node scripts/check-links.mjs [--external]  (--external : teste aussi les liens http(s) avec fetch)
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = join(new URL("..", import.meta.url).pathname, "out");
const pages = [];
const walk = (d) => readdirSync(d).forEach((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : f.endsWith(".html") && pages.push(join(d, f))));
walk(OUT);

const resolve = (path) => [join(OUT, path), join(OUT, path + ".html"), join(OUT, path, "index.html")].find((f) => existsSync(f) && statSync(f).isFile());
const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};

const broken = [];
const external = new Map();
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const from = "/" + relative(OUT, page).replace(/(index)?\.html$/, "");
  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(mailto:|data:|javascript:)/.test(url)) continue;
    if (/^https?:/.test(url)) { external.set(url.replace(/&amp;/g, "&").replace(/&#x27;/g, "'"), from); continue; }
    const [path, hash] = url.replace(/&amp;/g, "&").split("#");
    const target = path ? resolve(decodeURIComponent(path.split("?")[0])) : page;
    if (!target) broken.push(`${from} → ${url} (fichier absent)`);
    else if (hash && target.endsWith(".html") && !idsOf(target).has(decodeURIComponent(hash))) broken.push(`${from} → ${url} (ancre absente)`);
  }
}

if (process.argv.includes("--external")) {
  await Promise.all([...external].map(async ([url, from]) => {
    try {
      const res = await fetch(url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(20000), headers: { "user-agent": "Mozilla/5.0 link-check" } });
      if (res.status >= 400) broken.push(`${from} → ${url} (HTTP ${res.status})`);
    } catch (e) {
      broken.push(`${from} → ${url} (${e.cause?.code ?? e.name})`);
    }
  }));
}

console.log(`${pages.length} pages, ${external.size} liens externes${process.argv.includes("--external") ? " testés" : " (non testés)"}.`);
broken.sort().forEach((b) => console.log("  ✗ " + b));
if (broken.length) { console.log(`${broken.length} lien(s) cassé(s).`); process.exit(1); }
console.log("Aucun lien cassé.");
