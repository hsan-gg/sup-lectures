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
    { href: "/signal/examens", label: "Tous les examens", title: "Examens corrigés", group: "Examens" },
    { href: "/signal/exam-2025", label: "2025", title: "Examen 2025", group: "Examens" },
    { href: "/signal/exam-2023", label: "2023", title: "Examen 2023", group: "Examens" },
    { href: "/signal/exam-2022", label: "2022", title: "Examen 2022", group: "Examens" },
    { href: "/signal/exam-2021", label: "2021", title: "Examen 2021", group: "Examens" },
    { href: "/signal/exam-2018", label: "2018", title: "Examen 2018", group: "Examens" },
    { href: "/signal/exam-2017", label: "2017", title: "Examen 2017", group: "Examens" },
    { href: "/signal/exam-2016", label: "2016", title: "Examen 2016", group: "Examens" },
    { href: "/signal/exam-2015", label: "2015", title: "Examen 2015", group: "Examens" },
    { href: "/signal/exam-2014", label: "2014", title: "Examen 2014", group: "Examens" },
    { href: "/signal/exam-2013", label: "2013", title: "Examen 2013", group: "Examens" },
    { href: "/signal/exam-hatem", label: "Hatem", title: "Examen de H. Boujemaa (page 2)", group: "Examens" },
    { href: "/signal/exam-2012", label: "2012", title: "Examen 2012", group: "Examens" },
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
    { href: "/cisco/examen", label: "Préparer l'examen", title: "Préparer l'examen CCNA 1", group: "Résumés" },
    { href: "/cisco/commandes", label: "Aide-mémoire IOS", title: "Aide-mémoire des commandes", group: "Résumés" },
  ],
};

export const subjects: Subject[] = [signal, proba, ip, cisco];

export type Period = {
  id: string;
  label: string;
  subjects: { name: string; slug?: string; icon: string }[];
};

/** Un `slug` indique une matière disponible ; sans slug, la tuile est « bientôt ». */
export const periods: Period[] = [
  { id: "s1p1", label: "S1 · P1", subjects: [] },
  {
    id: "s1p2",
    label: "S1 · P2",
    subjects: [
      { name: "Théorie du signal", slug: "signal", icon: "∿" },
      { name: "Probabilités", slug: "proba", icon: "🎲" },
      { name: "Réseaux IP", slug: "ip", icon: "🌐" },
      { name: "Antennes", icon: "📡" },
      { name: "Systèmes d'exploitation", icon: "🐧" },
      { name: "Algorithmique", icon: "🧩" },
      { name: "Programmation C", icon: "{ }" },
      { name: "Anglais", icon: "Aa" },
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
