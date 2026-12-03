import type { QuizData } from "@/content/types";

const r = String.raw;

export const macroQuiz: Record<string, QuizData> = {
  ec1: {
    title: "Quiz — chapitre 1 (Macroéconomie)",
    questions: [
      { kind: "rappel", q: r`La FBCF correspond :`, choices: [r`aux achats des ménages`, r`à l'acquisition de biens durables de production`, r`aux impôts`, r`aux salaires`], answer: 1, explain: r`Durée supérieure à un an.` },
      { kind: "application", q: r`L'électricité d'une usine est :`, choices: [r`une consommation intermédiaire`, r`une consommation finale`, r`une FBCF`, r`une exportation`], answer: 0, explain: r`Elle sert à produire.` },
      { kind: "rappel", q: r`La fonction principale des ménages est :`, choices: [r`produire pour le marché`, r`redistribuer`, r`prêter`, r`consommer`], answer: 3, explain: r`Et ils offrent leur travail.` },
      { kind: "application", q: r`$C=60$, $I=20$, $G=15$, $X=25$, $M=30$ : $Y$ vaut`, choices: [r`$95$`, r`$150$`, r`$90$`, r`$120$`], answer: 2, explain: r`$60+20+15+25-30$.` },
      { kind: "compréhension", q: r`Une pension de retraite relève :`, choices: [r`de la répartition primaire`, r`de la répartition secondaire`, r`de la production`, r`de l'investissement`], answer: 1, explain: r`Transfert redistributif.` },
      { kind: "compréhension", q: r`Une banque prête à une entreprise : la banque détient`, choices: [r`une créance`, r`une dette`, r`un stock`, r`une subvention`], answer: 0, explain: r`Droit au remboursement.` },
      { kind: "charnière", q: r`Une dépense de formation des ingénieurs est classée par le cours comme :`, choices: [r`une consommation finale`, r`une importation`, r`un impôt`, r`un investissement immatériel`], answer: 3, diagnostics: [r`La formation n'est pas une consommation finale des ménages.`, r`Elle est produite et achetée dans le pays.`, r`Ce n'est pas un prélèvement de l'État.`, r``], explain: r`Diagnostic : elle augmente la capacité future.` },
      { kind: "charnière", q: r`L'abonnement d'un ménage tunisien à une plateforme étrangère est :`, choices: [r`une exportation`, r`un investissement`, r`une importation de services`, r`une production non marchande`], answer: 2, diagnostics: [r`Le service est acheté à l'étranger : il entre, il ne sort pas.`, r`Le ménage consomme, il n'investit pas.`, r``, r`Le service est vendu sur un marché.`], explain: r`Diagnostic : le service vient d'un non-résident.` },
    ],
  },
  ec2: {
    title: "Quiz — chapitre 2 (Macroéconomie)",
    questions: [
      { kind: "rappel", q: r`Le PIB est une notion :`, choices: [r`liée à la nationalité`, r`monétaire seulement`, r`territoriale`, r`limitée aux biens`], answer: 2, explain: r`Production sur le sol national.` },
      { kind: "application", q: r`Une firme vend $500$ après avoir acheté $320$ de consommations intermédiaires. VA :`, choices: [r`$500$`, r`$180$`, r`$820$`, r`$320$`], answer: 1, explain: r`$500-320$.` },
      { kind: "application", q: r`PIB nominal $=138$, réel $=95$ : déflateur (base 100) environ`, choices: [r`$145$`, r`$69$`, r`$43$`, r`$233$`], answer: 0, explain: r`$100\times138/95\approx145$.` },
      { kind: "application", q: r`PIB réel de $200$ à $210$ : croissance`, choices: [r`$10\ \%$`, r`$4{,}8\ \%$`, r`$105\ \%$`, r`$5\ \%$`], answer: 3, explain: r`$10/200$.` },
      { kind: "compréhension", q: r`Quelle activité n'est pas comptée dans le PIB ?`, choices: [r`un logiciel vendu`, r`l'enseignement public`, r`la production domestique au sein de la famille`, r`un service exporté`], answer: 2, explain: r`Non marchande et non administrative.` },
      { kind: "compréhension", q: r`Les transferts des travailleurs à l'étranger vers leur famille augmentent :`, choices: [r`le PIB directement`, r`le RNDB`, r`les importations`, r`le déflateur`], answer: 1, explain: r`Transferts courants reçus.` },
      { kind: "charnière", q: r`La croissance passe de 4 % à 1 % :`, choices: [r`l'activité ralentit mais augmente encore`, r`c'est une récession`, r`les prix baissent`, r`le PIB recule de 3 %`], answer: 0, diagnostics: [r``, r`Récession = croissance négative ; ici elle reste positive.`, r`Le taux de croissance ne mesure pas les prix.`, r`Le PIB augmente encore de 1 %.`], explain: r`Diagnostic : le taux reste positif.` },
      { kind: "charnière", q: r`Pourquoi calculer le PIB réel ?`, choices: [r`pour ajouter les importations`, r`pour compter l'économie noire`, r`pour mesurer le bonheur`, r`pour isoler la variation des volumes`], answer: 3, diagnostics: [r`Les importations sont déjà dans le calcul du PIB par la demande.`, r`Le PIB réel ne mesure pas l'économie informelle.`, r`Le PIB ne mesure pas le bien-être.`, r``], explain: r`Diagnostic : l'effet prix est retiré.` },
    ],
  },
  ec3: {
    title: "Quiz — chapitre 3 (Macroéconomie)",
    questions: [
      { kind: "rappel", q: r`L'indice à panier fixe de l'année de base est celui de :`, choices: [r`Paasche`, r`Fisher`, r`Phillips`, r`Laspeyres`], answer: 3, explain: r`Quantités de base.` },
      { kind: "application", q: r`Indice de $120$ puis $126$ : inflation`, choices: [r`$6\ \%$`, r`$26\ \%$`, r`$5\ \%$`, r`$4{,}8\ \%$`], answer: 2, explain: r`$6/120$.` },
      { kind: "compréhension", q: r`Inflation 5 % puis 4 % :`, choices: [r`déflation`, r`désinflation`, r`stagflation`, r`hyperinflation`], answer: 1, explain: r`Les prix montent moins vite.` },
      { kind: "application", q: r`$L=121$, $P=100$ : Fisher`, choices: [r`$110$`, r`$110{,}5$`, r`$121$`, r`$21$`], answer: 0, explain: r`$\sqrt{121\times100}$.` },
      { kind: "compréhension", q: r`La hausse mondiale du pétrole provoque en Tunisie une inflation :`, choices: [r`par la demande`, r`structurelle`, r`monétaire`, r`importée`], answer: 3, explain: r`Coût d'un intrant importé.` },
      { kind: "rappel", q: r`La courbe de Phillips relie négativement :`, choices: [r`PIB et importations`, r`taux directeur et exportations`, r`chômage et croissance des salaires`, r`épargne et impôts`], answer: 2, explain: r`Relation de court terme.` },
      { kind: "charnière", q: r`Pour freiner l'inflation, la banque centrale :`, choices: [r`abaisse son taux directeur`, r`relève son taux directeur`, r`augmente la masse monétaire`, r`baisse les impôts`], answer: 1, diagnostics: [r`Baisser le taux stimule le crédit, donc l'inflation.`, r``, r`Plus de monnaie alimente l'inflation.`, r`C'est un outil budgétaire, pas monétaire, et il relance la demande.`], explain: r`Diagnostic : le crédit devient plus cher, la demande ralentit.` },
      { kind: "charnière", q: r`Une inflation imprévue avec un crédit à taux fixe avantage :`, choices: [r`l'emprunteur`, r`le prêteur`, r`les deux`, r`aucun`], answer: 0, diagnostics: [r``, r`Le prêteur est remboursé en monnaie dépréciée : il perd.`, r`Le transfert va de l'un à l'autre.`, r`L'inflation imprévue redistribue au profit de l'emprunteur.`], explain: r`Diagnostic : le remboursement vaut moins en pouvoir d'achat.` },
    ],
  },
  ec4: {
    title: "Quiz — chapitre 4 (Macroéconomie)",
    questions: [
      { kind: "rappel", q: r`La population active est :`, choices: [r`$N+U$`, r`$N-U$`, r`la population totale`, r`les seuls occupés`], answer: 0, explain: r`Occupés et chômeurs.` },
      { kind: "application", q: r`$N=18$, $U=2$ : taux de chômage`, choices: [r`$11{,}1\ \%$`, r`$2\ \%$`, r`$90\ \%$`, r`$10\ \%$`], answer: 3, explain: r`$2/20$.` },
      { kind: "application", q: r`$L=42$, âge de travailler $60$ : taux d'activité`, choices: [r`$30\ \%$`, r`$42\ \%$`, r`$70\ \%$`, r`$143\ \%$`], answer: 2, explain: r`$42/60$.` },
      { kind: "compréhension", q: r`Un étudiant qui ne cherche pas d'emploi est :`, choices: [r`chômeur`, r`inactif`, r`occupé`, r`chômeur technique`], answer: 1, explain: r`Pas de recherche active.` },
      { kind: "compréhension", q: r`Chômage dû à des compétences inadaptées :`, choices: [r`structurel`, r`conjoncturel`, r`saisonnier`, r`frictionnel`], answer: 0, explain: r`Inadéquation durable.` },
      { kind: "rappel", q: r`La loi d'Okun relie :`, choices: [r`inflation et salaires`, r`taux directeur et prix`, r`exportations et impôts`, r`croissance du PIB et variation du chômage`], answer: 3, explain: r`Relation inverse.` },
      { kind: "charnière", q: r`Une personne a travaillé 2 heures dans la semaine de référence. Au sens du BIT, elle est :`, choices: [r`chômeuse`, r`inactive`, r`occupée`, r`en chômage partiel`], answer: 2, diagnostics: [r`Il suffit d'une heure de travail pour être occupé au sens du BIT.`, r`Inactif = ni emploi ni recherche.`, r``, r`Le BIT ne classe pas comme chômeur une personne qui a travaillé.`], explain: r`Diagnostic : une seule heure suffit pour ne plus être sans emploi.` },
      { kind: "charnière", q: r`Des découragés cessent de chercher : le taux de chômage mesuré`, choices: [r`monte`, r`baisse`, r`reste fixe forcément`, r`double`], answer: 1, diagnostics: [r`Ils sortent de la population active, ils ne s'ajoutent pas aux chômeurs.`, r``, r`Le dénominateur et le numérateur changent.`, r`Aucune raison mécanique de doubler.`], explain: r`Diagnostic : ils sortent des chômeurs et des actifs.` },
    ],
  },
};
