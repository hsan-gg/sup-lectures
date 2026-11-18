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
  "signal/exam-2025": { page: "/print/exam-2025", pdf: "public/pdf/signal/exam/exam-2025-corrige.pdf" },
  "signal/exam-2023": { page: "/print/exam-2023", pdf: "public/pdf/signal/exam/exam-2023-corrige.pdf" },
  "signal/exam-2022": { page: "/print/exam-2022", pdf: "public/pdf/signal/exam/exam-2022-corrige.pdf" },
  "signal/exam-2021": { page: "/print/exam-2021", pdf: "public/pdf/signal/exam/exam-2021-corrige.pdf" },
  "signal/exam-2018": { page: "/print/exam-2018", pdf: "public/pdf/signal/exam/exam-2018-corrige.pdf" },
  "signal/exam-2017": { page: "/print/exam-2017", pdf: "public/pdf/signal/exam/exam-2017-corrige.pdf" },
  "signal/exam-2016": { page: "/print/exam-2016", pdf: "public/pdf/signal/exam/exam-2016-corrige.pdf" },
  "signal/exam-2015": { page: "/print/exam-2015", pdf: "public/pdf/signal/exam/exam-2015-corrige.pdf" },
  "signal/exam-2014": { page: "/print/exam-2014", pdf: "public/pdf/signal/exam/exam-2014-corrige.pdf" },
  "signal/exam-2013": { page: "/print/exam-2013", pdf: "public/pdf/signal/exam/exam-2013-corrige.pdf" },
  "signal/exam-2012": { page: "/print/exam-2012", pdf: "public/pdf/signal/exam/exam-2012-corrige.pdf" },
  "signal/exam-hatem": { page: "/print/exam-hatem", pdf: "public/pdf/signal/exam/exam-hatem-corrige.pdf" },
  "signal/td3-hatem": { page: "/print/td3-hatem", pdf: "public/pdf/signal/td/td3-hatem-corrige.pdf" },
  "ip/exam-2025": { page: "/print/ip-exam-2025", pdf: "public/pdf/ip/exam/exam-2025-corrige.pdf" },
  "proba/td4": { page: "/print/proba-td4", pdf: "public/pdf/proba/td/td4-corrige.pdf" },
  "proba/td5": { page: "/print/proba-td5", pdf: "public/pdf/proba/td/td5-corrige.pdf" },
  "proba/exam-2025": { page: "/print/proba-exam-2025", pdf: "public/pdf/proba/exam/exam-2025-corrige.pdf" },
  "proba/exam-2024": { page: "/print/proba-exam-2024", pdf: "public/pdf/proba/exam/exam-2024-corrige.pdf" },
  "proba/exam-2023": { page: "/print/proba-exam-2023", pdf: "public/pdf/proba/exam/exam-2023-corrige.pdf" },
  "proba/exam-2022": { page: "/print/proba-exam-2022", pdf: "public/pdf/proba/exam/exam-2022-corrige.pdf" },
  "proba/exam-2021": { page: "/print/proba-exam-2021", pdf: "public/pdf/proba/exam/exam-2021-corrige.pdf" },
  "proba/exam-2020": { page: "/print/proba-exam-2020", pdf: "public/pdf/proba/exam/exam-2020-corrige.pdf" },
  "proba/exam-2017": { page: "/print/proba-exam-2017", pdf: "public/pdf/proba/exam/exam-2017-corrige.pdf" },
  "proba/exam-2016m": { page: "/print/proba-exam-2016m", pdf: "public/pdf/proba/exam/exam-2016m-corrige.pdf" },
  "proba/exam-2016r": { page: "/print/proba-exam-2016r", pdf: "public/pdf/proba/exam/exam-2016r-corrige.pdf" },
  "proba/exam-2013": { page: "/print/proba-exam-2013", pdf: "public/pdf/proba/exam/exam-2013-corrige.pdf" },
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
