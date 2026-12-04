import { subjectsP1, tilesP1 } from "@/lib/nav-p1";

export type NavPage = {
  /** chemin complet, sans extension (ex. "/signal/cours-ch1") */
  href: string;
  /** libellé court pour la barre latérale */
  label: string;
  /** titre long (fil d'Ariane, précédent / suivant) */
  title: string;
  group: "Accueil" | "Cours" | "TD" | "Examens" | "Résumés";
  /** compte dans la barre de progression de la matière */
  track?: boolean;
};

export type Subject = {
  slug: string;
  name: string;
  pages: NavPage[];
};

export const signal: Subject = {
  slug: "signal",
  name: "Théorie du signal",
  pages: [
    { href: "/signal", label: "Accueil Signal", title: "Théorie du signal", group: "Accueil" },
    { href: "/signal/cours", label: "Sommaire et formulaire", title: "Cours — sommaire", group: "Cours" },
    { href: "/signal/cours-ch1", label: "Ch. 1 — Introduction", title: "Ch. 1 — Introduction générale", group: "Cours", track: true },
    { href: "/signal/cours-ch2", label: "Ch. 2 — Signaux continus", title: "Ch. 2 — Signaux continus déterministes", group: "Cours", track: true },
    { href: "/signal/cours-ch3", label: "Ch. 3 — Échantillonnage", title: "Ch. 3 — Échantillonnage et quantification", group: "Cours", track: true },
    { href: "/signal/cours-ch4", label: "Ch. 4 — Signaux discrets", title: "Ch. 4 — Signaux discrets déterministes", group: "Cours", track: true },
    { href: "/signal/td1", label: "TD 1 — Corrélation, Fourier", title: "TD 1 — Corrélation, énergie, Fourier", group: "TD" },
    { href: "/signal/td2", label: "TD 2 — Échantillonnage", title: "TD 2 — Échantillonnage et quantification", group: "TD" },
    { href: "/signal/td3", label: "TD 3 — TFTD, TFD, TZ", title: "TD 3 — TFTD, TFD, transformée en Z", group: "TD" },
    { href: "/signal/td4", label: "TD 4 — Recueil", title: "TD 4 — Recueil, révision et exercices corrigés", group: "TD" },
    { href: "/signal/examens", label: "Tous les examens", title: "Examens corrigés", group: "Examens" },
    { href: "/signal/exam-2025", label: "2025", title: "Examen 2025", group: "Examens" },
    { href: "/signal/exam-2023", label: "2023", title: "Examen 2023", group: "Examens" },
    { href: "/signal/exam-2022", label: "2022", title: "Examen 2022", group: "Examens" },
    { href: "/signal/exam-2021", label: "2021", title: "Examen 2021", group: "Examens" },
    { href: "/signal/exam-2020", label: "2020 blanc", title: "Examen blanc de juillet 2020", group: "Examens" },
    { href: "/signal/exam-2019", label: "2019", title: "DS 2019 et examen 2018-2019", group: "Examens" },
    { href: "/signal/exam-2018", label: "2018", title: "Examen 2018", group: "Examens" },
    { href: "/signal/exam-2018r", label: "2018 rattrapage", title: "Rattrapage de juin 2018", group: "Examens" },
    { href: "/signal/exam-2017", label: "2017", title: "Examen 2017", group: "Examens" },
    { href: "/signal/exam-2017r", label: "2017 rattrapage", title: "Rattrapage du 12 juin 2017", group: "Examens" },
    { href: "/signal/exam-2016", label: "2016", title: "Examen 2016", group: "Examens" },
    { href: "/signal/exam-2015", label: "2015", title: "Examen 2015", group: "Examens" },
    { href: "/signal/exam-2014", label: "2014", title: "Examen 2014", group: "Examens" },
    { href: "/signal/exam-2013", label: "2013", title: "Examen 2013", group: "Examens" },
    { href: "/signal/exam-hatem", label: "Hatem", title: "Examen de H. Boujemaa (page 2)", group: "Examens" },
    { href: "/signal/exam-2012", label: "2012", title: "Examen 2012", group: "Examens" },
    { href: "/signal/exam-2011", label: "2011", title: "DS d'avril 2011", group: "Examens" },
    { href: "/signal/exam-2010", label: "2010", title: "DS et examen 2010", group: "Examens" },
    { href: "/signal/exam-2009", label: "2009", title: "DS de 2009", group: "Examens" },
    { href: "/signal/exam-2008", label: "2008", title: "Examen du 19 mai 2008", group: "Examens" },
    { href: "/signal/resume", label: "Vue d'ensemble et statistiques", title: "Résumés et statistiques d'examens", group: "Résumés" },
    { href: "/signal/resume-ch1", label: "Ch. 1 — Introduction", title: "Résumé du chapitre 1", group: "Résumés" },
    { href: "/signal/resume-ch2", label: "Ch. 2 — Signaux continus", title: "Résumé du chapitre 2", group: "Résumés" },
    { href: "/signal/resume-ch3", label: "Ch. 3 — Échantillonnage", title: "Résumé du chapitre 3", group: "Résumés" },
    { href: "/signal/resume-ch4", label: "Ch. 4 — Signaux discrets", title: "Résumé du chapitre 4", group: "Résumés" },
  ],
};

export const proba: Subject = {
  slug: "proba",
  name: "Probabilités",
  pages: [
    { href: "/proba", label: "Accueil Probabilités", title: "Probabilités", group: "Accueil" },
    { href: "/proba/cours-ch1", label: "Ch. 1 — Loi gaussienne", title: "Ch. 1 — Étude de la loi gaussienne", group: "Cours", track: true },
    { href: "/proba/cours-ch2", label: "Ch. 2 — Convergence", title: "Ch. 2 — Convergence de suites de variables aléatoires", group: "Cours", track: true },
    { href: "/proba/cours-ch3", label: "Ch. 3 — Processus aléatoires", title: "Ch. 3 — Introduction aux processus aléatoires", group: "Cours", track: true },
    { href: "/proba/cours-ch4", label: "Ch. 4 — Processus de Poisson", title: "Ch. 4 — Processus de Poisson", group: "Cours", track: true },
    { href: "/proba/cours-ch5", label: "Ch. 5 — Chaînes de Markov", title: "Ch. 5 — Chaînes de Markov", group: "Cours", track: true },
    { href: "/proba/td4", label: "TD 4 — Gaussienne", title: "TD 4 — Loi gaussienne et convergence", group: "TD" },
    { href: "/proba/td5", label: "TD 5 — Processus", title: "TD 5 — Processus stochastiques", group: "TD" },
    { href: "/proba/examens", label: "Tous les examens", title: "Examens corrigés", group: "Examens" },
    { href: "/proba/exam-2025", label: "2025", title: "Examen du 6 janvier 2025", group: "Examens" },
    { href: "/proba/exam-2024", label: "2024", title: "Examen 2023/2024", group: "Examens" },
    { href: "/proba/exam-2023", label: "2023", title: "Examen 2022/2023", group: "Examens" },
    { href: "/proba/exam-2022", label: "2022", title: "Examen 2021/2022", group: "Examens" },
    { href: "/proba/exam-2021", label: "2021", title: "Examen du 2 février 2021", group: "Examens" },
    { href: "/proba/exam-2020", label: "2020", title: "Examen du 6 janvier 2020", group: "Examens" },
    { href: "/proba/exam-2017", label: "2017", title: "Examen 2016/2017", group: "Examens" },
    { href: "/proba/exam-2016m", label: "2016 mai", title: "Rattrapage de mai 2016", group: "Examens" },
    { href: "/proba/exam-2016r", label: "2016 rat.", title: "Rattrapage 2015/2016 (2 h)", group: "Examens" },
    { href: "/proba/exam-2013", label: "2013", title: "Examen de mars 2013", group: "Examens" },
    { href: "/proba/resume", label: "Vue d'ensemble et statistiques", title: "Résumés et statistiques d'examens", group: "Résumés" },
    { href: "/proba/resume-ch1", label: "Ch. 1 — Loi gaussienne", title: "Résumé du chapitre 1", group: "Résumés" },
    { href: "/proba/resume-ch2", label: "Ch. 2 — Convergence", title: "Résumé du chapitre 2", group: "Résumés" },
    { href: "/proba/resume-ch3", label: "Ch. 3 — Processus", title: "Résumé du chapitre 3", group: "Résumés" },
    { href: "/proba/resume-ch4", label: "Ch. 4 — Poisson", title: "Résumé du chapitre 4", group: "Résumés" },
    { href: "/proba/resume-ch5", label: "Ch. 5 — Markov", title: "Résumé du chapitre 5", group: "Résumés" },
  ],
};

export const ip: Subject = {
  slug: "ip",
  name: "Réseaux locaux et IP",
  pages: [
    { href: "/ip", label: "Accueil Réseaux IP", title: "Réseaux locaux et IP", group: "Accueil" },
    { href: "/ip/cours-ch1", label: "Ch. 1 — Ethernet", title: "Ch. 1 — Réseaux locaux Ethernet", group: "Cours", track: true },
    { href: "/ip/cours-ch2", label: "Ch. 2 — IPv4", title: "Ch. 2 — La couche réseau : le protocole IPv4", group: "Cours", track: true },
    { href: "/ip/cours-ch3", label: "Ch. 3 — Sous-réseaux, routage", title: "Ch. 3 — Sous-réseaux, VLSM et routage", group: "Cours", track: true },
    { href: "/ip/cours-ch4", label: "Ch. 4 — ARP et ICMP", title: "Ch. 4 — Protocoles ARP et ICMP", group: "Cours", track: true },
    { href: "/ip/td1", label: "TD 1 — Ethernet", title: "TD 1 — Ethernet, CSMA/CD, commutation", group: "TD" },
    { href: "/ip/td2", label: "TD 2 — IPv4", title: "TD 2 — Adressage IPv4 et sous-réseaux", group: "TD" },
    { href: "/ip/td3", label: "TD 3 — ARP, ICMP", title: "TD 3 — ARP et ICMP", group: "TD" },
    { href: "/ip/qcm", label: "QCM", title: "QCM de réseaux", group: "TD" },
    { href: "/ip/examens", label: "Tous les examens", title: "Examens corrigés", group: "Examens" },
    { href: "/ip/exam-2025", label: "2025", title: "Examen du 7 janvier 2025", group: "Examens" },
    { href: "/ip/exam-2024", label: "2024", title: "Examen du 2 janvier 2024", group: "Examens" },
    { href: "/ip/exam-2023", label: "2023", title: "Examen du 3 janvier 2023", group: "Examens" },
    { href: "/ip/exam-2022", label: "2022", title: "Examen du 4 janvier 2022", group: "Examens" },
    { href: "/ip/exam-2021", label: "2021", title: "Examen « 2021 » (daté du 4 février 2020)", group: "Examens" },
    { href: "/ip/resume", label: "Vue d'ensemble et statistiques", title: "Résumés et statistiques d'examens", group: "Résumés" },
    { href: "/ip/resume-ch1", label: "Ch. 1 — Ethernet", title: "Résumé du chapitre 1", group: "Résumés" },
    { href: "/ip/resume-ch2", label: "Ch. 2 — IPv4", title: "Résumé du chapitre 2", group: "Résumés" },
    { href: "/ip/resume-ch3", label: "Ch. 3 — Sous-réseaux", title: "Résumé du chapitre 3", group: "Résumés" },
    { href: "/ip/resume-ch4", label: "Ch. 4 — ARP et ICMP", title: "Résumé du chapitre 4", group: "Résumés" },
  ],
};

export const cisco: Subject = {
  slug: "cisco",
  name: "CCNA 1 (Cisco)",
  pages: [
    { href: "/cisco", label: "Accueil CCNA 1", title: "CCNA 1 — Introduction to Networks", group: "Accueil" },
    { href: "/cisco/m1", label: "M1 — Les réseaux aujourd'hui", title: "Module 1 — Les réseaux aujourd'hui", group: "Cours", track: true },
    { href: "/cisco/m2", label: "M2 — Configuration de base d'un switch et des terminaux", title: "Module 2 — Configuration de base d'un switch et des terminaux", group: "Cours", track: true },
    { href: "/cisco/m3", label: "M3 — Protocoles et modèles", title: "Module 3 — Protocoles et modèles", group: "Cours", track: true },
    { href: "/cisco/m4", label: "M4 — Couche physique", title: "Module 4 — Couche physique", group: "Cours", track: true },
    { href: "/cisco/m5", label: "M5 — Systèmes de numération", title: "Module 5 — Systèmes de numération", group: "Cours", track: true },
    { href: "/cisco/m6", label: "M6 — Couche liaison de données", title: "Module 6 — Couche liaison de données", group: "Cours", track: true },
    { href: "/cisco/m7", label: "M7 — Commutation Ethernet", title: "Module 7 — Commutation Ethernet", group: "Cours", track: true },
    { href: "/cisco/m8", label: "M8 — Couche réseau", title: "Module 8 — Couche réseau", group: "Cours", track: true },
    { href: "/cisco/m9", label: "M9 — Résolution d'adresse", title: "Module 9 — Résolution d'adresse", group: "Cours", track: true },
    { href: "/cisco/m10", label: "M10 — Configuration de base d'un routeur", title: "Module 10 — Configuration de base d'un routeur", group: "Cours", track: true },
    { href: "/cisco/m11", label: "M11 — Adressage IPv4", title: "Module 11 — Adressage IPv4", group: "Cours", track: true },
    { href: "/cisco/m12", label: "M12 — Adressage IPv6", title: "Module 12 — Adressage IPv6", group: "Cours", track: true },
    { href: "/cisco/m13", label: "M13 — ICMP", title: "Module 13 — ICMP", group: "Cours", track: true },
    { href: "/cisco/m14", label: "M14 — Couche transport", title: "Module 14 — Couche transport", group: "Cours", track: true },
    { href: "/cisco/m15", label: "M15 — Couche application", title: "Module 15 — Couche application", group: "Cours", track: true },
    { href: "/cisco/m16", label: "M16 — Fondamentaux de la sécurité réseau", title: "Module 16 — Fondamentaux de la sécurité réseau", group: "Cours", track: true },
    { href: "/cisco/m17", label: "M17 — Construire un petit réseau", title: "Module 17 — Construire un petit réseau", group: "Cours", track: true },
    { href: "/cisco/labs", label: "Labs Packet Tracer", title: "Labs Packet Tracer", group: "TD" },
    { href: "/cisco/questions", label: "Vos questions", title: "Vos questions de cours", group: "TD" },
    { href: "/cisco/validations", label: "Validations", title: "Préparation aux examens de validation", group: "Examens" },
    { href: "/cisco/examen-blanc", label: "Examen blanc", title: "Examen blanc CCNA 1", group: "Examens" },
    { href: "/cisco/examen", label: "Préparer l'examen", title: "Préparer l'examen CCNA 1", group: "Résumés" },
    { href: "/cisco/commandes", label: "Aide-mémoire IOS", title: "Aide-mémoire des commandes", group: "Résumés" },
  ],
};

export const circuits: Subject = {
  slug: "circuits",
  name: "Circuits et systèmes numériques",
  pages: [
    { href: "/circuits", label: "Accueil Circuits", title: "Circuits et systèmes numériques", group: "Accueil" },
    { href: "/circuits/cours-ch1", label: "Ch. 1 — Logique combinatoire", title: "Ch. 1 — Logique combinatoire", group: "Cours", track: true },
    { href: "/circuits/cours-ch2", label: "Ch. 2 — Logique séquentielle", title: "Ch. 2 — Logique séquentielle", group: "Cours", track: true },
    { href: "/circuits/cours-ch3", label: "Ch. 3 — VHDL : fondements", title: "Ch. 3 — Le langage VHDL : fondements", group: "Cours", track: true },
    { href: "/circuits/cours-ch4", label: "Ch. 4 — VHDL : modélisation", title: "Ch. 4 — VHDL : processus, composants et test bench", group: "Cours", track: true },
    { href: "/circuits/cours-ch5", label: "Ch. 5 — Machines à états", title: "Ch. 5 — Machines à états finis (Moore, Mealy)", group: "Cours", track: true },
    { href: "/circuits/cours-ch6", label: "Ch. 6 — FPGA", title: "Ch. 6 — Logique programmable et FPGA", group: "Cours", track: true },
    { href: "/circuits/td1", label: "TD 1 — Combinatoire", title: "TD 1 — Logique combinatoire", group: "TD" },
    { href: "/circuits/td2", label: "TD 2 — Séquentielle", title: "TD 2 — Logique séquentielle", group: "TD" },
    { href: "/circuits/recueil", label: "Recueil de logique", title: "Recueil d'exercices de logique combinatoire", group: "TD" },
    { href: "/circuits/ateliers", label: "Ateliers VHDL", title: "Ateliers VHDL (Vivado, Basys 3)", group: "TD" },
    { href: "/circuits/examens", label: "Tous les examens", title: "Examens corrigés", group: "Examens" },
    { href: "/circuits/exam-2025", label: "2025/26", title: "Examen 2025/2026", group: "Examens" },
    { href: "/circuits/exam-2024-10", label: "oct. 2024", title: "Examen du 21 octobre 2024", group: "Examens" },
    { href: "/circuits/exam-2024", label: "janv. 2024", title: "Examen du 5 janvier 2024", group: "Examens" },
    { href: "/circuits/exam-2023", label: "janv. 2023", title: "Examen du 6 janvier 2023", group: "Examens" },
    { href: "/circuits/resume", label: "Vue d'ensemble et statistiques", title: "Résumés et statistiques d'examens", group: "Résumés" },
    { href: "/circuits/resume-ch1", label: "Ch. 1 — Combinatoire", title: "Résumé du chapitre 1", group: "Résumés" },
    { href: "/circuits/resume-ch2", label: "Ch. 2 — Séquentielle", title: "Résumé du chapitre 2", group: "Résumés" },
    { href: "/circuits/resume-ch3", label: "Ch. 3 — VHDL : fondements", title: "Résumé du chapitre 3", group: "Résumés" },
    { href: "/circuits/resume-ch4", label: "Ch. 4 — VHDL : modélisation", title: "Résumé du chapitre 4", group: "Résumés" },
    { href: "/circuits/resume-ch5", label: "Ch. 5 — Machines à états", title: "Résumé du chapitre 5", group: "Résumés" },
    { href: "/circuits/resume-ch6", label: "Ch. 6 — FPGA", title: "Résumé du chapitre 6", group: "Résumés" },
  ],
};

export const antennes: Subject = {
  slug: "antennes",
  name: "Antennes",
  pages: [
    { href: "/antennes", label: "Accueil Antennes", title: "Antennes", group: "Accueil" },
    { href: "/antennes/cours-ch1", label: "Ch. 1 — Paramètres", title: "Ch. 1 — Paramètres d'une antenne", group: "Cours", track: true },
    { href: "/antennes/cours-ch2", label: "Ch. 2 — Antennes élémentaires", title: "Ch. 2 — Antennes élémentaires et adaptation", group: "Cours", track: true },
    { href: "/antennes/cours-ch3", label: "Ch. 3 — Réseaux", title: "Ch. 3 — Réseaux d'antennes", group: "Cours", track: true },
    { href: "/antennes/cours-ch4", label: "Ch. 4 — Ouvertures", title: "Ch. 4 — Ouvertures rayonnantes", group: "Cours", track: true },
    { href: "/antennes/cours-ch5", label: "Ch. 5 — Bilan de liaison", title: "Ch. 5 — Bilan de liaison", group: "Cours", track: true },
    { href: "/antennes/td1", label: "TD 1 — Paramètres", title: "TD 1 — Paramètres et rayonnement", group: "TD" },
    { href: "/antennes/td2", label: "TD 2 — Antennes élémentaires", title: "TD 2 — Résistance de rayonnement et antennes élémentaires", group: "TD" },
    { href: "/antennes/td3", label: "TD 3 — Réseaux", title: "TD 3 — Réseaux d'antennes", group: "TD" },
    { href: "/antennes/td4", label: "TD 4 — Bilan de liaison", title: "TD 4 — Bilan de liaison", group: "TD" },
    { href: "/antennes/td5", label: "TD 5 — Exercices", title: "TD 5 — Exercices corrigés et travaux personnels", group: "TD" },
    { href: "/antennes/examens", label: "Tous les examens", title: "Examens corrigés", group: "Examens" },
    { href: "/antennes/exam-2025", label: "2025", title: "Examen de janvier 2025", group: "Examens" },
    { href: "/antennes/exam-2024", label: "2024", title: "Examen du 9 mars 2024", group: "Examens" },
    { href: "/antennes/exam-2023", label: "2023", title: "Examen du 7 mars 2023", group: "Examens" },
    { href: "/antennes/exam-2022r", label: "2022 rattrapage", title: "Rattrapage de juin 2022", group: "Examens" },
    { href: "/antennes/exam-2022", label: "2022", title: "Examen du 8 mars 2022", group: "Examens" },
    { href: "/antennes/exam-2021r", label: "2021 rattrapage", title: "Rattrapage du 9 juillet 2021", group: "Examens" },
    { href: "/antennes/exam-2021", label: "2021", title: "Examen du 13 avril 2021", group: "Examens" },
    { href: "/antennes/exam-2020", label: "2020", title: "Examen 2020", group: "Examens" },
    { href: "/antennes/exam-2019", label: "2019", title: "Examen du 27 juin 2019", group: "Examens" },
    { href: "/antennes/exam-2018", label: "2018", title: "Examen du 28 mai 2018", group: "Examens" },
    { href: "/antennes/exam-2018c", label: "2018 rat.", title: "Rattrapage du 22 juin 2018", group: "Examens" },
    { href: "/antennes/exam-2017", label: "2017", title: "Examen du 22 mai 2017", group: "Examens" },
    { href: "/antennes/exam-2016", label: "2016", title: "Examen 2016", group: "Examens" },
    { href: "/antennes/resume", label: "Vue d'ensemble et statistiques", title: "Résumés et statistiques d'examens", group: "Résumés" },
    { href: "/antennes/astuces", label: "Astuces et formules", title: "Astuces et formules d'examen", group: "Résumés" },
    { href: "/antennes/resume-ch1", label: "Ch. 1", title: "Résumé du chapitre 1", group: "Résumés" },
    { href: "/antennes/resume-ch2", label: "Ch. 2", title: "Résumé du chapitre 2", group: "Résumés" },
    { href: "/antennes/resume-ch3", label: "Ch. 3", title: "Résumé du chapitre 3", group: "Résumés" },
    { href: "/antennes/resume-ch4", label: "Ch. 4", title: "Résumé du chapitre 4", group: "Résumés" },
    { href: "/antennes/resume-ch5", label: "Ch. 5", title: "Résumé du chapitre 5", group: "Résumés" },
  ],
};

export const so: Subject = {
  slug: "so",
  name: "Architecture et systèmes d'exploitation",
  pages: [
    { href: "/so", label: "Accueil Systèmes", title: "Architecture et systèmes d'exploitation", group: "Accueil" },
    { href: "/so/cours-ch1", label: "Ch. 1 — Architecture", title: "Ch. 1 — Architecture des ordinateurs", group: "Cours", track: true },
    { href: "/so/cours-ch2", label: "Ch. 2 — Introduction aux SE", title: "Ch. 2 — Introduction aux systèmes d'exploitation", group: "Cours", track: true },
    { href: "/so/cours-ch3", label: "Ch. 3 — Processus, ordonnancement", title: "Ch. 3 — Processus et ordonnancement", group: "Cours", track: true },
    { href: "/so/cours-ch4", label: "Ch. 4 — Mémoire", title: "Ch. 4 — Gestion de la mémoire", group: "Cours", track: true },
    { href: "/so/td1", label: "TD 1 — Architecture", title: "TD 1 — Architecture des ordinateurs", group: "TD" },
    { href: "/so/td2", label: "TD 2 — Introduction aux SE", title: "TD 2 — Introduction aux systèmes d'exploitation", group: "TD" },
    { href: "/so/td3", label: "TD 3 — Ordonnancement", title: "TD 3 — Processus et ordonnancement", group: "TD" },
    { href: "/so/td4", label: "TD 4 — Mémoire", title: "TD 4 — Gestion de la mémoire", group: "TD" },
    { href: "/so/complements", label: "Exercices complémentaires", title: "Exercices complémentaires corrigés", group: "TD" },
    { href: "/so/examens", label: "Tous les examens", title: "Examens", group: "Examens" },
    { href: "/so/exam-2025", label: "janv. 2025", title: "Examen du 7 janvier 2025", group: "Examens" },
    { href: "/so/exam-2024", label: "janv. 2024", title: "Examen du 2 janvier 2024", group: "Examens" },
    { href: "/so/exam-2022", label: "2022", title: "Examen du 3 janvier 2022", group: "Examens" },
    { href: "/so/exam-2017", label: "2017", title: "Examen du 6 janvier 2017", group: "Examens" },
    { href: "/so/resume", label: "Vue d'ensemble et statistiques", title: "Résumés et statistiques d'examens", group: "Résumés" },
    { href: "/so/resume-ch1", label: "Ch. 1", title: "Résumé du chapitre 1", group: "Résumés" },
    { href: "/so/resume-ch2", label: "Ch. 2", title: "Résumé du chapitre 2", group: "Résumés" },
    { href: "/so/resume-ch3", label: "Ch. 3", title: "Résumé du chapitre 3", group: "Résumés" },
    { href: "/so/resume-ch4", label: "Ch. 4", title: "Résumé du chapitre 4", group: "Résumés" },
  ],
};

export const cprog: Subject = {
  slug: "c",
  name: "Programmation C",
  pages: [
    { href: "/c", label: "Accueil", title: "Programmation C", group: "Accueil" },
    { href: "/c/cours-ch1", label: "Ch. 1 — Les bases", title: "Ch. 1 — Les bases du C", group: "Cours", track: true },
    { href: "/c/cours-ch2", label: "Ch. 2 — Tableaux, chaînes", title: "Ch. 2 — Tableaux, chaînes et fonctions", group: "Cours", track: true },
    { href: "/c/cours-ch3", label: "Ch. 3 — Pointeurs", title: "Ch. 3 — Pointeurs et mémoire dynamique", group: "Cours", track: true },
    { href: "/c/cours-ch4", label: "Ch. 4 — Structures", title: "Ch. 4 — Les structures", group: "Cours", track: true },
    { href: "/c/cours-ch5", label: "Ch. 5 — Listes", title: "Ch. 5 — Les listes chaînées", group: "Cours", track: true },
    { href: "/c/cours-ch6", label: "Ch. 6 — Piles et files", title: "Ch. 6 — Les piles et les files", group: "Cours", track: true },
    { href: "/c/cours-ch7", label: "Ch. 7 — Fichiers", title: "Ch. 7 — Les fichiers", group: "Cours", track: true },
    { href: "/c/pb1", label: "Problème 1", title: "Problème 1 — Code de Hamming étendu", group: "TD" },
    { href: "/c/pb2", label: "Problème 2", title: "Problème 2 — Tableau de mots dynamique", group: "TD" },
    { href: "/c/expense", label: "Expense Tracker", title: "Expense Tracker", group: "TD" },
    { href: "/c/tp0", label: "TP0 — Notions de base", title: "TP0 — Notions de base", group: "TD" },
    { href: "/c/tp1", label: "TP1 — Concepts de base", title: "TP1 — Concepts de base", group: "TD" },
    { href: "/c/tp2", label: "TP2 — Fichiers", title: "TP2 — Fichiers", group: "TD" },
    { href: "/c/tp3", label: "TP3 — Listes, piles, files", title: "TP3 — Listes, piles et files", group: "TD" },
    { href: "/c/resume", label: "Vue d'ensemble", title: "Résumés", group: "Résumés" },
    { href: "/c/resume-ch1", label: "Ch. 1", title: "Résumé du chapitre 1", group: "Résumés" },
    { href: "/c/resume-ch2", label: "Ch. 2", title: "Résumé du chapitre 2", group: "Résumés" },
    { href: "/c/resume-ch3", label: "Ch. 3", title: "Résumé du chapitre 3", group: "Résumés" },
    { href: "/c/resume-ch4", label: "Ch. 4", title: "Résumé du chapitre 4", group: "Résumés" },
    { href: "/c/resume-ch5", label: "Ch. 5", title: "Résumé du chapitre 5", group: "Résumés" },
    { href: "/c/resume-ch6", label: "Ch. 6", title: "Résumé du chapitre 6", group: "Résumés" },
  ],
};

export const algo: Subject = {
  slug: "algo",
  name: "Algorithmique",
  pages: [
    { href: "/algo", label: "Accueil", title: "Algorithmique", group: "Accueil" },
    { href: "/algo/cours-ch7", label: "Ch. 7", title: "Ch. 7 — Pointeurs", group: "Cours", track: true },
    { href: "/algo/cours-ch8", label: "Ch. 8 — Listes simples", title: "Ch. 8 — Listes chaînées simples", group: "Cours", track: true },
    { href: "/algo/cours-ch8b", label: "Ch. 8 (suite)", title: "Ch. 8 (suite) — Listes doubles, circulaires, récursivité", group: "Cours", track: true },
    { href: "/algo/cours-ch9", label: "Ch. 9", title: "Ch. 9 — Piles et files", group: "Cours", track: true },
    { href: "/algo/cours-ch10", label: "Ch. 10", title: "Ch. 10 — Arbres", group: "Cours", track: true },
    { href: "/algo/cours-ch11", label: "Ch. 11", title: "Ch. 11 — Graphes", group: "Cours", track: true },
    { href: "/algo/td6", label: "TD 6", title: "TD 6 — Pointeurs", group: "TD" },
    { href: "/algo/td7", label: "TD 7", title: "TD 7 — Listes chaînées", group: "TD" },
    { href: "/algo/td8", label: "TD 8", title: "TD 8 — Piles et files", group: "TD" },
    { href: "/algo/td9", label: "TD 9", title: "TD 9 — Arbres binaires", group: "TD" },
    { href: "/algo/td10", label: "TD 10", title: "TD 10 — Graphes", group: "TD" },
    { href: "/algo/examens", label: "Tous les examens", title: "Examens", group: "Examens" },
    { href: "/algo/exam-p2-2024", label: "janv. 2024", title: "Examen du 5 janvier 2024", group: "Examens" },
    { href: "/algo/exam-p2-2022", label: "janv. 2022", title: "Examen du 7 janvier 2022", group: "Examens" },
    { href: "/algo/exam-p2-2021", label: "fév. 2021", title: "Examen du 4 février 2021", group: "Examens" },
    { href: "/algo/resume", label: "Vue d'ensemble", title: "Résumés", group: "Résumés" },
    { href: "/algo/resume-ch7", label: "Ch. 7", title: "Résumé du chapitre 7", group: "Résumés" },
    { href: "/algo/resume-ch8", label: "Ch. 8", title: "Résumé du chapitre 8", group: "Résumés" },
    { href: "/algo/resume-ch8b", label: "Ch. 8 (suite)", title: "Résumé du chapitre 8 (suite)", group: "Résumés" },
    { href: "/algo/resume-ch9", label: "Ch. 9", title: "Résumé du chapitre 9", group: "Résumés" },
    { href: "/algo/resume-ch10", label: "Ch. 10", title: "Résumé du chapitre 10", group: "Résumés" },
    { href: "/algo/resume-ch11", label: "Ch. 11", title: "Résumé du chapitre 11", group: "Résumés" },
  ],
};

export const anglais: Subject = {
  slug: "anglais",
  name: "Anglais",
  pages: [
    { href: "/anglais", label: "Accueil", title: "Anglais", group: "Accueil" },
    { href: "/anglais/cours-ch1", label: "Unit 1", title: "Unit 1 — Challenges and heroes", group: "Cours", track: true },
    { href: "/anglais/cours-ch2", label: "Unit 2", title: "Unit 2 — Mind and body", group: "Cours", track: true },
    { href: "/anglais/cours-ch3", label: "Unit 3", title: "Unit 3 — The media and the message", group: "Cours", track: true },
    { href: "/anglais/presentation", label: "Présentation orale", title: "Réussir une présentation orale", group: "Résumés" },
    { href: "/anglais/ressources", label: "Ressources en ligne", title: "Ressources en ligne", group: "Résumés" },
  ],
};

export const algoP1: Subject = {
  slug: "algo-p1",
  name: "Algorithmique avancée",
  pages: [
    { href: "/algo-p1", label: "Accueil", title: "Algorithmique avancée", group: "Accueil" },
    { href: "/algo-p1/cours-ch1", label: "Ch. 1", title: "Ch. 1 — Notions de base", group: "Cours", track: true },
    { href: "/algo-p1/cours-ch2", label: "Ch. 2", title: "Ch. 2 — Chaînes et tableaux", group: "Cours", track: true },
    { href: "/algo-p1/cours-ch3", label: "Ch. 3", title: "Ch. 3 — Procédures et fonctions", group: "Cours", track: true },
    { href: "/algo-p1/cours-ch4", label: "Ch. 4", title: "Ch. 4 — Récursivité", group: "Cours", track: true },
    { href: "/algo-p1/cours-ch5", label: "Ch. 5", title: "Ch. 5 — Enregistrements", group: "Cours", track: true },
    { href: "/algo-p1/cours-ch6", label: "Ch. 6", title: "Ch. 6 — Fichiers", group: "Cours", track: true },
    { href: "/algo-p1/td1", label: "TD 1", title: "TD 1 — Instructions algorithmiques", group: "TD" },
    { href: "/algo-p1/td2", label: "TD 2", title: "TD 2 — Tableaux, matrices, sous-programmes", group: "TD" },
    { href: "/algo-p1/td3", label: "TD 3", title: "TD 3 — Récursivité", group: "TD" },
    { href: "/algo-p1/td4", label: "TD 4", title: "TD 4 — Enregistrements", group: "TD" },
    { href: "/algo-p1/td5", label: "TD 5", title: "TD 5 — Fichiers", group: "TD" },
    { href: "/algo-p1/examens", label: "Tous les examens", title: "Examens", group: "Examens" },
    { href: "/algo-p1/exam-2025", label: "DS 2025", title: "DS du 22 octobre 2025", group: "Examens" },
    { href: "/algo-p1/exam-2024", label: "DS 2024", title: "DS du 23 octobre 2024", group: "Examens" },
    { href: "/algo-p1/exam-2021", label: "DS 2021", title: "DS du 27 octobre 2021", group: "Examens" },
    { href: "/algo-p1/exam-2020", label: "DS 2020", title: "DS du 30 novembre 2020", group: "Examens" },
    { href: "/algo-p1/exam-2017", label: "DS 2017", title: "DS du 25 octobre 2017", group: "Examens" },
    { href: "/algo-p1/exam-2016", label: "DS 2016", title: "DS du 18 octobre 2016", group: "Examens" },
    { href: "/algo-p1/resume-ch1", label: "Ch. 1", title: "Résumé du chapitre 1 — Notions de base", group: "Résumés" },
    { href: "/algo-p1/resume-ch2", label: "Ch. 2", title: "Résumé du chapitre 2 — Chaînes et tableaux", group: "Résumés" },
    { href: "/algo-p1/resume-ch3", label: "Ch. 3", title: "Résumé du chapitre 3 — Procédures et fonctions", group: "Résumés" },
    { href: "/algo-p1/resume-ch4", label: "Ch. 4", title: "Résumé du chapitre 4 — Récursivité", group: "Résumés" },
    { href: "/algo-p1/resume-ch5", label: "Ch. 5", title: "Résumé du chapitre 5 — Enregistrements", group: "Résumés" },
    { href: "/algo-p1/resume-ch6", label: "Ch. 6", title: "Résumé du chapitre 6 — Fichiers", group: "Résumés" },
  ],
};

export const droit: Subject = {
  slug: "droit",
  name: "Droit des affaires",
  pages: [
    { href: "/droit", label: "Accueil", title: "Droit des affaires", group: "Accueil" },
    { href: "/droit/cours-ch1", label: "Ch. 1", title: "Ch. 1 — Introduction au droit et au droit des affaires", group: "Cours", track: true },
    { href: "/droit/cours-ch2", label: "Ch. 2", title: "Ch. 2 — Le droit de l'entreprise", group: "Cours", track: true },
    { href: "/droit/cours-ch3", label: "Ch. 3", title: "Ch. 3 — Le droit commercial", group: "Cours", track: true },
    { href: "/droit/cours-ch4", label: "Ch. 4", title: "Ch. 4 — Le droit pénal des affaires", group: "Cours", track: true },
    { href: "/droit/quiz-1", label: "Quiz 1", title: "Quiz 1 — Droit, normes et hiérarchie", group: "TD" },
    { href: "/droit/quiz-2", label: "Quiz 2", title: "Quiz 2 — Sociétés de personnes et SARL", group: "TD" },
    { href: "/droit/resume-ch1", label: "Ch. 1", title: "Résumé du chapitre 1 — Introduction au droit et au droit des affaires", group: "Résumés" },
    { href: "/droit/resume-ch2", label: "Ch. 2", title: "Résumé du chapitre 2 — Le droit de l'entreprise", group: "Résumés" },
    { href: "/droit/resume-ch3", label: "Ch. 3", title: "Résumé du chapitre 3 — Le droit commercial", group: "Résumés" },
    { href: "/droit/resume-ch4", label: "Ch. 4", title: "Résumé du chapitre 4 — Le droit pénal des affaires", group: "Résumés" },
    { href: "/droit/examens", label: "Tous les examens", title: "Examens corrigés", group: "Examens" },
    { href: "/droit/exam-2023", label: "2023", title: "Examen 2023", group: "Examens" },
    { href: "/droit/exam-2022", label: "2022", title: "Examen 2022", group: "Examens" },
    { href: "/droit/exam-2020", label: "2020", title: "Examen 2020", group: "Examens" },
    { href: "/droit/exam-2017", label: "2017", title: "Examen 2017", group: "Examens" },
    { href: "/droit/exam-2016", label: "2016", title: "Examen 2016", group: "Examens" },
  ],
};

export const subjects: Subject[] = [signal, proba, ip, cisco, circuits, antennes, so, cprog, algo, anglais, droit, algoP1, ...subjectsP1];

export type Period = {
  id: string;
  label: string;
  subjects: { name: string; slug?: string; icon: string }[];
};

/** Un `slug` indique une matière disponible ; sans slug, la tuile est « bientôt ». */
export const periods: Period[] = [
  { id: "s1p1", label: "S1 · P1", subjects: [{ name: "Algorithmique avancée", slug: "algo-p1", icon: "🧮" }, ...tilesP1] },
  {
    id: "s1p2",
    label: "S1 · P2",
    subjects: [
      { name: "Théorie du signal", slug: "signal", icon: "∿" },
      { name: "Probabilités", slug: "proba", icon: "🎲" },
      { name: "Réseaux IP", slug: "ip", icon: "🌐" },
      { name: "Circuits numériques", slug: "circuits", icon: "⚡" },
      { name: "Antennes", slug: "antennes", icon: "📡" },
      { name: "Systèmes d'exploitation", slug: "so", icon: "🐧" },
      { name: "Algorithmique", slug: "algo", icon: "🧩" },
      { name: "Programmation C", slug: "c", icon: "{ }" },
      { name: "Anglais", slug: "anglais", icon: "Aa" },
      { name: "Droit des affaires", slug: "droit", icon: "⚖️" },
      { name: "CCNA 1 (Cisco)", slug: "cisco", icon: "🔌" },
    ],
  },
];

export const defaultPeriod = "s1p2";

export function findPage(pathname: string) {
  const clean = pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  for (const s of subjects) {
    const i = s.pages.findIndex((p) => p.href === clean);
    if (i >= 0) return { subject: s, index: i, page: s.pages[i] };
  }
  return null;
}

/** Clé de progression d'une page (chapitre, TD ou examen). */
export function pageKey(href: string) {
  return href.replace(/^\//, "");
}
