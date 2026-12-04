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
  "signal/exam-2020": { page: "/print/exam-2020", pdf: "public/pdf/signal/exam/exam-2020-corrige.pdf" },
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
  "droit/exam-2016": { page: "/print/droit-exam-2016", pdf: "public/pdf/droit/exam/exam-2016-corrige.pdf" },
  "droit/exam-2017": { page: "/print/droit-exam-2017", pdf: "public/pdf/droit/exam/exam-2017-corrige.pdf" },
  "droit/exam-2022": { page: "/print/droit-exam-2022", pdf: "public/pdf/droit/exam/exam-2022-corrige.pdf" },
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
  "ip/td1": { page: "/print/ip-td1", pdf: "public/pdf/ip/corrige/td1.pdf" },
  "ip/td2": { page: "/print/ip-td2", pdf: "public/pdf/ip/corrige/td2.pdf" },
  "ip/td3": { page: "/print/ip-td3", pdf: "public/pdf/ip/corrige/td3.pdf" },
  "ip/qcm": { page: "/print/ip-qcm", pdf: "public/pdf/ip/corrige/qcm.pdf" },
  "ip/exam-2024": { page: "/print/ip-exam-2024", pdf: "public/pdf/ip/corrige/exam-2024.pdf" },
  "ip/exam-2023": { page: "/print/ip-exam-2023", pdf: "public/pdf/ip/corrige/exam-2023.pdf" },
  "ip/exam-2022": { page: "/print/ip-exam-2022", pdf: "public/pdf/ip/corrige/exam-2022.pdf" },
  "ip/exam-2021": { page: "/print/ip-exam-2021", pdf: "public/pdf/ip/corrige/exam-2021.pdf" },
  "circuits/td1": { page: "/print/circuits-td1", pdf: "public/pdf/circuits/corrige/td1.pdf" },
  "circuits/td2": { page: "/print/circuits-td2", pdf: "public/pdf/circuits/corrige/td2.pdf" },
  "circuits/recueil": { page: "/print/circuits-recueil", pdf: "public/pdf/circuits/corrige/recueil.pdf" },
  "circuits/atelier1": { page: "/print/circuits-atelier1", pdf: "public/pdf/circuits/corrige/atelier1.pdf" },
  "circuits/atelier2": { page: "/print/circuits-atelier2", pdf: "public/pdf/circuits/corrige/atelier2.pdf" },
  "circuits/atelier3": { page: "/print/circuits-atelier3", pdf: "public/pdf/circuits/corrige/atelier3.pdf" },
  "circuits/atelier4": { page: "/print/circuits-atelier4", pdf: "public/pdf/circuits/corrige/atelier4.pdf" },
  "circuits/atelier5": { page: "/print/circuits-atelier5", pdf: "public/pdf/circuits/corrige/atelier5.pdf" },
  "circuits/exam-2025": { page: "/print/circuits-exam-2025", pdf: "public/pdf/circuits/corrige/exam-2025.pdf" },
  "circuits/exam-2024-10": { page: "/print/circuits-exam-2024-10", pdf: "public/pdf/circuits/corrige/exam-2024-10.pdf" },
  "circuits/exam-2024": { page: "/print/circuits-exam-2024", pdf: "public/pdf/circuits/corrige/exam-2024.pdf" },
  "circuits/exam-2023": { page: "/print/circuits-exam-2023", pdf: "public/pdf/circuits/corrige/exam-2023.pdf" },
  "antennes/td1": { page: "/print/antennes-td1", pdf: "public/pdf/antennes/corrige/td1.pdf" },
  "antennes/td2": { page: "/print/antennes-td2", pdf: "public/pdf/antennes/corrige/td2.pdf" },
  "antennes/td3": { page: "/print/antennes-td3", pdf: "public/pdf/antennes/corrige/td3.pdf" },
  "antennes/td4": { page: "/print/antennes-td4", pdf: "public/pdf/antennes/corrige/td4.pdf" },
  "antennes/exam-2025": { page: "/print/antennes-exam-2025", pdf: "public/pdf/antennes/corrige/exam-2025.pdf" },
  "antennes/exam-2024": { page: "/print/antennes-exam-2024", pdf: "public/pdf/antennes/corrige/exam-2024.pdf" },
  "antennes/exam-2023": { page: "/print/antennes-exam-2023", pdf: "public/pdf/antennes/corrige/exam-2023.pdf" },
  "antennes/exam-2022": { page: "/print/antennes-exam-2022", pdf: "public/pdf/antennes/corrige/exam-2022.pdf" },
  "antennes/exam-2021": { page: "/print/antennes-exam-2021", pdf: "public/pdf/antennes/corrige/exam-2021.pdf" },
  "antennes/exam-2020": { page: "/print/antennes-exam-2020", pdf: "public/pdf/antennes/corrige/exam-2020.pdf" },
  "antennes/exam-2019": { page: "/print/antennes-exam-2019", pdf: "public/pdf/antennes/corrige/exam-2019.pdf" },
  "antennes/exam-2018": { page: "/print/antennes-exam-2018", pdf: "public/pdf/antennes/corrige/exam-2018.pdf" },
  "antennes/exam-2018c": { page: "/print/antennes-exam-2018c", pdf: "public/pdf/antennes/corrige/exam-2018c.pdf" },
  "antennes/exam-2017": { page: "/print/antennes-exam-2017", pdf: "public/pdf/antennes/corrige/exam-2017.pdf" },
  "so/td1": { page: "/print/so-td1", pdf: "public/pdf/so/corrige/td1.pdf" },
  "so/td2": { page: "/print/so-td2", pdf: "public/pdf/so/corrige/td2.pdf" },
  "so/td3": { page: "/print/so-td3", pdf: "public/pdf/so/corrige/td3.pdf" },
  "so/td4": { page: "/print/so-td4", pdf: "public/pdf/so/corrige/td4.pdf" },
  "so/complements": { page: "/print/so-complements", pdf: "public/pdf/so/corrige/complements.pdf" },
  "so/exam-2025": { page: "/print/so-exam-2025", pdf: "public/pdf/so/corrige/exam-2025.pdf" },
  "so/exam-2024": { page: "/print/so-exam-2024", pdf: "public/pdf/so/corrige/exam-2024.pdf" },
  "so/exam-2022": { page: "/print/so-exam-2022", pdf: "public/pdf/so/corrige/exam-2022.pdf" },
  "so/exam-2017": { page: "/print/so-exam-2017", pdf: "public/pdf/so/corrige/exam-2017.pdf" },
  "c/pb1": { page: "/print/c-pb1", pdf: "public/pdf/c/corrige/pb1.pdf" },
  "c/pb2": { page: "/print/c-pb2", pdf: "public/pdf/c/corrige/pb2.pdf" },
  "c/tp0": { page: "/print/c-tp0", pdf: "public/pdf/c/corrige/tp0.pdf" },
  "c/tp1": { page: "/print/c-tp1", pdf: "public/pdf/c/corrige/tp1.pdf" },
  "c/tp2": { page: "/print/c-tp2", pdf: "public/pdf/c/corrige/tp2.pdf" },
  "c/expense": { page: "/print/c-expense", pdf: "public/pdf/c/corrige/expense.pdf" },
  "c/tp3": { page: "/print/c-tp3", pdf: "public/pdf/c/corrige/tp3.pdf" },
  "algo/td6": { page: "/print/algo-td6", pdf: "public/pdf/algo/corrige/td6.pdf" },
  "algo/td7": { page: "/print/algo-td7", pdf: "public/pdf/algo/corrige/td7.pdf" },
  "algo/td8": { page: "/print/algo-td8", pdf: "public/pdf/algo/corrige/td8.pdf" },
  "algo/td9": { page: "/print/algo-td9", pdf: "public/pdf/algo/corrige/td9.pdf" },
  "algo/td10": { page: "/print/algo-td10", pdf: "public/pdf/algo/corrige/td10.pdf" },
  "algo/exam-p2-2024": { page: "/print/algo-exam-p2-2024", pdf: "public/pdf/algo/corrige/exam-p2-2024.pdf" },
  "algo/exam-p2-2022": { page: "/print/algo-exam-p2-2022", pdf: "public/pdf/algo/corrige/exam-p2-2022.pdf" },
  "algo/exam-p2-2021": { page: "/print/algo-exam-p2-2021", pdf: "public/pdf/algo/corrige/exam-p2-2021.pdf" },
  "proba-p1/td4": { page: "/print/proba-p1-td4", pdf: "public/pdf/proba-p1/corrige/td4.pdf" },
  "proba-p1/exam-2023": { page: "/print/proba-p1-exam-2023", pdf: "public/pdf/proba-p1/corrige/exam-2023.pdf" },
  "proba-p1/exam-2024": { page: "/print/proba-p1-exam-2024", pdf: "public/pdf/proba-p1/corrige/exam-2024.pdf" },
  "algo-p1/td1": { page: "/print/algo-p1-td1", pdf: "public/pdf/algo-p1/corrige/td1.pdf" },
  "algo-p1/td2": { page: "/print/algo-p1-td2", pdf: "public/pdf/algo-p1/corrige/td2.pdf" },
  "algo-p1/td3": { page: "/print/algo-p1-td3", pdf: "public/pdf/algo-p1/corrige/td3.pdf" },
  "algo-p1/td4": { page: "/print/algo-p1-td4", pdf: "public/pdf/algo-p1/corrige/td4.pdf" },
  "algo-p1/td5": { page: "/print/algo-p1-td5", pdf: "public/pdf/algo-p1/corrige/td5.pdf" },
  "algo-p1/exam-2025": { page: "/print/algo-p1-exam-2025", pdf: "public/pdf/algo-p1/corrige/exam-2025.pdf" },
  "algo-p1/exam-2024": { page: "/print/algo-p1-exam-2024", pdf: "public/pdf/algo-p1/corrige/exam-2024.pdf" },
  "algo-p1/exam-2021": { page: "/print/algo-p1-exam-2021", pdf: "public/pdf/algo-p1/corrige/exam-2021.pdf" },
  "algo-p1/exam-2020": { page: "/print/algo-p1-exam-2020", pdf: "public/pdf/algo-p1/corrige/exam-2020.pdf" },
  "algo-p1/exam-2017": { page: "/print/algo-p1-exam-2017", pdf: "public/pdf/algo-p1/corrige/exam-2017.pdf" },
  "algo-p1/exam-2016": { page: "/print/algo-p1-exam-2016", pdf: "public/pdf/algo-p1/corrige/exam-2016.pdf" },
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
