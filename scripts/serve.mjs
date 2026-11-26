// Sert out/ en local, avec les URL sans extension (/signal/td1 -> out/signal/td1.html).
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const OUT = join(new URL("..", import.meta.url).pathname, "out");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png", ".svg": "image/svg+xml", ".pdf": "application/pdf", ".txt": "text/plain" };

export async function startServer(port = 0) {
  const server = createServer((req, res) => {
    const path = decodeURIComponent(req.url.split("?")[0]);
    const cand = [join(OUT, path), join(OUT, path + ".html"), join(OUT, path, "index.html")];
    const file = cand.find((f) => existsSync(f) && statSync(f).isFile());
    if (!file) return res.writeHead(404).end();
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
  });
  await new Promise((r) => server.listen(port, "127.0.0.1", r));
  return server;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const server = await startServer(3000);
  console.log(`Aperçu : http://localhost:${server.address().port}`);
}
