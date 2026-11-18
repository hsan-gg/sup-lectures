// Imprime les pages de app/print/* (après `npm run build`) en PDF dans public/pdf/.
// Usage : node scripts/make-pdfs.mjs signal/td1   (ou sans argument : tous les corrigés)
import { mkdirSync } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { join } from "node:path";
import { startServer } from "./serve.mjs";

const run = promisify(execFile);
const ROOT = new URL("..", import.meta.url).pathname;

// Cible : "signal/td1" -> page /print/td1 -> public/pdf/signal/td/td1-corrige.pdf
const targets = {
  "signal/td1": { page: "/print/td1", pdf: "public/pdf/signal/td/td1-corrige.pdf" },
  "signal/td1-commun1": { page: "/print/td1-commun1", pdf: "public/pdf/signal/td/td1-commun1-corrige.pdf" },
  "signal/td2": { page: "/print/td2", pdf: "public/pdf/signal/td/td2-corrige.pdf" },
  "signal/td2-complements": { page: "/print/td2-complements", pdf: "public/pdf/signal/td/td2-complements-corrige.pdf" },
  "signal/td3": { page: "/print/td3", pdf: "public/pdf/signal/td/td3-corrige.pdf" },
};
const wanted = process.argv.slice(2);
const list = wanted.length ? wanted : Object.keys(targets);

const server = await startServer();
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
