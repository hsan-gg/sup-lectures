# Sup'Com Révisions INDP1

Site de révision pour l'INDP1 de Sup'Com (semestre 1, période 2) : cours complets, TD et examens corrigés,
quiz, flashcards et démos interactives. Première matière en ligne : **théorie du signal** (cours de M. Siala).

Next.js (App Router) en export statique, contenu en MDX, formules LaTeX rendues au build par KaTeX
(`remark-math` + `rehype-katex`) : aucune dépendance à un CDN au chargement.

## Développement

```bash
npm install
npm run dev          # http://localhost:3000
```

Sous Arch Linux : `sudo pacman -S nodejs npm` (Node 20.9 ou plus récent).

## Vérifications

```bash
npm run check:content   # dollars, accolades et composants des fichiers MDX
npm run lint
npm run build           # génère l'index de recherche puis le site statique dans out/
npx serve out           # aperçu du build
```

## Déploiement (Vercel)

Le projet est prévu pour Vercel avec le preset **Next.js** : chaque push sur `main` déclenche un build de production.

1. Sur vercel.com : *Add New → Project*, importer le dépôt GitHub `supcom-revisions`.
2. Laisser le preset Next.js et les commandes par défaut (`npm run build`, sortie gérée par Next).
3. *Deploy*. Les déploiements suivants partent automatiquement à chaque push.

En ligne de commande : `npx vercel` (aperçu) puis `npx vercel --prod`.

## Organisation

```
app/                    pages ; une page = un dossier avec page.mdx (ou page.tsx)
  signal/               théorie du signal : cours-ch1…4, td1…3, exam-AAAA, fiches, examen-blanc
components/
  mdx/blocks.tsx        <Def> <Thm> <Piege> <Note> <Exercice> <Corrige> <Indices> <Indice>
                        <Methode> <Reponse> <Lacune> <Figure> <Cards> <Card>
  quiz/                 <Quiz id="ch1" /> et <Flashcards id="ch1" />
  demos/                démos interactives (SVG) : convolution, autocorrélation, Fourier,
                        repliement, TFD/Dirichlet, quantificateur, Lloyd-Max
content/quiz, content/cards   questions et cartes (TypeScript, LaTeX entre $…$)
lib/nav.ts              ordre des pages (barre latérale, précédent/suivant, progression)
scripts/build-index.mjs index de recherche + liste des exercices (lancé avant dev et build)
scripts/check-mdx.mjs   contrôle des fichiers MDX
public/signal/          figures
```

### Écrire une page

- Formules : `$…$` en ligne, et pour les blocs `$$` seul sur sa ligne, la formule, puis `$$` seul sur sa ligne.
- Hors formules, échapper `{`, `}` et `<` (`\{`, `\}`, `&lt;`).
- Un exercice :

```mdx
<Exercice page="signal/td1" id="ex1">

<h3 id="ex1">Exercice 1 — Titre</h3>

<Enonce>

Énoncé…

</Enonce>

<Indices>
<Indice>Premier indice.</Indice>
<Indice>Deuxième indice.</Indice>
</Indices>

<Corrige>

Corrigé…

<Reponse>$E_x=1$</Reponse>

<Methode>Ce qu'il faut retenir.</Methode>

</Corrige>

</Exercice>
```

La progression (« maîtrisé ») et les meilleurs scores aux quiz sont stockés dans le navigateur (localStorage).
