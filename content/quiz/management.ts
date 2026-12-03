import type { QuizData } from "@/content/types";

const r = String.raw;

export const managementQuiz: Record<string, QuizData> = {
  mg1: {
    title: "Quiz — chapitre 1 (Management de l'entreprise)",
    questions: [
      { kind: "rappel", q: r`Dans PESTEL, le L signifie :`, choices: [r`logistique`, r`légal`, r`local`, r`libéral`], answer: 1, explain: r`Droit du travail, données, contrats.` },
      { kind: "rappel", q: r`Une SARL compte :`, choices: [r`2 à 50 associés`, r`un seul associé`, r`au moins 7 actionnaires`, r`au plus 2`], answer: 0, explain: r`Tableau du cours.` },
      { kind: "application", q: r`Une subvention publique à la transition énergétique est :`, choices: [r`une force`, r`une faiblesse`, r`une menace`, r`une opportunité`], answer: 3, explain: r`Externe et favorable.` },
      { kind: "application", q: r`Une équipe de R&D très compétente est :`, choices: [r`une opportunité`, r`une menace`, r`une force`, r`un facteur PESTEL`], answer: 2, explain: r`Interne et favorable.` },
      { kind: "compréhension", q: r`Les concurrents appartiennent au :`, choices: [r`macro-environnement`, r`micro-environnement`, r`SWOT interne`, r`secteur quinaire`], answer: 1, explain: r`Acteurs proches.` },
      { kind: "compréhension", q: r`Une société de logiciels relève surtout (cours) du secteur :`, choices: [r`quaternaire`, r`primaire`, r`secondaire`, r`quinaire`], answer: 0, explain: r`Informatique et innovation.` },
      { kind: "charnière", q: r`L'inflation qui réduit le pouvoir d'achat est pour l'entreprise :`, choices: [r`une faiblesse`, r`une force`, r`une opportunité`, r`une menace`], answer: 3, diagnostics: [r`Une faiblesse est interne ; l'inflation vient de l'environnement.`, r`Une force est interne et favorable.`, r`Une opportunité est externe mais favorable ; ici l'effet est défavorable.`, r``], explain: r`Diagnostic : externe, donc menace et non faiblesse.` },
      { kind: "charnière", q: r`Dans l'entreprise individuelle, la responsabilité est :`, choices: [r`limitée aux apports`, r`limitée au chiffre d'affaires`, r`totale et indéfinie`, r`nulle`], answer: 2, diagnostics: [r`Confusion avec la SARL : responsabilité limitée aux apports.`, r`Le chiffre d'affaires ne fixe pas la responsabilité.`, r``, r`Le propriétaire répond des dettes sur son patrimoine.`], explain: r`Diagnostic : le patrimoine du propriétaire est engagé.` },
      { kind: "compréhension", q: r`Laquelle n'est **pas** une des cinq forces de Porter ?`, choices: [r`les produits de substitution`, r`l'État`, r`les nouveaux entrants`, r`le pouvoir des fournisseurs`], answer: 1, explain: r`Le support rappelle l'influence de l'État, mais il ne figure pas explicitement dans le modèle.` },
      { kind: "application", q: r`Peu de clients face à de nombreux fournisseurs, produit standardisé : le pouvoir de négociation des clients est`, choices: [r`faible`, r`nul`, r`indépendant de ces facteurs`, r`fort`], answer: 3, explain: r`Concentration des clients et offre standardisée renforcent leur pouvoir.` },
    ],
  },
  mg2: {
    title: "Quiz — chapitre 2 (Management de l'entreprise)",
    questions: [
      { kind: "rappel", q: r`L'unité de commandement est associée à :`, choices: [r`Mayo`, r`Maslow`, r`Fayol`, r`Porter`], answer: 2, explain: r`Un seul chef.` },
      { kind: "compréhension", q: r`Un responsable « staff » peut :`, choices: [r`imposer ses décisions aux opérationnels`, r`conseiller et suggérer`, r`remplacer le directeur général`, r`sanctionner les ouvriers`], answer: 1, explain: r`L'autorité de conseil informe et aide, mais n'a pas droit à la décision.` },
      { kind: "application", q: r`Une banque organise ses agences par région, chacune avec ses services. Structure :`, choices: [r`fonctionnelle`, r`matricielle`, r`hiérarchique pure`, r`géographique (divisionnelle)`], answer: 3, explain: r`Découpage par zone : structure géographique, variante de la divisionnelle, typique des banques et assurances.` },
      { kind: "rappel", q: r`Dans la structure fonctionnelle pure, un ouvrier :`, choices: [r`a un chef unique`, r`peut avoir plusieurs chefs spécialistes`, r`n'a pas de chef`, r`dirige sa division`], answer: 1, explain: r`Autorité fonctionnelle.` },
      { kind: "compréhension", q: r`Le staff a surtout un rôle de :`, choices: [r`conseil`, r`production`, r`vente`, r`contrôle financier exclusif`], answer: 0, explain: r`État-major.` },
      { kind: "application", q: r`Un groupe organisé par zones géographiques autonomes a une structure :`, choices: [r`matricielle`, r`hiérarchique pure`, r`fonctionnelle`, r`divisionnelle`], answer: 3, explain: r`Divisions par zone.` },
      { kind: "application", q: r`Un ingénieur dépend du directeur technique et d'un chef de projet :`, choices: [r`staff and line`, r`divisionnelle`, r`structure matricielle`, r`hiérarchique`], answer: 2, explain: r`Double rattachement.` },
      { kind: "compréhension", q: r`Défaut typique de la structure divisionnelle :`, choices: [r`unité de commandement impossible partout`, r`rivalités entre divisions`, r`aucune spécialisation`, r`lenteur militaire`], answer: 1, explain: r`Perte de cohérence.` },
      { kind: "charnière", q: r`Quelle structure crée une double hiérarchie ?`, choices: [r`la matricielle`, r`la hiérarchique`, r`la divisionnelle simple`, r`l'entreprise individuelle`], answer: 0, diagnostics: [r``, r`La hiérarchique applique l'unité de commandement : un seul chef.`, r`La divisionnelle découpe par produit ou marché, sans croiser deux critères.`, r`Ce n'est pas une structure d'organisation.`], explain: r`Diagnostic : deux critères croisés.` },
      { kind: "charnière", q: r`PME mono-produit en grande série : structure conseillée par le cours`, choices: [r`divisionnelle`, r`matricielle`, r`aucune`, r`fonctionnelle`], answer: 3, diagnostics: [r`La divisionnelle suppose plusieurs produits ou marchés.`, r`La matricielle sert aux projets multiples.`, r`Toute entreprise a une structure.`, r``], explain: r`Diagnostic : la divisionnelle suppose une diversification.` },
    ],
  },
  mg3: {
    title: "Quiz — chapitre 3 (Management de l'entreprise)",
    questions: [
      { kind: "rappel", q: r`La stratégie d'écrémage fixe un prix :`, choices: [r`très bas`, r`égal à zéro`, r`aligné`, r`élevé`], answer: 3, explain: r`Marge maximale.` },
      { kind: "rappel", q: r`La base de la pyramide de Maslow :`, choices: [r`estime`, r`accomplissement`, r`besoins physiologiques`, r`appartenance`], answer: 2, explain: r`Premier niveau.` },
      { kind: "application", q: r`Lancer un forfait bien moins cher que tous les concurrents :`, choices: [r`écrémage`, r`pénétration`, r`alignement`, r`distribution exclusive`], answer: 1, explain: r`Conquête de parts de marché.` },
      { kind: "compréhension", q: r`Le contrôle de gestion analyse :`, choices: [r`les écarts entre réalisation et prévision`, r`les motivations d'achat`, r`les organigrammes`, r`le recrutement`], answer: 0, explain: r`Outil financier.` },
      { kind: "application", q: r`Choisir d'entrer sur un nouveau marché étranger :`, choices: [r`opérationnelle`, r`tactique courante`, r`aucune`, r`décision stratégique`], answer: 3, explain: r`Long terme, direction.` },
      { kind: "compréhension", q: r`Dans la pyramide inversée, au sommet se trouvent :`, choices: [r`les dirigeants`, r`les actionnaires`, r`les clients`, r`les managers`], answer: 2, explain: r`Tous les soutiennent.` },
      { kind: "charnière", q: r`Un collaborateur très autonome et expérimenté :`, choices: [r`style directif`, r`style délégatif`, r`style persuasif`, r`aucun management`], answer: 1, diagnostics: [r`Le directif convient à un collaborateur débutant.`, r``, r`Le persuasif convient à une maturité moyenne.`, r`L'autonomie n'abolit pas le management.`], explain: r`Diagnostic : maturité élevée.` },
      { kind: "charnière", q: r`Le bilan est un outil tourné vers :`, choices: [r`le passé`, r`la prévision`, r`le recrutement`, r`la distribution`], answer: 0, diagnostics: [r``, r`La prévision relève des budgets.`, r`Le recrutement relève de la GRH.`, r`La distribution relève du marketing.`], explain: r`Diagnostic : les budgets, eux, prévoient.` },
      { kind: "rappel", q: r`Chez Herzberg, le salaire est un facteur :`, choices: [r`d'hygiène`, r`de motivation`, r`d'accomplissement`, r`de Likert`], answer: 0, explain: r`Le support le range parmi les facteurs d'hygiène (extrinsèques, d'entretien).` },
      { kind: "compréhension", q: r`Dans le système consultatif de Likert :`, choices: [r`le groupe décide`, r`les employés ne sont jamais informés`, r`on consulte, mais le supérieur décide`, r`tout est décidé par la base`], answer: 2, explain: r`L'information circule dans les deux sens, la décision finale reste au chef.` },
    ],
  },
  mg4: {
    title: "Quiz — chapitre 4 (Management de l'entreprise)",
    questions: [
      { kind: "rappel", q: r`L'étude des temps et mouvements est due à :`, choices: [r`Taylor`, r`Fayol`, r`Mayo`, r`Weber`], answer: 0, explain: r`Organisation scientifique.` },
      { kind: "rappel", q: r`Les expériences de Hawthorne sont associées à :`, choices: [r`Maslow`, r`Porter`, r`Morin`, r`Mayo`], answer: 3, explain: r`Relations humaines.` },
      { kind: "compréhension", q: r`Fayol observe l'entreprise depuis :`, choices: [r`le poste de l'ouvrier`, r`le marché`, r`la direction`, r`l'État`], answer: 2, explain: r`Théorie administrative.` },
      { kind: "application", q: r`« Chaque subordonné n'a qu'un chef » :`, choices: [r`unité de direction`, r`unité de commandement`, r`centralisation`, r`équité`], answer: 1, explain: r`La direction concerne un même programme.` },
      { kind: "compréhension", q: r`La limite commune des classiques et de Mayo :`, choices: [r`ils négligent l'environnement`, r`ils ignorent la productivité`, r`ils ignorent la hiérarchie`, r`ils rejettent toute étude`], answer: 0, explain: r`Motive l'approche systémique.` },
      { kind: "application", q: r`Une entreprise crée un service export. Niveau de régulation :`, choices: [r`organique`, r`global`, r`individuel`, r`atomistique`], answer: 0, explain: r`Un sous-système (un service) s'adapte : niveau organique. Global = l'entreprise entière (abandon d'un marché) ; individuel = une personne (formation).` },
      { kind: "rappel", q: r`Selon Maslow, juste au-dessus des besoins sociaux viennent les besoins :`, choices: [r`de sécurité`, r`physiologiques`, r`d'estime`, r`d'accomplissement`], answer: 2, explain: r`Physiologiques, sécurité, sociaux, estime, accomplissement.` },
      { kind: "rappel", q: r`Un système comporte forcément :`, choices: [r`un seul élément`, r`aucune frontière`, r`une structure militaire`, r`des éléments en interaction vers un objectif`], answer: 3, explain: r`Définition de Melèse.` },
      { kind: "charnière", q: r`À Hawthorne, la dégradation des conditions :`, choices: [r`l'a effondrée`, r`a arrêté l'atelier`, r`n'a pas fait baisser la productivité`, r`a supprimé les relations`], answer: 2, diagnostics: [r`C'était l'hypothèse de Mayo, démentie.`, r`L'atelier a continué de produire.`, r``, r`Ce sont justement les relations qui expliquent le résultat.`], explain: r`Diagnostic : résultat inattendu.` },
      { kind: "charnière", q: r`La séparation conception-exécution caractérise :`, choices: [r`les relations humaines`, r`le taylorisme`, r`l'approche systémique`, r`Maslow`], answer: 1, diagnostics: [r`Les relations humaines critiquent cette vision mécaniste.`, r``, r`L'approche systémique s'intéresse aux interactions avec l'environnement.`, r`Maslow traite des besoins, pas de l'organisation du travail.`], explain: r`Diagnostic : les cadres conçoivent, la base exécute.` },
    ],
  },
  mg5: {
    title: "Quiz — chapitre 5 (Management de l'entreprise)",
    questions: [
      { kind: "application", q: r`$CF=6000$, $p=50$, $v=30$ : point mort`, choices: [r`$120$`, r`$300$ unités`, r`$200$`, r`$75$`], answer: 1, explain: r`$6000/20$.` },
      { kind: "rappel", q: r`Un loyer est un coût :`, choices: [r`fixe`, r`variable`, r`marginal`, r`direct par unité`], answer: 0, explain: r`Indépendant des quantités.` },
      { kind: "application", q: r`Probabilités $(0{,}5;0{,}5)$, gains $(10;30)$ : espérance`, choices: [r`$40$`, r`$15$`, r`$30$`, r`$20$`], answer: 3, explain: r`Moyenne pondérée.` },
      { kind: "compréhension", q: r`Le critère de Wald est :`, choices: [r`optimiste`, r`fondé sur des probabilités mesurées`, r`prudent`, r`un calcul de regret`], answer: 2, explain: r`Maximin.` },
      { kind: "rappel", q: r`Dans un arbre de décision, un carré représente :`, choices: [r`un événement aléatoire`, r`une décision`, r`un résultat final`, r`une probabilité`], answer: 1, explain: r`Le cercle est le hasard.` },
      { kind: "application", q: r`E1 $(65;40)$, E2 $(90;20)$ : choix de Savage`, choices: [r`E2`, r`E1`, r`les deux`, r`aucun`], answer: 0, explain: r`Regrets maximaux 25 et 20.` },
      { kind: "charnière", q: r`Hurwicz avec $\alpha=0$ revient au critère de :`, choices: [r`maximax`, r`Laplace`, r`Savage`, r`Wald`], answer: 3, diagnostics: [r`Maximax correspond à α = 1.`, r`Laplace fait la moyenne des résultats.`, r`Savage minimise le regret maximal.`, r``], explain: r`Diagnostic : seul le pire résultat compte.` },
      { kind: "charnière", q: r`La différence entre univers aléatoire et incertain :`, choices: [r`les gains sont connus ou non`, r`il y a une ou deux décisions`, r`les probabilités sont connues ou non`, r`le temps est long ou court`], answer: 2, diagnostics: [r`Les gains sont connus dans les deux cas.`, r`Le nombre de décisions n'est pas le critère.`, r``, r`La durée n'intervient pas.`], explain: r`Diagnostic : dans les deux cas les états sont connus.` },
    ],
  },
};
