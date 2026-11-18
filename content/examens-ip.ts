/**
 * Classement par thème des exercices des examens de « Réseaux locaux et IP » de la période 2
 * (fait à la main, d'après les énoncés du Drive : sujets de 2021 à 2025).
 */
export type ThemeIp = "csma" | "trame" | "commut" | "ipadr" | "vlsm" | "arp";

export const THEMES_IP: Record<ThemeIp, { label: string; chapitre: 1 | 2 | 3 | 4 }> = {
  csma: { label: "CSMA/CD, slot time, backoff", chapitre: 1 },
  trame: { label: "Analyse de trames (hexadécimal)", chapitre: 1 },
  commut: { label: "Commutateurs, tables MAC, domaines de collision", chapitre: 1 },
  ipadr: { label: "Adressage IPv4, masques, classes", chapitre: 2 },
  vlsm: { label: "Sous-réseaux et plan VLSM", chapitre: 3 },
  arp: { label: "ARP, ICMP, routage", chapitre: 4 },
};

export type ExerciceIp = { annee: string; titre: string; themes: ThemeIp[] };

/** Du plus récent au plus ancien. */
export const exercicesIp: ExerciceIp[] = [
  { annee: "2025", titre: "QCM (slot time, backoff, ARP, ICMP, commutateur…)", themes: ["csma", "commut", "ipadr", "arp", "trame"] },
  { annee: "2025", titre: "Analyse d'une trame Ethernet / IP", themes: ["trame", "ipadr"] },
  { annee: "2025", titre: "Plan VLSM de 192.168.0.0/21, tables MAC et ARP", themes: ["vlsm", "commut", "arp"] },
  { annee: "2024", titre: "Requête ARP à travers un routeur", themes: ["arp"] },
  { annee: "2024", titre: "Table de commutation d'un switch", themes: ["commut"] },
  { annee: "2024", titre: "VLSM de 10.10.100.0/22", themes: ["vlsm"] },
  { annee: "2023", titre: "Trame Ethernet / IEEE 802.3 et bourrage", themes: ["trame"] },
  { annee: "2023", titre: "VLSM de 194.168.20.0/22", themes: ["vlsm"] },
  { annee: "2023", titre: "Table de routage, ping, tables ARP et MAC", themes: ["arp", "commut", "ipadr"] },
  { annee: "2022", titre: "CSMA/CD : portée maximale et diagramme de temps", themes: ["csma"] },
  { annee: "2022", titre: "Table de commutation d'un switch", themes: ["commut"] },
  { annee: "2022", titre: "Réseau 120.0.0.0/14 et sous-réseaux", themes: ["ipadr", "vlsm"] },
  { annee: "2021", titre: "Domaines de collision, hub et switchs", themes: ["commut"] },
  { annee: "2021", titre: "Encapsulation, masques et appartenance à un sous-réseau", themes: ["ipadr"] },
  { annee: "2021", titre: "CSMA/CD : diagramme et temps d'attente moyen", themes: ["csma"] },
];

export const nbSujetsIp = new Set(exercicesIp.map((e) => e.annee)).size;

export function frequencesIp(themes?: ThemeIp[]) {
  return (Object.keys(THEMES_IP) as ThemeIp[])
    .filter((t) => !themes || themes.includes(t))
    .map((t) => {
      const ex = exercicesIp.filter((e) => e.themes.includes(t));
      return { theme: t, label: THEMES_IP[t].label, exercices: ex, annees: [...new Set(ex.map((e) => e.annee))] as (string | number)[] };
    });
}
