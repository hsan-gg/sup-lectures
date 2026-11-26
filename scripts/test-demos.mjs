// Contrôle la logique des animations contre des résultats établis (TD, cours, calcul à la main).
// Usage : npm run test:demos
import assert from "node:assert/strict";
import { arrayFactor, dijkstra, friisDbm, paging, schedule, subnet, traverse, nextState101, binomialMeanHistogram, stationary } from "../lib/demo-logic.ts";

const refs = [0,0,0,1,0,3,1,0,1,5,0,1,4,0,1,0,3,1,0,6,6,0,0]; // TD 4 SO
assert.equal(paging(refs, 3, "FIFO").at(-1).faults, 10);
assert.equal(paging(refs, 3, "LRU").at(-1).faults, 7);
assert.equal(paging(refs, 3, "Seconde chance").at(-1).faults, 7);
assert.equal(paging(refs, 3, "OPT").at(-1).faults, 7);

const ps = [{ id: "A", arrival: 0, burst: 5 }, { id: "B", arrival: 1, burst: 2 }, { id: "C", arrival: 2, burst: 5 }, { id: "D", arrival: 3, burst: 3 }];
assert.equal(schedule(ps, "SRTF", 1).meanWait, 3.25);
const convoy = [{ id: "P1", arrival: 0, burst: 24 }, { id: "P2", arrival: 0, burst: 3 }, { id: "P3", arrival: 0, burst: 3 }];
assert.equal(schedule(convoy, "FCFS", 1).meanWait, 17);
assert.equal(schedule(convoy, "SJF", 1).meanWait, 3);
assert.equal(schedule(convoy, "Tourniquet", 4).meanWait, 17 / 3);

assert.deepEqual(subnet("192.168.10.77", 26), { mask: "255.255.255.192", network: "192.168.10.64", first: "192.168.10.65", last: "192.168.10.126", broadcast: "192.168.10.127", hosts: 62 });
assert.equal(subnet("192.168.10.999", 26), null);

const edges = [["A","B",1],["A","C",2],["B","D",2],["B","F",3],["C","D",3],["C","E",4],["D","F",3],["D","G",3],["D","E",2],["E","G",5],["F","G",4]];
assert.equal(dijkstra("ABCDEFG".split(""), edges, "A").at(-1).dist.G, 6);

assert.deepEqual(traverse("préfixe"), [50, 30, 20, 40, 70, 60, 80]);
assert.deepEqual(traverse("infixe"), [20, 30, 40, 50, 60, 70, 80]);
assert.deepEqual(traverse("postfixe"), [20, 40, 30, 60, 80, 70, 50]);
assert.deepEqual(traverse("largeur"), [50, 30, 70, 20, 40, 60, 80]);

let state = 0; const out = [];
for (const bit of [1, 0, 1, 0, 1]) { const r = nextState101(state, bit); state = r.state; out.push(r.output); }
assert.deepEqual(out, [0, 0, 1, 0, 1]); // détection avec chevauchement

assert.ok(Math.abs(arrayFactor(6, 0.5, 0, 90) - 1) < 1e-9);
assert.ok(Math.abs(friisDbm(30, 0, 0, 1, 1000) - (30 - 92.45)) < 0.01);
assert.ok(Math.abs(binomialMeanHistogram(10).reduce((a, b) => a + b.p, 0) - 1) < 1e-9);
const pi = stationary([[0.9, 0.1], [0.5, 0.5]]);
assert.ok(Math.abs(pi[0] - 5 / 6) < 1e-9);
console.log("Logique des animations : OK");
