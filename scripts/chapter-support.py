"""Ajoute à chaque chapitre et résumé du S1 · P2 son animation et les PDF qui le concernent.

Usage : python3 scripts/chapter-support.py "~/Documents/supcom-drive/semestre 1/P2"
Relancer ne duplique rien : les blocs ajoutés sont délimités puis remplacés.
"""
import os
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
MESSAOUDI = "droit/cours/cours-messaoudi-2026-2027.pdf"

# Fichiers du dossier « morsi » (zip S1 extrait dans ~/Documents/morsi-s1) : destination dans public/pdf -> source
MORSI_ROOT = Path.home() / "Documents/morsi-s1/S1"
MORSI = {
    "antennes/cours/2024-ch5-ch6-choubani.pdf": "Antennes/Docs_Cours_TD_Quiz_Ex/Antennes_2024_Chapitres5&6_INDP1_ST.pdf",
    "antennes/cours/2024-rb-ch6-ouvertures.pdf": "Antennes/Antenne autre (Rim)/Pres_Ant_RB_INDP1-2024-2025_chapitre 6.pdf",
    "antennes/td/quiz5-corrige.pdf": "Antennes/Antenne autre (Rim)/Correction TD4_2024-2025.pdf",
    "antennes/td/exercices-nov2024.pdf": "Antennes/Docs_Cours_TD_Quiz_Ex/Exercices_Solutions_ANT_Nov2024_ST.pdf",
    "antennes/td/travaux-personnels-2024.pdf": "Antennes/Docs_Cours_TD_Quiz_Ex/TD_Travaux_Personnems_INDP1D&F 2024.pdf",
    "antennes/exam/exam-2019-enonce.pdf": "Antennes/Anciens examens Antennes Choubani/A_Juin2019_EXAMEN_HF_ANT_PRINCIPAL.pdf",
    "antennes/exam/exam-2021r-enonce.pdf": "Antennes/Anciens examens Antennes Choubani/A_Juill2021_EXAMEN_ANT_Rattrapge.pdf",
    "antennes/exam/exam-2022r-enonce.pdf": "Antennes/Anciens examens Antennes Choubani/A_Juin2022_EXAMEN_ANT_Rattrapge.pdf",
    "antennes/exam/exam-2024-corrige-officiel.pdf": "Antennes/Antenne autre (Rim)/Anciens Examens-Ant_2024/2024/Correction_Examen Antennes 2024_Session_Principale.pdf",
    "signal/exam/exam-2011-enonce.pdf": "Th├йorie du signal/AnciensExamensTheorieSignal2024/2011/DSsignal11tfinal.pdf",
    "signal/exam/exam-2012-corrige-officiel.pdf": "Th├йorie du signal/Theorie de signal/DS12corrig├й.pdf",
    "signal/exam/exam-2015-corrige-officiel.pdf": "Th├йorie du signal/Theorie de signal/DS_signal_correction_2015.pdf",
    "signal/exam/exam-2016-corrige-manuscrit.pdf": "_generated/signal-2016-corrections.pdf",
    "signal/td/recueil-2019.pdf": "Th├йorie du signal/Recueil d'exercices en traitement du Signal Janvier 2019.pdf",
    "signal/td/td-revision.pdf": "Th├йorie du signal/TDrev.pdf",
    "signal/td/quantification-optimale-corrige.pdf": "Th├йorie du signal/Theorie de signal/Exercice1QuantificationOptimaleCorrig├й.pdf",
    "signal/td/quantification-ex3-corrige.pdf": "Th├йorie du signal/Theorie de signal/ExerciceCorrigeQuantificationOptimale.pdf",
    "signal/td/tf-corrige.pdf": "Th├йorie du signal/Theorie de signal/ExerciceTFCorrig├й.pdf",
    "signal/td/autocorrelation-corrige-1.pdf": "Th├йorie du signal/Theorie de signal/CorrectionExerciceAutocorrelationp1.pdf",
    "signal/td/autocorrelation-corrige-2.pdf": "Th├йorie du signal/Theorie de signal/CorrectionExerciceAutoorrelationp2.pdf",
    "p1/hf/td-quiz3-solutions.pdf": "hyperfr├йquences/TD/Quiz3_Solutions_HF_Partie3_2024.pdf",
    "p1/hf/td-quiz4-solutions.pdf": "hyperfr├йquences/TD/Quiz4_Solutions-HF_Partie4_2024.pdf",
    "p1/reseaux/examens-ex-2022-corr.pdf": "Architectures et Fonctions des R├йseaux de T├йl├йcommunication/exams architechture reseaux/Examen 2022 Corrig├й.pdf",
    "p1/reseaux/td-td-4.pdf": "_generated/reseaux-td4.pdf",
    "p1/reseaux/td-td-4-corr.pdf": "Architectures et Fonctions des R├йseaux de T├йl├йcommunication/exams architechture reseaux/Correction - TD4.pdf",
    "p1/reseaux/td-td-1-ancien.pdf": "Architectures et Fonctions des R├йseaux de T├йl├йcommunication/exams architechture reseaux/TD1 - Error Control.pdf",
    "p1/reseaux/td-td-1-ancien-corr.pdf": "Architectures et Fonctions des R├йseaux de T├йl├йcommunication/exams architechture reseaux/Correction -TD1.pdf",
    "p1/reseaux/td-td-2-ancien.pdf": "Architectures et Fonctions des R├йseaux de T├йl├йcommunication/exams architechture reseaux/TD2 - Couche Physique.pdf",
    "p1/reseaux/td-td-2-ancien-corr.pdf": "Architectures et Fonctions des R├йseaux de T├йl├йcommunication/exams architechture reseaux/Correction -TD2.pdf",
    "circuits/td/td3-complement-enonce.pdf": "Circuits et Syst├иmes Num├йriques/DSs/TD_03.pdf",
    "circuits/td/td3-complement-corrige.pdf": "Circuits et Syst├иmes Num├йriques/DSs/T.D. 3 Corrig├й Logique s├йquentielle.pdf",
}


def morsi_files():
    for destination, source in MORSI.items():
        gs([MORSI_ROOT / source], PDF / destination)


# Fichiers du dossier « saif » (OneDrive_2026-12-02.zip extrait dans ~/Documents/saif-s1) : destination -> préfixes des composants du chemin
SAIF_ROOT = Path.home() / "Documents/saif-s1"
SIGNAL_HATEM = ["Semestre", "P2", "th", "Traitement de signal", "Traitement de signal"]
SAIF = {
    "signal/exam/exam-2008-enonce.pdf": SIGNAL_HATEM + ["Ex_signal_08.pdf"],
    "signal/exam/exam-2009-enonce.pdf": SIGNAL_HATEM + ["DS_signal_09.pdf"],
    "signal/exam/exam-2010-ds.pdf": SIGNAL_HATEM + ["DS_signal_10.pdf"],
    "signal/exam/exam-2010-examen.pdf": SIGNAL_HATEM + ["Ex_signal_10.pdf"],
    "signal/exam/exam-2014-complet.pdf": SIGNAL_HATEM + ["Ex_signal14.pdf"],
    "signal/exam/exam-2017-ds-fevrier.pdf": SIGNAL_HATEM + ["DS_signal_17.pdf"],
    "signal/exam/exam-2017-complet.pdf": SIGNAL_HATEM + ["Ex_signal_17.pdf"],
    "signal/exam/exam-2017r-enonce.pdf": SIGNAL_HATEM + ["Ex_Signal_Rat_17.pdf"],
    "signal/exam/exam-2018-complet.pdf": SIGNAL_HATEM + ["Ex_Signal_18.pdf"],
    "signal/exam/exam-2018r-enonce.pdf": SIGNAL_HATEM + ["Ex_Rattrapage_Signal_18.pdf"],
    "signal/exam/exam-2019-ds.pdf": SIGNAL_HATEM + ["DS_signal_2019.pdf"],
    "signal/exam/exam-2019-corrige.pdf": SIGNAL_HATEM + ["Correction Examen Signal 2018-2019.pdf"],
    "signal/exam/exam-2020-blanc.pdf": SIGNAL_HATEM + ["TS_Examen_blanc_2020.pdf"],
    "droit/exam/exam-2022-enonce.pdf": ["Semestre", "P2", "Droit", "examen droit des affaires rattrapage 2022.pdf"],
}


def resolve(root, parts):
    for part in parts:
        root = next(root / name for name in sorted(os.listdir(root)) if name.startswith(part))
    return root


def saif_files():
    for destination, parts in SAIF.items():
        gs([resolve(SAIF_ROOT, parts)], PDF / destination)


# (matière, chapitre) -> (animation MDX ou None, documents)
CHAPTERS = {
    ("signal", "1"): (None, [doc(SIALA, "Cours de M. Siala", (3, 89)), doc("signal/cours/riadh-chapitre-1.pdf", "Cours de Riadh, chapitre 1"), doc("signal/documents/seance-1.pdf", "Séance 1 de Hatem (diaporama)")]),
    ("signal", "2"): (None, [doc(SIALA, "Cours de M. Siala", (90, 199)), doc(RIADH, "Cours de Riadh", (15, 32)), doc(HATEM, "Support de Hatem", (5, 30)), doc("signal/documents/seance-2.pdf", "Séance 2 de Hatem (diaporama)"), doc("signal/documents/autocorrelation-rect.pdf", "Note de Hatem : autocorrélation de la porte"), doc("signal/documents/convolution-rect.pdf", "Note de Hatem : convolution de deux portes"), doc("signal/documents/note-28-10.pdf", "Note de Hatem du 28 octobre : corrélation et densités spectrales")]),
    ("signal", "3"): (None, [doc(SIALA, "Cours de M. Siala", (200, 293)), doc("signal/cours/riadh-chapitre-3.pdf", "Cours de Riadh, chapitre 3"), doc(HATEM, "Support de Hatem", (31, 34)), doc("signal/documents/seance-3.pdf", "Séance 3 de Hatem (diaporama)")]),
    ("signal", "4"): ("<DftDemo />", [doc(SIALA, "Cours de M. Siala", (294, 327)), doc(RIADH, "Cours de Riadh", (33, 51)), doc(HATEM, "Support de Hatem", (35, 44)), doc("signal/cours/hatem-seance-4-tftd-tfd.pdf", "Séance TFTD et TFD de Hatem"), doc("signal/documents/tftd-tfd-notes.pdf", "TFTD et TFD : notes manuscrites de Hatem")]),
    ("proba", "1"): ("<GaussBell />", [doc("proba/cours/chap4-loi-gaussienne.pdf", "Loi gaussienne")]),
    ("proba", "2"): ("<ConvergenceDemo />", [doc("proba/cours/chap5-convergence.pdf", "Convergence")]),
    ("proba", "3"): ("<TrajectoireDemo />", [doc("proba/cours/pa1-introduction-processus.pdf", "Introduction aux processus")]),
    ("proba", "4"): ("<PoissonDemo />", [doc("proba/cours/pa2-processus-poisson.pdf", "Processus de Poisson"), doc("proba/cours/poisson-polycopie.pdf", "Polycopié : processus de Poisson")]),
    ("proba", "5"): ("<MarkovDemo />", [doc("proba/cours/pa3-processus-markov.pdf", "Processus et chaînes de Markov")]),
    ("ip", "1"): ("<EthFrame />", [doc(HAMZA, "Cours de R. Hamza", (1, 55))]),
    ("ip", "2"): ("<Ipv4Header />", [doc(HAMZA, "Cours de R. Hamza", (56, 79))]),
    ("ip", "3"): ("<SousReseauDemo />", [doc(HAMZA, "Cours de R. Hamza", (80, 102))]),
    ("ip", "4"): ("<IcmpHeader />", [doc(HAMZA, "Cours de R. Hamza", (103, 122))]),
    ("circuits", "1"): ("<KarnaughDemo />", []),
    ("circuits", "2"): ("<CompteurDemo />", []),
    ("circuits", "3"): ("<AdditionneurDemo />", [doc(VHDL, "Cours VHDL : fondements", (1, 29))]),
    ("circuits", "4"): ("<CompteurDemo />", [doc(VHDL, "Cours VHDL : processus, composants, test bench", (30, 54))]),
    ("circuits", "5"): ("<Fsm101Demo />", [doc(VHDL, "Cours : machines à états", (55, 87))]),
    ("circuits", "6"): ("<LutDemo />", [doc(VHDL, "Cours : logique programmable et FPGA", (88, 157))]),
    ("antennes", "1"): ("<DiagrammeDemo />", [doc("antennes/cours/2025-ch1-rayonnement.pdf", "Cours 2025-2026, chapitre 1 : introduction"), doc("antennes/cours/2025-ch2-caracteristiques.pdf", "Cours 2025-2026, chapitre 2 : caractéristiques et antennes élémentaires")]),
    ("antennes", "2"): ("<DiagrammeDemo />", [doc("antennes/cours/2025-ch3-dipoles.pdf", "Cours 2025-2026, chapitre 3 : les dipôles")]),
    ("antennes", "3"): ("<ReseauDemo />", [doc("antennes/cours/2025-ch4-reseaux.pdf", "Cours 2025-2026, chapitre 4 : alignements et réseaux")]),
    ("antennes", "4"): ("", [doc("antennes/cours/2024-rb-ch6-ouvertures.pdf", "R. Barrak 2024-2025, chapitre 6 : ouvertures rayonnantes"), doc("antennes/cours/2024-ch5-ch6-choubani.pdf", "F. Choubani 2024, chapitres 5 et 6 : émission, réception, ouvertures")]),
    ("antennes", "5"): ("<LiaisonDemo />", [doc("antennes/cours/2025-ch5-bilan.pdf", "Cours 2025-2026, chapitre 5 : bilan de liaison"), doc("antennes/cours/2024-ch5-ch6-choubani.pdf", "F. Choubani 2024, chapitres 5 et 6 : émission, réception, ouvertures")]),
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
    ("droit", "1"): ("<NormesDemo />", [doc(MESSAOUDI, "Cours de H. Messaoudi", (1, 19))]),
    ("droit", "2"): ("<SocieteDemo />", [doc(MESSAOUDI, "Cours de H. Messaoudi", (20, 63)), doc("droit/cours/code-societes-commerciales-ar.pdf", "Code des sociétés commerciales, version arabe"), doc("droit/cours/decret-loi-2020-33-auto-entrepreneur.pdf", "Décret-loi 2020-33 : l'auto-entrepreneur"), doc("droit/cours/loi-2020-30-ess.pdf", "Loi 2020-30 : l'économie sociale et solidaire"), doc("droit/cours/decret-2022-765-crowdfunding.pdf", "Décret 2022-765 : le crowdfunding en valeurs mobilières"), doc("droit/cours/decret-15-2022-societes-citoyennes.pdf", "Décret-loi 15 de 2022 : les sociétés citoyennes (arabe)"), doc("droit/cours/statuts-types-societes-citoyennes.pdf", "Statuts types des sociétés citoyennes (arabe)")]),
    ("droit", "3"): ("<FondsDemo />", [doc(MESSAOUDI, "Cours de H. Messaoudi", (64, 75)), doc("droit/cours/loi-2018-52-rne.pdf", "Loi 2018-52 : le Registre national des entreprises")]),
    ("droit", "4"): ("<InfractionDemo />", [doc(MESSAOUDI, "Cours de H. Messaoudi", (76, 85))]),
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
    ("antennes", "4"): [MANUSCRIT],
    ("antennes", "5"): [ASTUCES, MANUSCRIT],
    ("circuits", "1"): [doc("circuits/resumes/combinatoire.pdf", "Résumé de logique combinatoire (Drive partagé)")],
    ("circuits", "2"): [doc("circuits/resumes/sequentiel.pdf", "Résumé de logique séquentielle (Drive partagé)")],
    ("circuits", "3"): [VHDL_RESUME],
    ("circuits", "4"): [VHDL_RESUME],
    ("proba", "1"): [doc("proba/resumes/vecteurs-gaussiens.pdf", "Résumé : vecteurs gaussiens (Drive partagé)")],
    ("proba", "2"): [doc("proba/resumes/convergence.pdf", "Résumé : convergence et théorèmes limites (Drive partagé)")],
    ("droit", "1"): [doc("droit/resumes/resume-general.pdf", "Résumé : introduction et droit de l'entreprise (dossier morsi)")],
    ("droit", "2"): [doc("droit/resumes/resume-chap1.pdf", "Résumé : constitution de la société (dossier morsi)"), doc("droit/resumes/tableau-familles.pdf", "Tableau comparatif des familles de sociétés (dossier morsi)")],
    ("droit", "3"): [doc("droit/resumes/resume-chap2.pdf", "Résumé : le commerçant et le fonds de commerce (dossier morsi)")],
    ("droit", "4"): [doc("droit/resumes/resume-chap3.pdf", "Résumé : le droit pénal des affaires (dossier morsi)")],
}


def summaries(drive):
    """Copie dans public/ les résumés pris hors de la période 2 (ou fournis en image)."""
    extra = drive.parent.parent.parent / "supcom-drive-extra"
    gs([extra / "antennes/supdrive/MOOC_fiche_antenne_v4.pdf"], PDF / "antennes/resumes/fiche-mooc.pdf")
    gs([extra / "resumes-p2/résumé combinatoire.pdf"], PDF / "circuits/resumes/combinatoire.pdf")
    gs([extra / "resumes-p2/résumé séquentiel.pdf"], PDF / "circuits/resumes/sequentiel.pdf")
    gs([drive.parent / "P1/Circuits et Systèmes Numériques/Résumé VHDL.pdf"], PDF / "circuits/resumes/vhdl.pdf")
    morsi = extra / "droit-morsi"
    for name in ("resume-general", "resume-chap1", "resume-chap2", "resume-chap3", "tableau-familles"):
        gs([morsi / f"{name}.pdf"], PDF / f"droit/resumes/{name}.pdf")
    for name in ("decret-15-2022-societes-citoyennes", "statuts-types-societes-citoyennes"):
        gs([morsi / f"{name}.pdf"], PDF / f"droit/cours/{name}.pdf")
    for name in ("exam-2020-enonce", "exam-2020-corrige", "exam-2023-enonce", "exam-2023-corrige"):
        gs([morsi / f"{name}.pdf"], PDF / f"droit/exam/{name}.pdf")
    for name in ("quiz1", "quiz2"):
        gs([morsi / f"{name}.pdf"], PDF / f"droit/td/{name}.pdf")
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
    "antennes": {"1": "diagramme", "2": "demi-onde", "3": "uniforme", "5": "friis"},
    "so": {"1": "cycle", "2": "etats", "3": "algorithmes", "4": "memoire-virtuelle"},
    "c": {"1": "variables", "2": "chaines", "3": "adresses", "4": "struct", "5": "operations", "6": "files"},
    "droit": {"1": "hierarchie", "2": "formes", "3": "fonds", "4": "classification"},
    "algo": {"7": "declaration", "8": "parcours", "8b": "double", "9": "file", "10": "parcours", "11": "dijkstra"},
}
C_SOURCES = {"4-structures": "4-C_programming (1).pdf", "5-listes": "5-C_programming.pdf", "6-piles-files": "6-C_programming.pdf"}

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


# versions les plus récentes du Drive officiel (dossier P2), à recopier telles quelles puis compresser
LATEST = {
    "antennes/cours/2025-ch1-rayonnement": ["antennes/Pres_Ant_RB_INDP1-2025-2026_chapitre 1.pdf"],
    "antennes/cours/2025-ch2-caracteristiques": ["antennes/Pres_Ant_INDP1-2025-2026_chapitre 2.pdf"],
    "antennes/cours/2025-ch3-dipoles": ["antennes/Pres_Ant_INDP1-2025-2026_chapitre 3.pdf"],
    "antennes/cours/2025-ch4-reseaux": ["antennes/Pres_Ant_INDP1-2025-2026_chapitre 4.pdf"],
    "antennes/cours/2025-ch5-bilan": ["antennes/Pres_Ant_RB_INDP1-chapitre 5.pdf"],
    "antennes/td/quiz1-2-corrige": ["antennes/TD/Correction Quiz1-2.pdf"],
    "antennes/td/td1-corrige": ["antennes/TD/Correction TD1_2025-2026.pdf"],
    "antennes/td/td2-corrige": ["antennes/TD/Correction TD2_Quiz3-2025-2026.pdf"],
    "algo/p2/chap7-pointeurs": ["algo/cours/Chapitre 7 Les pointeurs.pdf"],
    "algo/p2/chap8-listes-chainees": [f"algo/cours/CHAPITRE_8_SD_Dyn_Rec_listes_chainées_part_{n}.pdf" for n in (1, 2, 3)],
    "algo/p2/chap9-piles-files": ["algo/cours/Les piles et les files v2.pdf"],
    "algo/p2/chap10-arbres": ["algo/cours/Les_arbres_VF.pdf"],
    "algo/p2/chap11-graphes": ["algo/cours/Les graphes.pdf"],
}


def gs(sources, out, pages=None):
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["gs", "-dSAFER", "-dBATCH", "-dNOPAUSE", "-q", "-sDEVICE=pdfwrite", "-dPDFSETTINGS=/ebook",
                    *([f"-sPageList={pages}"] if pages else []), f"-sOutputFile={out}", *map(str, sources)], check=True)


def office_to_pdf(source, directory):
    subprocess.run(["soffice", f"-env:UserInstallation=file://{directory}/lo", "--headless", "--convert-to", "pdf",
                    "--outdir", str(directory), str(source)], check=True, capture_output=True, timeout=300)
    return Path(directory) / f"{source.stem}.pdf"


def signal_documents(drive):
    with tempfile.TemporaryDirectory() as tmp:
        for name, title, files in SIGNAL_EXTRA:
            out = PDF / f"signal/documents/{name}.pdf"
            sources = [drive / f for f in files]
            gs([office_to_pdf(f, tmp) if f.suffix == ".pptx" else f for f in sources], out)
    image = ROOT / "public/img/signal/dualite.png"
    image.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(drive / NOTES / "Dualité.png", image)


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
    shutil.copy(drive / "proba/TD/Processus de poisson (1).pdf", PDF / "proba/cours/poisson-polycopie.pdf")
    for name, sources in LATEST.items():
        gs([drive / f for f in sources], PDF / f"{name}.pdf")
    signal_documents(drive)
    summaries(drive)
    morsi_files()
    saif_files()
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
