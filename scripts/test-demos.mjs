// Contrôle la logique des animations contre des résultats établis (TD, cours, calcul à la main).
// Usage : npm run test:demos
import assert from "node:assert/strict";
import { erlangB, priceIndices, pipelineDelay, crcSteps, aloha, windowEfficiency, lebesgueLower, riemannMid, tailMass, bubbleSteps, factorialStack, fiboCalls, arrayFactor, dijkstra, friisDbm, paging, schedule, subnet, traverse, nextState101, binomialMeanHistogram, stationary, classerInfraction } from "../lib/demo-logic.ts";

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
assert.equal(classerInfraction(15), "contravention");
assert.equal(classerInfraction(16), "délit");
assert.equal(classerInfraction(5 * 365), "délit"); // exactement 5 ans : pas encore un crime
assert.equal(classerInfraction(5 * 365 + 1), "crime");
console.log("Logique des animations : OK");

assert.deepEqual(bubbleSteps([5, 2, 1, 10, 5]).at(-1).values, [1, 2, 5, 5, 10]);
assert.equal(bubbleSteps([1, 2, 3]).length, 3); // un passage sans échange : arrêt
assert.equal(factorialStack(5).at(-1).result, 120);
assert.equal(Math.max(...factorialStack(5).map((s) => s.stack.length)), 6);
assert.deepEqual([1, 2, 3, 4, 5, 6].map(fiboCalls), [1, 1, 3, 5, 9, 15]); // cours, ch. 4
console.log("animations de P1 : OK");

const low = [4, 16, 256].map(lebesgueLower);
assert.ok(low[0] < low[1] && low[1] < low[2] && low[2] < 2 / 3 && 2 / 3 - low[2] < 0.005);
assert.ok(Math.abs(riemannMid(200) - 2 / 3) < 1e-4);
assert.equal(tailMass(5, 0), 1);
assert.ok(tailMass(40, 0.5) < 1e-6);
console.log("animations maths TIC : OK");

assert.equal(pipelineDelay(1, 3, 240, 240), 3); // cours : un bloc, trois liens
assert.ok(Math.abs(pipelineDelay(5, 3, 240, 240) - 1.4) < 1e-12);
assert.deepEqual(crcSteps("110111", "111").at(-1), { bits: "00000011", at: null }); // cours : reste 11
assert.ok(Math.abs(aloha(0.5, false) - 1 / (2 * Math.E)) < 1e-12 && Math.abs(aloha(1, true) - 1 / Math.E) < 1e-12);
assert.equal(windowEfficiency(1, 2), 0.2);
assert.equal(windowEfficiency(8, 2), 1);
console.log("animations réseaux : OK");

const base = [[50, 100], [10, 80], [15, 60]];
const i2021 = priceIndices(base, [[60, 90], [12, 85], [18, 65]]);
assert.ok(Math.abs(i2021.laspeyres - 120) < 1e-9 && Math.abs(i2021.paasche - 120) < 1e-9);
const i2022 = priceIndices(base, [[75, 80], [15, 90], [22, 70]]);
assert.equal(i2022.laspeyres.toFixed(2), "149.55");
assert.equal(i2022.paasche.toFixed(2), "149.41");
console.log("animations macro : OK");

assert.ok(Math.abs(erlangB(2, 2) - 0.4) < 1e-12);
assert.ok(erlangB(4, 10) <= 0.01 && erlangB(4, 9) > 0.01); // cours : 10 circuits à 1 %
assert.ok(erlangB(4, 7) <= 0.1 && erlangB(4, 6) > 0.1);
console.log("animations télécom : OK");
