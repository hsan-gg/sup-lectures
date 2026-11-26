"""Génère les matières du S1 · P1 à partir d'une copie locale du Drive.

Usage : python3 scripts/import-p1.py "~/Documents/supcom-drive/semestre 1/P1"
Les PDF sont compressés dans public/pdf/p1/, les pages écrites dans app/<slug>/
et la navigation dans lib/nav-p1.ts. Les pages cours-ch* et resume-ch* écrites à la main sont conservées
(vérifier ensuite le texte d'accueil de la matière, régénéré).
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unicodedata
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# dossier du Drive -> (slug, nom, icône)
SUBJECTS = {
    "Mathématiques pour les TIC": ("maths-tic", "Mathématiques pour les TIC", "∫"),
    "Probabilités et processus aléatoires": ("proba-p1", "Probabilités et processus", "🎯"),
    "Circuits et Systèmes Numériques": ("circuits-p1", "Circuits et systèmes", "🔋"),
    "Hyperfréquences": ("hf", "Hyperfréquences", "〰️"),
    "Architectures et Fonctions des Réseaux de Télécommunication": ("reseaux", "Architectures des réseaux", "🛰️"),
    "Introduction aux Technologies du monde digital": ("telecom", "Introduction au monde digital", "📶"),
    "Macroéconomie": ("macro", "Macroéconomie", "📈"),
    "Management de l’Entreprise": ("management", "Management de l'entreprise", "🏢"),
    "Français I": ("francais", "Français I", "📜"),
}
GROUPS = ("Cours", "Résumés", "TD", "Examens")


def slugify(text):
    ascii_text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", ascii_text.lower()).strip("-")


def title_of(stem):
    t = re.sub(r"\s+", " ", stem.replace("-", " ")).strip()
    t = re.sub(r"(?i)^chap(?:itre)? ?(\d)", r"Chapitre \1", t)
    t = re.sub(r"(?i)\bcorr\b", "corrigé", t)
    return t[0].upper() + t[1:]


def group_of(rel):
    parts = [p.lower() for p in rel.parts[:-1]]
    if any(p in ("exams", "examens", "ds") for p in parts):
        return "Examens"
    if any(p in ("td", "projets") for p in parts):
        return "TD"
    return "Résumés" if re.search(r"(?i)r[ée]sum|astuce", rel.name) else "Cours"


def to_pdf(src, dest):
    """Convertit si besoin puis compresse ; garde la version la plus légère."""
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        with src.open("rb") as f:
            is_pdf = f.read(5) == b"%PDF-"
        if not is_pdf:
            copy = tmp / ("doc" + (src.suffix or ".odt"))
            shutil.copy(src, copy)
            subprocess.run(
                ["soffice", f"-env:UserInstallation=file://{tmp}/lo", "--headless",
                 "--convert-to", "pdf", "--outdir", str(tmp), str(copy)],
                check=True, capture_output=True, timeout=300)
            src = tmp / "doc.pdf"
        small = tmp / "small.pdf"
        best = src
        if src.stat().st_size > 400_000:
            done = subprocess.run(
                ["gs", "-dSAFER", "-dBATCH", "-dNOPAUSE", "-q", "-sDEVICE=pdfwrite",
                 "-dPDFSETTINGS=/ebook", f"-sOutputFile={small}", str(src)],
                capture_output=True, timeout=600)
            if done.returncode == 0 and small.stat().st_size < src.stat().st_size:
                best = small
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy(best, dest)
    info = subprocess.run(["pdfinfo", str(dest)], capture_output=True, text=True, check=True).stdout
    return int(re.search(r"Pages:\s+(\d+)", info)[1])


def mdx(title, description, body):
    return (f"export const metadata = {{\n  title: {json.dumps(title, ensure_ascii=False)},\n"
            f"  description: {json.dumps(description, ensure_ascii=False)},\n}};\n\n{body}\n")


def doc_tag(d):
    plural = "s" if d["pages"] > 1 else ""
    return f'<PdfDoc src="{d["url"]}" titre="{d["title"]} ({d["pages"]} page{plural})" />'


def write_page(slug, path, title, description, body):
    page = ROOT / "app" / slug / path / "page.mdx"
    page.parent.mkdir(parents=True, exist_ok=True)
    page.write_text(mdx(title, description, body))


def written_page(slug, directory, group):
    """Entrée de navigation d'une page rédigée à la main."""
    text = (ROOT / "app" / slug / directory / "page.mdx").read_text()
    heading = re.search(r'title: "([^"]+)"', text)[1]
    label = f"Ch. {directory.rsplit('ch', 1)[1]}"
    return {"href": f"/{slug}/{directory}", "label": label, "title": heading, "group": group,
            **({"track": True} if group == "Cours" else {})}


def build(folder, source):
    slug, name, icon = SUBJECTS[folder]
    jobs, skipped = [], []
    for src in sorted((source / folder).rglob("*")):
        if not src.is_file():
            continue
        rel = src.relative_to(source / folder)
        if src.suffix == ".txt":
            skipped.append(rel.name)
            continue
        stem = rel.stem if src.suffix in (".pdf", ".docx", ".pptx") else rel.name
        jobs.append((src, group_of(rel), title_of(stem), slugify(stem)))

    seen = Counter()
    for index, (src, group, title, key) in enumerate(jobs):
        seen[group, key] += 1
        if seen[group, key] > 1:
            jobs[index] = (src, group, title, f"{key}-{seen[group, key]}")

    def run(job):
        src, group, title, key = job
        url = f"/pdf/p1/{slug}/{slugify(group)}-{key}.pdf"
        try:
            pages = to_pdf(src, ROOT / "public" / url.lstrip("/"))
        except (subprocess.SubprocessError, OSError, TypeError) as error:
            print(f"ÉCHEC {src}: {error}", file=sys.stderr)
            return None
        return {"group": group, "title": title, "key": key, "url": url, "pages": pages}

    with ThreadPoolExecutor(max_workers=6) as pool:
        docs = [d for d in pool.map(run, jobs) if d]

    # pages de la barre latérale : une par chapitre, par TD et par année d'examen
    pages = {g: {} for g in GROUPS}
    for d in docs:
        label = re.sub(r"(?i)\s*(\+ ?)?\b(corrigé|rattrapage|controle|contrôle|partie ?\d|v\d|ex\d)\b.*$", "", d["title"]).strip() or d["title"]
        if d["group"] == "Examens":
            year = re.search(r"20\d\d", d["title"])
            label = year[0] if year else label
        same = next((known for known in pages[d["group"]] if slugify(known) == slugify(label)), label)
        pages[d["group"]].setdefault(same, []).append(d)

    written = sorted(p.parent.name for p in (ROOT / "app" / slug).glob("cours-ch[0-9]*/page.mdx"))
    nav = [{"href": f"/{slug}", "label": "Accueil", "title": name, "group": "Accueil"}]
    nav.extend(written_page(slug, d, "Cours") for d in written)

    summaries = sorted(p.parent.name for p in (ROOT / "app" / slug).glob("resume-ch[0-9]*/page.mdx"))
    cards = []
    for group in GROUPS:
        if group == "Résumés":
            nav.extend(written_page(slug, d, "Résumés") for d in summaries)
        items = pages[group]
        if not items:
            continue
        links = []
        order = sorted(items, reverse=group == "Examens")
        if group == "Examens":
            nav.append({"href": f"/{slug}/examens", "label": "Tous les examens", "title": "Examens", "group": group})
        for label in order:
            path = f"{slugify(group)}-{slugify(label)}"
            title = f"Examen {label}" if group == "Examens" else label
            body = f'# {title}\n\n<p className="sub">{name}, semestre 1, période 1. Documents du Drive.</p>\n\n'
            body += "\n\n".join(doc_tag(d) for d in sorted(items[label], key=lambda d: (len(d["title"]), d["title"])))
            write_page(slug, path, title, f"{name} : {title}, documents consultables en ligne.", body)
            nav.append({"href": f"/{slug}/{path}", "label": label, "title": title, "group": group,
                        **({"track": True} if group == "Cours" else {})})
            n = len(items[label])
            links.append(f'<Card href="/{slug}/{path}" titre="{title}">{n} document{"s" if n > 1 else ""}</Card>')
        if group == "Examens":
            index = f'# Examens\n\n<p className="sub">{name} : du plus récent au plus ancien.</p>\n\n<Cards>\n\n' + "\n\n".join(links) + "\n\n</Cards>"
            write_page(slug, "examens", "Examens", f"Sujets d'examen de {name}.", index)
        heading = "Travaux dirigés" if group == "TD" else group
        cards.append(f'<h2 id="{slugify(group)}">{heading}</h2>\n\n<Cards>\n\n' + "\n\n".join(links) + "\n\n</Cards>")

    intro = [f"# {name}", f'<p className="sub">INDP1 · semestre 1, période 1 · {len(docs)} documents du Drive.</p>']
    if written:
        chapter_cards = "\n\n".join(
            f'<Card href="{p["href"]}" titre="{p["label"]}">{p["title"]}</Card>' for p in nav if p["href"].rsplit("/", 1)[1] in written)
        intro.append(f'<h2 id="redige">Chapitres rédigés</h2>\n\n<Cards>\n\n{chapter_cards}\n\n</Cards>')
    intro.append("<Lacune>\n\nCette matière donne accès aux documents du Drive, chapitre par chapitre. "
                 "Les cours rédigés, corrigés détaillés, quiz et flashcards du reste du site ne sont pas encore écrits pour elle, "
                 "et les documents joints n'ont pas été relus."
                 + (f" Fichiers non repris : {', '.join(skipped)}." if skipped else "") + "\n\n</Lacune>")
    write_page(slug, "", name, f"INDP1, semestre 1, période 1 : cours, TD et examens de {name}.", "\n\n".join(intro + cards))

    component = "".join(w.capitalize() for w in slug.split("-"))
    template = (ROOT / "app/antennes/layout.tsx").read_text()
    layout = (template.replace('import { antennes } from "@/lib/nav";', f'import {{ subjectP1 }} from "@/lib/nav-p1";')
              .replace("AntennesLayout", f"{component}Layout").replace("subject={antennes}", f'subject={{subjectP1("{slug}")}}'))
    (ROOT / "app" / slug / "layout.tsx").write_text(layout)
    print(f"{slug}: {len(docs)}/{len(jobs)} documents, {len(nav)} pages")
    return {"slug": slug, "name": name, "pages": nav}, {"name": name, "slug": slug, "icon": icon}


def main():
    source = Path(sys.argv[1]).expanduser()
    shutil.rmtree(ROOT / "public/pdf/p1", ignore_errors=True)
    built = [build(folder, source) for folder in SUBJECTS]
    dump = lambda value: json.dumps(value, ensure_ascii=False, indent=2)
    (ROOT / "lib/nav-p1.ts").write_text(
        "// Généré par scripts/import-p1.py : ne pas modifier à la main.\n"
        'import type { Subject } from "@/lib/nav";\n\n'
        f"export const subjectsP1: Subject[] = {dump([s for s, _ in built])};\n\n"
        f"export const tilesP1 = {dump([t for _, t in built])};\n\n"
        "export function subjectP1(slug: string): Subject {\n"
        "  const subject = subjectsP1.find((s) => s.slug === slug);\n"
        "  if (!subject) throw new Error(`Matière inconnue : ${slug}`);\n"
        "  return subject;\n}\n")


if __name__ == "__main__":
    main()
