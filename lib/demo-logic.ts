// Calculs purs des animations de cours (testés par scripts/test-demos.mjs).

export type Policy = "FIFO" | "LRU" | "Seconde chance" | "OPT";
export type PageStep = { page: number; frames: number[]; fault: boolean; faults: number };

export function paging(refs: number[], size: number, policy: Policy): PageStep[] {
  let frames: { page: number; bit: boolean; used: number }[] = [];
  let faults = 0;
  return refs.map((page, t) => {
    const hit = frames.find((f) => f.page === page);
    if (hit) {
      frames = frames.map((f) => (f === hit ? { ...f, bit: true, used: t } : f));
    } else {
      faults += 1;
      const loaded = { page, bit: false, used: t };
      if (frames.length < size) frames = [...frames, loaded];
      else if (policy === "FIFO") frames = [...frames.slice(1), loaded];
      else if (policy === "Seconde chance") {
        let queue = frames;
        while (queue[0].bit) queue = [...queue.slice(1), { ...queue[0], bit: false }];
        frames = [...queue.slice(1), loaded];
      } else {
        const rank = (f: { page: number; used: number }) => {
          if (policy === "LRU") return -f.used;
          const next = refs.indexOf(f.page, t + 1);
          return next < 0 ? Infinity : next;
        };
        const victim = frames.reduce((a, b) => (rank(b) > rank(a) ? b : a));
        frames = frames.map((f) => (f === victim ? loaded : f));
      }
    }
    return { page, frames: frames.map((f) => f.page), fault: !hit, faults };
  });
}

export type Proc = { id: string; arrival: number; burst: number };
export type Algo = "FCFS" | "SJF" | "SRTF" | "Tourniquet";
export type Slot = { id: string; start: number; end: number };

/** Ordonnancement à un CPU, temps entiers, arrivées avant le processus préempté. */
export function schedule(procs: Proc[], algo: Algo, quantum: number) {
  const left = new Map(procs.map((p) => [p.id, p.burst]));
  const slots: Slot[] = [];
  const ends = new Map<string, number>();
  let queue: string[] = [];
  let running: string | null = null;
  let used = 0;
  for (let t = 0; ends.size < procs.length && t < 1000; t++) {
    queue = [...queue, ...procs.filter((p) => p.arrival === t).map((p) => p.id)];
    if (running && algo === "Tourniquet" && used === quantum) {
      queue = [...queue, running];
      running = null;
    }
    if (running && algo === "SRTF" && queue.some((id) => left.get(id)! < left.get(running!)!)) {
      queue = [...queue, running];
      running = null;
    }
    if (!running && queue.length) {
      const key = (id: string) => (algo === "SJF" || algo === "SRTF" ? left.get(id)! : 0);
      running = queue.reduce((a, b) => (key(b) < key(a) ? b : a));
      queue = queue.filter((id) => id !== running);
      used = 0;
    }
    if (!running) continue;
    const last = slots.at(-1);
    if (last && last.id === running && last.end === t) slots[slots.length - 1] = { ...last, end: t + 1 };
    else slots.push({ id: running, start: t, end: t + 1 });
    left.set(running, left.get(running)! - 1);
    used += 1;
    if (left.get(running) === 0) {
      ends.set(running, t + 1);
      running = null;
    }
  }
  const waits = procs.map((p) => ends.get(p.id)! - p.arrival - p.burst);
  return { slots, meanWait: waits.reduce((a, b) => a + b, 0) / procs.length };
}

const dotted = (n: number) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join(".");

export function subnet(address: string, prefix: number) {
  const bytes = address.trim().split(".");
  if (bytes.length !== 4 || bytes.some((b) => !/^\d{1,3}$/.test(b) || Number(b) > 255) || prefix < 1 || prefix > 30) return null;
  const ip = bytes.reduce((n, b) => ((n << 8) | Number(b)) >>> 0, 0);
  const mask = (0xffffffff << (32 - prefix)) >>> 0;
  const network = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  return { mask: dotted(mask), network: dotted(network), first: dotted(network + 1), last: dotted(broadcast - 1), broadcast: dotted(broadcast), hosts: broadcast - network - 1 };
}

export type Edge = [string, string, number];

/** États successifs de Dijkstra sur un graphe non orienté. */
export function dijkstra(nodes: string[], edges: Edge[], source: string) {
  let dist: Record<string, number> = Object.fromEntries(nodes.map((n) => [n, n === source ? 0 : Infinity]));
  let parent: Record<string, string> = {};
  let done: string[] = [];
  const steps = [{ current: "", done, dist, parent }];
  while (done.length < nodes.length) {
    const u = nodes.filter((n) => !done.includes(n)).reduce((a, b) => (dist[b] < dist[a] ? b : a));
    done = [...done, u];
    for (const [a, b, w] of edges) {
      const v = a === u ? b : b === u ? a : null;
      if (v && !done.includes(v) && dist[u] + w < dist[v]) {
        dist = { ...dist, [v]: dist[u] + w };
        parent = { ...parent, [v]: u };
      }
    }
    steps.push({ current: u, done, dist, parent });
  }
  return steps;
}

/** Arbre binaire de recherche équilibré d'exemple, rangé en tas (fils de i : 2i+1 et 2i+2). */
export const TREE = [50, 30, 70, 20, 40, 60, 80];
export type Order = "préfixe" | "infixe" | "postfixe" | "largeur";

export function traverse(order: Order): number[] {
  if (order === "largeur") return [...TREE];
  const walk = (i: number): number[] => {
    if (i >= TREE.length) return [];
    const [l, r, v] = [walk(2 * i + 1), walk(2 * i + 2), [TREE[i]]];
    return order === "préfixe" ? [...v, ...l, ...r] : order === "infixe" ? [...l, ...v, ...r] : [...l, ...r, ...v];
  };
  return walk(0);
}

/** Machine de Mealy « 101 » : état = longueur du préfixe reconnu (0, 1, 2). */
export function nextState101(state: number, bit: number) {
  if (state === 0) return { state: bit ? 1 : 0, output: 0 };
  if (state === 1) return { state: bit ? 1 : 2, output: 0 };
  return { state: bit ? 1 : 0, output: bit };
}

/** Facteur de réseau normalisé : N sources, pas d (en λ), déphasage β (degrés), angle θ (degrés). */
export function arrayFactor(n: number, d: number, beta: number, theta: number) {
  const psi = 2 * Math.PI * d * Math.cos((theta * Math.PI) / 180) + (beta * Math.PI) / 180;
  const s = Math.sin(psi / 2);
  return Math.abs(s) < 1e-9 ? 1 : Math.abs(Math.sin((n * psi) / 2) / (n * s));
}

/** Puissance reçue (dBm) en espace libre, distance en km et fréquence en MHz. */
export function friisDbm(pt: number, gt: number, gr: number, km: number, mhz: number) {
  return pt + gt + gr - (32.45 + 20 * Math.log10(km) + 20 * Math.log10(mhz));
}

/** Loi de la somme de n tirages de Bernoulli(1/2), en valeur centrée réduite. */
export function binomialMeanHistogram(n: number) {
  let c = 1;
  return Array.from({ length: n + 1 }, (_, k) => {
    if (k > 0) c = (c * (n - k + 1)) / k;
    return { z: (k - n / 2) / Math.sqrt(n / 4), p: c / 2 ** n };
  });
}

export const stepChain = (row: number[], p: number[][]) => p[0].map((_, j) => row.reduce((s, v, i) => s + v * p[i][j], 0));

export function stationary(p: number[][]) {
  let row: number[] = p.map((_, i) => (i === 0 ? 1 : 0));
  for (let i = 0; i < 500; i++) row = stepChain(row, p);
  return row;
}

/** Générateur pseudo-aléatoire reproductible (mulberry32), dans [0, 1[. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
