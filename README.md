# Sup'Lectures INDP1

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

## Mises à jour depuis le Drive

```bash
npm run check:drive              # nouveaux fichiers, fichiers modifiés ou disparus (ne modifie rien)
npm run check:drive -- --apply   # reconstruit les PDF modifiés déjà placés et corrige les nombres de pages
npm run check:drive -- --ack     # après avoir placé les nouveaux fichiers à la main : tout marquer comme vu
```

Les correspondances sont dans `scripts/drive-sources.json` (fichier du Drive → PDF du site) ; pour un nouveau
document, l'ajouter à une page puis compléter son champ `site`. Règle : afficher la version la plus récente,
et garder l'ancienne tant qu'aucune plus récente n'existe. Contrôle du script :
`python3 -B scripts/drive-updates.py --selftest`.

## Déploiement (Vercel)

Le projet est prévu pour Vercel avec le preset **Next.js** : chaque push sur `main` déclenche un build de production.

1. Sur vercel.com : *Add New → Project*, importer le dépôt GitHub `supcom-revisions`.
2. Laisser le preset Next.js et les commandes par défaut (`npm run build`, sortie gérée par Next).
3. *Deploy*. Les déploiements suivants partent automatiquement à chaque push.

En ligne de commande : `npx vercel` (aperçu) puis `npx vercel --prod`.

## Organisation

```
app/                    pages ; une page = un dossier avec page.mdx (ou page.tsx)
  signal/               théorie du signal : cours-ch1…4, resume, resume-ch1…4, td1…3, exam-AAAA, examens
  proba/                probabilités : cours-ch1…5, resume, resume-ch1…5, td4, td5, exam-AAAA, examens
  circuits/             circuits et systèmes numériques : cours-ch1…6, td1, td2, recueil, ateliers, exam-*, resume-ch1…6
  cisco/                CCNA 1 (NetAcad ITN) : m1…m17, examen, commandes
  ip/                   réseaux locaux et IP : cours-ch1…4, resume, resume-ch1…4, td1…3, qcm, exam-AAAA, examens
  print/                sources MDX des corrigés PDF (non indexées, hors navigation)
components/
  mdx/blocks.tsx        <Def> <Thm> <Piege> <Note> <Exercice> <Corrige> <Indices> <Indice>
                        <Methode> <Reponse> <Lacune> <Figure> <Cards> <Card> <PdfDoc>
                        <Ressources> <Ressource>
  Frequence.tsx         tableau de fréquence des thèmes d'examen (données : content/examens.ts)
  quiz/                 <Quiz id="ch1" /> et <Flashcards id="ch1" />
  demos/                démos interactives (SVG) : convolution, autocorrélation, Fourier,
                        repliement, TFD/Dirichlet, quantificateur, Lloyd-Max
content/quiz, content/cards   questions et cartes (TypeScript, LaTeX entre $…$) : ch1…4 (signal), pr1…5 (probabilités), ip1…4 (réseaux IP), cisco.ts (cn1…cn17), circuits.ts (cc1…cc6)
content/examens*.ts     classement par thème des exercices d'examen (statistiques des résumés)
lib/nav.ts              ordre des pages (barre latérale, précédent/suivant, progression)
scripts/build-index.mjs index de recherche + liste des exercices (lancé avant dev et build)
scripts/check-mdx.mjs   contrôle des fichiers MDX
scripts/make-pdfs.mjs   imprime app/print/* en PDF (Chromium) dans public/pdf/
scripts/serve.mjs       sert out/ en local (`npm run preview` : build puis serveur)
public/signal/          figures
public/pdf/<matière>/   énoncés copiés du Drive et corrigés PDF générés
```

### TD et examens en PDF

Chaque TD et chaque examen affiche l'énoncé du Drive et un corrigé PDF. Le corrigé est écrit en MDX dans `app/print/<page>/page.mdx` (énoncé, corrigé, réponse, méthode ; les énoncés et les indices ne sont pas imprimés), puis généré :

```bash
npm run build
node scripts/make-pdfs.mjs signal/td1    # ou sans argument pour tous
npm run build                            # reprend les PDF générés
```

Ajouter la cible dans `scripts/make-pdfs.mjs` pour une nouvelle page.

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

## Blocs de code

Les blocs ``` avec un langage (`vhdl`, `c`, `cisco`, `tcl`, `text`…) sont colorés au build par `rehype-highlight` ; le langage `cisco` (IOS) est défini dans `lib/highlight-ios.mjs`. Les couleurs suivent le thème clair ou sombre (`.hljs-*` dans `app/globals.css`).
