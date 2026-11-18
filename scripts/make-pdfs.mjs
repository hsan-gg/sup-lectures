// Imprime les pages de app/print/* (après `npm run build`) en PDF dans public/pdf/.
// Usage : node scripts/make-pdfs.mjs signal/td1   (ou sans argument : tous les corrigés)
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { extname, join } from "node:path";

const run = promisify(execFile);
const ROOT = new URL("..", import.meta.url).pathname;
const OUT = join(ROOT, "out");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png", ".svg": "image/svg+xml" };

// Cible : "signal/td1" -> page /print/td1 -> public/pdf/signal/td/td1-corrige.pdf
const targets = {
  "signal/td1": { page: "/print/td1", pdf: "public/pdf/signal/td/td1-corrige.pdf" },
  "signal/td1-commun1": { page: "/print/td1-commun1", pdf: "public/pdf/signal/td/td1-commun1-corrige.pdf" },
};
const wanted = process.argv.slice(2);
const list = wanted.length ? wanted : Object.keys(targets);

const server = createServer((req, res) => {
  const path = decodeURIComponent(req.url.split("?")[0]);
  const cand = [join(OUT, path), join(OUT, path + ".html"), join(OUT, path, "index.html")];
  const file = cand.find((f) => existsSync(f) && statSync(f).isFile());
  if (!file) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

try {
  for (const key of list) {
    const t = targets[key];
    if (!t) throw new Error(`cible inconnue : ${key}`);
    mkdirSync(join(ROOT, t.pdf, ".."), { recursive: true });
    await run(
      "chromium",
      ["--headless", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=10000", `--print-to-pdf=${join(ROOT, t.pdf)}`, `http://127.0.0.1:${port}${t.page}`],
      { timeout: 120000 },
    );
    console.log(`PDF : ${t.pdf}`);
  }
} finally {
  server.close();
}
