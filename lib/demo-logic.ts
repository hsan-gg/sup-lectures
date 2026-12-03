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

export type SortStep = { values: number[]; pair: [number, number] | null; swapped: boolean };

/** Tri à bulles du TD 2 : un état par comparaison, arrêt après un passage sans échange. */
export function bubbleSteps(input: number[]): SortStep[] {
  let values = [...input];
  const steps: SortStep[] = [{ values, pair: null, swapped: false }];
  for (let end = values.length - 1, moved = true; end > 0 && moved; end--) {
    moved = false;
    for (let j = 0; j < end; j++) {
      const swapped = values[j] > values[j + 1];
      if (swapped) {
        values = values.map((v, i) => (i === j ? values[j + 1] : i === j + 1 ? values[j] : v));
        moved = true;
      }
      steps.push({ values, pair: [j, j + 1], swapped });
    }
  }
  return steps;
}

/** Pile d'exécution de Fact(n) : empilement jusqu'à Fact(0), puis dépilement. */
export function factorialStack(n: number): { stack: number[]; result: number | null }[] {
  const down = Array.from({ length: n + 1 }, (_, d) => ({ stack: Array.from({ length: d + 1 }, (_, i) => n - i), result: null as number | null }));
  let result = 1;
  const up = Array.from({ length: n + 1 }, (_, k) => {
    result *= Math.max(k, 1);
    return { stack: Array.from({ length: n - k }, (_, i) => n - i), result: result as number | null };
  });
  return [...down, ...up];
}

/** Nombre d'appels de Fibo(n) récursif avec U1 = 0, U2 = 1. */
export function fiboCalls(n: number): number {
  return n <= 2 ? 1 : 1 + fiboCalls(n - 1) + fiboCalls(n - 2);
}

/** Somme inférieure de Lebesgue de f(x) = 4x(1−x) sur [0,1] avec n tranches : m{f ≥ y} = √(1−y). */
export function lebesgueLower(n: number): number {
  return Array.from({ length: n - 1 }, (_, k) => Math.sqrt(1 - (k + 1) / n) / n).reduce((a, b) => a + b, 0);
}

/** Somme de Riemann (points milieux) de la même fonction. */
export function riemannMid(n: number): number {
  return Array.from({ length: n }, (_, k) => (k + 0.5) / n).reduce((s, x) => s + (4 * x * (1 - x)) / n, 0);
}

/** Intégrale de n²x·e^(−nx) sur [a, +∞[. */
export function tailMass(n: number, a: number): number {
  return (1 + n * a) * Math.exp(-n * a);
}

/** Store and forward : K blocs égaux sur L liens, en secondes. */
export function pipelineDelay(blocks: number, links: number, bytes: number, bytesPerSecond: number): number {
  return ((links + blocks - 1) * bytes) / blocks / bytesPerSecond;
}

/** Division CRC (OU exclusif) : un état par bit de tête traité ; le dernier état porte le reste. */
export function crcSteps(message: string, generator: string): { bits: string; at: number | null }[] {
  let bits = message + "0".repeat(generator.length - 1);
  const steps: { bits: string; at: number | null }[] = [];
  for (let at = 0; at < message.length; at++) {
    if (bits[at] !== "1") continue;
    steps.push({ bits, at });
    bits = [...bits].map((b, i) => (i >= at && i < at + generator.length ? String(Number(b) ^ Number(generator[i - at])) : b)).join("");
  }
  return [...steps, { bits, at: null }];
}

/** Débit utile d'ALOHA (pur ou en tranches) pour un trafic offert G. */
export function aloha(g: number, slotted: boolean): number {
  return g * Math.exp(-(slotted ? 1 : 2) * g);
}

/** Efficacité d'une fenêtre de W trames, a = propagation / émission. */
export function windowEfficiency(w: number, a: number): number {
  return Math.min(1, w / (1 + 2 * a));
}

/** Indices de prix à partir de paniers [prix, quantité] : base puis année courante. */
export function priceIndices(base: number[][], now: number[][]) {
  const value = (prices: number[][], quantities: number[][]) => prices.reduce((s, [p], i) => s + p * quantities[i][1], 0);
  const laspeyres = (100 * value(now, base)) / value(base, base);
  const paasche = (100 * value(now, now)) / value(base, now);
  return { laspeyres, paasche, fisher: Math.sqrt(laspeyres * paasche) };
}

/** Probabilité de blocage d'Erlang B (récurrence). */
export function erlangB(traffic: number, circuits: number): number {
  return Array.from({ length: circuits }, (_, i) => i + 1).reduce((b, n) => (traffic * b) / (n + traffic * b), 1);
}

/** Code de procédure pénale, art. 122 : la peine d'emprisonnement encourue (en jours) classe l'infraction. */
export function classerInfraction(jours: number): "contravention" | "délit" | "crime" {
  if (jours > 5 * 365) return "crime";
  if (jours >= 16) return "délit";
  return "contravention";
}
