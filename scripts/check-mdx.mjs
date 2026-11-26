// Vérifications rapides des fichiers MDX (sans dépendance) :
// dollars non appariés, accolades ou chevrons hors formules, composants inconnus.
// Usage : node scripts/check-mdx.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const KNOWN = new Set([
  "Def", "Thm", "Piege", "Note", "Methode", "Reponse", "Lacune", "Enonce", "Exercice", "Corrige", "Indices", "Indice",
  "Figure", "Cards", "Card", "RiemannLebesgueDemo", "SuiteDemo", "SautDemo", "DiracDemo", "MaillageDemo", "CommutationDemo", "EncapsulationDemo", "CrcDemo", "AlohaDemo", "FenetreDemo", "DebitsDemo", "CircuitDemo", "PibDemo", "IndiceDemo", "TravailDemo", "FriseDemo", "EchantillonDemo", "ModulationDemo", "TrameDemo", "ErlangDemo", "SwotDemo", "DecisionDemo", "EcolesDemo", "StructureDemo", "SeuilDemo", "CritereDemo", "NormesDemo", "ContratDemo", "FondsDemo", "ProcedureDemo", "SocieteDemo", "RetractationDemo", "BoucleDemo", "TriDemo", "ParametreDemo", "PileAppelsDemo", "FiboDemo", "EnregistrementDemo", "FichierDemo", "BitsDemo", "TableauDemo", "PointeurDemo", "StructDemo", "ListeDemo", "PileFileDemo", "ArbreDemo", "DijkstraDemo", "CycleDemo", "EtatsDemo", "OrdonnancementDemo", "PaginationDemo", "SousReseauDemo", "DiagrammeDemo", "ReseauDemo", "LiaisonDemo", "ConvergenceDemo", "TrajectoireDemo", "PoissonDemo", "MarkovDemo", "KarnaughDemo", "CompteurDemo", "Fsm101Demo", "AdditionneurDemo", "LutDemo", "TableWrap", "Quiz", "Flashcards", "SolTools", "Maitrise", "ConvolutionDemo", "AliasDemo",
  "LloydDemo", "AutocorrDemo", "FourierDemo", "DftDemo", "QuantizerDemo", "PdfDoc", "Ressources", "Ressource", "Frequence", "GaussBell", "EthFrame", "Ipv4Header", "IcmpHeader",
]);
const HTML = new Set(["p", "b", "i", "a", "br", "sub", "sup", "span", "h2", "h3", "h4", "table", "thead", "tbody", "tr", "td", "th", "div", "ul", "ol", "li", "small"]);

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith(".mdx")) out.push(p);
  }
  return out;
}

let errors = 0;
const report = (file, line, msg) => {
  errors++;
  console.log(`${file}:${line}: ${msg}`);
};

for (const file of walk("app")) {
  const src = readFileSync(file, "utf8");
  // retirer l'export metadata et les blocs $$ … $$
  const lines = src.split("\n");
  let inDisplay = false;
  let inExport = false;
  let inFence = false;
  const stack = [];
  lines.forEach((rawLine, k) => {
    let raw = rawLine;
    const n = k + 1;
    if (raw.startsWith("export ")) inExport = !raw.trim().endsWith(";");
    else if (inExport) {
      if (raw.trim().endsWith(";")) inExport = false;
      return;
    }
    if (raw.startsWith("export ")) return;
    if (raw.trim().startsWith("```")) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    if (raw.trim() === "$$") {
      inDisplay = !inDisplay;
      return;
    }
    if (inDisplay) {
      if (raw.trim() === "") report(file, n, "ligne vide dans un bloc $$");
      return;
    }
    raw = raw.replace(/`[^`]*`/g, "C");
    raw = raw.replace(/\{\/\*.*?\*\/\}/g, ""); // commentaires MDX
    const dollars = (raw.replace(/\\\$/g, "").match(/\$/g) ?? []).length;
    if (dollars % 2) report(file, n, "nombre impair de $");
    let rest = raw.replace(/\$\$[^$]+\$\$|\$[^$]+\$/g, "M");
    // attributs entre accolades autorisés dans les balises (width={...})
    const tags = rest.match(/<\/?([A-Za-z][A-Za-z0-9]*)((?:\s+[A-Za-z]+(?:="[^"]*"|=\{[^}]*\})?)*)\s*\/?>/g) ?? [];
    for (const t of tags) {
      const name = t.match(/<\/?([A-Za-z][A-Za-z0-9]*)/)[1];
      if (/^[A-Z]/.test(name) && !KNOWN.has(name)) report(file, n, `composant inconnu <${name}>`);
      if (/^[a-z]/.test(name) && !HTML.has(name)) report(file, n, `balise HTML inattendue <${name}>`);
      if (/^[A-Z]/.test(name) && !t.endsWith("/>")) {
        if (t.startsWith("</")) {
          const top = stack.pop();
          if (top !== name) report(file, n, `fermeture </${name}> alors que <${top}> est ouvert`);
        } else stack.push(name);
      }
    }
    rest = rest.replace(/<\/?([A-Za-z][A-Za-z0-9]*)((?:\s+[A-Za-z]+(?:="[^"]*"|=\{[^}]*\})?)*)\s*\/?>/g, "");
    rest = rest.replace(/\\[{}<>[\]*_`~\\]/g, "");
    if (/[{}]/.test(rest)) report(file, n, "accolade hors formule");
    if (/</.test(rest)) report(file, n, "chevron < hors formule");
  });
  if (inDisplay) report(file, lines.length, "bloc $$ non fermé");
  if (stack.length) report(file, lines.length, `composants non fermés : ${stack.join(", ")}`);
}

if (errors) {
  console.log(`\n${errors} problème(s).`);
  process.exit(1);
}
console.log("MDX : aucun problème détecté.");
