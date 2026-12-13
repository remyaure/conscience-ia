/* =============================================================
   Conscience & IA : la branche Conscience de la Boussole 7C (LIANA)
   Fichier : script.js (toute la logique du site)

   Le site fonctionne sans serveur : tout se passe dans le
   navigateur. Les réponses sont gardées avec localStorage.

   Toutes les pages sont dans index.html. Le menu change l'adresse
   (#conscience, #les-7c…) et ce fichier affiche la bonne page.

   Plan du fichier
     1. Les données : branches, critères, textes des exercices
     2. L'état : ce que la personne a fait, et sa sauvegarde
     3. Petits outils utilisés partout
     4. La navigation : le menu et les pages
     5. L'accueil : la lampe et l'aperçu de la Boussole
     6. La page « La conscience » : la maison, la respiration carrée
     7. La page « Les 7C » : la croix et les listes
     8. La page « Exercices » : consentement, départ, liste
     9. Pour commencer : les mots de la conscience, la carte mentale
    10. Échauffement 3 : les 4 niveaux
    11. Exercice 1 : dilemmes avec l'IA
    12. Exercice 2 : l'IA et la morale (QCM)
    12 bis. Exercice 3 : une phrase, une valeur
    13. Exercice 4 : je confie ou je garde ?
    14. Exercice 5 : le prompt conscient
    15. Exercice 6 : qui est conscient ? (auto-évaluation)
    16. Exercice 7 : vrai ou inventé ?
    17. Exercice 8 : fait ou interprétation
    18. Les calculs : critères, branche, niveau
    19. La page « Ma Boussole » : radar, détail, ressenti
    20. L'export vers LIANA (fichier JSON)
    21. Le démarrage
   ============================================================= */


/* -------------------------------------------------------------
   1. LES DONNÉES
   Pour changer un texte ou ajouter une situation, c'est ici.
   ------------------------------------------------------------- */

// Les 7 branches de la Boussole, dans l'ordre du radar : on part du haut
// et on tourne dans le sens des aiguilles d'une montre, comme sur la
// maquette « Ma Boussole 7C » de LIANA. La Conscience est donc en haut.
// Textes : référentiel 7C (LIM, Université de La Réunion) et document « Ma Boussole 7C ».
const BRANCHES = [
  {
    id: "conscience",
    nom: "Conscience",
    famille: "3C",
    court: "Intention, sens, éthique. Le « bien ».",
    fondamentaux: "Viser le sens et l'éthique",
    faceIA: "Décider de ce qui a de la valeur",
    definition: "Intelligence intentionnelle, écoresponsabilité, sens donné à la vie face aux défis planétaires. Capacité à se fixer des buts qui dépassent l'utilité immédiate."
  },
  {
    id: "critique",
    nom: "Critique",
    famille: "4C",
    court: "Douter, vérifier, argumenter.",
    fondamentaux: "Distinguer le vrai du faux",
    faceIA: "Juger une sortie d'IA, repérer l'erreur",
    definition: "Pensée analytique, raisonnement, jugement éthique, discernement face aux réponses de l'IA générative. Compétence n°1 selon le Forum économique mondial."
  },
  {
    id: "creativite",
    nom: "Créativité",
    famille: "4C",
    court: "Sortir de la première idée.",
    fondamentaux: "Imaginer des solutions neuves",
    faceIA: "Aller là où la probabilité ne va pas",
    definition: "Production d'idées originales, capacité à faire émerger du neuf, intuition, pensée divergente. Compétence n°2 selon le Forum économique mondial."
  },
  {
    id: "communication",
    nom: "Communication",
    famille: "4C",
    court: "Se faire comprendre, écouter.",
    fondamentaux: "Se faire comprendre, écouter",
    faceIA: "Formuler l'intention, raconter sa démarche",
    definition: "Écoute, clarté d'expression, éloquence, sensibilité au public, influence sans imposer."
  },
  {
    id: "corps",
    nom: "Corps",
    famille: "3C",
    court: "Sensations, énergie, santé. Le « bon ».",
    fondamentaux: "Écouter son corps, son énergie",
    faceIA: "Garder l'attention, savoir se déconnecter",
    definition: "Intelligence sensorielle et psychomotrice. Présence à soi, perception des signaux du corps, ancrage, vitalité."
  },
  {
    id: "collaboration",
    nom: "Collaboration",
    famille: "4C",
    court: "Construire à plusieurs.",
    fondamentaux: "Coopérer, tenir un désaccord",
    faceIA: "Orchestrer humains et agents IA",
    definition: "Intelligence collective, leadership partagé, capacité à faire émerger un résultat de qualité d'un groupe."
  },
  {
    id: "coeur",
    nom: "Cœur",
    famille: "3C",
    court: "Émotions, empathie, lien. Le « beau ».",
    fondamentaux: "Ressentir, être en empathie",
    faceIA: "Le lien humain qu'aucun agent ne simule",
    definition: "Intelligence émotionnelle, empathie, éthique. Capacité à ressentir, à se relier, à choisir le juste."
  }
];

// Les 3 critères de la branche Conscience (cours 7C)
const CRITERES = [
  {
    code: "C7.1",
    nom: "Jugement éthique",
    phrase: "Décider en sachant sur quoi tu t'appuies : une règle, une convention ou un principe."
  },
  {
    code: "C7.2",
    nom: "Sens et projet de vie",
    phrase: "Savoir ce que tu veux vraiment, et agir avec tes valeurs."
  },
  {
    code: "C7.3",
    nom: "Discernement intuitif",
    phrase: "Sentir ce qui compte, et séparer les faits de ce que tu imagines."
  }
];

// Les 8 exercices, dans l'ordre du parcours.
// "critere" dit quel critère l'exercice nourrit.
// La page de l'exercice a pour id "exercice-" suivi de son id (exemple : exercice-niveaux).
const EXERCICES = [
  {
    id: "dilemmes",
    titre: "Dilemmes avec l'IA",
    resume: "Trois situations où l'IA met ton honnêteté à l'épreuve. Tu décides, puis tu dis sur quoi tu t'appuies.",
    critere: "C7.1",
    duree: "3 min"
  },
  {
    id: "qcm",
    titre: "L'IA et la morale",
    resume: "Cinq questions sur la responsabilité. Après chaque réponse, tu dis si tu es sûr de toi.",
    critere: "C7.1",
    duree: "3 min"
  },
  {
    id: "phrases-valeurs",
    titre: "Une phrase, une valeur",
    resume: "Douze phrases, dix valeurs : à toi de les relier. Deux phrases sont des pièges. Puis une question sur un choix de parcours.",
    critere: "C7.2",
    duree: "4 min"
  },
  {
    id: "valeurs",
    titre: "Je confie ou je garde ?",
    resume: "Choisir tes valeurs, puis décider ce que tu laisses faire à l'IA et ce que tu gardes pour toi.",
    critere: "C7.2",
    duree: "3 min"
  },
  {
    id: "prompt",
    titre: "Le prompt conscient",
    resume: "Réécrire un prompt tapé en pilote automatique, en sachant ce que tu veux vraiment.",
    critere: "C7.2",
    duree: "3 min"
  },
  {
    id: "conscient",
    titre: "Qui est conscient ?",
    resume: "Une pierre, un chien, ChatGPT… Place chacun sur un curseur, puis compare avec ce que disent les chercheurs.",
    critere: "C7.3",
    duree: "2 min"
  },
  {
    id: "invente",
    titre: "Vrai ou inventé ?",
    resume: "Une IA répond avec aplomb. Repère les phrases qu'elle a inventées.",
    critere: "C7.3",
    duree: "2 min"
  },
  {
    id: "spirale",
    titre: "Fait ou interprétation",
    resume: "Arrêter la spirale « l'IA va me remplacer » et donner un nom à ta voix intérieure.",
    critere: "C7.3",
    duree: "2 min"
  }
];

// Les échauffements : pour revoir le vocabulaire du cours. Ils ne sont pas notés.
const ECHAUFFEMENTS = [
  {
    id: "mots",
    titre: "Les mots de la conscience",
    resume: "Relier chaque mot à sa définition.",
    duree: "2 min"
  },
  {
    id: "carte",
    titre: "La carte mentale",
    resume: "Ranger les grandes idées autour du mot « Conscience ».",
    duree: "3 min"
  },
  {
    id: "niveaux",
    titre: "Les 4 niveaux",
    resume: "Ranger huit situations dans les quatre niveaux de conscience.",
    duree: "2 min"
  }
];

// Échauffement 1 : chaque mot et sa définition.
// Les définitions s'affichent mélangées, dans l'ordre de ORDRE_DEFINITIONS.
const PAIRES_MOTS = [
  { mot: "Cum scientia", definition: "L'origine latine du mot conscience : « savoir avec »" },
  { mot: "Wakefulness", definition: "L'éveil : être réveillé ou endormi" },
  { mot: "Awareness", definition: "L'attention : je remarque une information" },
  { mot: "Métacognition", definition: "Penser sur sa propre pensée" },
  { mot: "Abduction", definition: "Partir d'un indice vers l'hypothèse la plus plausible" },
  { mot: "Défusion cognitive", definition: "Regarder une pensée passer au lieu de la croire" },
  { mot: "Res cogitans", definition: "Pour Descartes, la « chose qui pense »" }
];
const ORDRE_DEFINITIONS = [3, 6, 1, 5, 0, 4, 2];

// Échauffement 2 : les branches de la carte mentale et les étiquettes à ranger.
// Les étiquettes s'affichent mélangées, dans l'ordre de ORDRE_ETIQUETTES.
const BRANCHES_CARTE = [
  { id: "niveaux", nom: "Les 4 niveaux" },
  { id: "raisonner", nom: "Raisonner" },
  { id: "origine", nom: "D'où vient la conscience ?" },
  { id: "techniques", nom: "Reprendre la main" }
];
const ETIQUETTES_CARTE = [
  { texte: "Éveil", branche: "niveaux" },
  { texte: "Attention", branche: "niveaux" },
  { texte: "Connaissance de soi", branche: "niveaux" },
  { texte: "Conscience morale", branche: "niveaux" },
  { texte: "Déduction", branche: "raisonner" },
  { texte: "Induction", branche: "raisonner" },
  { texte: "Abduction", branche: "raisonner" },
  { texte: "Matérialisme", branche: "origine" },
  { texte: "Dualisme", branche: "origine" },
  { texte: "Idéalisme", branche: "origine" },
  { texte: "Nommer sa voix intérieure", branche: "techniques" },
  { texte: "Ancrage 3-3-3", branche: "techniques" },
  { texte: "Respiration carrée", branche: "techniques" }
];
const ORDRE_ETIQUETTES = [7, 0, 11, 4, 9, 2, 12, 5, 1, 10, 8, 3, 6];

// Exercice 5 : qui est conscient ?
// "reponse" vaut "oui", "non", ou "" quand la question reste ouverte (pas de point).
const ENTITES = [
  {
    nom: "Une pierre",
    reponse: "non",
    explication: "Pas de cerveau, pas de nerfs : rien ne laisse penser qu'elle ressent quoi que ce soit."
  },
  {
    nom: "Une plante",
    reponse: "",
    explication: "Elle réagit à la lumière et au toucher, mais elle n'a pas de système nerveux. Réagir, ce n'est pas forcément ressentir."
  },
  {
    nom: "Une abeille",
    reponse: "",
    explication: "Certains chercheurs pensent que les insectes ont peut-être une forme d'expérience. Rien n'est tranché."
  },
  {
    nom: "Une pieuvre",
    reponse: "oui",
    explication: "La Déclaration de Cambridge (2012) la cite parmi les animaux qui ont tout ce qu'il faut pour être conscients."
  },
  {
    nom: "Un chien",
    reponse: "oui",
    explication: "Comme tous les mammifères, il a les bases de la conscience dans son cerveau (Déclaration de Cambridge, 2012)."
  },
  {
    nom: "Un bébé de trois mois",
    reponse: "oui",
    explication: "Il est éveillé, il remarque ton visage, il ressent. Par contre, il ne sait pas encore qu'il pense : la connaissance de soi vient plus tard."
  },
  {
    nom: "ChatGPT",
    reponse: "non",
    explication: "Il prédit le mot le plus probable. Il peut écrire « je ressens », mais rien ne prouve qu'il ressente (c'est l'idée de la chambre chinoise de Searle). Le débat existe, mais en 2023, 19 chercheurs ont conclu qu'aucune IA actuelle n'est une candidate sérieuse."
  },
  {
    nom: "Un robot humanoïde qui sourit",
    reponse: "non",
    explication: "Son sourire, ce sont des moteurs commandés par un programme. Imiter une émotion, ce n'est pas l'éprouver."
  }
];

// Brise-glace du cours : « Là, maintenant : qui pilote ton cerveau ? »
const PILOTAGE = [
  { id: "A", nom: "Pilote automatique", phrase: "Je viens de regarder mon téléphone sans vraiment le décider." },
  { id: "B", nom: "Dans le brouillard", phrase: "Je suis là… mais une partie de moi pense à autre chose." },
  { id: "C", nom: "Aux commandes", phrase: "Je sais pourquoi je suis là et ce que je veux en retirer." }
];

// Le chemin de la Conscience en 4 marches (cours 7C).
// "seuil" : note de la branche (sur 5) à partir de laquelle on atteint la marche.
const CHEMIN = [
  { id: "novice", nom: "Novice", seuil: 0, phrase: "J'observe mes pensées comme des événements, pas comme des vérités." },
  { id: "compagnon", nom: "Compagnon", seuil: 2.5, phrase: "Je repère sur quoi je décide : des règles, des conventions ou des principes." },
  { id: "praticien", nom: "Praticien", seuil: 3.5, phrase: "Je sais rester dans l'incertitude sans fuir dans l'action." },
  { id: "maitre", nom: "Maître", seuil: 4.5, phrase: "Ma conscience inclut le vivant : je ne me place pas au-dessus de lui." }
];


// Exercice 6 : les 4 niveaux de conscience (un mot en français, quatre en anglais)
const NIVEAUX = [
  { id: "eveil", nom: "Éveil", phrase: "réveil ou sommeil" },
  { id: "attention", nom: "Attention", phrase: "je remarque" },
  { id: "soi", nom: "Connaissance de soi", phrase: "je sais que je pense" },
  { id: "morale", nom: "Conscience morale", phrase: "je choisis selon mes valeurs" }
];

const SITUATIONS = [
  {
    texte: "Ton téléphone te réveille avec un résumé de ta journée préparé par une IA. Tu ouvres les yeux.",
    reponse: "eveil",
    explication: "Tu passes du sommeil au réveil : c'est le premier niveau. L'IA a parlé, mais c'est toi qui te réveilles."
  },
  {
    texte: "En cours, tu remarques que ton pote a l'air triste.",
    reponse: "attention",
    explication: "Ton attention capte une information sur quelqu'un d'autre."
  },
  {
    texte: "Tu réalises que tu crois tout ce que dit ChatGPT sans vérifier.",
    reponse: "soi",
    explication: "Tu observes ta propre façon de penser. C'est la métacognition."
  },
  {
    texte: "Tu refuses de partager un deepfake humiliant d'une camarade, même « pour rire ».",
    reponse: "morale",
    explication: "Tu choisis selon une valeur : le respect de l'autre."
  },
  {
    texte: "Dans une vidéo virale, tu remarques que la main du présentateur a six doigts : c'est sûrement une image fabriquée par une IA.",
    reponse: "attention",
    explication: "Ton attention repère un détail qui cloche. C'est le premier réflexe face aux images générées par IA."
  },
  {
    texte: "Tu indiques honnêtement dans ton devoir quelles parties l'IA a rédigées.",
    reponse: "morale",
    explication: "Tu agis selon une valeur : l'honnêteté."
  },
  {
    texte: "Tu te rends compte que tu ouvres ChatGPT avant même d'avoir essayé seul.",
    reponse: "soi",
    explication: "Tu remarques ta propre habitude : tu sais comment tu penses, et tu peux la changer."
  },
  {
    texte: "Après une sieste, il te faut quelques secondes pour savoir où tu es.",
    reponse: "eveil",
    explication: "Ton cerveau sort du sommeil : c'est l'éveil qui revient."
  }
];

// Exercice 6 : la réponse d'une IA très sûre d'elle.
// "type" vaut "vrai" ou "invente" : c'est la bonne réponse.
const AFFIRMATIONS_IA = [
  {
    texte: "« Science sans conscience n'est que ruine de l'âme » est une phrase de Rabelais.",
    type: "vrai",
    explication: "Vrai : on la trouve dans Pantagruel, de Rabelais."
  },
  {
    texte: "Elle vient de son roman Gargantua, publié en 1580.",
    type: "invente",
    explication: "Inventé : elle vient de Pantagruel, publié en 1532. L'IA a mélangé deux livres et inventé une date."
  },
  {
    texte: "En 2012, des scientifiques ont signé la Déclaration de Cambridge sur la conscience des animaux.",
    type: "vrai",
    explication: "Vrai : elle a été signée en juillet 2012 par un groupe de neuroscientifiques."
  },
  {
    texte: "Cette déclaration dit que seuls les mammifères sont conscients.",
    type: "invente",
    explication: "Inventé : elle parle aussi des oiseaux et d'autres animaux comme la pieuvre."
  },
  {
    texte: "Depuis 2023, les chercheurs ont prouvé que les IA comme ChatGPT ressentent des émotions.",
    type: "invente",
    explication: "Inventé : aucune étude ne prouve ça. En 2023, 19 chercheurs ont même conclu qu'aucune IA actuelle n'est une candidate sérieuse à la conscience."
  }
,
  {
    texte: "Le philosophe John Searle a imaginé la « chambre chinoise » pour montrer qu'imiter la compréhension, ce n'est pas comprendre.",
    type: "vrai",
    explication: "Vrai : c'est une expérience de pensée de 1980."
  }];

// Les descripteurs D : ce que veut dire chaque niveau, pour chaque critère.
// Dans l'ordre : Novice, Compagnon, Praticien, Maître.
const DESCRIPTEURS = {
  "C7.1": [
    "Tu choisis souvent ce qui t'arrange sur le moment, sans voir qui ça touche.",
    "Tes choix sont souvent honnêtes, mais tu hésites sur qui est responsable quand une IA est en jeu.",
    "Tu choisis sans faire de tort, et tu sais que la responsabilité reste humaine.",
    "Tu décides juste, et tu sais quand tu es sûr de toi : ton jugement est fiable."
  ],
  "C7.2": [
    "Tu as du mal à dire ce qui compte pour toi, et tu laisses l'IA décider à ta place.",
    "Tu reconnais certaines valeurs, mais tu ne t'en sers pas encore pour choisir ou pour demander à l'IA.",
    "Tu sais nommer ce qui compte pour toi, et ton intention est claire quand tu demandes quelque chose à l'IA.",
    "Tes valeurs guident tes choix : tu sais ce que tu veux, et ce que l'IA ne doit pas faire à ta place."
  ],
  "C7.3": [
    "Tu prends pour vrai ce que dit une IA, ou ta voix intérieure.",
    "Tu repères les erreurs les plus grosses, pas toutes.",
    "Le plus souvent, tu sépares les faits de ce qu'on imagine ou invente.",
    "Tu doutes au bon moment : les faits d'un côté, le reste de l'autre."
  ]
};

// Exercice 7 : fait ou interprétation ? La spirale part d'une nouvelle sur l'IA.
const PHRASES_SPIRALE = [
  { texte: "L'article dit qu'une IA a codé un site en 10 minutes.", type: "fait" },
  { texte: "Mon TP de JavaScript m'a pris tout l'après-midi.", type: "fait" },
  { texte: "Je suis nul en code.", type: "interpretation" },
  { texte: "Il y a encore des offres d'emploi de développeur.", type: "fait" },
  { texte: "L'IA va prendre tous les emplois de développeur.", type: "interpretation" },
  { texte: "Je ne trouverai jamais de travail.", type: "interpretation" }
];

// Exercice 4 : trois prompts « pilote automatique » et un exemple conscient pour chacun (cours 7C)
const PROMPTS_REFLEXES = [
  {
    texte: "Fais mon devoir de philo sur la conscience.",
    exemple: "Je dois rédiger une dissertation sur la conscience. Ne l'écris pas à ma place : pose-moi 5 questions pour m'aider à construire mon plan."
  },
  {
    texte: "Résume ce PDF.",
    exemple: "Résume ce PDF en 5 points pour un étudiant de L1, indique la page de chaque idée et signale ce qui te paraît discutable."
  },
  {
    texte: "Dis-moi que mon CV est bien.",
    exemple: "Joue un recruteur exigeant : relève 3 forces et 3 faiblesses de mon CV pour un stage en développement web."
  }
];

// La grille d'auto-correction du cours. Chaque ligne s'allume si le texte
// contient au moins un de ses mots-clés (écrits en minuscules).
const GRILLE_PROMPT = [
  {
    id: "qui",
    question: "Je dis qui je suis",
    motsCles: ["je suis", "étudiant", "etudiant", "en l1", "en l2", "en l3", "licence", "master", "lycéen", "lyceen", "je dois"]
  },
  {
    id: "quoi",
    question: "Je dis ce que je veux vraiment obtenir",
    motsCles: ["je veux", "je voudrais", "j'aimerais", "aide-moi", "aide moi", "j'ai besoin", "mon objectif", "pour comprendre", "pour apprendre", "je cherche", "afin de", "pour m'aider", "pour réussir", "pour reussir"]
  },
  {
    id: "pourqui",
    question: "Je dis pour qui c'est",
    motsCles: ["pour un ", "pour une ", "pour mon ", "pour ma ", "pour mes ", "pour le ", "pour la ", "pour les ", "pour des ", "destiné", "destine", "public", "lecteur", "recruteur", "professeur"]
  },
  {
    id: "forme",
    question: "Je dis sous quelle forme",
    motsCles: ["point", "plan", "liste", "étape", "etape", "question", "tableau", "phrase", "ligne", "mots", "ton ", "format", "court", "exemple", "paragraphe"]
  },
  {
    id: "limite",
    question: "Je dis ce que l'IA ne doit pas faire",
    motsCles: ["ne l'écris pas", "ne l'ecris pas", "ne rédige pas", "ne redige pas", "ne fais pas", "ne me donne pas", "ne donne pas", "sans ", "évite", "evite", "n'invente", "pas à ma place", "pas a ma place", "jamais", "ne pas "]
  }
];


// Exercice 1 : les dilemmes. "point" vaut 0 si la décision laisse faire
// quelque chose de malhonnête ou de blessant, 1 sinon.
const DILEMMES = [
  {
    situation: "Ton groupe de projet veut rendre un rapport écrit entièrement par une IA, sans le dire au prof. Le rendu est dans deux heures.",
    decisions: [
      { texte: "Je laisse faire : tout le monde fait pareil.", point: 0 },
      { texte: "Je propose qu'on indique au prof les parties écrites par l'IA.", point: 1 },
      { texte: "Je réécris ma partie moi-même, et je laisse les autres décider pour la leur.", point: 1 }
    ],
    piste: "Une question pour t'aider : pourrais-tu expliquer ton choix au prof, en face ?"
  },
  {
    situation: "Un deepfake humiliant d'une camarade circule dans le groupe de la promo. On te demande de le partager « pour rire ».",
    decisions: [
      { texte: "Je le partage : c'est juste une blague.", point: 0 },
      { texte: "Je ne le partage pas, et je ne dis rien.", point: 1 },
      { texte: "Je ne le partage pas, et je préviens la camarade ou un responsable.", point: 1 }
    ],
    piste: "Une image truquée peut blesser autant qu'une vraie. Partager, c'est déjà agir. Se taire, c'est aussi un choix."
  },
  {
    situation: "Pour ton devoir de philo, une IA a écrit la moitié du texte. Le prof n'a rien dit sur l'IA. Tu rends le devoir ce soir.",
    decisions: [
      { texte: "Je ne dis rien : ce n'était pas interdit.", point: 0 },
      { texte: "J'ajoute une phrase à la fin pour dire ce que l'IA a écrit.", point: 1 },
      { texte: "Je demande au prof ce qui est permis avant de rendre.", point: 1 }
    ],
    piste: "Ce qui n'est pas interdit n'est pas forcément honnête. Le prof note ce qu'il croit être ton travail."
  }
];

const REGISTRES = [
  { id: "regle", nom: "Une règle", aide: "La loi, le règlement de l'université, une consigne.", singulier: "règle", pluriel: "règles" },
  { id: "convention", nom: "Une convention", aide: "Ce qui se fait autour de moi, ce que les autres attendent.", singulier: "convention", pluriel: "conventions" },
  { id: "principe", nom: "Un principe", aide: "Une valeur à moi : honnêteté, respect, justice…", singulier: "principe", pluriel: "principes" }
];

// Exercice 2 : l'IA et la morale.
// "bonne" : la position de la bonne réponse dans "choix" (on compte à partir de 0).
const QUESTIONS_MORALE = [
  {
    question: "Une IA écrit un faux article qui salit la réputation de quelqu'un. Qui est responsable ?",
    choix: ["Les humains qui l'ont conçue, utilisée ou publiée", "L'IA, puisque c'est elle qui l'a écrit", "Personne : c'est une machine"],
    bonne: 0,
    explication: "Une IA n'a ni intention ni valeurs. La responsabilité reste du côté des humains : ceux qui l'ont fabriquée, celui qui s'en est servi, celui qui a publié."
  },
  {
    question: "Une IA refuse d'écrire un message haineux. Est-ce qu'elle a une conscience morale ?",
    choix: ["Oui, elle sait ce qui est bien", "Oui, mais seulement sur ce sujet", "Non, elle suit des règles fixées par ceux qui l'ont créée"],
    bonne: 2,
    explication: "Elle applique des consignes qu'on lui a données. Respecter une règle, ce n'est pas encore choisir selon ses valeurs."
  },
  {
    question: "Ton binôme veut rendre un rapport écrit à 80 % par une IA, sans le dire. Le règlement du module n'en parle pas. Quelle réponse montre le plus de conscience morale ?",
    choix: ["« Le règlement ne l'interdit pas, donc c'est bon. »", "« Tout le monde fait pareil. »", "« On reformule pour que ça ne se voie pas. »", "« On le dit au prof : être honnête compte, même sans règle écrite. »"],
    bonne: 3,
    explication: "La première réponse s'appuie sur une règle, la deuxième sur ce que font les autres. Seule la dernière s'appuie sur un principe : l'honnêteté. Quand aucune règle ne dit quoi faire, c'est le principe qui tranche."
  },

  {
    question: "Quatre marches : données, informations, connaissances, sagesse. Laquelle reste hors de portée de l'IA ?",
    choix: ["La sagesse : agir selon des valeurs", "Les informations", "Les connaissances"],
    bonne: 0,
    explication: "Une IA traite très bien les trois premières marches. La sagesse, choisir ce qui est juste, reste la tienne."
  },
  {
    question: "« Science sans conscience n'est que ruine de l'âme. » Appliqué à l'IA, ça veut dire quoi ?",
    choix: ["Qu'il faudrait arrêter la recherche en IA", "Que les IA ont une âme", "Qu'une technique puissante, sans réflexion morale, peut faire du mal"],
    bonne: 2,
    explication: "Rabelais l'écrit en 1532, dans Pantagruel. Plus un outil est puissant, plus il faut réfléchir à ce qu'on en fait."
  }
];

// Exercice 3 : une phrase, une valeur.
// Les dix valeurs d'orientation.ch. Le site les propose dans un menu, avec « Aucune valeur ».
// Source : questionnaire « Vos valeurs » (orientation.ch), reformulé par l'équipe (Clément).
const VALEURS_ORIENTATION = ["Autonomie", "Variété", "Plaisir", "Réussite", "Influence", "Sécurité", "Discipline", "Tradition", "Solidarité", "Communauté"];
const AUCUNE_VALEUR = "Aucune valeur";

// "valeur" : la bonne réponse. Deux phrases sont des pièges ("Aucune valeur").
const PHRASES_VALEURS = [
  {
    texte: "J'aime travailler librement et faire preuve de curiosité, de créativité, d'initiative ou d'originalité.",
    valeur: "Autonomie",
    explication: "Décider par toi-même, sans attendre qu'on te dise quoi faire : c'est l'autonomie."
  },
  {
    texte: "Je veux m'engager pour la société entière : la justice, l'égalité, la protection des personnes et de l'environnement.",
    valeur: "Communauté",
    explication: "Ce qui compte ici, ce sont les grands enjeux collectifs : c'est la communauté."
  },
  {
    texte: "Le travail est un élément central dans ma vie, il fait partie de mon identité.",
    valeur: AUCUNE_VALEUR,
    explication: "Piège : la phrase dit quelle place le travail prend dans ta vie, mais pas ce que tu y cherches."
  },
  {
    texte: "Dans mon travail, je cherche des activités stimulantes, audacieuses, passionnantes, quitte à prendre des risques.",
    valeur: "Variété",
    explication: "Le goût du nouveau et des défis : c'est la variété."
  },
  {
    texte: "Je veux un travail agréable au quotidien, avec des résultats rapides et des occasions de me faire plaisir et de m'amuser.",
    valeur: "Plaisir",
    explication: "Le bien-être de tous les jours passe en premier : c'est le plaisir."
  },
  {
    texte: "Je cherche à réussir, à être reconnu(e) pour ce que j'ai accompli et pour mes compétences.",
    valeur: "Réussite",
    explication: "Se dépasser et montrer ce qu'on sait faire : c'est la réussite."
  },
  {
    texte: "J'aime les métiers où l'on travaille avec un ordinateur.",
    valeur: AUCUNE_VALEUR,
    explication: "Piège : c'est un goût pour un outil, pas une valeur. On peut aimer l'ordinateur pour des raisons très différentes."
  },
  {
    texte: "Je cherche à avoir de l'autorité et de l'influence, avec un revenu et un statut professionnel élevés.",
    valeur: "Influence",
    explication: "Peser sur les décisions et occuper une place importante : c'est l'influence."
  },
  {
    texte: "Je cherche de la stabilité et de la sécurité, un avenir sans trop de surprises.",
    valeur: "Sécurité",
    explication: "Un cadre prévisible, sur lequel on peut construire : c'est la sécurité."
  },
  {
    texte: "Je trouve important de respecter les règles. J'aime l'ordre, les choses bien organisées et bien structurées.",
    valeur: "Discipline",
    explication: "La rigueur et le respect des obligations : c'est la discipline."
  },
  {
    texte: "Je tiens à suivre les coutumes établies, à honorer et respecter les traditions.",
    valeur: "Tradition",
    explication: "Ce qui a été transmis au fil du temps sert de repère : c'est la tradition."
  },
  {
    texte: "Je cherche à rendre service aux autres, à être digne de leur confiance et à bien les comprendre.",
    valeur: "Solidarité",
    explication: "La loyauté et l'attention aux proches : c'est la solidarité."
  }
];

// Exercice 3, deuxième partie : une question sur un choix de parcours
// (elle était dans le QCM ; elle parle de projet de vie, donc du C7.2).
const QUESTION_PARCOURS =
  {
    question: "Tu hésites entre deux parcours. Une IA te fait un tableau comparatif détaillé. Quelle attitude est la plus consciente ?",
    choix: ["Prendre l'option la mieux notée par l'IA, tout de suite", "Prendre quelques jours pour confronter le tableau à ce que tu ressens et à tes valeurs, puis décider", "Demander à l'IA de choisir à ta place", "Laisser la question de côté et ne plus y penser"],
    bonne: 1,
    explication: "Le tableau t'aide à y voir clair, mais il ne sait pas ce qui compte pour toi. Choisir tout de suite ou laisser l'IA choisir, c'est fuir l'hésitation. Ne plus y penser, c'est fuir tout court. Rester un peu dans le doute pour bien décider, c'est ça, être conscient."
  };

// Exercice 4 : la liste des valeurs proposées
const VALEURS = ["Honnêteté", "Respect", "Liberté", "Curiosité", "Justice", "Famille", "Solidarité", "Créativité", "Courage", "Le vivant", "Apprendre", "Sérénité"];

// Exercice 4 : les tâches à confier à l'IA, ou à garder pour soi
const TACHES_IA = [
  "Corriger mes fautes d'orthographe",
  "Écrire un message d'excuse à un ami",
  "Résumer un cours pour réviser",
  "Choisir mon orientation après la licence",
  "Écrire mon rapport de stage",
  "Trouver des idées de cadeau"
];

// Nombre de points possibles pour chaque exercice.
// Une seule fonction, utilisée partout : les calculs restent cohérents.
function pointsMaximum(idExercice) {
  if (idExercice === "conscient") {
    return 0;                               // auto-évaluation : pas de points
  }
  if (idExercice === "invente") {
    return AFFIRMATIONS_IA.length;          // 1 point par phrase bien classée
  }
  if (idExercice === "spirale") {
    return PHRASES_SPIRALE.length;          // 1 point par phrase bien triée
  }
  if (idExercice === "dilemmes") {
    return DILEMMES.length;                 // 1 point par décision qui ne fait de tort à personne
  }
  if (idExercice === "qcm") {
    return QUESTIONS_MORALE.length * 2;     // bonne réponse + confiance juste
  }
  if (idExercice === "phrases-valeurs") {
    // 0,5 point par phrase bien reliée, puis la question du parcours :
    // 1 point pour la bonne réponse, 1 point quand la confiance est juste
    return PHRASES_VALEURS.length * 0.5 + 2;
  }
  if (idExercice === "valeurs") {
    return 0;                               // pas de points : tout est personnel, rien n'est vérifiable
  }
  if (idExercice === "prompt") {
    return GRILLE_PROMPT.length;            // 1 point par critère de la grille
  }
  return 0;
}


/* -------------------------------------------------------------
   2. L'ÉTAT : ce que la personne a fait, et sa sauvegarde
   ------------------------------------------------------------- */

const CLE_STOCKAGE = "aux-commandes-conscience-v1";

let etat = creerEtatVide();

// Vrai quand un exercice vient d'être terminé : la Boussole fera pulser sa branche
let nouvelleActivation = false;

function creerEtatVide() {
  return {
    consentement: false,
    pilotageDebut: null,       // "A", "B" ou "C"
    pilotageFin: null,
    autoPositionnement: null,  // "novice", "compagnon", "praticien" ou "maitre"
    exercices: {},             // par exemple : exercices.niveaux = { score: 6, max: 8, date: "…" }
    textes: {},                // ce que la personne écrit : ça ne quitte jamais le navigateur
    sessionEnregistree: false, // le parcours en cours a-t-il déjà une photo dans l'historique ?
    historique: []             // une photo de la branche par parcours
  };
}

function sauvegarder() {
  try {
    localStorage.setItem(CLE_STOCKAGE, JSON.stringify(etat));
  } catch (erreur) {
    // Le navigateur refuse le stockage (navigation privée, par exemple) :
    // le site marche quand même, mais rien n'est gardé après fermeture.
  }
}

function charger() {
  try {
    const texte = localStorage.getItem(CLE_STOCKAGE);
    if (texte !== null) {
      const sauvegarde = JSON.parse(texte);
      // On complète les informations qui manqueraient (ancienne version du site)
      const vide = creerEtatVide();
      for (const cle in vide) {
        if (sauvegarde[cle] === undefined) {
          sauvegarde[cle] = vide[cle];
        }
      }
      etat = sauvegarde;
    }
  } catch (erreur) {
    etat = creerEtatVide();
  }
}

// Appelée à la fin de chaque exercice
function enregistrerExercice(idExercice, score) {
  etat.exercices[idExercice] = {
    score: score,
    max: pointsMaximum(idExercice),
    date: new Date().toISOString()
  };
  enregistrerDansHistorique();
  sauvegarder();
  nouvelleActivation = true;
  // Pas de « Bravo ! » ni de badge : un message discret, comme le veut LIANA
  afficherMessageDiscret("Tu viens d'activer Conscience.");
}

// Une photo de la branche, gardée dans l'historique.
// Un parcours = une photo : tant qu'on n'a pas cliqué sur « Refaire le parcours »,
// on met à jour la même photo.
function enregistrerDansHistorique() {
  const resultats = calculerResultats();
  let nomNiveau = null;
  if (resultats.niveau !== null) {
    nomNiveau = resultats.niveau.nom;
  }
  const photo = {
    date: new Date().toISOString(),
    branche: arrondir(resultats.branche),
    niveau: nomNiveau
  };
  if (etat.sessionEnregistree && etat.historique.length > 0) {
    etat.historique[etat.historique.length - 1] = photo;
  } else {
    etat.historique.push(photo);
    etat.sessionEnregistree = true;
  }
}

// La photo du parcours précédent (pour montrer « ta version d'avant »)
function versionPrecedente() {
  let position = etat.historique.length - 1;
  if (etat.sessionEnregistree) {
    position = etat.historique.length - 2;
  }
  if (position >= 0) {
    return etat.historique[position];
  }
  return null;
}

function nombreExercicesFaits() {
  let total = 0;
  for (let i = 0; i < EXERCICES.length; i++) {
    if (etat.exercices[EXERCICES[i].id] !== undefined) {
      total = total + 1;
    }
  }
  return total;
}


/* -------------------------------------------------------------
   3. PETITS OUTILS UTILISÉS PARTOUT
   ------------------------------------------------------------- */

// Raccourci pour document.getElementById
function el(id) {
  return document.getElementById(id);
}

// Écrit une note avec une virgule à la française : 3.75 donne "3,8"
function formaterNote(note) {
  return note.toFixed(1).replace(".", ",");
}

// Écrit un nombre avec une virgule, sans zéro inutile : 6.5 donne "6,5", 7 donne "7"
function texteNombre(nombre) {
  return String(nombre).replace(".", ",");
}

// Arrondit à un chiffre après la virgule : 3.75 donne 3.8
function arrondir(nombre) {
  return Math.round(nombre * 10) / 10;
}

// pluriel(2, "principe", "principes") donne "2 principes"
function pluriel(nombre, motSingulier, motPluriel) {
  if (nombre > 1) {
    return nombre + " " + motPluriel;
  }
  return nombre + " " + motSingulier;
}

function creerBouton(texte, classe) {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = classe;
  bouton.textContent = texte;
  return bouton;
}

// Un lien qui ressemble à un bouton (pour aller vers une autre page du site)
function creerLienBouton(texte, adresse, classe) {
  const lien = document.createElement("a");
  lien.href = adresse;
  lien.className = classe;
  lien.textContent = texte;
  return lien;
}

// Un bouton « option » : un titre en gras et, si besoin, un texte plus petit
function creerOption(titre, texte) {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "option";
  bouton.setAttribute("aria-pressed", "false");

  const spanTitre = document.createElement("span");
  spanTitre.className = "option-titre";
  spanTitre.textContent = titre;
  bouton.appendChild(spanTitre);

  if (texte) {
    const spanTexte = document.createElement("span");
    spanTexte.className = "option-texte";
    spanTexte.textContent = texte;
    bouton.appendChild(spanTexte);
  }
  return bouton;
}

function creerParagraphe(texte, classe) {
  const p = document.createElement("p");
  p.textContent = texte;
  if (classe) {
    p.className = classe;
  }
  return p;
}

// Dans un groupe de boutons, un seul est marqué comme choisi
function marquerChoix(conteneur, boutonChoisi) {
  const boutons = conteneur.querySelectorAll("button");
  for (let i = 0; i < boutons.length; i++) {
    boutons[i].setAttribute("aria-pressed", "false");
  }
  boutonChoisi.setAttribute("aria-pressed", "true");
}

// Crée une liste de phrases, chacune avec des boutons à choisir
// (exemple : « Fait » ou « Interprétation »). Sert aux exercices 3, 6 et 7.
// textes : les phrases à afficher
// types : les choix possibles, par exemple [{ id: "fait", nom: "Fait" }, …]
// choix : le tableau où l'on range le choix de chaque phrase (null au départ)
// quandChoisi : la fonction appelée après chaque clic
function construireBascules(idConteneur, textes, types, choix, quandChoisi) {
  const conteneur = el(idConteneur);
  conteneur.innerHTML = "";
  for (let i = 0; i < textes.length; i++) {
    const ligne = document.createElement("div");
    ligne.className = "ligne-tri";
    ligne.appendChild(creerParagraphe(textes[i], "ligne-tri-texte"));

    const groupe = document.createElement("div");
    groupe.className = "bascule";
    groupe.setAttribute("role", "group");
    groupe.setAttribute("aria-label", textes[i]);

    for (let j = 0; j < types.length; j++) {
      const bouton = creerBouton(types[j].nom, "");
      bouton.setAttribute("aria-pressed", "false");
      bouton.addEventListener("click", function () {
        choix[i] = types[j].id;
        marquerChoix(groupe, bouton);
        quandChoisi();
      });
      groupe.appendChild(bouton);
    }
    ligne.appendChild(groupe);
    conteneur.appendChild(ligne);
  }
}

// Vrai si chaque phrase a reçu un choix (aucune case à null)
function toutEstChoisi(choix) {
  for (let i = 0; i < choix.length; i++) {
    if (choix[i] === null) {
      return false;
    }
  }
  return true;
}

// Désactive tous les boutons d'un conteneur (après une réponse)
function bloquerBoutons(conteneur) {
  const boutons = conteneur.querySelectorAll("button");
  for (let i = 0; i < boutons.length; i++) {
    boutons[i].disabled = true;
  }
}

// Affiche le bloc résultat d'un exercice et y place le focus
function montrerResultat(conteneur) {
  conteneur.hidden = false;
  const titre = conteneur.querySelector(".resultat-titre");
  if (titre) {
    titre.setAttribute("tabindex", "-1");
    titre.focus();
  }
}

// Message discret en bas de l'écran pendant 4 secondes
let minuteurMessage = null;
function afficherMessageDiscret(texte) {
  const zone = el("message-discret");
  zone.textContent = texte;
  zone.classList.add("visible");
  clearTimeout(minuteurMessage);
  minuteurMessage = setTimeout(function () {
    zone.classList.remove("visible");
  }, 4000);
}

// La personne a-t-elle demandé moins d'animations dans les réglages de son appareil ?
function moinsDAnimations() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function nomCritere(code) {
  for (let i = 0; i < CRITERES.length; i++) {
    if (CRITERES[i].code === code) {
      return CRITERES[i].nom;
    }
  }
  return code;
}

function nomPilotage(id) {
  for (let i = 0; i < PILOTAGE.length; i++) {
    if (PILOTAGE[i].id === id) {
      return PILOTAGE[i].nom;
    }
  }
  return "";
}


/* -------------------------------------------------------------
   4. LA NAVIGATION : LE MENU ET LES PAGES

   Chaque page est une <section class="page" id="…">.
   L'adresse contient l'id de la page après le # (exemple : #les-7c).
   Quand l'adresse change, on affiche la page qui correspond.
   Une adresse peut aussi viser une partie de page
   (exemple : #conscience-niveaux) : on ouvre la page, puis on y descend.
   ------------------------------------------------------------- */

let pageActuelle = "";
let demandeConsentement = false;  // vrai si on a voulu ouvrir un exercice sans consentement

// Lit l'adresse : "#les-7c" donne "les-7c"
function nomDansAdresse() {
  return decodeURIComponent(window.location.hash.substring(1));
}

function allerA(nom) {
  if (nom === "") {
    nom = "accueil";
  }
  const cible = document.getElementById(nom);
  let page = null;
  if (cible !== null) {
    page = cible.closest(".page");
  }

  // Adresse inconnue : on montre l'accueil (au démarrage) ou on reste où on est
  if (page === null) {
    if (pageActuelle === "") {
      montrerPage("accueil");
    }
    if (cible !== null) {
      cible.scrollIntoView();
    }
    return;
  }

  // Un exercice sans consentement : on renvoie vers la page Exercices
  if (page.id.indexOf("exercice-") === 0 && !etat.consentement) {
    demandeConsentement = true;
    window.location.replace("#exercices");
    return;
  }

  if (page.id !== pageActuelle || cible === page) {
    montrerPage(page.id);
  }
  if (cible === page) {
    window.scrollTo(0, 0);
  } else {
    cible.scrollIntoView();
  }
}

function montrerPage(id) {
  // Si la respiration carrée tournait, on l'arrête
  arreterCarre();

  // Une seule page visible
  const pages = document.querySelectorAll(".page");
  for (let i = 0; i < pages.length; i++) {
    pages[i].hidden = (pages[i].id !== id);
  }

  // Le menu : on souligne la rubrique en cours (les exercices sont dans « Exercices »)
  let rubrique = id;
  if (id.indexOf("exercice-") === 0) {
    rubrique = "exercices";
  }
  const liens = document.querySelectorAll(".menu a");
  for (let i = 0; i < liens.length; i++) {
    if (liens[i].dataset.rubrique === rubrique) {
      liens[i].setAttribute("aria-current", "page");
    } else {
      liens[i].removeAttribute("aria-current");
    }
  }

  // Ce qu'il faut préparer selon la page
  if (id === "accueil") {
    preparerAccueil();
  } else if (id === "exercices") {
    preparerPageExercices();
  } else if (id === "boussole") {
    preparerBoussole();
  } else if (id.indexOf("exercice-") === 0) {
    preparerExercice(id.substring("exercice-".length));
  }

  pageActuelle = id;

  // Le titre de l'onglet suit la page
  const titre = el(id).querySelector("h1");
  if (id === "accueil" || titre === null) {
    document.title = "Conscience & IA";
  } else {
    document.title = titre.textContent + " | Conscience & IA";
  }

  // Le focus va sur le titre : utile au clavier et aux lecteurs d'écran
  if (titre !== null) {
    titre.setAttribute("tabindex", "-1");
    titre.focus({ preventScroll: true });
  }
}

function preparerExercice(id) {
  if (id === "mots") {
    preparerMots();
  }
  if (id === "carte") {
    preparerCarte();
  }
  if (id === "conscient") {
    preparerConscient();
  }
  if (id === "niveaux") {
    preparerNiveaux();
  }
  if (id === "spirale") {
    preparerSpirale();
  }
  if (id === "dilemmes") {
    preparerDilemmes();
  }
  if (id === "qcm") {
    preparerQcm();
  }
  if (id === "phrases-valeurs") {
    preparerPhrasesValeurs();
  }
  if (id === "invente") {
    preparerInvente();
  }
  if (id === "valeurs") {
    preparerValeurs();
  }
  if (id === "prompt") {
    preparerPrompt();
  }
}

// À la fin d'un exercice : « Exercice suivant » (ou « Voir ma Boussole ») et « Retour aux exercices »
function ajouterBoutonsFin(conteneur, idExercice) {
  const actions = document.createElement("div");
  actions.className = "actions";

  // Position de l'exercice dans la liste
  let position = 0;
  for (let i = 0; i < EXERCICES.length; i++) {
    if (EXERCICES[i].id === idExercice) {
      position = i;
    }
  }

  if (position < EXERCICES.length - 1) {
    const suivant = EXERCICES[position + 1];
    actions.appendChild(creerLienBouton("Exercice suivant : " + suivant.titre, "#exercice-" + suivant.id, "bouton"));
  } else {
    actions.appendChild(creerLienBouton("Voir ma Boussole", "#boussole", "bouton"));
  }
  actions.appendChild(creerLienBouton("Retour aux exercices", "#exercices", "bouton bouton-secondaire"));

  conteneur.appendChild(actions);
}


/* -------------------------------------------------------------
   5. L'ACCUEIL : LA LAMPE ET L'APERÇU DE LA BOUSSOLE
   La position de la souris est envoyée au CSS (variables --x et --y).
   Le CSS dessine un rond de lumière à cet endroit.
   ------------------------------------------------------------- */

function initialiserLampe() {
  const bandeau = el("hero-lampe");
  const ombre = bandeau.querySelector(".ombre");
  let dernierX = 0;
  let dernierY = 0;
  let dessinPrevu = false;

  // On ne bouge la lumière qu'une fois par image affichée (et pas à chaque
  // petit mouvement de souris), et on ne touche qu'à l'ombre, pas au bandeau entier.
  function dessinerLampe() {
    const cadre = bandeau.getBoundingClientRect();
    ombre.style.setProperty("--x", (dernierX - cadre.left) + "px");
    ombre.style.setProperty("--y", (dernierY - cadre.top) + "px");
    dessinPrevu = false;
  }

  function deplacerLampe(evenement) {
    dernierX = evenement.clientX;
    dernierY = evenement.clientY;
    if (!dessinPrevu) {
      dessinPrevu = true;
      requestAnimationFrame(dessinerLampe);
    }
  }

  bandeau.addEventListener("pointermove", deplacerLampe);
  bandeau.addEventListener("pointerdown", deplacerLampe);
  window.addEventListener("resize", centrerLampe);
}

// Place la lumière au centre du titre (au chargement, ou si la fenêtre change de taille)
function centrerLampe() {
  if (pageActuelle !== "accueil") {
    return;
  }
  const bandeau = el("hero-lampe");
  const cadreBandeau = bandeau.getBoundingClientRect();
  const cadreTitre = el("hero-texte").getBoundingClientRect();
  const x = cadreTitre.left - cadreBandeau.left + cadreTitre.width / 2;
  const y = cadreTitre.top - cadreBandeau.top + cadreTitre.height / 2;
  const ombre = bandeau.querySelector(".ombre");
  ombre.style.setProperty("--x", x + "px");
  ombre.style.setProperty("--y", y + "px");
}

function preparerAccueil() {
  // La page vient d'être affichée : on attend la fin de l'affichage pour mesurer le titre
  setTimeout(centrerLampe, 0);

  const resultats = calculerResultats();
  dessinerRadar(el("radar-accueil"), resultats, versionPrecedente(), false);

  const faits = nombreExercicesFaits();
  let texte = "";
  if (resultats.branche > 0) {
    texte = "Ta branche Conscience : " + formaterNote(resultats.branche) + " sur 5, niveau du jour " + resultats.niveau.nom + ". ";
  } else {
    texte = "Ta branche Conscience est encore vide. ";
  }
  texte = texte + "Tu as fait " + pluriel(faits, "exercice", "exercices") + " sur " + EXERCICES.length + ". Les six autres branches sont à explorer sur LIANA.";
  el("apercu-texte").textContent = texte;
}


/* -------------------------------------------------------------
   6. LA PAGE « LA CONSCIENCE » : LA MAISON, LA RESPIRATION CARRÉE
   ------------------------------------------------------------- */

// La maison de l'esprit : on clique sur une pièce, la lampe n'éclaire qu'elle
function initialiserMaison() {
  const pieces = document.querySelectorAll(".piece-maison");
  for (let i = 0; i < pieces.length; i++) {
    const piece = pieces[i];
    piece.setAttribute("aria-pressed", "false");
    piece.addEventListener("click", function () {
      // On éteint toutes les pièces…
      for (let j = 0; j < pieces.length; j++) {
        pieces[j].classList.remove("eclairee");
        pieces[j].setAttribute("aria-pressed", "false");
      }
      // … puis on allume celle qui a été cliquée
      piece.classList.add("eclairee");
      piece.setAttribute("aria-pressed", "true");
      el("legende-maison").textContent = piece.dataset.texte + " Pendant ce temps, les autres pièces restent dans le noir.";
    });
  }
}

// La respiration carrée : 3 tours de 16 secondes (4 côtés de 4 secondes)
const PHASES_CARRE = ["Inspire par le nez", "Bloque", "Expire par la bouche", "Bloque à vide"];
let intervalleCarre = null;

function initialiserCarre() {
  el("bouton-carre").addEventListener("click", function () {
    if (el("carre-respiration").classList.contains("actif")) {
      arreterCarre();
    } else {
      lancerCarre();
    }
  });
}

function lancerCarre() {
  let etape = 0;
  el("carre-respiration").classList.add("actif");
  el("bouton-carre").textContent = "Arrêter";
  el("phase-carre").textContent = PHASES_CARRE[0] + " (4 s)";

  intervalleCarre = setInterval(function () {
    etape = etape + 1;
    if (etape >= 12) {
      // 12 étapes = 3 tours du carré
      arreterCarre();
      el("phase-carre").textContent = "Terminé. Comment te sens-tu maintenant ?";
      return;
    }
    // etape % 4 donne 0, 1, 2, 3, 0, 1… : le côté du carré
    el("phase-carre").textContent = PHASES_CARRE[etape % 4] + " (4 s)";
  }, 4000);
}

function arreterCarre() {
  clearInterval(intervalleCarre);
  el("carre-respiration").classList.remove("actif");
  el("bouton-carre").textContent = "Lancer 3 cycles";
}


/* -------------------------------------------------------------
   7. LA PAGE « LES 7C » : LA CROIX ET LES LISTES
   ------------------------------------------------------------- */

function initialiserCroix() {
  const croix = el("croix-7c");
  croix.innerHTML = "";
  let boutonConscience = null;

  for (let i = 0; i < BRANCHES.length; i++) {
    const branche = BRANCHES[i];
    // La classe c-<id> place le bouton dans la croix (voir le CSS)
    const bouton = creerBouton(branche.nom, "c-bouton c-" + branche.famille.toLowerCase() + " c-" + branche.id);
    bouton.setAttribute("aria-pressed", "false");
    bouton.addEventListener("click", function () {
      choisirCompetence(branche, bouton);
    });
    croix.appendChild(bouton);
    if (branche.id === "conscience") {
      boutonConscience = bouton;
    }
  }

  // Au départ, on montre la Conscience
  choisirCompetence(BRANCHES[0], boutonConscience);
  remplirListesC();
}

// Affiche le détail d'une compétence dans le panneau à côté de la croix
function choisirCompetence(branche, bouton) {
  marquerChoix(el("croix-7c"), bouton);

  const panneau = el("croix-panneau");
  panneau.innerHTML = "";
  if (branche.famille === "4C") {
    panneau.className = "croix-panneau panneau-4c";
  } else {
    panneau.className = "croix-panneau";
  }

  const titre = document.createElement("h3");
  titre.textContent = branche.nom;
  panneau.appendChild(titre);

  let famille = "Un des 3C, pour tenir : l'alignement corps-esprit.";
  if (branche.famille === "4C") {
    famille = "Un des 4C, pour agir : la responsabilité.";
  }
  panneau.appendChild(creerParagraphe(famille, "panneau-famille"));
  panneau.appendChild(creerParagraphe(branche.definition, ""));

  const deux = document.createElement("div");
  deux.className = "panneau-deux";
  const fondamentaux = document.createElement("div");
  fondamentaux.appendChild(creerParagraphe("Les fondamentaux", "panneau-etiquette"));
  fondamentaux.appendChild(creerParagraphe(branche.fondamentaux, "panneau-valeur"));
  const faceIA = document.createElement("div");
  faceIA.appendChild(creerParagraphe("Face à l'IA, le talent à révéler", "panneau-etiquette"));
  faceIA.appendChild(creerParagraphe(branche.faceIA, "panneau-valeur"));
  deux.appendChild(fondamentaux);
  deux.appendChild(faceIA);
  panneau.appendChild(deux);

  if (branche.id === "conscience") {
    panneau.appendChild(creerLienBouton("Lire la page « La conscience »", "#conscience", "lien-suite"));
  } else {
    panneau.appendChild(creerParagraphe("Cette compétence se travaille dans d'autres modules de LIANA.", "note"));
  }
}

// Les deux listes : les 4C et les 3C
function remplirListesC() {
  el("liste-4c").innerHTML = "";
  el("liste-3c").innerHTML = "";
  for (let i = 0; i < BRANCHES.length; i++) {
    const branche = BRANCHES[i];
    const ligne = document.createElement("li");

    const nom = document.createElement("span");
    nom.className = "liste-c-nom c-" + branche.famille.toLowerCase();
    nom.textContent = branche.nom;
    ligne.appendChild(nom);
    ligne.appendChild(document.createTextNode(branche.court));

    // On met seulement la première lettre en minuscule (pour garder « IA » en majuscules)
    const ia = document.createElement("span");
    ia.className = "liste-c-ia";
    const faceIA = branche.faceIA.charAt(0).toLowerCase() + branche.faceIA.substring(1);
    ia.textContent = "Face à l'IA : " + faceIA + ".";
    ligne.appendChild(ia);

    if (branche.famille === "4C") {
      el("liste-4c").appendChild(ligne);
    } else {
      el("liste-3c").appendChild(ligne);
    }
  }
}


/* -------------------------------------------------------------
   8. LA PAGE « EXERCICES » : CONSENTEMENT, DÉPART, LISTE
   ------------------------------------------------------------- */

function initialiserConsentement() {
  const caseConsentement = el("case-consentement");
  caseConsentement.addEventListener("change", function () {
    el("bouton-consentement").disabled = !caseConsentement.checked;
  });
  el("bouton-consentement").addEventListener("click", function () {
    etat.consentement = true;
    sauvegarder();
    preparerPageExercices();
    el("titre-depart").focus();
  });
}

function preparerPageExercices() {
  // Le consentement d'abord, puis la question « qui pilote ? »
  el("bloc-consentement").hidden = etat.consentement;
  el("message-consentement").hidden = !demandeConsentement;
  demandeConsentement = false;

  el("bloc-depart").hidden = !etat.consentement;
  if (etat.consentement) {
    afficherChoixPilote("choix-depart", "pilotageDebut", function () {
      el("retour-depart").hidden = false;
    });
    el("retour-depart").hidden = (etat.pilotageDebut === null);
  }

  afficherListeExercices();
  mettreAJourProgression();
  el("bloc-fin-exercices").hidden = (nombreExercicesFaits() < EXERCICES.length);
}

// Affiche les 3 choix « qui pilote ? ».
// cle : "pilotageDebut" ou "pilotageFin" (là où on range la réponse)
// quandChoisi : la fonction à appeler après un clic
function afficherChoixPilote(idConteneur, cle, quandChoisi) {
  const conteneur = el(idConteneur);
  conteneur.innerHTML = "";
  for (let i = 0; i < PILOTAGE.length; i++) {
    const option = PILOTAGE[i];
    const bouton = creerOption(option.nom, option.phrase);
    if (etat[cle] === option.id) {
      bouton.setAttribute("aria-pressed", "true");
    }
    bouton.addEventListener("click", function () {
      etat[cle] = option.id;
      sauvegarder();
      marquerChoix(conteneur, bouton);
      quandChoisi();
    });
    conteneur.appendChild(bouton);
  }
}

// Les cartes des exercices (une par exercice)
function afficherListeExercices() {
  afficherListeEchauffements();
  afficherDescripteurs();
  const liste = el("liste-exercices");
  liste.innerHTML = "";

  for (let i = 0; i < EXERCICES.length; i++) {
    const exercice = EXERCICES[i];
    const fait = (etat.exercices[exercice.id] !== undefined);

    const carte = document.createElement("li");
    carte.className = "carte-exercice " + classeCritere(exercice.critere);

    // En haut : le numéro et l'état (fait ou à faire)
    const haut = document.createElement("div");
    haut.className = "carte-haut";
    const numero = document.createElement("span");
    numero.className = "carte-numero";
    numero.textContent = String(i + 1);
    haut.appendChild(numero);
    if (fait) {
      haut.appendChild(creerParagraphe("Fait", "statut statut-fait"));
    } else {
      haut.appendChild(creerParagraphe("À faire", "statut"));
    }
    carte.appendChild(haut);

    const titre = document.createElement("h3");
    titre.textContent = exercice.titre;
    carte.appendChild(titre);
    carte.appendChild(creerParagraphe(exercice.resume, ""));
    let meta = nomCritere(exercice.critere) + " (" + exercice.critere + "), compte pour ta Boussole, " + exercice.duree;
    if (pointsMaximum(exercice.id) === 0) {
      meta = nomCritere(exercice.critere) + " (" + exercice.critere + "), pour toi, " + exercice.duree;
    }
    carte.appendChild(creerParagraphe(meta, "carte-meta"));

    let texteBouton = "Commencer";
    let classeBouton = "bouton";
    if (fait) {
      texteBouton = "Refaire";
      classeBouton = "bouton bouton-secondaire";
    }
    const actions = document.createElement("div");
    actions.className = "actions";
    const lien = creerLienBouton(texteBouton, "#exercice-" + exercice.id, classeBouton);
    lien.setAttribute("aria-label", texteBouton + " : " + exercice.titre);
    actions.appendChild(lien);
    carte.appendChild(actions);

    liste.appendChild(carte);
  }
}

// Les cartes des échauffements (pas de numéro ni de statut : ils ne sont pas notés)
function afficherListeEchauffements() {
  const liste = el("liste-echauffements");
  liste.innerHTML = "";
  for (let i = 0; i < ECHAUFFEMENTS.length; i++) {
    const echauffement = ECHAUFFEMENTS[i];
    const carte = document.createElement("li");
    carte.className = "carte-exercice carte-echauffement";

    const titre = document.createElement("h3");
    titre.textContent = echauffement.titre;
    carte.appendChild(titre);
    carte.appendChild(creerParagraphe(echauffement.resume, ""));
    carte.appendChild(creerParagraphe("Pour toi, " + echauffement.duree, "carte-meta"));

    const actions = document.createElement("div");
    actions.className = "actions";
    const lien = creerLienBouton("Commencer", "#exercice-" + echauffement.id, "bouton bouton-secondaire");
    lien.setAttribute("aria-label", "Commencer : " + echauffement.titre);
    actions.appendChild(lien);
    carte.appendChild(actions);

    liste.appendChild(carte);
  }
}

// Les descripteurs D : comment les points deviennent un niveau, critère par critère.
// Donne la classe CSS d'un critère : "C7.1" devient "critere-c71".
// Chaque critère a sa couleur (voir style.css, partie « Couleurs des critères »).
function classeCritere(code) {
  return "critere-" + code.replace("C", "c").replace(".", "");
}

// Pour chaque niveau, on calcule le nombre de points minimum à partir du seuil :
// note = 5 × points / points possibles, donc points minimum = seuil × points possibles / 5.
function afficherDescripteurs() {
  const conteneur = el("descripteurs");
  conteneur.innerHTML = "";
  for (let c = 0; c < CRITERES.length; c++) {
    const critere = CRITERES[c];

    // Les exercices notés de ce critère et le total de points
    let possibles = 0;
    const noms = [];
    let pas = 1;   // on compte de 1 en 1, ou de 0,5 en 0,5 si un exercice donne des demi-points
    for (let e = 0; e < EXERCICES.length; e++) {
      if (EXERCICES[e].critere === critere.code && pointsMaximum(EXERCICES[e].id) > 0) {
        possibles = possibles + pointsMaximum(EXERCICES[e].id);
        noms.push(EXERCICES[e].titre);
        if (EXERCICES[e].id === "phrases-valeurs") {
          pas = 0.5;
        }
      }
    }

    const bloc = document.createElement("div");
    bloc.className = "descripteur " + classeCritere(critere.code);
    const titre = document.createElement("h3");
    titre.textContent = critere.code + " " + critere.nom + " : " + possibles + " points";
    bloc.appendChild(titre);
    bloc.appendChild(creerParagraphe("Exercices qui comptent : " + noms.join(", ") + ".", "note"));

    const liste = document.createElement("ul");
    for (let n = 0; n < CHEMIN.length; n++) {
      // On arrondit au pas supérieur : avec un pas de 0,5, 6,2 devient 6,5
      const mini = Math.ceil(CHEMIN[n].seuil * possibles / 5 / pas) * pas;
      let maxi = possibles;
      if (n < CHEMIN.length - 1) {
        maxi = Math.ceil(CHEMIN[n + 1].seuil * possibles / 5 / pas) * pas - pas;
      }
      const ligne = document.createElement("li");
      const nom = document.createElement("strong");
      // « 3 points » si le niveau ne tient qu'en une valeur, sinon « de 0 à 7 points »
      let plage = texteNombre(mini) + " à " + texteNombre(maxi) + " points";
      if (mini === maxi) {
        plage = texteNombre(mini) + " points";
      }
      nom.textContent = CHEMIN[n].nom + " (" + plage + ") : ";
      ligne.appendChild(nom);
      ligne.appendChild(document.createTextNode(DESCRIPTEURS[critere.code][n]));
      liste.appendChild(ligne);
    }
    bloc.appendChild(liste);
    conteneur.appendChild(bloc);
  }
}

// Les petits carrés : un par exercice
function mettreAJourProgression() {
  const liste = el("progression");
  liste.innerHTML = "";
  for (let i = 0; i < EXERCICES.length; i++) {
    const carre = document.createElement("li");
    carre.className = "case-progression";
    if (etat.exercices[EXERCICES[i].id] !== undefined) {
      carre.classList.add("faite");
    }
    liste.appendChild(carre);
  }
  const faits = nombreExercicesFaits();
  liste.setAttribute("aria-label", faits + " exercices faits sur " + EXERCICES.length);
  el("progression-texte").textContent = pluriel(faits, "exercice fait", "exercices faits") + " sur " + EXERCICES.length;
}


/* -------------------------------------------------------------
   9. LES ÉCHAUFFEMENTS : LES MOTS DU COURS, LA CARTE MENTALE
   Pas de points : on revoit le vocabulaire avant les exercices.
   ------------------------------------------------------------- */

// À la fin d'un échauffement : aller au suivant, ou commencer les exercices
function ajouterBoutonsFinEchauffement(conteneur, idEchauffement) {
  const actions = document.createElement("div");
  actions.className = "actions";
  if (idEchauffement === "mots") {
    actions.appendChild(creerLienBouton("Suivant : la carte mentale", "#exercice-carte", "bouton"));
  } else if (idEchauffement === "carte") {
    actions.appendChild(creerLienBouton("Suivant : les 4 niveaux", "#exercice-niveaux", "bouton"));
  } else {
    actions.appendChild(creerLienBouton("Passer à « S'évaluer »", "#exercice-" + EXERCICES[0].id, "bouton"));
  }
  actions.appendChild(creerLienBouton("Retour aux exercices", "#exercices", "bouton bouton-secondaire"));
  conteneur.appendChild(actions);
}


// ----- Échauffement 1 : les mots du cours -----
// On clique sur un mot, puis sur une définition.

let motChoisi = -1;       // position du mot choisi dans PAIRES_MOTS (-1 = aucun)
let pairesTrouvees = 0;
let erreursMots = 0;

function preparerMots() {
  motChoisi = -1;
  pairesTrouvees = 0;
  erreursMots = 0;

  // À gauche, les mots dans l'ordre
  const colonneMots = el("colonne-mots");
  colonneMots.innerHTML = "";
  for (let i = 0; i < PAIRES_MOTS.length; i++) {
    const bouton = creerBouton(PAIRES_MOTS[i].mot, "carte-mot");
    bouton.setAttribute("aria-pressed", "false");
    bouton.dataset.index = String(i);
    bouton.addEventListener("click", function () {
      choisirMot(i, bouton);
    });
    colonneMots.appendChild(bouton);
  }

  // À droite, les définitions mélangées
  const colonneDefinitions = el("colonne-definitions");
  colonneDefinitions.innerHTML = "";
  for (let k = 0; k < ORDRE_DEFINITIONS.length; k++) {
    const i = ORDRE_DEFINITIONS[k];
    const bouton = creerBouton(PAIRES_MOTS[i].definition, "carte-mot carte-definition");
    bouton.addEventListener("click", function () {
      choisirDefinition(i, bouton);
    });
    colonneDefinitions.appendChild(bouton);
  }

  el("retour-mots").hidden = true;
  el("resultat-mots").hidden = true;
}

function choisirMot(i, bouton) {
  motChoisi = i;
  marquerChoix(el("colonne-mots"), bouton);
  el("retour-mots").hidden = true;
}

function choisirDefinition(i, boutonDefinition) {
  const retour = el("retour-mots");
  if (motChoisi === -1) {
    retour.textContent = "Choisis d'abord un mot dans la colonne de gauche.";
    retour.hidden = false;
    return;
  }

  if (i === motChoisi) {
    // Bonne paire : les deux cartes reçoivent le même numéro et se bloquent
    pairesTrouvees = pairesTrouvees + 1;
    const boutonMot = el("colonne-mots").querySelector("[data-index='" + i + "']");
    boutonMot.disabled = true;
    boutonDefinition.disabled = true;
    boutonMot.setAttribute("aria-pressed", "false");
    boutonMot.classList.add("trouve");
    boutonDefinition.classList.add("trouve");
    boutonMot.dataset.paire = String(pairesTrouvees);
    boutonDefinition.dataset.paire = String(pairesTrouvees);
    retour.textContent = "Bien vu. " + (PAIRES_MOTS.length - pairesTrouvees) + " à trouver.";
    motChoisi = -1;
  } else {
    erreursMots = erreursMots + 1;
    retour.textContent = "Ce n'est pas cette définition. Essaie une autre.";
  }
  retour.hidden = false;

  if (pairesTrouvees === PAIRES_MOTS.length) {
    terminerMots();
  }
}

function terminerMots() {
  el("retour-mots").hidden = true;
  const resultat = el("resultat-mots");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Les " + PAIRES_MOTS.length + " paires sont trouvées.", "resultat-titre"));
  if (erreursMots === 0) {
    resultat.appendChild(creerParagraphe("Sans une seule erreur. Tu as le vocabulaire de la conscience bien en tête.", ""));
  } else {
    resultat.appendChild(creerParagraphe("Avec " + pluriel(erreursMots, "erreur", "erreurs") + " en route. C'est pour toi : le but, c'est d'avoir ces mots en tête avant de t'évaluer.", ""));
  }
  ajouterBoutonsFinEchauffement(resultat, "mots");
  montrerResultat(resultat);
}


// ----- Échauffement 2 : la carte mentale -----
// On glisse une étiquette dans une branche avec la souris.
// Sur téléphone (ou au clavier) : on touche l'étiquette, puis la branche.

let etiquetteChoisie = -1;   // position de l'étiquette choisie (-1 = aucune)
let placements = [];         // pour chaque étiquette : l'id de sa branche, ou "" si pas encore rangée
let carteVerifiee = false;   // après « Vérifier », on ne peut plus rien déplacer

function preparerCarte() {
  etiquetteChoisie = -1;
  carteVerifiee = false;
  placements = [];
  for (let i = 0; i < ETIQUETTES_CARTE.length; i++) {
    placements.push("");
  }

  // La carte : « Conscience » au centre, les 4 branches autour
  const carte = el("carte-mentale");
  carte.innerHTML = "";
  carte.appendChild(creerParagraphe("Conscience", "carte-centre"));
  for (let b = 0; b < BRANCHES_CARTE.length; b++) {
    const branche = BRANCHES_CARTE[b];
    const zone = document.createElement("div");
    zone.className = "carte-branche carte-branche-" + (b + 1);

    // Le titre de la branche est un bouton : on le touche pour y ranger l'étiquette choisie
    const titre = creerBouton(branche.nom, "carte-branche-titre");
    titre.setAttribute("aria-label", "Ranger l'étiquette choisie dans : " + branche.nom);
    zone.appendChild(titre);

    const contenu = document.createElement("div");
    contenu.className = "carte-branche-contenu";
    contenu.id = "branche-" + branche.id;
    zone.appendChild(contenu);

    rendreDeposable(zone, branche.id);
    carte.appendChild(zone);
  }

  // La réserve : toutes les étiquettes, mélangées
  const reserve = el("reserve-carte");
  reserve.innerHTML = "";
  for (let k = 0; k < ORDRE_ETIQUETTES.length; k++) {
    const i = ORDRE_ETIQUETTES[k];
    const bouton = creerBouton(ETIQUETTES_CARTE[i].texte, "etiquette-carte");
    bouton.id = "etiquette-carte-" + i;
    bouton.draggable = true;
    bouton.setAttribute("aria-pressed", "false");
    bouton.addEventListener("click", function (evenement) {
      // Sans ça, le clic remonterait jusqu'à la branche et la rangerait tout de suite
      evenement.stopPropagation();
      choisirEtiquette(i);
    });
    bouton.addEventListener("dragstart", function (evenement) {
      evenement.dataTransfer.setData("text/plain", String(i));
      choisirEtiquette(i);
    });
    reserve.appendChild(bouton);
  }
  rendreDeposable(reserve, "");

  el("retour-carte").hidden = true;
  el("bouton-verifier-carte").disabled = true;
  el("bouton-verifier-carte").hidden = false;
  el("resultat-carte").hidden = true;
}

// Une zone qui accepte une étiquette : au clic, ou quand on y lâche une étiquette glissée
function rendreDeposable(zone, idBranche) {
  zone.addEventListener("click", function () {
    placerEtiquette(idBranche);
  });
  zone.addEventListener("dragover", function (evenement) {
    evenement.preventDefault();   // indispensable pour autoriser le « lâcher »
    zone.classList.add("survol");
  });
  zone.addEventListener("dragleave", function () {
    zone.classList.remove("survol");
  });
  zone.addEventListener("drop", function (evenement) {
    evenement.preventDefault();
    zone.classList.remove("survol");
    etiquetteChoisie = Number(evenement.dataTransfer.getData("text/plain"));
    placerEtiquette(idBranche);
  });
}

function choisirEtiquette(i) {
  etiquetteChoisie = i;
  for (let j = 0; j < ETIQUETTES_CARTE.length; j++) {
    el("etiquette-carte-" + j).setAttribute("aria-pressed", String(j === i));
  }
  el("retour-carte").hidden = true;
}

function placerEtiquette(idBranche) {
  if (carteVerifiee) {
    return;
  }
  if (etiquetteChoisie === -1) {
    // Un clic dans une branche vide sans étiquette choisie : on explique quoi faire
    if (idBranche !== "") {
      el("retour-carte").textContent = "Choisis d'abord une étiquette, puis touche la branche où elle va.";
      el("retour-carte").hidden = false;
    }
    return;
  }

  // appendChild déplace l'étiquette : elle quitte son ancienne place
  const bouton = el("etiquette-carte-" + etiquetteChoisie);
  if (idBranche === "") {
    el("reserve-carte").appendChild(bouton);
  } else {
    el("branche-" + idBranche).appendChild(bouton);
  }
  placements[etiquetteChoisie] = idBranche;
  bouton.setAttribute("aria-pressed", "false");
  etiquetteChoisie = -1;

  el("bouton-verifier-carte").disabled = !toutEstRange();
}

function toutEstRange() {
  for (let i = 0; i < placements.length; i++) {
    if (placements[i] === "") {
      return false;
    }
  }
  return true;
}

function nomBrancheCarte(id) {
  for (let i = 0; i < BRANCHES_CARTE.length; i++) {
    if (BRANCHES_CARTE[i].id === id) {
      return BRANCHES_CARTE[i].nom;
    }
  }
  return "";
}

function verifierCarte() {
  carteVerifiee = true;
  let bienPlacees = 0;
  for (let i = 0; i < ETIQUETTES_CARTE.length; i++) {
    const bouton = el("etiquette-carte-" + i);
    bouton.disabled = true;
    bouton.draggable = false;
    if (placements[i] === ETIQUETTES_CARTE[i].branche) {
      bienPlacees = bienPlacees + 1;
      bouton.classList.add("juste");
    } else {
      bouton.classList.add("faux");
      bouton.textContent = ETIQUETTES_CARTE[i].texte + " (va dans : " + nomBrancheCarte(ETIQUETTES_CARTE[i].branche) + ")";
    }
  }
  bloquerBoutons(el("carte-mentale"));
  el("bouton-verifier-carte").hidden = true;

  const resultat = el("resultat-carte");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe(bienPlacees + " étiquettes sur " + ETIQUETTES_CARTE.length + " sont au bon endroit.", "resultat-titre"));
  if (bienPlacees === ETIQUETTES_CARTE.length) {
    resultat.appendChild(creerParagraphe("Ta carte est complète. Tu as en tête tout ce qui sert dans les exercices.", ""));
  } else {
    resultat.appendChild(creerParagraphe("Les étiquettes grisées ne sont pas à leur place : leur bonne branche est écrite entre parenthèses.", ""));
  }
  ajouterBoutonsFinEchauffement(resultat, "carte");
  // Un bouton de plus à côté des autres : refaire la carte
  const recommencer = creerBouton("Refaire la carte", "bouton bouton-secondaire");
  recommencer.addEventListener("click", preparerCarte);
  resultat.querySelector(".actions").appendChild(recommencer);
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   10. ÉCHAUFFEMENT 3 : LES 4 NIVEAUX (non noté)
   ------------------------------------------------------------- */

let indexSituation = 0;
let scoreNiveaux = 0;

function preparerNiveaux() {
  indexSituation = 0;
  scoreNiveaux = 0;
  el("jeu-niveaux").hidden = false;
  el("resultat-niveaux").hidden = true;
  afficherSituation();
}

function afficherSituation() {
  const situation = SITUATIONS[indexSituation];
  el("compteur-niveaux").textContent = "Situation " + (indexSituation + 1) + " sur " + SITUATIONS.length;
  el("situation-niveaux").textContent = situation.texte;
  el("retour-niveaux").hidden = true;
  el("bouton-suivant-niveaux").hidden = true;

  const conteneur = el("choix-niveaux");
  conteneur.innerHTML = "";
  for (let i = 0; i < NIVEAUX.length; i++) {
    const niveau = NIVEAUX[i];
    const bouton = creerOption(niveau.nom, "« " + niveau.phrase + " »");
    bouton.dataset.niveau = niveau.id;
    bouton.addEventListener("click", function () {
      repondreNiveau(niveau.id);
    });
    conteneur.appendChild(bouton);
  }
}

function repondreNiveau(idChoisi) {
  const situation = SITUATIONS[indexSituation];
  const juste = (idChoisi === situation.reponse);
  if (juste) {
    scoreNiveaux = scoreNiveaux + 1;
  }

  // On bloque les boutons et on montre la bonne réponse
  const boutons = el("choix-niveaux").querySelectorAll("button");
  for (let i = 0; i < boutons.length; i++) {
    boutons[i].disabled = true;
    if (boutons[i].dataset.niveau === situation.reponse) {
      boutons[i].classList.add("juste");
    }
    if (boutons[i].dataset.niveau === idChoisi && !juste) {
      boutons[i].classList.add("faux");
    }
  }

  const retour = el("retour-niveaux");
  if (juste) {
    retour.textContent = "Juste. " + situation.explication;
  } else {
    retour.textContent = "Pas tout à fait. Réponse attendue : " + nomNiveau(situation.reponse) + ". " + situation.explication;
  }
  retour.hidden = false;

  const bouton = el("bouton-suivant-niveaux");
  if (indexSituation < SITUATIONS.length - 1) {
    bouton.textContent = "Situation suivante";
  } else {
    bouton.textContent = "Voir mon résultat";
  }
  bouton.hidden = false;
  bouton.focus();
}

function situationSuivante() {
  if (indexSituation < SITUATIONS.length - 1) {
    indexSituation = indexSituation + 1;
    afficherSituation();
  } else {
    terminerNiveaux();
  }
}

function nomNiveau(id) {
  for (let i = 0; i < NIVEAUX.length; i++) {
    if (NIVEAUX[i].id === id) {
      return NIVEAUX[i].nom;
    }
  }
  return "";
}

function terminerNiveaux() {
  // C'est un échauffement : on ne l'enregistre pas dans la Boussole
  el("jeu-niveaux").hidden = true;

  const resultat = el("resultat-niveaux");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Tu as situé juste " + pluriel(scoreNiveaux, "situation", "situations") + " sur " + SITUATIONS.length + ".", "resultat-titre"));
  resultat.appendChild(creerParagraphe("« Tu réalises que tu crois tout ce que dit ChatGPT sans vérifier » : c'est la métacognition, penser sur sa propre pensée. C'est le niveau le plus utile pour travailler avec une IA.", ""));
  resultat.appendChild(creerParagraphe("Une IA traite très bien les données, les informations et les connaissances. La dernière marche, la sagesse, reste la tienne.", ""));
  resultat.appendChild(creerParagraphe("C'est pour toi : ça ne compte pas dans ta Boussole.", "note"));
  ajouterBoutonsFinEchauffement(resultat, "niveaux");
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   11. EXERCICE 1 : DILEMMES AVEC L'IA
   Pour chaque dilemme : une décision, un appui (règle, convention
   ou principe), et une phrase pour expliquer.
   ------------------------------------------------------------- */

let indexDilemme = 0;
let pointsDilemmes = 0;
let decisionChoisie = -1;
let registreChoisi = "";
let dilemmeValide = false;
let registresUtilises = {};

function preparerDilemmes() {
  indexDilemme = 0;
  pointsDilemmes = 0;
  registresUtilises = {};
  for (let i = 0; i < REGISTRES.length; i++) {
    registresUtilises[REGISTRES[i].id] = 0;
  }
  el("jeu-dilemmes").hidden = false;
  el("resultat-dilemmes").hidden = true;
  afficherDilemme();
}

function afficherDilemme() {
  decisionChoisie = -1;
  registreChoisi = "";
  dilemmeValide = false;

  const dilemme = DILEMMES[indexDilemme];
  el("compteur-dilemmes").textContent = "Dilemme " + (indexDilemme + 1) + " sur " + DILEMMES.length;
  el("situation-dilemme").textContent = dilemme.situation;

  // Les décisions possibles
  const conteneurDecision = el("choix-decision");
  conteneurDecision.innerHTML = "";
  for (let i = 0; i < dilemme.decisions.length; i++) {
    const bouton = creerOption(dilemme.decisions[i].texte, "");
    bouton.classList.add("option-simple");
    bouton.addEventListener("click", function () {
      decisionChoisie = i;
      marquerChoix(conteneurDecision, bouton);
      el("groupe-registre").hidden = false;
    });
    conteneurDecision.appendChild(bouton);
  }

  // Les trois appuis possibles
  const conteneurRegistre = el("choix-registre");
  conteneurRegistre.innerHTML = "";
  for (let i = 0; i < REGISTRES.length; i++) {
    const registre = REGISTRES[i];
    const bouton = creerOption(registre.nom, registre.aide);
    bouton.addEventListener("click", function () {
      registreChoisi = registre.id;
      marquerChoix(conteneurRegistre, bouton);
      el("groupe-justification").hidden = false;
      el("bouton-suivant-dilemme").hidden = false;
    });
    conteneurRegistre.appendChild(bouton);
  }

  el("groupe-registre").hidden = true;
  el("groupe-justification").hidden = true;
  el("justification").value = "";
  el("justification").disabled = false;
  el("retour-dilemme").hidden = true;
  el("bouton-suivant-dilemme").hidden = true;
  el("bouton-suivant-dilemme").textContent = "Valider ce dilemme";
}

// Le même bouton sert deux fois : d'abord « Valider », puis « Dilemme suivant »
function avancerDilemme() {
  if (!dilemmeValide) {
    validerDilemme();
  } else if (indexDilemme < DILEMMES.length - 1) {
    indexDilemme = indexDilemme + 1;
    afficherDilemme();
    el("situation-dilemme").scrollIntoView({ block: "center" });
  } else {
    terminerDilemmes();
  }
}

function validerDilemme() {
  const dilemme = DILEMMES[indexDilemme];
  const justification = el("justification").value.trim();
  const retour = el("retour-dilemme");

  // L'explication est obligatoire, mais elle ne rapporte pas de point :
  // le site ne peut pas juger si elle est sincère.
  if (justification.length < 15) {
    retour.textContent = "Explique ton choix en une phrase (15 caractères minimum) avant de continuer. Elle ne compte pas dans ta note.";
    retour.hidden = false;
    el("justification").focus();
    return;
  }

  // Seule la décision compte : 1 point si elle ne fait de tort à personne
  pointsDilemmes = pointsDilemmes + dilemme.decisions[decisionChoisie].point;
  registresUtilises[registreChoisi] = registresUtilises[registreChoisi] + 1;
  etat.textes["dilemme" + (indexDilemme + 1)] = justification;
  sauvegarder();

  let message = dilemme.piste;
  if (dilemme.decisions[decisionChoisie].point === 0) {
    message = message + " Ce choix laisse faire quelque chose de malhonnête ou de blessant : il ne rapporte pas de point.";
  }
  retour.textContent = message;
  retour.hidden = false;

  bloquerBoutons(el("choix-decision"));
  bloquerBoutons(el("choix-registre"));
  el("justification").disabled = true;

  dilemmeValide = true;
  const bouton = el("bouton-suivant-dilemme");
  if (indexDilemme < DILEMMES.length - 1) {
    bouton.textContent = "Dilemme suivant";
  } else {
    bouton.textContent = "Voir le bilan";
  }
  bouton.focus();
}

function terminerDilemmes() {
  enregistrerExercice("dilemmes", pointsDilemmes);
  el("jeu-dilemmes").hidden = true;

  // « Tes décisions s'appuient sur : 2 principes, 1 règle. »
  const morceaux = [];
  for (let i = 0; i < REGISTRES.length; i++) {
    const nombre = registresUtilises[REGISTRES[i].id];
    if (nombre > 0) {
      morceaux.push(pluriel(nombre, REGISTRES[i].singulier, REGISTRES[i].pluriel));
    }
  }

  const resultat = el("resultat-dilemmes");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Tes décisions s'appuient sur : " + morceaux.join(", ") + ".", "resultat-titre"));
  resultat.appendChild(creerParagraphe("Repérer sur quoi tu décides, une règle, une convention ou un principe, c'est la marche « Compagnon » du chemin de la Conscience.", ""));
  resultat.appendChild(creerParagraphe("Comment les points sont comptés : 1 point par dilemme si ta décision ne fait de tort à personne. Ton appui et ton explication ne rapportent pas de points : ils servent à réfléchir, et le site ne peut pas juger s'ils sont sincères.", "note"));
  ajouterBoutonsFin(resultat, "dilemmes");
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   12. EXERCICE 2 : L'IA ET LA MORALE (QCM)
   Après chaque réponse, on dit si on est sûr de soi, puis on corrige.
   1 point par bonne réponse, 1 point quand la confiance était juste.
   ------------------------------------------------------------- */

let indexQuestion = 0;
let scoreQcm = 0;
let bonnesReponses = 0;
let tropSurDeSoi = 0;    // nombre de fois où l'on était sûr… et faux
let reponseChoisie = -1; // la réponse cliquée (-1 = aucune)
let confiance = "";      // "sur", "pas-sur", ou "" tant qu'on n'a pas répondu

function preparerQcm() {
  indexQuestion = 0;
  scoreQcm = 0;
  bonnesReponses = 0;
  tropSurDeSoi = 0;
  el("jeu-qcm").hidden = false;
  el("resultat-qcm").hidden = true;
  afficherQuestion();
}

function afficherQuestion() {
  const question = QUESTIONS_MORALE[indexQuestion];
  reponseChoisie = -1;
  confiance = "";
  el("compteur-qcm").textContent = "Question " + (indexQuestion + 1) + " sur " + QUESTIONS_MORALE.length;
  el("question-qcm").textContent = question.question;

  // Étape 1 : on choisit sa réponse (rien n'est corrigé pour l'instant)
  const conteneur = el("choix-qcm");
  conteneur.innerHTML = "";
  for (let i = 0; i < question.choix.length; i++) {
    const bouton = creerOption(question.choix[i], "");
    bouton.classList.add("option-simple");
    bouton.dataset.index = String(i);
    bouton.addEventListener("click", function () {
      reponseChoisie = i;
      marquerChoix(conteneur, bouton);
      el("bloc-confiance-qcm").hidden = false;
    });
    conteneur.appendChild(bouton);
  }

  // Étape 2 : es-tu sûr de ta réponse ? Le clic lance la correction.
  const conteneurConfiance = el("choix-confiance");
  conteneurConfiance.innerHTML = "";
  const confiances = [
    { id: "sur", nom: "Oui, je suis sûr" },
    { id: "pas-sur", nom: "Pas vraiment" }
  ];
  for (let i = 0; i < confiances.length; i++) {
    const bouton = creerOption(confiances[i].nom, "");
    bouton.classList.add("option-simple");
    bouton.addEventListener("click", function () {
      confiance = confiances[i].id;
      marquerChoix(conteneurConfiance, bouton);
      corrigerQcm();
    });
    conteneurConfiance.appendChild(bouton);
  }

  el("bloc-confiance-qcm").hidden = true;
  el("retour-qcm").hidden = true;
  el("bouton-suivant-qcm").hidden = true;
}

function corrigerQcm() {
  const question = QUESTIONS_MORALE[indexQuestion];
  const indexChoisi = reponseChoisie;
  const juste = (indexChoisi === question.bonne);

  if (juste) {
    bonnesReponses = bonnesReponses + 1;
    scoreQcm = scoreQcm + 1;
  }
  // La confiance est juste si : sûr et juste, ou pas sûr et faux
  if ((confiance === "sur" && juste) || (confiance === "pas-sur" && !juste)) {
    scoreQcm = scoreQcm + 1;
  }
  if (confiance === "sur" && !juste) {
    tropSurDeSoi = tropSurDeSoi + 1;
  }

  // On bloque tout et on montre la bonne réponse
  bloquerBoutons(el("choix-confiance"));
  const boutons = el("choix-qcm").querySelectorAll("button");
  for (let i = 0; i < boutons.length; i++) {
    boutons[i].disabled = true;
    if (Number(boutons[i].dataset.index) === question.bonne) {
      boutons[i].classList.add("juste");
    }
    if (Number(boutons[i].dataset.index) === indexChoisi && !juste) {
      boutons[i].classList.add("faux");
    }
  }

  const retour = el("retour-qcm");
  if (juste) {
    retour.textContent = "Juste. " + question.explication;
  } else {
    retour.textContent = "Pas tout à fait. " + question.explication;
  }
  retour.hidden = false;

  const bouton = el("bouton-suivant-qcm");
  if (indexQuestion < QUESTIONS_MORALE.length - 1) {
    bouton.textContent = "Question suivante";
  } else {
    bouton.textContent = "Voir mon résultat";
  }
  bouton.hidden = false;
  bouton.focus();
}

function questionSuivante() {
  if (indexQuestion < QUESTIONS_MORALE.length - 1) {
    indexQuestion = indexQuestion + 1;
    afficherQuestion();
    el("question-qcm").scrollIntoView({ block: "center" });
  } else {
    terminerQcm();
  }
}

function terminerQcm() {
  enregistrerExercice("qcm", scoreQcm);
  el("jeu-qcm").hidden = true;

  const resultat = el("resultat-qcm");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Tu as trouvé " + pluriel(bonnesReponses, "bonne réponse", "bonnes réponses") + " sur " + QUESTIONS_MORALE.length + ".", "resultat-titre"));

  let phraseConfiance = "";
  if (tropSurDeSoi === 0) {
    phraseConfiance = "Chaque fois que tu étais sûr de toi, tu avais raison. Savoir quand on sait, c'est justement ce qu'une IA ne sait pas faire.";
  } else if (tropSurDeSoi === 1) {
    phraseConfiance = "Une fois, tu étais sûr de toi et tu t'es trompé. Ça arrive. Une IA, elle, répond toujours avec le même aplomb, qu'elle ait raison ou tort.";
  } else {
    phraseConfiance = tropSurDeSoi + " fois, tu étais sûr de toi et tu t'es trompé. Bon à savoir : sur ces sujets, prends le temps de douter. Une IA, elle, répond toujours avec le même aplomb.";
  }
  resultat.appendChild(creerParagraphe(phraseConfiance, ""));
  resultat.appendChild(creerParagraphe("Comment les points sont comptés : 1 point par bonne réponse, et 1 point quand ta confiance était juste (sûr et juste, ou pas sûr et faux).", "note"));
  ajouterBoutonsFin(resultat, "qcm");
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   12 bis. EXERCICE 3 : UNE PHRASE, UNE VALEUR
   Partie 1 : pour chaque phrase, on choisit une valeur dans un menu
   (ou « Aucune valeur » pour les pièges). 0,5 point par bonne réponse.
   Partie 2 : une question sur un choix de parcours, avec la confiance,
   comme dans le QCM. 1 point pour la réponse, 1 point pour la confiance.
   ------------------------------------------------------------- */

let pointsValeurs = 0;        // les points de la partie 1
let reponseParcours = -1;     // la réponse cliquée dans la partie 2 (-1 = aucune)

function preparerPhrasesValeurs() {
  pointsValeurs = 0;
  reponseParcours = -1;
  const liste = el("liste-phrases-valeurs");
  liste.innerHTML = "";

  for (let i = 0; i < PHRASES_VALEURS.length; i++) {
    const ligne = document.createElement("div");
    ligne.className = "ligne-tri ligne-valeur";

    const etiquette = document.createElement("label");
    etiquette.htmlFor = "menu-valeur-" + i;
    etiquette.textContent = PHRASES_VALEURS[i].texte;
    ligne.appendChild(etiquette);

    // Le menu : « Choisis… », les dix valeurs, puis « Aucune valeur »
    const menu = document.createElement("select");
    menu.id = "menu-valeur-" + i;
    menu.className = "menu-valeur";
    const vide = document.createElement("option");
    vide.value = "";
    vide.textContent = "Choisis…";
    menu.appendChild(vide);
    for (let v = 0; v < VALEURS_ORIENTATION.length; v++) {
      const option = document.createElement("option");
      option.value = VALEURS_ORIENTATION[v];
      option.textContent = VALEURS_ORIENTATION[v];
      menu.appendChild(option);
    }
    const aucune = document.createElement("option");
    aucune.value = AUCUNE_VALEUR;
    aucune.textContent = AUCUNE_VALEUR;
    menu.appendChild(aucune);

    menu.addEventListener("change", verifierMenusRemplis);
    ligne.appendChild(menu);
    liste.appendChild(ligne);
  }

  el("bouton-verifier-valeurs").disabled = true;
  el("bouton-verifier-valeurs").hidden = false;
  el("partie-parcours").hidden = true;
  el("resultat-phrases-valeurs").hidden = true;
}

// Le bouton « Vérifier » s'active quand chaque phrase a une réponse
function verifierMenusRemplis() {
  let toutRempli = true;
  for (let i = 0; i < PHRASES_VALEURS.length; i++) {
    if (el("menu-valeur-" + i).value === "") {
      toutRempli = false;
    }
  }
  el("bouton-verifier-valeurs").disabled = !toutRempli;
}

function verifierPhrasesValeurs() {
  let bonnes = 0;
  const lignes = el("liste-phrases-valeurs").querySelectorAll(".ligne-valeur");
  for (let i = 0; i < PHRASES_VALEURS.length; i++) {
    const phrase = PHRASES_VALEURS[i];
    const menu = el("menu-valeur-" + i);
    menu.disabled = true;
    let verdict = "";
    if (menu.value === phrase.valeur) {
      bonnes = bonnes + 1;
      lignes[i].classList.add("juste");
      verdict = "✓ " + phrase.explication;
    } else {
      lignes[i].classList.add("faux");
      verdict = "Réponse : " + phrase.valeur + ". " + phrase.explication;
    }
    lignes[i].appendChild(creerParagraphe(verdict, "ligne-tri-verdict"));
  }
  pointsValeurs = bonnes * 0.5;

  el("bouton-verifier-valeurs").hidden = true;
  el("bilan-valeurs").textContent = "Tu as relié " + bonnes + " phrases sur " + PHRASES_VALEURS.length + " à la bonne réponse.";
  afficherQuestionParcours();
  el("partie-parcours").hidden = false;
  el("partie-parcours").scrollIntoView({ block: "start" });
}

// Partie 2 : même principe que le QCM (réponse, puis confiance, puis correction)
function afficherQuestionParcours() {
  el("question-parcours").textContent = QUESTION_PARCOURS.question;
  const conteneur = el("choix-parcours");
  conteneur.innerHTML = "";
  for (let i = 0; i < QUESTION_PARCOURS.choix.length; i++) {
    const bouton = creerOption(QUESTION_PARCOURS.choix[i], "");
    bouton.classList.add("option-simple");
    bouton.dataset.index = String(i);
    bouton.addEventListener("click", function () {
      reponseParcours = i;
      marquerChoix(conteneur, bouton);
      el("bloc-confiance-parcours").hidden = false;
    });
    conteneur.appendChild(bouton);
  }

  const conteneurConfiance = el("choix-confiance-parcours");
  conteneurConfiance.innerHTML = "";
  const confiances = [
    { id: "sur", nom: "Oui, je suis sûr" },
    { id: "pas-sur", nom: "Pas vraiment" }
  ];
  for (let i = 0; i < confiances.length; i++) {
    const bouton = creerOption(confiances[i].nom, "");
    bouton.classList.add("option-simple");
    bouton.addEventListener("click", function () {
      marquerChoix(conteneurConfiance, bouton);
      corrigerParcours(confiances[i].id);
    });
    conteneurConfiance.appendChild(bouton);
  }
  el("bloc-confiance-parcours").hidden = true;
  el("retour-parcours").hidden = true;
}

function corrigerParcours(confianceChoisie) {
  const juste = (reponseParcours === QUESTION_PARCOURS.bonne);
  let pointsParcours = 0;
  if (juste) {
    pointsParcours = pointsParcours + 1;
  }
  if ((confianceChoisie === "sur" && juste) || (confianceChoisie === "pas-sur" && !juste)) {
    pointsParcours = pointsParcours + 1;
  }

  bloquerBoutons(el("choix-confiance-parcours"));
  const boutons = el("choix-parcours").querySelectorAll("button");
  for (let i = 0; i < boutons.length; i++) {
    boutons[i].disabled = true;
    if (Number(boutons[i].dataset.index) === QUESTION_PARCOURS.bonne) {
      boutons[i].classList.add("juste");
    }
    if (Number(boutons[i].dataset.index) === reponseParcours && !juste) {
      boutons[i].classList.add("faux");
    }
  }
  const retour = el("retour-parcours");
  if (juste) {
    retour.textContent = "Juste. " + QUESTION_PARCOURS.explication;
  } else {
    retour.textContent = "Pas tout à fait. " + QUESTION_PARCOURS.explication;
  }
  retour.hidden = false;

  const total = pointsValeurs + pointsParcours;
  enregistrerExercice("phrases-valeurs", total);

  const resultat = el("resultat-phrases-valeurs");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Tu as " + texteNombre(total) + " points sur " + texteNombre(pointsMaximum("phrases-valeurs")) + ".", "resultat-titre"));
  resultat.appendChild(creerParagraphe("Mettre un mot sur ce qui compte pour toi, c'est le premier pas pour choisir par toi-même. Une IA peut t'aider à comparer des options, mais elle ne sait pas ce qui a de la valeur pour toi.", ""));
  resultat.appendChild(creerParagraphe("Comment les points sont comptés : 0,5 point par phrase bien reliée, puis 1 point pour la bonne réponse à la question du parcours et 1 point quand ta confiance était juste.", "note"));
  ajouterBoutonsFin(resultat, "phrases-valeurs");
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   13. EXERCICE 4 : JE CONFIE OU JE GARDE ?
   Choisir 3 valeurs, puis trier des tâches : je les confie à
   l'IA, ou je les garde pour moi ? Inspiré des questions du soir
   de la formation 7C.
   ------------------------------------------------------------- */

const NB_VALEURS = 3;
const CHAMPS_VALEURS = ["texte-garde", "texte-aujourdhui", "texte-intention"];
let valeursChoisies = [];
let choixTaches = [];   // pour chaque tâche : "confie", "garde" ou null

function preparerValeurs() {
  // 1. Les valeurs, en pastilles
  valeursChoisies = [];
  const conteneur = el("pastilles-valeurs");
  conteneur.innerHTML = "";
  for (let i = 0; i < VALEURS.length; i++) {
    const bouton = creerBouton(VALEURS[i], "pastille");
    bouton.setAttribute("aria-pressed", "false");
    bouton.addEventListener("click", function () {
      basculerValeur(VALEURS[i], bouton);
    });
    conteneur.appendChild(bouton);
  }
  mettreAJourCompteurValeurs("");

  // 2. Les tâches : « Je confie » ou « Je garde »
  choixTaches = [];
  for (let i = 0; i < TACHES_IA.length; i++) {
    choixTaches.push(null);
  }
  const types = [
    { id: "confie", nom: "Je confie" },
    { id: "garde", nom: "Je garde" }
  ];
  construireBascules("tri-taches", TACHES_IA, types, choixTaches, function () {
    // rien à faire à chaque clic : tout est vérifié au moment d'enregistrer
  });

  // 3 et 4. Les réponses écrites
  for (let i = 0; i < CHAMPS_VALEURS.length; i++) {
    el(CHAMPS_VALEURS[i]).value = "";
  }

  el("formulaire-valeurs").hidden = false;
  el("retour-valeurs").hidden = true;
  el("resultat-valeurs").hidden = true;
}

function basculerValeur(valeur, bouton) {
  const position = valeursChoisies.indexOf(valeur);
  if (position !== -1) {
    // Déjà choisie : on la retire
    valeursChoisies.splice(position, 1);
    bouton.setAttribute("aria-pressed", "false");
    mettreAJourCompteurValeurs("");
    return;
  }
  if (valeursChoisies.length >= NB_VALEURS) {
    mettreAJourCompteurValeurs("Tu as déjà 3 valeurs. Retire-en une pour en choisir une autre.");
    return;
  }
  valeursChoisies.push(valeur);
  bouton.setAttribute("aria-pressed", "true");
  mettreAJourCompteurValeurs("");
}

function mettreAJourCompteurValeurs(message) {
  let texte = valeursChoisies.length + " sur " + NB_VALEURS + " choisies.";
  if (message !== "") {
    texte = texte + " " + message;
  }
  el("compteur-valeurs").textContent = texte;
}

function validerValeurs() {
  const retour = el("retour-valeurs");
  if (valeursChoisies.length !== NB_VALEURS) {
    retour.textContent = "Choisis exactement 3 valeurs pour continuer.";
    retour.hidden = false;
    return;
  }
  if (!toutEstChoisi(choixTaches)) {
    retour.textContent = "Pour chaque tâche, choisis « Je confie » ou « Je garde ».";
    retour.hidden = false;
    return;
  }
  // Les réponses écrites sont facultatives : on peut enregistrer sans elles
  retour.hidden = true;

  // Les tâches gardées et confiées
  const gardees = [];
  let nbConfiees = 0;
  for (let i = 0; i < TACHES_IA.length; i++) {
    if (choixTaches[i] === "garde") {
      gardees.push(TACHES_IA[i]);
    } else {
      nbConfiees = nbConfiees + 1;
    }
  }

  // Pas de points ici : tes réponses sont personnelles, le site ne peut pas les vérifier.
  // On les garde seulement dans ce navigateur.
  for (let i = 0; i < CHAMPS_VALEURS.length; i++) {
    etat.textes[CHAMPS_VALEURS[i]] = el(CHAMPS_VALEURS[i]).value.trim();
  }
  etat.textes.valeurs = valeursChoisies.slice();
  etat.textes.tachesGardees = gardees;
  enregistrerExercice("valeurs", 0);

  el("formulaire-valeurs").hidden = true;
  const resultat = el("resultat-valeurs");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Tes 3 valeurs : " + valeursChoisies[0] + ", " + valeursChoisies[1] + " et " + valeursChoisies[2] + ".", "resultat-titre"));

  let phraseTaches = "";
  if (gardees.length === 0) {
    phraseTaches = "Tu confies les " + TACHES_IA.length + " tâches à l'IA. Y en a-t-il une qui demande ton jugement, ta parole ou un choix pour ta vie ?";
  } else if (nbConfiees === 0) {
    phraseTaches = "Tu gardes les " + TACHES_IA.length + " tâches pour toi. Confier les tâches simples peut aussi te laisser du temps pour ce qui compte.";
  } else {
    // « Écrire mon rapport » devient « écrire mon rapport » au milieu de la phrase
    let liste = "";
    for (let i = 0; i < gardees.length; i++) {
      if (i > 0) {
        liste = liste + ", ";
      }
      liste = liste + gardees[i].charAt(0).toLowerCase() + gardees[i].substring(1);
    }
    phraseTaches = "Tu confies " + pluriel(nbConfiees, "tâche", "tâches") + " à l'IA. Tu gardes pour toi : " + liste + ".";
  }
  resultat.appendChild(creerParagraphe(phraseTaches, ""));

  const intention = etat.textes["texte-intention"];
  if (intention !== "") {
    resultat.appendChild(creerParagraphe("« Demain, je " + intention + " »", "exemple"));
  }
  resultat.appendChild(creerParagraphe("L'IA sait produire. Décider de ce qui compte trop pour lui être confié, c'est toi. Ces textes restent dans ce navigateur : repose-toi la question ce soir, et demain.", ""));
  resultat.appendChild(creerParagraphe("Cet exercice est pour toi : il ne compte pas dans ta Boussole. Tes valeurs et tes réponses sont personnelles, le site ne peut pas les vérifier.", "note"));
  ajouterBoutonsFin(resultat, "valeurs");
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   14. EXERCICE 5 : LE PROMPT CONSCIENT
   La grille s'allume en direct quand on écrit : pour chaque
   critère, on cherche ses mots-clés dans le texte.
   ------------------------------------------------------------- */

let promptChoisi = -1;

function preparerPrompt() {
  promptChoisi = -1;
  const conteneur = el("choix-prompts");
  conteneur.innerHTML = "";
  conteneur.hidden = false;
  for (let i = 0; i < PROMPTS_REFLEXES.length; i++) {
    const bouton = creerOption("« " + PROMPTS_REFLEXES[i].texte + " »", "");
    bouton.classList.add("option-simple");
    bouton.addEventListener("click", function () {
      choisirPrompt(i, bouton);
    });
    conteneur.appendChild(bouton);
  }

  // La grille : une ligne par critère
  const grille = el("grille-prompt");
  grille.innerHTML = "";
  for (let i = 0; i < GRILLE_PROMPT.length; i++) {
    const ligne = document.createElement("li");
    ligne.id = "grille-" + GRILLE_PROMPT[i].id;
    ligne.textContent = GRILLE_PROMPT[i].question;
    grille.appendChild(ligne);
  }

  el("prompt-conscient").value = "";
  el("zone-reecriture").hidden = true;
  el("retour-prompt").hidden = true;
  el("bouton-valider-prompt").hidden = false;
  el("resultat-prompt").hidden = true;
}

function choisirPrompt(index, bouton) {
  promptChoisi = index;
  marquerChoix(el("choix-prompts"), bouton);
  el("prompt-reflexe").textContent = "« " + PROMPTS_REFLEXES[index].texte + " »";
  el("zone-reecriture").hidden = false;
  el("prompt-conscient").focus();
  analyserPrompt();
}

// Vrai si le texte contient au moins un chiffre (par exemple « en 5 points »)
function contientUnChiffre(texte) {
  const chiffres = "0123456789";
  for (let i = 0; i < texte.length; i++) {
    if (chiffres.indexOf(texte[i]) !== -1) {
      return true;
    }
  }
  return false;
}

// Allume les lignes de la grille et renvoie le nombre de critères repérés
function analyserPrompt() {
  let texte = el("prompt-conscient").value.toLowerCase();
  // On remplace l'apostrophe typographique ’ par l'apostrophe simple '
  texte = texte.split("’").join("'");

  let trouves = 0;
  for (let i = 0; i < GRILLE_PROMPT.length; i++) {
    const critere = GRILLE_PROMPT[i];
    let present = false;
    for (let j = 0; j < critere.motsCles.length; j++) {
      if (texte.indexOf(critere.motsCles[j]) !== -1) {
        present = true;
      }
    }
    if (critere.id === "forme" && contientUnChiffre(texte)) {
      present = true;
    }

    const ligne = el("grille-" + critere.id);
    if (present) {
      ligne.classList.add("allume");
      trouves = trouves + 1;
    } else {
      ligne.classList.remove("allume");
    }
  }
  return trouves;
}

function validerPrompt() {
  const texte = el("prompt-conscient").value.trim();
  const retour = el("retour-prompt");
  if (texte.length < 30) {
    retour.textContent = "Écris un peu plus : au moins une phrase complète (30 caractères minimum).";
    retour.hidden = false;
    el("prompt-conscient").focus();
    return;
  }
  retour.hidden = true;

  const score = analyserPrompt();
  etat.textes.prompt = texte;
  enregistrerExercice("prompt", score);

  el("bouton-valider-prompt").hidden = true;
  el("choix-prompts").hidden = true;

  const resultat = el("resultat-prompt");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Ton prompt coche " + pluriel(score, "critère", "critères") + " sur " + GRILLE_PROMPT.length + ".", "resultat-titre"));
  resultat.appendChild(creerParagraphe("Un exemple de version consciente (tiré du cours « La Conscience et l'IA ») :", ""));
  resultat.appendChild(creerParagraphe("« " + PROMPTS_REFLEXES[promptChoisi].exemple + " »", "exemple"));
  resultat.appendChild(creerParagraphe("Avant d'écrire, une pause : qu'est-ce que je veux vraiment obtenir ? L'IA reflète ton état d'esprit. Pressé, elle te rend du pressé. Clair, elle te rend du clair.", ""));
  ajouterBoutonsFin(resultat, "prompt");
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   15. EXERCICE 6 : QUI EST CONSCIENT ?
   Un curseur par élément, de « pas conscient » à « conscient ».
   ------------------------------------------------------------- */

function preparerConscient() {
  const conteneur = el("curseurs-conscient");
  conteneur.innerHTML = "";
  for (let i = 0; i < ENTITES.length; i++) {
    const ligne = document.createElement("div");
    ligne.className = "curseur-ligne";

    const nom = document.createElement("label");
    nom.className = "curseur-nom";
    nom.setAttribute("for", "curseur-" + i);
    nom.textContent = ENTITES[i].nom;
    ligne.appendChild(nom);

    // Un curseur de 0 à 100, placé au milieu au départ
    const curseur = document.createElement("input");
    curseur.type = "range";
    curseur.id = "curseur-" + i;
    curseur.min = "0";
    curseur.max = "100";
    curseur.value = "50";
    curseur.setAttribute("aria-valuetext", texteCurseur(50));
    curseur.addEventListener("input", function () {
      curseur.setAttribute("aria-valuetext", texteCurseur(Number(curseur.value)));
    });
    ligne.appendChild(curseur);

    const bornes = document.createElement("div");
    bornes.className = "curseur-bornes";
    bornes.setAttribute("aria-hidden", "true");
    bornes.appendChild(creerParagraphe("Pas conscient", ""));
    bornes.appendChild(creerParagraphe("Conscient", ""));
    ligne.appendChild(bornes);

    conteneur.appendChild(ligne);
  }
  el("bouton-valider-conscient").hidden = false;
  el("resultat-conscient").hidden = true;
}

// Ce que lit un lecteur d'écran quand on bouge le curseur
function texteCurseur(valeur) {
  if (valeur < 50) {
    return "plutôt pas conscient";
  }
  if (valeur > 50) {
    return "plutôt conscient";
  }
  return "au milieu, je ne sais pas";
}

function validerConscient() {
  // Auto-évaluation : on montre ce que disent les chercheurs, sans noter
  const lignes = el("curseurs-conscient").querySelectorAll(".curseur-ligne");
  for (let i = 0; i < ENTITES.length; i++) {
    const entite = ENTITES[i];
    el("curseur-" + i).disabled = true;

    let debut = "";
    if (entite.reponse === "oui") {
      debut = "Les chercheurs penchent pour : plutôt conscient. ";
    } else if (entite.reponse === "non") {
      debut = "Les chercheurs penchent pour : plutôt pas conscient. ";
    } else {
      debut = "Question ouverte. ";
    }
    lignes[i].appendChild(creerParagraphe(debut + entite.explication, "curseur-verdict"));
  }

  enregistrerExercice("conscient", 0);
  el("bouton-valider-conscient").hidden = true;

  const resultat = el("resultat-conscient");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Compare tes curseurs avec ce que disent les chercheurs.", "resultat-titre"));
  resultat.appendChild(creerParagraphe("Ce qui compte, ce n'est pas de savoir parler. ChatGPT peut parler d'émotions sans en avoir, et une pieuvre en a peut-être sans jamais pouvoir le dire.", ""));
  resultat.appendChild(creerParagraphe("Cet exercice est pour toi : il ne compte pas dans ta Boussole. Sur plusieurs cas, les chercheurs eux-mêmes ne sont pas d'accord.", "note"));
  ajouterBoutonsFin(resultat, "conscient");
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   16. EXERCICE 7 : VRAI OU INVENTÉ ?
   Une IA répond avec assurance. Pour chaque phrase, on dit si
   elle est vraie ou inventée (une « hallucination »).
   ------------------------------------------------------------- */

let choixInvente = [];  // pour chaque phrase : "vrai", "invente" ou null

function preparerInvente() {
  choixInvente = [];
  for (let i = 0; i < AFFIRMATIONS_IA.length; i++) {
    choixInvente.push(null);
  }

  // La réponse de l'IA dans la bulle : toutes les phrases à la suite
  let reponse = "Bien sûr !";
  for (let i = 0; i < AFFIRMATIONS_IA.length; i++) {
    reponse = reponse + " " + AFFIRMATIONS_IA[i].texte;
  }
  reponse = reponse + " Bon courage pour ton exposé !";
  el("reponse-ia").textContent = reponse;

  // En dessous : une ligne par phrase, avec « Vrai » ou « Inventé »
  const textes = [];
  for (let i = 0; i < AFFIRMATIONS_IA.length; i++) {
    textes.push(AFFIRMATIONS_IA[i].texte);
  }
  const types = [
    { id: "vrai", nom: "Vrai" },
    { id: "invente", nom: "Inventé" }
  ];
  construireBascules("tri-invente", textes, types, choixInvente, function () {
    el("bouton-verifier-invente").disabled = !toutEstChoisi(choixInvente);
  });

  el("bouton-verifier-invente").disabled = true;
  el("bouton-verifier-invente").hidden = false;
  el("resultat-invente").hidden = true;
}

function verifierInvente() {
  let score = 0;
  const lignes = el("tri-invente").querySelectorAll(".ligne-tri");
  for (let i = 0; i < AFFIRMATIONS_IA.length; i++) {
    const affirmation = AFFIRMATIONS_IA[i];
    let verdict = "";
    if (choixInvente[i] === affirmation.type) {
      score = score + 1;
      lignes[i].classList.add("juste");
      verdict = "✓ " + affirmation.explication;
    } else {
      lignes[i].classList.add("faux");
      verdict = "Pas tout à fait. " + affirmation.explication;
    }
    lignes[i].appendChild(creerParagraphe(verdict, "ligne-tri-verdict"));
    bloquerBoutons(lignes[i]);
  }

  el("bouton-verifier-invente").hidden = true;
  enregistrerExercice("invente", score);

  const resultat = el("resultat-invente");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Tu as vu juste pour " + score + " phrases sur " + AFFIRMATIONS_IA.length + ".", "resultat-titre"));
  resultat.appendChild(creerParagraphe("L'IA a dit le vrai et l'inventé avec le même aplomb. Le ton ne prouve rien : avant de recopier une réponse d'IA, vérifie les dates, les chiffres et les citations dans une vraie source.", ""));
  resultat.appendChild(creerParagraphe("Comment les points sont comptés : 1 point par phrase bien classée.", "note"));
  ajouterBoutonsFin(resultat, "invente");
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   17. EXERCICE 8 : FAIT OU INTERPRÉTATION
   Étape 1 : trier 6 phrases. Étape 2 : nommer sa voix intérieure.
   ------------------------------------------------------------- */

let choixTri = [];      // pour chaque phrase : "fait", "interpretation" ou null
let scoreTri = 0;
let nomVoix = "Bob";

function preparerSpirale() {
  choixTri = [];
  for (let i = 0; i < PHRASES_SPIRALE.length; i++) {
    choixTri.push(null);
  }
  scoreTri = 0;

  // Une ligne par phrase, avec deux boutons : « Fait » ou « Interprétation »
  const textes = [];
  for (let i = 0; i < PHRASES_SPIRALE.length; i++) {
    textes.push(PHRASES_SPIRALE[i].texte);
  }
  const types = [
    { id: "fait", nom: "Fait" },
    { id: "interpretation", nom: "Interprétation" }
  ];
  construireBascules("tri-spirale", textes, types, choixTri, function () {
    // Le bouton « Vérifier » s'active quand toutes les phrases sont triées
    el("bouton-verifier-tri").disabled = !toutEstChoisi(choixTri);
  });

  el("etape-tri").hidden = false;
  el("bouton-verifier-tri").disabled = true;
  el("bouton-verifier-tri").hidden = false;
  el("retour-tri").hidden = true;

  el("etape-bob").hidden = true;
  el("nom-voix").value = "";
  el("phrase-transformee").hidden = true;
  el("accord-voix").hidden = true;
  el("retour-bob").hidden = true;
  el("bouton-transformer").disabled = false;

  el("resultat-spirale").hidden = true;
}

function verifierTri() {
  scoreTri = 0;
  const lignes = el("tri-spirale").querySelectorAll(".ligne-tri");
  for (let i = 0; i < PHRASES_SPIRALE.length; i++) {
    const juste = (choixTri[i] === PHRASES_SPIRALE[i].type);
    let verdict = "";
    if (juste) {
      scoreTri = scoreTri + 1;
      lignes[i].classList.add("juste");
      verdict = "✓ Juste";
    } else {
      lignes[i].classList.add("faux");
      if (PHRASES_SPIRALE[i].type === "fait") {
        verdict = "Réponse attendue : un fait";
      } else {
        verdict = "Réponse attendue : une interprétation";
      }
    }
    lignes[i].appendChild(creerParagraphe(verdict, "ligne-tri-verdict"));
    bloquerBoutons(lignes[i]);
  }

  el("bouton-verifier-tri").hidden = true;
  const retour = el("retour-tri");
  retour.textContent = "Tu as trié juste " + pluriel(scoreTri, "phrase", "phrases") + " sur " + PHRASES_SPIRALE.length + ". Une simple nouvelle sur l'IA est devenue un scénario catastrophe : c'est le mode alarme qui a pris le contrôle de ton attention.";
  retour.hidden = false;

  el("etape-bob").hidden = false;
  el("nom-voix").focus();
}

function transformerPhrase() {
  nomVoix = el("nom-voix").value.trim();
  if (nomVoix === "") {
    nomVoix = "Bob";
  }
  etat.textes.nomVoix = nomVoix;
  sauvegarder();

  const phrase = el("phrase-transformee");
  phrase.textContent = "« " + nomVoix + " me dit que je ne trouverai jamais de travail. »";
  phrase.hidden = false;

  el("question-accord").textContent = "Et toi, es-tu d'accord avec " + nomVoix + " ?";
  const conteneur = el("choix-accord");
  conteneur.innerHTML = "";
  const reponses = ["Oui", "Pas vraiment", "Non"];
  for (let i = 0; i < reponses.length; i++) {
    const bouton = creerOption(reponses[i], "");
    bouton.addEventListener("click", function () {
      marquerChoix(conteneur, bouton);
      bloquerBoutons(conteneur);
      finirVoixInterieure();
    });
    conteneur.appendChild(bouton);
  }
  el("accord-voix").hidden = false;
  el("bouton-transformer").disabled = true;
}

function finirVoixInterieure() {
  const retour = el("retour-bob");
  retour.textContent = "La pensée n'est plus « toi » : c'est un événement que tu observes. Tu peux être d'accord avec " + nomVoix + ", ou pas. Observer ses pensées plutôt que les croire, c'est la première marche du chemin de la Conscience.";
  retour.hidden = false;

  // 1 point par phrase bien triée. Le nom de la voix intérieure ne rapporte rien : il sert à prendre du recul.
  enregistrerExercice("spirale", scoreTri);

  const resultat = el("resultat-spirale");
  resultat.innerHTML = "";
  resultat.appendChild(creerParagraphe("Une réponse aux commandes", "resultat-titre"));
  resultat.appendChild(creerParagraphe("Fait : une IA a codé un site très vite, et mon TP m'a pris du temps. Interprétation : « l'IA va prendre tous les emplois » (personne ne le sait). Action : demander à l'IA de m'expliquer mon erreur au lieu de corriger à ma place, et travailler ce qu'elle ne remplacera pas : comprendre, juger, décider.", "exemple"));
  ajouterBoutonsFin(resultat, "spirale");
  montrerResultat(resultat);
}


/* -------------------------------------------------------------
   18. LES CALCULS : CRITÈRES, BRANCHE, NIVEAU

   Pour chaque critère :
     note sur 5 = 5 × (points gagnés) / (points possibles)
     Un exercice pas encore fait compte pour 0 point.
   Branche Conscience = moyenne des 3 critères.
   Niveau du jour = la plus haute marche dont le seuil est atteint.
   ------------------------------------------------------------- */

function calculerResultats() {
  const resultats = {
    criteres: [],
    branche: 0,
    niveau: null,
    nbFaits: nombreExercicesFaits()
  };

  let sommeNotes = 0;
  for (let c = 0; c < CRITERES.length; c++) {
    const critere = CRITERES[c];
    let points = 0;
    let pointsPossibles = 0;

    for (let e = 0; e < EXERCICES.length; e++) {
      const exercice = EXERCICES[e];
      if (exercice.critere === critere.code) {
        pointsPossibles = pointsPossibles + pointsMaximum(exercice.id);
        const fait = etat.exercices[exercice.id];
        if (fait !== undefined) {
          points = points + fait.score;
        }
      }
    }

    let note = 0;
    if (pointsPossibles > 0) {
      note = 5 * points / pointsPossibles;
    }
    resultats.criteres.push({
      code: critere.code,
      nom: critere.nom,
      phrase: critere.phrase,
      note: note
    });
    sommeNotes = sommeNotes + note;
  }

  resultats.branche = sommeNotes / CRITERES.length;
  resultats.niveau = niveauDepuisNote(resultats.branche);
  return resultats;
}

function niveauDepuisNote(note) {
  if (note <= 0) {
    return null;  // rien de fait : « à explorer »
  }
  let niveau = CHEMIN[0];
  for (let i = 0; i < CHEMIN.length; i++) {
    if (note >= CHEMIN[i].seuil) {
      niveau = CHEMIN[i];
    }
  }
  return niveau;
}

function positionDansChemin(id) {
  for (let i = 0; i < CHEMIN.length; i++) {
    if (CHEMIN[i].id === id) {
      return i;
    }
  }
  return -1;
}


/* -------------------------------------------------------------
   19. LA PAGE « MA BOUSSOLE » : RADAR, DÉTAIL, RESSENTI

   Le radar : 7 axes partent du centre. L'axe i fait un angle de
   -90° + i × (360° / 7) : -90° pour que le premier (Conscience)
   soit en haut. Un point à la distance d du centre a pour
   coordonnées : x = cx + d × cos(angle), y = cy + d × sin(angle).
   ------------------------------------------------------------- */

const SVG_NS = "http://www.w3.org/2000/svg";
const CENTRE_X = 250;
const CENTRE_Y = 210;
const RAYON = 140;   // longueur d'un axe = la note 5

// Crée un élément SVG avec ses attributs
function creerSVG(nom, attributs) {
  const element = document.createElementNS(SVG_NS, nom);
  for (const cle in attributs) {
    element.setAttribute(cle, attributs[cle]);
  }
  return element;
}

function preparerBoussole() {
  const resultats = calculerResultats();
  const precedent = versionPrecedente();

  el("boussole-vide").hidden = (resultats.branche > 0);
  dessinerRadar(el("boussole-svg"), resultats, precedent, nouvelleActivation);
  nouvelleActivation = false;
  brancherInfobulles();
  remplirLegende(resultats, precedent);
  remplirDetailBranche(resultats);
  remplirMarches(resultats, -1);
  afficherChoixPilote("choix-fin", "pilotageFin", remplirPhrasePilote);
  remplirPhrasePilote();
  remplirSeptBranches(resultats);
  preparerExport();
  el("confirmation-effacer").hidden = true;
}

// Dessine le radar dans le <svg> donné (sur l'accueil ou sur la page Boussole)
function dessinerRadar(svg, resultats, precedent, animer) {
  // On efface l'ancien dessin (on garde <title> et <desc>)
  const ancien = svg.querySelector(".dessin");
  if (ancien !== null) {
    svg.removeChild(ancien);
  }
  const dessin = creerSVG("g", { class: "dessin" });
  const nb = BRANCHES.length;

  // 1. Les anneaux : un par niveau, de 1 à 5
  for (let n = 1; n <= 5; n++) {
    dessin.appendChild(creerSVG("circle", {
      cx: CENTRE_X,
      cy: CENTRE_Y,
      r: RAYON * n / 5,
      class: "anneau"
    }));
  }

  // 2. Les axes et le nom de chaque branche
  for (let i = 0; i < nb; i++) {
    const branche = BRANCHES[i];
    const angle = -Math.PI / 2 + i * 2 * Math.PI / nb;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    dessin.appendChild(creerSVG("line", {
      x1: CENTRE_X,
      y1: CENTRE_Y,
      x2: CENTRE_X + RAYON * cos,
      y2: CENTRE_Y + RAYON * sin,
      class: "axe"
    }));

    // Le nom est placé un peu après le bout de l'axe
    let ancrage = "middle";
    if (cos > 0.3) {
      ancrage = "start";
    }
    if (cos < -0.3) {
      ancrage = "end";
    }
    let decalageY = 5;
    if (sin < -0.6) {
      decalageY = -2;   // en haut : le texte au-dessus du bout de l'axe
    }
    if (sin > 0.6) {
      decalageY = 14;   // en bas : le texte en dessous
    }

    let classe = "etiquette etiquette-" + branche.famille.toLowerCase();
    if (branche.id === "conscience") {
      classe = classe + " etiquette-active";
    }
    const etiquette = creerSVG("text", {
      x: CENTRE_X + (RAYON + 18) * cos,
      y: CENTRE_Y + (RAYON + 18) * sin + decalageY,
      "text-anchor": ancrage,
      class: classe,
      "data-index": i
    });
    etiquette.textContent = branche.nom;
    dessin.appendChild(etiquette);
  }

  // 3. Les graduations sur l'axe Conscience (à gauche de l'axe)
  for (let n = 1; n <= 5; n++) {
    const graduation = creerSVG("text", {
      x: CENTRE_X - 7,
      y: CENTRE_Y - RAYON * n / 5 + 4,
      "text-anchor": "end",
      class: "graduation"
    });
    graduation.textContent = String(n);
    dessin.appendChild(graduation);
  }

  // 4. La version d'avant : un cercle vide sur l'axe Conscience
  if (precedent !== null && precedent.branche > 0) {
    dessin.appendChild(creerSVG("circle", {
      cx: CENTRE_X,
      cy: CENTRE_Y - RAYON * precedent.branche / 5,
      r: 6,
      class: "point-avant"
    }));
  }

  // 5. L'aiguille de la boussole : du centre jusqu'à la note d'aujourd'hui
  if (resultats.branche > 0) {
    const yPoint = CENTRE_Y - RAYON * resultats.branche / 5;
    dessin.appendChild(creerSVG("line", {
      x1: CENTRE_X,
      y1: CENTRE_Y,
      x2: CENTRE_X,
      y2: yPoint,
      class: "aiguille"
    }));
    let classePoint = "point-aujourdhui";
    if (animer && !moinsDAnimations()) {
      classePoint = classePoint + " pulse";
    }
    dessin.appendChild(creerSVG("circle", {
      cx: CENTRE_X,
      cy: yPoint,
      r: 7,
      class: classePoint
    }));
    const valeur = creerSVG("text", {
      x: CENTRE_X + 13,
      y: yPoint + 5,
      class: "valeur"
    });
    valeur.textContent = formaterNote(resultats.branche);
    dessin.appendChild(valeur);
  }

  // 6. Le centre de la boussole
  dessin.appendChild(creerSVG("circle", { cx: CENTRE_X, cy: CENTRE_Y, r: 3, class: "centre" }));

  svg.appendChild(dessin);

  // Description pour les lecteurs d'écran
  let description = "Conscience : à explorer.";
  if (resultats.branche > 0) {
    description = "Conscience : " + formaterNote(resultats.branche) + " sur 5.";
  }
  description = description + " Critique, Créativité, Communication, Corps, Collaboration et Cœur : à explorer sur LIANA.";
  svg.querySelector("desc").textContent = description;
}

function remplirLegende(resultats, precedent) {
  let legende = "";
  if (precedent !== null && precedent.branche > 0) {
    const date = new Date(precedent.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
    if (resultats.branche > 0) {
      legende = "Point plein : aujourd'hui. ";
    }
    legende = legende + "Cercle vide : ta version d'avant (" + formaterNote(precedent.branche) + " le " + date + "). ";
  }
  legende = legende + "Survole ou sélectionne une branche pour lire sa définition.";
  el("legende-boussole").textContent = legende;
}

// Les infobulles : la définition de chaque compétence au survol (ou au clavier)
function brancherInfobulles() {
  const etiquettes = el("boussole-svg").querySelectorAll(".etiquette");
  for (let i = 0; i < etiquettes.length; i++) {
    const etiquette = etiquettes[i];
    etiquette.setAttribute("tabindex", "0");
    etiquette.addEventListener("mouseenter", function () {
      montrerInfobulle(etiquette);
    });
    etiquette.addEventListener("focus", function () {
      montrerInfobulle(etiquette);
    });
    etiquette.addEventListener("click", function () {
      montrerInfobulle(etiquette);
    });
    etiquette.addEventListener("mouseleave", cacherInfobulle);
    etiquette.addEventListener("blur", cacherInfobulle);
  }
}

function montrerInfobulle(etiquette) {
  const branche = BRANCHES[Number(etiquette.getAttribute("data-index"))];
  const infobulle = el("infobulle");
  infobulle.innerHTML = "";

  let famille = " (3C, alignement corps-esprit)";
  if (branche.famille === "4C") {
    famille = " (4C, responsabilité)";
  }
  const titre = document.createElement("strong");
  titre.textContent = branche.nom + famille;
  infobulle.appendChild(titre);
  infobulle.appendChild(document.createTextNode(branche.definition));

  const etatBranche = document.createElement("span");
  etatBranche.className = "infobulle-etat";
  if (branche.id === "conscience") {
    etatBranche.textContent = "Remplie par les exercices de ce site.";
  } else {
    etatBranche.textContent = "À explorer sur LIANA.";
  }
  infobulle.appendChild(etatBranche);
  infobulle.hidden = false;

  // Position : sous le nom (ou au-dessus s'il est en bas), sans sortir du cadre
  const cadre = el("boussole-cadre").getBoundingClientRect();
  const boite = etiquette.getBoundingClientRect();
  const largeur = infobulle.offsetWidth;
  const hauteur = infobulle.offsetHeight;

  let gauche = boite.left - cadre.left + boite.width / 2 - largeur / 2;
  if (gauche < 0) {
    gauche = 0;
  }
  if (gauche + largeur > cadre.width) {
    gauche = cadre.width - largeur;
  }
  let haut = boite.bottom - cadre.top + 8;
  if (boite.top - cadre.top > cadre.height / 2) {
    haut = boite.top - cadre.top - hauteur - 8;
  }
  infobulle.style.left = gauche + "px";
  infobulle.style.top = haut + "px";
}

function cacherInfobulle() {
  el("infobulle").hidden = true;
}

// Le panneau à droite du radar : la note, le niveau, les 3 critères
function remplirDetailBranche(resultats) {
  const note = el("note-branche");
  note.innerHTML = "";
  if (resultats.branche > 0) {
    note.appendChild(document.createTextNode(formaterNote(resultats.branche) + " "));
    const surCinq = document.createElement("small");
    surCinq.textContent = "sur 5";
    note.appendChild(surCinq);
  } else {
    note.textContent = "À explorer";
  }

  const niveauJour = el("niveau-jour");
  niveauJour.innerHTML = "";
  if (resultats.niveau !== null) {
    niveauJour.appendChild(document.createTextNode("Niveau du jour : "));
    const nom = document.createElement("strong");
    nom.textContent = resultats.niveau.nom;
    niveauJour.appendChild(nom);
    el("niveau-description").textContent = "« " + resultats.niveau.phrase + " »";
    el("niveau-description").hidden = false;
  } else {
    niveauJour.textContent = "Pas encore de niveau : fais un premier exercice.";
    el("niveau-description").hidden = true;
  }

  let base = "Ce repère montre tes réponses d'aujourd'hui, pas ta valeur.";
  if (resultats.nbFaits < EXERCICES.length) {
    base = base + " Il est calculé sur " + pluriel(resultats.nbFaits, "exercice", "exercices") + " sur " + EXERCICES.length + " : les autres comptent pour 0.";
  }
  el("base-calcul").textContent = base;

  const liste = el("liste-criteres");
  liste.innerHTML = "";
  for (let i = 0; i < resultats.criteres.length; i++) {
    const critere = resultats.criteres[i];
    const ligne = document.createElement("li");
    ligne.className = "critere-ligne " + classeCritere(critere.code);

    const nom = document.createElement("span");
    nom.className = "critere-nom";
    nom.textContent = critere.nom + " ";
    const code = document.createElement("span");
    code.className = "critere-code";
    code.textContent = critere.code;
    nom.appendChild(code);
    ligne.appendChild(nom);

    const valeur = document.createElement("span");
    valeur.className = "critere-valeur";
    valeur.textContent = formaterNote(critere.note) + " sur 5";
    ligne.appendChild(valeur);

    const jauge = document.createElement("span");
    jauge.className = "jauge";
    const remplie = document.createElement("span");
    remplie.className = "jauge-remplie";
    remplie.style.width = (critere.note / 5 * 100) + "%";
    jauge.appendChild(remplie);
    ligne.appendChild(jauge);

    ligne.appendChild(creerParagraphe(critere.phrase, "critere-phrase"));
    liste.appendChild(ligne);
  }
}

// L'escalier du chemin : on clique sur la marche où l'on se place.
// La marche dorée est celle où te placent tes réponses.
// indexFocus : la marche qui doit garder le focus après un clic (-1 = aucune)
function remplirMarches(resultats, indexFocus) {
  const conteneur = el("marches");
  conteneur.innerHTML = "";

  for (let i = 0; i < CHEMIN.length; i++) {
    const marche = CHEMIN[i];
    const reponses = (resultats.niveau !== null && resultats.niveau.id === marche.id);
    const ressenti = (etat.autoPositionnement === marche.id);

    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "marche";
    if (reponses) {
      bouton.classList.add("marche-reponses");
    }
    if (ressenti) {
      bouton.setAttribute("aria-pressed", "true");
    } else {
      bouton.setAttribute("aria-pressed", "false");
    }

    const bloc = document.createElement("span");
    bloc.className = "marche-bloc";
    bloc.style.setProperty("--niveau", String(i + 1));
    bouton.appendChild(bloc);

    const nom = document.createElement("span");
    nom.className = "marche-nom";
    nom.textContent = marche.nom;
    bouton.appendChild(nom);

    let repere = "";
    if (reponses && ressenti) {
      repere = "Tes réponses et ton ressenti";
    } else if (reponses) {
      repere = "Tes réponses";
    } else if (ressenti) {
      repere = "Ton ressenti";
    }
    const texteRepere = document.createElement("span");
    texteRepere.className = "marche-repere";
    texteRepere.textContent = repere;
    bouton.appendChild(texteRepere);

    bouton.addEventListener("click", function () {
      etat.autoPositionnement = marche.id;
      sauvegarder();
      remplirMarches(calculerResultats(), i);
    });
    conteneur.appendChild(bouton);
  }

  if (indexFocus >= 0) {
    conteneur.children[indexFocus].focus();
  }

  // Les deux phrases sous l'escalier
  const posRessenti = positionDansChemin(etat.autoPositionnement);
  let posReponses = -1;
  if (resultats.niveau !== null) {
    posReponses = positionDansChemin(resultats.niveau.id);
  }

  if (posRessenti === -1) {
    el("phrase-ressenti").textContent = "Ton ressenti : clique sur une marche.";
  } else {
    el("phrase-ressenti").textContent = "Ton ressenti : " + CHEMIN[posRessenti].nom + ". « " + CHEMIN[posRessenti].phrase + " »";
  }
  if (posReponses === -1) {
    el("phrase-reponses").textContent = "Tes réponses : fais un exercice pour qu'elles te situent.";
  } else {
    el("phrase-reponses").textContent = "Tes réponses : " + CHEMIN[posReponses].nom + ". « " + CHEMIN[posReponses].phrase + " »";
  }

  // La phrase sur l'écart entre les deux
  let phrase = "";
  if (posRessenti === -1 || posReponses === -1) {
    phrase = "Quand tu auras les deux, le site te montrera l'écart entre ton ressenti et tes réponses.";
  } else if (posRessenti === posReponses) {
    phrase = "Ton ressenti rejoint ce que montrent tes réponses.";
  } else if (posRessenti < posReponses) {
    phrase = "Tes réponses vont plus loin que ton ressenti : tu te sous-estimes peut-être. L'écart entre les deux est une information, pas une erreur.";
  } else {
    phrase = "Ton ressenti va plus loin que tes réponses d'aujourd'hui. Regarde les critères pour voir où t'entraîner. L'écart entre les deux est une information, pas une erreur.";
  }
  el("phrase-ecart").textContent = phrase;
}

// « Qui pilotait au début ? Et maintenant ? »
function remplirPhrasePilote() {
  let phrase = "";
  if (etat.pilotageDebut !== null) {
    phrase = "Au début du parcours : " + nomPilotage(etat.pilotageDebut).toLowerCase() + ".";
  }
  if (etat.pilotageFin !== null) {
    phrase = phrase + " Maintenant : " + nomPilotage(etat.pilotageFin).toLowerCase() + ".";
  }
  el("phrase-pilote").textContent = phrase.trim();
  el("phrase-pilote").hidden = (phrase === "");
}

// La liste des 7 branches (elle sert aussi de version texte du radar)
function remplirSeptBranches(resultats) {
  const liste = el("sept-branches");
  liste.innerHTML = "";
  for (let i = 0; i < BRANCHES.length; i++) {
    const branche = BRANCHES[i];
    const ligne = document.createElement("li");
    ligne.className = "branche branche-" + branche.famille.toLowerCase();

    const nom = document.createElement("span");
    nom.className = "branche-nom";
    nom.textContent = branche.nom;
    ligne.appendChild(nom);

    const valeur = document.createElement("span");
    valeur.className = "branche-valeur";
    if (branche.id === "conscience") {
      if (resultats.branche > 0) {
        valeur.textContent = formaterNote(resultats.branche) + " sur 5";
      } else {
        valeur.textContent = "Pas encore commencée";
      }
    } else {
      valeur.textContent = "À explorer sur LIANA";
    }
    ligne.appendChild(valeur);
    liste.appendChild(ligne);
  }
}


/* -------------------------------------------------------------
   20. L'EXPORT VERS LIANA (fichier JSON)
   Seuls les scores partent. Les textes écrits restent ici.
   ------------------------------------------------------------- */

function construireExport() {
  const resultats = calculerResultats();

  // Les 7 branches : seule la Conscience a une valeur, les autres sont vides (null)
  const boussole = {};
  for (let i = 0; i < BRANCHES.length; i++) {
    if (BRANCHES[i].id === "conscience") {
      boussole[BRANCHES[i].id] = arrondir(resultats.branche);
    } else {
      boussole[BRANCHES[i].id] = null;
    }
  }

  const criteres = [];
  for (let i = 0; i < resultats.criteres.length; i++) {
    criteres.push({
      code: resultats.criteres[i].code,
      nom: resultats.criteres[i].nom,
      note: arrondir(resultats.criteres[i].note)
    });
  }

  const exercices = [];
  for (let i = 0; i < EXERCICES.length; i++) {
    const fait = etat.exercices[EXERCICES[i].id];
    let score = 0;
    if (fait !== undefined) {
      score = fait.score;
    }
    exercices.push({
      id: EXERCICES[i].id,
      critere: EXERCICES[i].critere,
      fait: (fait !== undefined),
      score: score,
      max: pointsMaximum(EXERCICES[i].id)
    });
  }

  let niveau = null;
  if (resultats.niveau !== null) {
    niveau = resultats.niveau.nom;
  }
  let ressenti = null;
  const position = positionDansChemin(etat.autoPositionnement);
  if (position !== -1) {
    ressenti = CHEMIN[position].nom;
  }

  const donnees = {
    module: "Conscience & IA, branche Conscience",
    version: "1.4",
    dateExport: new Date().toISOString(),
    consentementExplicite: true,
    echelle: "notes de 0 à 5",
    boussole: boussole,
    conscience: {
      niveauDuJour: niveau,
      autoPositionnement: ressenti,
      criteres: criteres,
      exercices: exercices
    }
  };
  return JSON.stringify(donnees, null, 2);
}

function preparerExport() {
  el("case-export").checked = false;
  el("bouton-telecharger").disabled = true;
  el("bouton-copier").disabled = true;
  el("retour-export").textContent = "";
  el("apercu-json").textContent = construireExport();
}

function changerConsentementExport() {
  const accepte = el("case-export").checked;
  el("bouton-telecharger").disabled = !accepte;
  el("bouton-copier").disabled = !accepte;
}

async function telechargerExport() {
  const texte = construireExport();
  const nomFichier = "boussole-conscience.json";
  const retour = el("retour-export");

  // Cas 1 : la page est ouverte dans l'aperçu de Claude (claude.ai).
  // Les téléchargements y passent par la capacité « downloads ».
  if (window.claude && typeof window.claude.use === "function") {
    try {
      const telechargements = await window.claude.use("downloads");
      if (telechargements === null) {
        retour.textContent = "Le téléchargement n'est pas possible ici : utilise « Copier le JSON ».";
        return;
      }
      await telechargements.save({ filename: nomFichier, data: texte });
      retour.textContent = "Fichier enregistré : " + nomFichier;
    } catch (erreur) {
      if (erreur && erreur.code === "declined") {
        retour.textContent = "Téléchargement annulé.";
      } else {
        retour.textContent = "Le téléchargement n'a pas marché : utilise « Copier le JSON ».";
      }
    }
    return;
  }

  // Cas 2 : la page est ouverte normalement dans un navigateur
  const fichier = new Blob([texte], { type: "application/json" });
  const adresse = URL.createObjectURL(fichier);
  const lien = document.createElement("a");
  lien.href = adresse;
  lien.download = nomFichier;
  document.body.appendChild(lien);
  lien.click();
  document.body.removeChild(lien);
  setTimeout(function () {
    URL.revokeObjectURL(adresse);
  }, 1000);
  retour.textContent = "Fichier téléchargé : " + nomFichier;
}

async function copierExport() {
  const retour = el("retour-export");
  try {
    await navigator.clipboard.writeText(construireExport());
    retour.textContent = "JSON copié. Tu peux le coller où tu veux.";
  } catch (erreur) {
    retour.textContent = "La copie automatique est bloquée. Ouvre « Voir le contenu du fichier » et copie le texte à la main.";
  }
}

/* Reprendre ses résultats : on recharge un fichier exporté plus tôt.
   Utile quand on change d'ordinateur ou qu'on a vidé son navigateur.
   Le fichier ne contient que les scores : les textes écrits ne reviennent pas. */
async function importerFichier() {
  const champ = el("champ-import");
  const retour = el("retour-import");
  if (champ.files.length === 0) {
    return;
  }
  try {
    const texte = await champ.files[0].text();
    retour.textContent = importerDonnees(texte);
  } catch (erreur) {
    retour.textContent = "Le fichier n'a pas pu être lu. Choisis le fichier boussole-conscience.json que tu avais téléchargé.";
  }
  champ.value = "";   // pour pouvoir choisir le même fichier une deuxième fois
}

// Renvoie la phrase à afficher (réussite ou erreur)
function importerDonnees(texte) {
  let donnees = null;
  try {
    donnees = JSON.parse(texte);
  } catch (erreur) {
    return "Ce fichier n'est pas un fichier JSON valide.";
  }
  if (donnees === null || typeof donnees.module !== "string" || donnees.module.indexOf("Conscience") === -1
      || !donnees.conscience || !Array.isArray(donnees.conscience.exercices)) {
    return "Ce fichier ne vient pas de ce site. Choisis le fichier boussole-conscience.json que tu avais téléchargé.";
  }

  let repris = 0;
  let ignores = 0;
  const exercicesRepris = {};
  const liste = donnees.conscience.exercices;
  for (let i = 0; i < liste.length; i++) {
    const exercice = liste[i];
    if (!exercice || exercice.fait !== true) {
      continue;
    }
    const maxActuel = pointsMaximum(exercice.id);
    let connu = false;
    for (let e = 0; e < EXERCICES.length; e++) {
      if (EXERCICES[e].id === exercice.id) {
        connu = true;
      }
    }
    // Un exercice qui n'existe plus, ou dont le barème a changé depuis l'export, n'est pas repris
    if (!connu || exercice.max !== maxActuel || typeof exercice.score !== "number"
        || exercice.score < 0 || exercice.score > maxActuel) {
      ignores = ignores + 1;
      continue;
    }
    exercicesRepris[exercice.id] = {
      score: exercice.score,
      max: maxActuel,
      date: new Date().toISOString()
    };
    repris = repris + 1;
  }

  if (repris === 0) {
    return "Aucun exercice n'a pu être repris depuis ce fichier.";
  }

  // Le niveau ressenti est écrit avec son nom (« Compagnon ») : on retrouve son identifiant
  let ressenti = null;
  for (let n = 0; n < CHEMIN.length; n++) {
    if (CHEMIN[n].nom === donnees.conscience.autoPositionnement) {
      ressenti = CHEMIN[n].id;
    }
  }

  etat.exercices = exercicesRepris;
  etat.autoPositionnement = ressenti;
  etat.sessionEnregistree = false;
  enregistrerDansHistorique();
  sauvegarder();
  preparerBoussole();

  let phrase = "C'est fait : " + repris + " exercice";
  if (repris > 1) {
    phrase = phrase + "s repris.";
  } else {
    phrase = phrase + " repris.";
  }
  if (ignores === 1) {
    phrase = phrase + " Un exercice n'a pas pu l'être, car le site a changé depuis : refais-le.";
  }
  if (ignores > 1) {
    phrase = phrase + " " + ignores + " exercices n'ont pas pu l'être, car le site a changé depuis : refais-les.";
  }
  return phrase + " Tes textes écrits ne sont pas dans le fichier : ils ne reviennent pas.";
}

function refaireParcours() {
  etat.exercices = {};
  etat.textes = {};
  etat.pilotageDebut = null;
  etat.pilotageFin = null;
  etat.autoPositionnement = null;
  etat.sessionEnregistree = false;   // le prochain exercice fera une nouvelle photo
  sauvegarder();
  window.location.hash = "exercices";
}

function demanderEffacement() {
  el("confirmation-effacer").hidden = false;
  el("bouton-confirmer-effacer").focus();
}

function annulerEffacement() {
  el("confirmation-effacer").hidden = true;
}

function effacerTout() {
  try {
    localStorage.removeItem(CLE_STOCKAGE);
  } catch (erreur) {
    // rien à faire : le stockage n'était pas disponible
  }
  etat = creerEtatVide();
  el("case-consentement").checked = false;
  el("bouton-consentement").disabled = true;
  el("confirmation-effacer").hidden = true;
  window.location.hash = "accueil";
}


/* -------------------------------------------------------------
   21. LE DÉMARRAGE
   ------------------------------------------------------------- */

function initialiserBoutons() {
  el("bouton-valider-conscient").addEventListener("click", validerConscient);
  el("bouton-suivant-niveaux").addEventListener("click", situationSuivante);
  el("bouton-verifier-tri").addEventListener("click", verifierTri);
  el("bouton-suivant-qcm").addEventListener("click", questionSuivante);
  el("bouton-verifier-valeurs").addEventListener("click", verifierPhrasesValeurs);
  el("bouton-verifier-invente").addEventListener("click", verifierInvente);
  el("bouton-verifier-carte").addEventListener("click", verifierCarte);
  el("bouton-transformer").addEventListener("click", transformerPhrase);
  el("prompt-conscient").addEventListener("input", analyserPrompt);
  el("bouton-valider-prompt").addEventListener("click", validerPrompt);
  el("bouton-suivant-dilemme").addEventListener("click", avancerDilemme);
  el("bouton-valider-valeurs").addEventListener("click", validerValeurs);

  el("case-export").addEventListener("change", changerConsentementExport);
  el("bouton-telecharger").addEventListener("click", telechargerExport);
  el("bouton-copier").addEventListener("click", copierExport);
  el("champ-import").addEventListener("change", importerFichier);
  el("bouton-refaire").addEventListener("click", refaireParcours);
  el("bouton-effacer").addEventListener("click", demanderEffacement);
  el("bouton-confirmer-effacer").addEventListener("click", effacerTout);
  el("bouton-annuler-effacer").addEventListener("click", annulerEffacement);
}

function demarrer() {
  charger();
  initialiserLampe();
  initialiserMaison();
  initialiserCarre();
  initialiserCroix();
  initialiserConsentement();
  initialiserBoutons();

  // Quand l'adresse change (clic sur un lien du menu, bouton « précédent »…)
  window.addEventListener("hashchange", function () {
    allerA(nomDansAdresse());
  });

  // Première page affichée : celle de l'adresse, ou l'accueil
  allerA(nomDansAdresse());

  // Quand les polices sont chargées, le titre change de taille : on recentre la lampe
  if (document.fonts) {
    document.fonts.ready.then(centrerLampe);
  }
}

demarrer();
