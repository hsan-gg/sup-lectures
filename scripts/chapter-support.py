"""Ajoute à chaque chapitre et résumé du S1 · P2 son animation et les PDF qui le concernent.

Usage : python3 scripts/chapter-support.py "~/Documents/supcom-drive/semestre 1/P2"
Relancer ne duplique rien : les blocs ajoutés sont délimités puis remplacés.
"""
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "public/pdf"


def doc(path, title, pages=None):
    return (path, title, pages)


SIALA = "signal/cours/siala-cours-complet.pdf"
HATEM = "signal/cours/hatem-support-de-cours.pdf"
RIADH = "signal/cours/riadh-cours-2025.pdf"
HAMZA = "ip/cours/reseaux-locaux-et-ip-hamza-2024-2025.pdf"
VHDL = "circuits/cours/cours-vhdl-fsm-fpga.pdf"

# (matière, chapitre) -> (animation MDX ou None, documents)
CHAPTERS = {
    ("signal", "1"): (None, [doc(SIALA, "Cours de M. Siala", (3, 89)), doc("signal/cours/riadh-chapitre-1.pdf", "Cours de Riadh, chapitre 1")]),
    ("signal", "2"): (None, [doc(SIALA, "Cours de M. Siala", (90, 199)), doc(RIADH, "Cours de Riadh", (15, 32)), doc(HATEM, "Support de Hatem", (5, 30))]),
    ("signal", "3"): (None, [doc(SIALA, "Cours de M. Siala", (200, 293)), doc("signal/cours/riadh-chapitre-3.pdf", "Cours de Riadh, chapitre 3"), doc(HATEM, "Support de Hatem", (31, 34))]),
    ("signal", "4"): ("<DftDemo />", [doc(SIALA, "Cours de M. Siala", (294, 327)), doc(RIADH, "Cours de Riadh", (33, 51)), doc(HATEM, "Support de Hatem", (35, 44)), doc("signal/cours/hatem-seance-4-tftd-tfd.pdf", "Séance TFTD et TFD de Hatem")]),
    ("proba", "1"): ("<GaussBell />", [doc("proba/cours/chap4-loi-gaussienne.pdf", "Loi gaussienne")]),
    ("proba", "2"): ("<ConvergenceDemo />", [doc("proba/cours/chap5-convergence.pdf", "Convergence")]),
    ("proba", "3"): ("<TrajectoireDemo />", [doc("proba/cours/pa1-introduction-processus.pdf", "Introduction aux processus")]),
    ("proba", "4"): ("<PoissonDemo />", [doc("proba/cours/pa2-processus-poisson.pdf", "Processus de Poisson"), doc("proba/cours/poisson-polycopie.pdf", "Polycopié : processus de Poisson")]),
    ("proba", "5"): ("<MarkovDemo />", [doc("proba/cours/pa3-processus-markov.pdf", "Processus et chaînes de Markov")]),
    ("ip", "1"): ("<EthFrame />", [doc(HAMZA, "Cours de R. Hamza", (1, 55))]),
    ("ip", "2"): ("<Ipv4Header />", [doc(HAMZA, "Cours de R. Hamza", (56, 79))]),
    ("ip", "3"): ("<SousReseauDemo />", [doc(HAMZA, "Cours de R. Hamza", (80, 102))]),
    ("ip", "4"): ("<IcmpHeader />", [doc(HAMZA, "Cours de R. Hamza", (103, 122))]),
    ("circuits", "1"): ("<KarnaughDemo />", [doc("circuits/cours/recueil-logique-combinatoire.pdf", "Recueil de logique combinatoire"), doc("circuits/td/td1-corrige-officiel.pdf", "TD 1 corrigé")]),
    ("circuits", "2"): ("<CompteurDemo />", [doc("circuits/td/td2-corrige-officiel.pdf", "TD 2 corrigé (logique séquentielle)")]),
    ("circuits", "3"): ("<AdditionneurDemo />", [doc(VHDL, "Cours VHDL : fondements", (1, 29))]),
    ("circuits", "4"): ("<CompteurDemo />", [doc(VHDL, "Cours VHDL : processus, composants, test bench", (30, 54))]),
    ("circuits", "5"): ("<Fsm101Demo />", [doc(VHDL, "Cours : machines à états", (55, 87))]),
    ("circuits", "6"): ("<LutDemo />", [doc(VHDL, "Cours : logique programmable et FPGA", (88, 157))]),
    ("antennes", "1"): ("<DiagrammeDemo />", [doc("antennes/cours/rb1-rayonnement.pdf", "R. Barrak 2020, bases du rayonnement"), doc("antennes/cours/rb2-doublet-caracteristiques.pdf", "R. Barrak 2020, doublet de Hertz et caractéristiques"), doc("antennes/cours/fc1-fondements.pdf", "F. Choubani 2020, fondements théoriques"), doc("antennes/resume/astuces.pdf", "Astuces manuscrites"), doc("antennes/td/td1-corrige.pdf", "TD 1 corrigé")]),
    ("antennes", "2"): ("<DiagrammeDemo />", [doc("antennes/cours/rb3-dipoles.pdf", "R. Barrak 2020, les dipôles"), doc("antennes/cours/fc2-doublet.pdf", "F. Choubani 2020, doublet de Hertz"), doc("antennes/cours/fc3-antennes.pdf", "F. Choubani 2020, antennes filaires"), doc("antennes/resume/resume-manuscrit.pdf", "Résumé manuscrit"), doc("antennes/td/td2-corrige.pdf", "TD 2 corrigé")]),
    ("antennes", "3"): ("<ReseauDemo />", [doc("antennes/cours/rb4-reseaux.pdf", "R. Barrak 2020, alignements et réseaux"), doc("antennes/cours/fc4-reseaux.pdf", "F. Choubani 2020, groupement d'antennes"), doc("antennes/td/td3-corrige.pdf", "TD 3 corrigé"), doc("antennes/resume/resume-manuscrit.pdf", "Résumé manuscrit")]),
    ("antennes", "4"): ("<LiaisonDemo />", [doc("antennes/cours/rb5-bilan.pdf", "R. Barrak 2020, bilan de liaison"), doc("antennes/cours/fc5-emission-reception.pdf", "F. Choubani 2020, émission et réception"), doc("antennes/resume/astuces.pdf", "Astuces manuscrites"), doc("antennes/resume/resume-manuscrit.pdf", "Résumé manuscrit")]),
    ("so", "1"): ("<CycleDemo />", [doc("so/cours/ch1-architecture-des-ordinateurs.pdf", "Chapitre 1 : architecture")]),
    ("so", "2"): ("<EtatsDemo />", [doc("so/cours/ch2-introduction-aux-se.pdf", "Chapitre 2 : introduction aux SE")]),
    ("so", "3"): ("<OrdonnancementDemo />", [doc("so/cours/ch3-ordonnancement.pdf", "Chapitre 3 : ordonnancement")]),
    ("so", "4"): ("<PaginationDemo />", [doc("so/cours/ch4-memoire-partie1.pdf", "Chapitre 4 : mémoire, partie 1")]),
    ("c", "1"): ("<BitsDemo />", [doc("c/cours/1-c-programming.pdf", "Support : les bases")]),
    ("c", "2"): ("<TableauDemo />", [doc("c/cours/2-c-programming.pdf", "Support : tableaux, chaînes, fonctions")]),
    ("c", "3"): ("<PointeurDemo />", [doc("c/cours/3-pointeurs.pdf", "Support : pointeurs et mémoire")]),
    ("c", "4"): ("<StructDemo />", [doc("c/cours/4-structures.pdf", "Support : enregistrements")]),
    ("c", "5"): ("<ListeDemo />", [doc("c/cours/5-listes.pdf", "Support : listes chaînées")]),
    ("c", "6"): ("<PileFileDemo />", [doc("c/cours/6-piles-files.pdf", "Support : piles et files")]),
    ("algo", "7"): ("<PointeurDemo algo />", [doc("algo/p2/chap7-pointeurs.pdf", "Chapitre 7 : pointeurs")]),
    ("algo", "8"): ("<ListeDemo algo />", [doc("algo/seance-1-listes-chainees.pdf", "Listes chaînées, séance 1")]),
    ("algo", "8b"): ("<ListeDemo double algo />", [doc("algo/p2/chap8-listes-chainees.pdf", "Chapitre 8 : listes chaînées")]),
    ("algo", "9"): ("<PileFileDemo />", [doc("algo/p2/chap9-piles-files.pdf", "Chapitre 9 : piles et files")]),
    ("algo", "10"): ("<ArbreDemo />", [doc("algo/p2/chap10-arbres.pdf", "Chapitre 10 : arbres")]),
    ("algo", "11"): ("<DijkstraDemo />", [doc("algo/p2/chap11-graphes.pdf", "Chapitre 11 : graphes")]),
    ("anglais", "1"): (None, [doc("anglais/course1.pdf", "Unit 1")]),
    ("anglais", "2"): (None, [doc("anglais/course2.pdf", "Unit 2")]),
    ("anglais", "3"): (None, [doc("anglais/course3.pdf", "Unit 3")]),
}
SE_RESUME = "so/cours/resume-amir-abbes.pdf"
ASTUCES = doc("antennes/resume/astuces.pdf", "Astuces manuscrites (A. Abbes)")
MANUSCRIT = doc("antennes/resume/resume-manuscrit.pdf", "Résumé manuscrit (A. Abbes)")
VHDL_RESUME = doc("circuits/resumes/vhdl.pdf", "Résumé VHDL (Drive, période 1)")

# les pages « résumé » ne montrent que des documents de synthèse ; absent d'ici = aucun résumé trouvé
RESUMES = {
    ("so", "1"): [doc(SE_RESUME, "Résumé SE (A. Abbes) : ordinateur et système", (1, 1))],
    ("so", "2"): [doc(SE_RESUME, "Résumé SE (A. Abbes) : système et processus", (1, 2))],
    ("so", "3"): [doc(SE_RESUME, "Résumé SE (A. Abbes) : gestion des processus", (2, 2))],
    ("so", "4"): [doc(SE_RESUME, "Résumé SE (A. Abbes) : mémoire et calcul d'adresse", (3, 4))],
    ("antennes", "1"): [ASTUCES, doc("antennes/resumes/fiche-mooc.pdf", "Fiche A. C. Lepage (Télécom ParisTech) : caractéristiques des antennes")],
    ("antennes", "2"): [MANUSCRIT],
    ("antennes", "3"): [MANUSCRIT],
    ("antennes", "4"): [ASTUCES, MANUSCRIT],
    ("circuits", "1"): [doc("circuits/resumes/combinatoire.pdf", "Résumé de logique combinatoire (Drive partagé)")],
    ("circuits", "2"): [doc("circuits/resumes/sequentiel.pdf", "Résumé de logique séquentielle (Drive partagé)")],
    ("circuits", "3"): [VHDL_RESUME],
    ("circuits", "4"): [VHDL_RESUME],
    ("proba", "1"): [doc("proba/resumes/vecteurs-gaussiens.pdf", "Résumé : vecteurs gaussiens (Drive partagé)")],
    ("proba", "2"): [doc("proba/resumes/convergence.pdf", "Résumé : convergence et théorèmes limites (Drive partagé)")],
}


def summaries(drive):
    """Copie dans public/ les résumés pris hors de la période 2 (ou fournis en image)."""
    extra = drive.parent.parent.parent / "supcom-drive-extra"
    gs([extra / "antennes/supdrive/MOOC_fiche_antenne_v4.pdf"], PDF / "antennes/resumes/fiche-mooc.pdf")
    gs([extra / "resumes-p2/résumé combinatoire.pdf"], PDF / "circuits/resumes/combinatoire.pdf")
    gs([extra / "resumes-p2/résumé séquentiel.pdf"], PDF / "circuits/resumes/sequentiel.pdf")
    gs([drive.parent / "P1/Circuits et Systèmes Numériques/Résumé VHDL.pdf"], PDF / "circuits/resumes/vhdl.pdf")
    out = PDF / "proba/resumes"
    out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for name, image in (("vecteurs-gaussiens", "Rés-Vecteur Gaussien.png"), ("convergence", "Rés-CONVERGENCE.png")):
            shutil.copy(office_to_pdf(extra / "resumes-p2" / image, tmp), out / f"{name}.pdf")


# section de cours (id du titre) que chaque animation illustre ; dans un résumé : après les méthodes
SECTIONS = {
    "signal": {"4": "methodes"},
    "proba": {"1": "methodes", "2": "tlc", "3": "ex-cosphase", "4": "inter-arrivees", "5": "asymptotique"},
    "ip": {"1": "methodes", "2": "methodes", "3": "methode-calcul", "4": "methodes"},
    "circuits": {"1": "karnaugh", "2": "analyse", "3": "architecture", "4": "bascule", "5": "detecteur", "6": "lut"},
    "antennes": {"1": "diagramme", "2": "demi-onde", "3": "uniforme", "4": "friis"},
    "so": {"1": "cycle", "2": "etats", "3": "algorithmes", "4": "memoire-virtuelle"},
    "c": {"1": "variables", "2": "chaines", "3": "adresses", "4": "struct", "5": "operations", "6": "files"},
    "algo": {"7": "declaration", "8": "parcours", "8b": "double", "9": "file", "10": "parcours", "11": "dijkstra"},
}
C_SOURCES = {"4-structures": "4-C_programming (1).pdf", "5-listes": "5-C_programming.pdf", "6-piles-files": "6-C_programming.pdf"}

# documents copiés (et compressés) avant d'être référencés : destination -> source
ANTENNAS = "antennes/gba-antenne_/"
SHARED = {
    "rb1-rayonnement": "Chapitre1_RB.pdf", "rb2-doublet-caracteristiques": "Chapitre2_RB.pdf", "rb3-dipoles": "Chapitre3_RB (1).pdf",
    "rb4-reseaux": "Chapitre4_RB.pdf", "rb5-bilan": "Chapitre5_RB.pdf", "fc1-fondements": "Chapitre1_FC.pdf",
    "fc2-doublet": "Chapitre2_FC.pdf", "fc3-antennes": "Chapitre3_FC (2).pdf", "fc4-reseaux": "Chapitre4-FC.pdf",
    "fc5-emission-reception": "Chapitre5_FC.pdf",
}
HATEM = "theorie du signal/cours hatem/"
NOTES = "theorie du signal/notes hatem/"
SIGNAL_EXTRA = [
    ("seance-1", "Séance 1 (diaporama)", [HATEM + "Séance 1 Théorie du Signal.pptx"]),
    ("seance-2", "Séance 2 (diaporama)", [HATEM + "Séance 2 Théorie du Signal.pptx"]),
    ("seance-3", "Séance 3 (diaporama)", [HATEM + "Séance 3 Théorie du Signal.pptx"]),
    ("tftd-tfd-notes", "TFTD et TFD : notes manuscrites", [HATEM + f"TFTD_et_TFD/p{n}.pdf" for n in range(1, 12)]),
    ("tftd-tfd-exercices", "TFTD et TFD : exercices", [HATEM + "TFTD_et_TFD/TFTDTFDExercices.pdf"]),
    ("autocorrelation-rect", "Autocorrélation de la porte", [NOTES + "AutocorrelationRecta(t).pdf"]),
    ("convolution-rect", "Convolution de deux portes", [NOTES + "Rect_aconvolueRect_c.pdf"]),
    ("td1-commun-fin", "Fin de l'exercice 1 du TD commun 1", [NOTES + "Finex1TD1commun.pdf"]),
    ("note-28-10", "Note du 28 octobre", [NOTES + "Nouvelle Note 2026-10-28 09-20-51 Nvb .pdf"]),
]


# pages retirées avant publication : elles affichent le numéro personnel de l'enseignant
KEPT_PAGES = {"fc1-fondements": "2-52", "fc2-doublet": "2-44", "fc3-antennes": "2-15", "fc4-reseaux": "2-15,17-19",
              "fc5-emission-reception": "2-29"}


def gs(sources, out, pages=None):
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["gs", "-dSAFER", "-dBATCH", "-dNOPAUSE", "-q", "-sDEVICE=pdfwrite", "-dPDFSETTINGS=/ebook",
                    *([f"-sPageList={pages}"] if pages else []), f"-sOutputFile={out}", *map(str, sources)], check=True)


def office_to_pdf(source, directory):
    subprocess.run(["soffice", f"-env:UserInstallation=file://{directory}/lo", "--headless", "--convert-to", "pdf",
                    "--outdir", str(directory), str(source)], check=True, capture_output=True, timeout=300)
    return Path(directory) / f"{source.stem}.pdf"


def signal_documents(drive):
    parts = [f'# Documents de Hatem Boujemaa\n\n<p className="sub">Théorie du signal : diaporamas, exercices et notes manuscrites du Drive, non relus.</p>']
    with tempfile.TemporaryDirectory() as tmp:
        for name, title, files in SIGNAL_EXTRA:
            out = PDF / f"signal/documents/{name}.pdf"
            sources = [drive / f for f in files]
            gs([office_to_pdf(f, tmp) if f.suffix == ".pptx" else f for f in sources], out)
            parts.append(f'<h2 id="{name}">{title}</h2>\n\n<PdfDoc src="/pdf/signal/documents/{name}.pdf" titre="{title} ({pages_of(out)} pages)" />')
    image = ROOT / "public/img/signal/dualite.png"
    image.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(drive / NOTES / "Dualité.png", image)
    parts.append('<h2 id="dualite">Dualité</h2>\n\n<Figure src="/img/signal/dualite.png" alt="Note manuscrite sur la dualité de la transformée de Fourier">\n\nNote sur la dualité\n\n</Figure>')
    page = ROOT / "app/signal/documents/page.mdx"
    page.parent.mkdir(parents=True, exist_ok=True)
    page.write_text('export const metadata = {\n  title: "Documents de H. Boujemaa",\n  description: "Diaporamas, exercices et notes de théorie du signal.",\n};\n\n' + "\n\n".join(parts) + "\n")


def pages_of(path):
    info = subprocess.run(["pdfinfo", str(path)], capture_output=True, text=True, check=True).stdout
    return int(re.search(r"Pages:\s+(\d+)", info)[1])


def tag(subject, chapter, item):
    path, title, pages = item
    source = PDF / path
    if not source.is_file():
        raise FileNotFoundError(source)
    if pages:
        first, last = pages
        path = f"{subject}/chapitres/ch{chapter}-{source.stem}-p{first}-{last}.pdf"
        out = PDF / path
        if not out.exists():
            out.parent.mkdir(parents=True, exist_ok=True)
            subprocess.run(["gs", "-dSAFER", "-dBATCH", "-dNOPAUSE", "-q", "-sDEVICE=pdfwrite", "-dPDFSETTINGS=/ebook",
                            f"-dFirstPage={first}", f"-dLastPage={last}", f"-sOutputFile={out}", str(source)], check=True)
        title = f"{title}, pages {first} à {last}"
        source = out
    return f'<PdfDoc src="/pdf/{path}" titre="{title} ({pages_of(source)} pages)" />'


def block(name, body):
    return f"{{/* {name}:debut */}}\n\n{body}\n\n{{/* {name}:fin */}}"


def update(page, subject, chapter, demo, docs):
    text = re.sub(r"\{/\* (anim|support):debut \*/\}[\s\S]*?\{/\* \1:fin \*/\}\n*", "", page.read_text())
    # animation seulement si la page ne montre pas déjà cette figure
    if demo and demo.split()[0].rstrip("/>") not in text:
        section = "methodes" if page.parent.name.startswith("resume") else SECTIONS[subject][chapter]
        heading = re.search(rf'<h[23] id="{section}">.*', text)
        if not heading:
            raise ValueError(f"{page} : section « {section} » introuvable")
        # fin de la section : avant le titre ou le bloc PDF suivant
        following = re.compile(r"^(<h[23] id=|\{/\* support:debut)", re.M).search(text, heading.end())
        position = following.start() if following else len(text.rstrip()) + 1
        text = text[:position].rstrip() + "\n\n" + block("anim", demo) + "\n\n" + text[position:]
    tags = [tag(subject, chapter, d) for d in docs]
    tags = [t for t in tags if t.split('"')[1] not in re.findall(r'<PdfDoc src="([^"]+)"', text)]
    if tags:
        heading = "Résumés en PDF" if page.parent.name.startswith("resume") else "Les PDF de ce chapitre"
        body = f'<h2 id="support">{heading}</h2>\n\n' + "\n\n".join(tags)
        text = text.rstrip() + "\n\n" + block("support", body) + "\n"
    page.write_text(text)


def main():
    drive = Path(sys.argv[1]).expanduser()
    for name, original in C_SOURCES.items():
        shutil.copy(drive / "C" / original, PDF / f"c/cours/{name}.pdf")
    shared = drive.parent.parent.parent / "supcom-drive-extra" / ANTENNAS
    for name, original in SHARED.items():
        gs([shared / original], PDF / f"antennes/cours/{name}.pdf", KEPT_PAGES.get(name))
    shutil.copy(drive / "proba/TD/Processus de poisson (1).pdf", PDF / "proba/cours/poisson-polycopie.pdf")
    signal_documents(drive)
    summaries(drive)
    count = 0
    for (subject, chapter), (demo, docs) in CHAPTERS.items():
        for kind in ("cours", "resume"):
            page = ROOT / f"app/{subject}/{kind}-ch{chapter}/page.mdx"
            if page.exists():
                update(page, subject, chapter, demo, docs if kind == "cours" else RESUMES.get((subject, chapter), []))
                count += 1
    print(f"{count} pages mises à jour")


if __name__ == "__main__":
    main()
