import type { QuizData } from "@/content/types";

const r = String.raw;

export const droitQuiz: Record<string, QuizData> = {
  dr1: {
    title: "Quiz — chapitre 1 (Droit des affaires)",
    questions: [
      { kind: "rappel", q: r`La norme la plus haute :`, choices: [r`la loi`, r`la Constitution`, r`le décret`, r`l'arrêté`], answer: 1, explain: r`Sommet de la hiérarchie.` },
      { kind: "rappel", q: r`Le droit commun des contrats en Tunisie se trouve dans :`, choices: [r`le Code des obligations et des contrats`, r`le Code des sociétés commerciales`, r`la loi sur les brevets`, r`le Code de commerce seul`], answer: 0, explain: r`Le COC.` },
      { kind: "compréhension", q: r`Un décret contraire à une loi :`, choices: [r`l'abroge`, r`la complète valablement`, r`s'impose au juge comme loi`, r`ne respecte pas la hiérarchie`], answer: 3, explain: r`La norme inférieure doit respecter la supérieure.` },
      { kind: "application", q: r`Une règle du Code de commerce contredit la règle générale du COC pour un commerçant :`, choices: [r`le COC l'emporte toujours`, r`les deux s'annulent`, r`le texte spécial l'emporte en principe`, r`le contrat disparaît`], answer: 2, explain: r`Spécial avant général.` },
      { kind: "rappel", q: r`Les rapports entre particuliers relèvent du :`, choices: [r`droit public`, r`droit privé`, r`droit constitutionnel`, r`droit pénal seul`], answer: 1, explain: r`Définition.` },
      { kind: "compréhension", q: r`Le droit des affaires :`, choices: [r`est centré sur l'entreprise et combine plusieurs branches`, r`se limite à la fiscalité`, r`est une branche du droit constitutionnel`, r`ne contient aucune sanction`], answer: 0, explain: r`Contrats, sociétés, difficultés, propriété, numérique.` },
      { kind: "charnière", q: r`Pour faire preuve comme acte sous seing privé, un document électronique doit :`, choices: [r`être simplement affiché`, r`être imprimé`, r`contenir une image de signature`, r`être conservé de façon fiable et signé électroniquement`], answer: 3, explain: r`Diagnostic : l'image scannée n'est pas un procédé d'identification fiable (art. 453 bis).` },
      { kind: "charnière", q: r`La qualité de règle « générale et abstraite » signifie qu'elle :`, choices: [r`est facultative`, r`ne s'applique qu'au demandeur`, r`vise des catégories et non une personne désignée`, r`n'est jamais sanctionnée`], answer: 2, explain: r`Diagnostic : elle reste obligatoire.` },
    ],
  },
  dr2: {
    title: "Quiz — chapitre 2 (Droit des affaires)",
    questions: [
      { kind: "rappel", q: r`Laquelle n'est pas une condition de l'article 2 du COC ?`, choices: [r`la capacité`, r`un objet certain`, r`un acte notarié`, r`une cause licite`], answer: 2, explain: r`L'écrit authentique n'est pas une condition générale.` },
      { kind: "rappel", q: r`Les trois vices cités à l'article 43 :`, choices: [r`erreur, lésion, retard`, r`erreur, dol, violence`, r`dol, fraude fiscale, usure`, r`violence, ignorance, silence`], answer: 1, explain: r`Texte de l'article.` },
      { kind: "application", q: r`Un vendeur cache volontairement un défaut sans lequel l'acheteur n'aurait pas acheté :`, choices: [r`dol`, r`erreur de calcul`, r`lésion simple`, r`force majeure`], answer: 0, explain: r`Réticence déterminante (art. 56).` },
      { kind: "application", q: r`Un majeur achète deux fois trop cher, sans manœuvre :`, choices: [r`nullité de plein droit`, r`rescision automatique`, r`contrat inexistant`, r`pas de rescision pour la seule lésion`], answer: 3, explain: r`Art. 60.` },
      { kind: "compréhension", q: r`L'article 242 énonce que le contrat valable :`, choices: [r`peut être révoqué par une seule`, r`ne lie que le vendeur`, r`tient lieu de loi aux parties`, r`doit être publié`], answer: 2, explain: r`Force obligatoire.` },
      { kind: "rappel", q: r`Délai de principe de l'action en rescision :`, choices: [r`trois mois`, r`un an`, r`quinze ans`, r`trente ans`], answer: 1, explain: r`Art. 330.` },
      { kind: "charnière", q: r`Un contrat à cause illicite est :`, choices: [r`non avenu`, r`valable jusqu'à rescision`, r`régularisable par confirmation`, r`annulable pendant un an seulement`], answer: 0, explain: r`Diagnostic : c'est la nullité de plein droit, insensible à la confirmation.` },
      { kind: "charnière", q: r`Pour engager la responsabilité de l'article 83, il faut :`, choices: [r`un contrat préalable`, r`l'intention de nuire`, r`un dommage seul`, r`faute, dommage et lien de causalité`], answer: 3, explain: r`Diagnostic : l'intention relève de l'article 82 ; la faute suffit ici.` },
    ],
  },
  dr3: {
    title: "Quiz — chapitre 3 (Droit des affaires)",
    questions: [
      { kind: "rappel", q: r`Condition essentielle de la qualité de commerçant :`, choices: [r`posséder un immeuble`, r`avoir un salarié`, r`être une société`, r`exercer à titre professionnel`], answer: 3, explain: r`Art. 2.` },
      { kind: "rappel", q: r`Élément obligatoire du fonds :`, choices: [r`l'immeuble`, r`les créances`, r`la clientèle et l'achalandage`, r`les dettes`], answer: 2, explain: r`Art. 189.` },
      { kind: "application", q: r`Un agriculteur vend l'huile tirée de ses propres olives (simple transformation) :`, choices: [r`il est commerçant d'office`, r`il n'est pas commerçant à ce titre`, r`il doit louer son fonds`, r`il devient courtier`], answer: 1, explain: r`Exception de l'article 2.` },
      { kind: "application", q: r`Un commerçant achète une camionnette ; l'acte est :`, choices: [r`présumé accessoire à son commerce`, r`civil de façon irréfragable`, r`nul`, r`un acte administratif`], answer: 0, explain: r`Art. 4, présomption simple.` },
      { kind: "compréhension", q: r`Le fonds de commerce est composé de biens :`, choices: [r`immobiliers`, r`publics`, r`uniquement incorporels`, r`mobiliers`], answer: 3, explain: r`Corporels et incorporels, mais meubles.` },
      { kind: "application", q: r`Un contrat de vente de fonds rédigé par les parties seules est :`, choices: [r`valable`, r`simplement inopposable`, r`frappé de nullité absolue (hors exceptions)`, r`valable après enregistrement`], answer: 2, explain: r`Art. 189 bis.` },
      { kind: "charnière", q: r`Le locataire-gérant :`, choices: [r`est salarié du propriétaire`, r`exploite à ses risques et devient commerçant`, r`acquiert le fonds`, r`devient propriétaire du bail`], answer: 1, explain: r`Diagnostic : il n'est ni cessionnaire ni sous-locataire.` },
      { kind: "charnière", q: r`La présomption de l'article 4 peut être :`, choices: [r`renversée par la preuve contraire`, r`jamais combattue`, r`utilisée seulement par le juge pénal`, r`appliquée aux non-commerçants`], answer: 0, explain: r`Diagnostic : sauf preuve contraire.` },
    ],
  },
  dr4: {
    title: "Quiz — chapitre 4 (Droit des affaires)",
    questions: [
      { kind: "rappel", q: r`Nombre minimal d'actionnaires d'une SA :`, choices: [r`7`, r`2`, r`3`, r`50`], answer: 0, explain: r`Art. 160.` },
      { kind: "rappel", q: r`Nombre maximal d'associés d'une SARL :`, choices: [r`7`, r`100`, r`illimité`, r`50`], answer: 3, explain: r`Art. 93.` },
      { kind: "application", q: r`SA sans appel public à l'épargne : capital minimal`, choices: [r`1 000 DT`, r`50 000 DT`, r`5 000 DT`, r`aucun`], answer: 2, explain: r`Art. 161.` },
      { kind: "application", q: r`Dettes d'une SNC impayées par la société : les associés`, choices: [r`ne paient jamais`, r`répondent personnellement et solidairement`, r`paient au plus leur apport`, r`paient seulement s'ils sont gérants`], answer: 1, explain: r`Art. 54.` },
      { kind: "compréhension", q: r`La personnalité morale naît :`, choices: [r`à l'immatriculation`, r`à la première vente`, r`à la signature d'un devis`, r`au premier exercice`], answer: 0, explain: r`Art. 4.` },
      { kind: "rappel", q: r`Quelle société n'a pas la personnalité morale ?`, choices: [r`la SA`, r`la SARL`, r`la SUARL`, r`la société en participation`], answer: 3, explain: r`Exception de l'article 4.` },
      { kind: "charnière", q: r`Un gérant dépasse l'objet social ; le tiers l'ignorait légitimement :`, choices: [r`l'acte est nul d'office`, r`seul le tiers est responsable`, r`la société est engagée`, r`la société est dissoute`], answer: 2, explain: r`Diagnostic : art. 114, protection du tiers.` },
      { kind: "charnière", q: r`En SARL, le capital minimal légal est :`, choices: [r`10 000 DT`, r`non fixé : les statuts le déterminent`, r`5 000 DT`, r`50 000 DT`], answer: 1, explain: r`Diagnostic : ces montants viennent d'anciens textes ou de la SA.` },
    ],
  },
  dr5: {
    title: "Quiz — chapitre 5 (Droit des affaires)",
    questions: [
      { kind: "rappel", q: r`La cessation de paiement compare le passif exigible :`, choices: [r`au capital social`, r`aux liquidités et actifs réalisables à court terme`, r`au chiffre d'affaires`, r`à la valeur des immeubles`], answer: 1, explain: r`Art. 434.` },
      { kind: "application", q: r`Passif exigible 50 000 ; disponible à court terme 60 000 :`, choices: [r`pas de cessation de paiement`, r`cessation de paiement`, r`faillite automatique`, r`dissolution`], answer: 0, explain: r`Le disponible couvre l'exigible.` },
      { kind: "rappel", q: r`Durée initiale maximale de la période d'observation :`, choices: [r`1 mois`, r`18 mois`, r`3 ans`, r`9 mois`], answer: 3, explain: r`Art. 439, prorogeable de 3 mois.` },
      { kind: "rappel", q: r`La date de cessation de paiement peut remonter au plus à :`, choices: [r`3 mois`, r`5 ans`, r`18 mois`, r`sans limite`], answer: 2, explain: r`Art. 439.` },
      { kind: "compréhension", q: r`Le règlement amiable est une mesure :`, choices: [r`de liquidation`, r`préventive, avant la cessation de paiement`, r`pénale`, r`réservée aux États`], answer: 1, explain: r`Accord avec les créanciers.` },
      { kind: "rappel", q: r`La commission de suivi est notamment informée quand les pertes atteignent :`, choices: [r`le tiers du capital`, r`la moitié du chiffre d'affaires`, r`tout le capital`, r`un dinar`], answer: 0, explain: r`Signal d'alerte.` },
      { kind: "charnière", q: r`Une société perd de l'argent mais paie toutes ses dettes échues :`, choices: [r`elle l'est forcément`, r`elle est en faillite`, r`elle doit être cédée`, r`elle n'est pas en cessation de paiement`], answer: 3, explain: r`Diagnostic : perte n'est pas illiquidité.` },
      { kind: "charnière", q: r`Une société riche en immeubles ne peut payer ses échéances :`, choices: [r`impossible, elle est solvable`, r`elle échappe à toute procédure`, r`elle peut être en cessation de paiement`, r`seule la dissolution volontaire est ouverte`], answer: 2, explain: r`Diagnostic : seuls comptent les actifs réalisables à court terme.` },
    ],
  },
  dr6: {
    title: "Quiz — chapitre 6 (Droit des affaires)",
    questions: [
      { kind: "rappel", q: r`Durée d'un brevet à compter du dépôt :`, choices: [r`10 ans`, r`50 ans`, r`20 ans`, r`5 ans`], answer: 2, explain: r`Art. 36.` },
      { kind: "rappel", q: r`Le droit d'auteur dure en principe la vie de l'auteur plus :`, choices: [r`20 ans`, r`50 ans`, r`10 ans`, r`100 ans`], answer: 1, explain: r`Art. 18.` },
      { kind: "application", q: r`Un salarié chargé de recherches invente dans ce cadre ; le brevet revient :`, choices: [r`à l'employeur`, r`au salarié d'office`, r`à l'État`, r`au premier lecteur`], answer: 0, explain: r`Art. 10 de la loi 2000-84.` },
      { kind: "rappel", q: r`Un logiciel original est protégé par :`, choices: [r`seulement la marque`, r`aucun texte`, r`le bail commercial`, r`le droit d'auteur`], answer: 3, explain: r`Art. 1 de la loi 94-36.` },
      { kind: "compréhension", q: r`Les données de santé sont :`, choices: [r`libres`, r`publiques`, r`sensibles, traitement interdit sauf exceptions`, r`hors champ de la loi`], answer: 2, explain: r`Art. 14.` },
      { kind: "application", q: r`Marchandise achetée en ligne et reçue : le délai de rétractation est de`, choices: [r`10 jours dès la commande`, r`10 jours ouvrables dès la réception`, r`7 jours calendaires`, r`un an`], answer: 1, explain: r`Art. 30.` },
      { kind: "charnière", q: r`Un logiciel téléchargé peut-il faire l'objet d'une rétractation (hors vice) ?`, choices: [r`non`, r`oui toujours`, r`oui pendant un mois`, r`seulement par courrier`], answer: 0, explain: r`Diagnostic : exception de l'article 32.` },
      { kind: "charnière", q: r`Deux inventeurs indépendants : le droit au brevet va :`, choices: [r`au plus âgé`, r`au premier inventeur sans dépôt`, r`aux deux par moitié`, r`au premier déposant`], answer: 3, explain: r`Diagnostic : art. 7 ; le partage vaut pour une invention faite en commun.` },
    ],
  },
};
