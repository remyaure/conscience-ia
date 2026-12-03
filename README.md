# Conscience & IA : la branche Conscience de la Boussole 7C

**Le site en ligne : https://remyaure57-ctrl.github.io/conscience-ia/**

Équipe SIMS : Clément Simonin, Benoît Maillot, Remy Aure. SAé « Explore ta singularité », L2 Informatique, Université de La Réunion, 2026-2027.

Site web de la SAé « Explore ta singularité » (L2 Informatique, Université de La Réunion), relié à la plateforme LIANA.

Le site explique ce qu'est la conscience et ce que sont les 7C, propose trois exercices pour commencer, puis sept exercices courts sur la conscience face à l'IA, puis dessine la Boussole 7C de la personne : un radar à sept branches où la branche Conscience est remplie. Les six autres branches restent « à explorer sur LIANA ».


## Le nom

- **Conscience & IA** : le nom du site, en haut à gauche et dans l'onglet du navigateur.
- **Ma conscience face à l'IA** : le grand titre de l'accueil.
- **« Reste aux commandes : c'est toi qui pilotes, pas l'IA. »** : la phrase sous le titre. « Aux commandes » vient du cours (pilote automatique, dans le brouillard, aux commandes).


## Ouvrir le site

- Dans VS Code, clic droit sur `index.html` puis « Open with Live Server » (conseillé).
- Ou double-cliquer sur `index.html`.

Il n'y a pas de serveur ni de base de données. Internet sert seulement à charger les polices (Google Fonts). Sans internet, le site marche avec des polices de secours.


## Les fichiers

- `index.html` : toutes les pages du site, chacune dans une `<section class="page">`.
- `style.css` : la mise en forme. Le fichier commence par un plan en 12 parties ; les couleurs et les tailles sont rangées en haut, dans `:root`.
- `script.js` : toute la logique. Le fichier commence par un plan en 21 parties.
- `README.md` : ce fichier.


## Les pages

Le menu en haut mène à cinq pages :

1. Accueil : un bandeau dans le noir où la souris sert de lampe et éclaire les « pièces » de l'esprit (image du cours : l'esprit est une maison, la conscience est la lampe qu'on y promène). Puis « Comment ça marche », le schéma « ce qui t'arrive, ta conscience, ce que tu fais », et un aperçu de la Boussole.
2. La conscience : les définitions du cours, avec un sommaire. Une définition (conscience spontanée et réfléchie), ce qu'elle n'est pas, quand on la perd (yeux fermés, anesthésie, sommeil), l'esprit et la conscience (une maison où l'on clique sur une pièce pour l'éclairer), les 4 niveaux, d'où vient la conscience (un peu d'histoire, puis matérialisme, dualisme, idéalisme et l'émergence), trois façons de raisonner, la conscience des IA (avec l'étude des 19 chercheurs de 2023), le chemin de la Conscience et trois techniques (dont une respiration carrée animée).
3. Les 7C : la croix des 7C (on clique sur une compétence pour lire sa définition, ses fondamentaux et son talent face à l'IA), les 4C pour agir, les 3C pour tenir, et la Boussole sur LIANA.
4. Exercices : le consentement, la question « qui pilote ton cerveau ? », la partie « Pour commencer », puis la partie « S'évaluer » avec les sept exercices, et sous la liste les descripteurs D (comment les points deviennent un niveau). Chaque exercice a sa propre page, avec un encadré « À savoir » qui renvoie vers la page La conscience.
5. Ma Boussole : le radar, la note de la branche, les trois critères, le ressenti de la personne comparé à ses réponses, et l'export vers LIANA.


## Comment marche la navigation

Toutes les pages sont dans `index.html`. Quand on clique sur un lien du menu, l'adresse change (par exemple `index.html#les-7c`). Le script écoute ce changement (événement `hashchange`) et affiche la section dont l'id est `les-7c`. Les autres sections sont cachées avec l'attribut `hidden`.

Une adresse peut aussi viser une partie de page (par exemple `#conscience-niveaux`) : le script ouvre la page qui la contient, puis descend jusqu'à elle. Le bouton « précédent » du navigateur marche donc normalement.


## Pour commencer (pour toi)

Trois exercices pour découvrir les notions de base avant de s'évaluer. Ils sont « pour toi » : ils ne comptent pas dans la Boussole.

- Les mots de la conscience : relier 7 mots à leur définition.
- La carte mentale : ranger 13 étiquettes dans 4 branches autour de « Conscience ».
- Les 4 niveaux : ranger huit situations (celles de la diapo 10 du cours, plus deux) dans les quatre niveaux de conscience. C'est un exercice de connaissances, donc il est dans « Pour commencer ».


## S'évaluer : les sept exercices

Sur le site, chaque carte dit « compte pour ta Boussole » ou « pour toi ».

Chaque exercice part d'un exercice trouvé sur le web, reformulé par l'équipe (le prof l'a accepté). La source est donnée en bas de l'encadré « À savoir » de chaque exercice.

C7.1, jugement éthique (15 points) :
1. Dilemmes avec l'IA. Source : Moral Machine du MIT (article de Slate). 1 point par dilemme si la décision ne fait de tort à personne. L'appui et l'explication sont demandés mais pas notés. Sur 3.
2. L'IA et la morale (QCM). Source : Recommandation de l'UNESCO sur l'éthique de l'IA (2021). On choisit sa réponse, puis on dit si on est sûr de soi, avant la correction. 1 point par bonne réponse, 1 point quand la confiance était juste. Sur 12.

C7.2, sens et projet de vie (5 points) :
3. Je confie ou je garde ? Source : exercice de connaissance de soi de l'Université Laval. Auto-évaluation « pour toi ».
4. Le prompt conscient. Source : cours OpenClassrooms « Intégrez l'IA générative dans votre quotidien ». 1 point par élément repéré, sur 5. Lien avec le C7.2 : avant d'écrire un prompt, il faut savoir ce qu'on veut vraiment et ce qu'on refuse de déléguer, comme pour un projet de vie.

C7.3, discernement intuitif (12 points) :
5. Qui est conscient ? Source : Déclaration de Cambridge sur la conscience (2012). Auto-évaluation « pour toi » : sur plusieurs cas, les chercheurs ne sont pas d'accord.
6. Vrai ou inventé ? Source : OpenClassrooms, « Gardez un regard critique et informé ». Une IA répond avec aplomb, 3 phrases sur 6 sont inventées. 1 point par phrase bien classée, sur 6.
7. Fait ou interprétation. Source : fiche du CLEMI « Où est l'info face au commentaire et à l'opinion ? ». 1 point par phrase bien triée, sur 6.


## Les descripteurs D

La page Exercices affiche, sous la liste, comment les points deviennent un niveau pour chaque critère, avec une phrase qui décrit chaque niveau (tableau `DESCRIPTEURS` dans `script.js`). Les plages de points sont calculées par la fonction `afficherDescripteurs()` à partir des seuils, donc elles restent justes si on change un exercice.

- C7.1 (15 points) : Novice de 0 à 7, Compagnon de 8 à 10, Praticien de 11 à 13, Maître de 14 à 15.
- C7.2 (5 points) : Novice de 0 à 2, Compagnon 3, Praticien 4, Maître 5.
- C7.3 (12 points) : Novice de 0 à 5, Compagnon de 6 à 8, Praticien de 9 à 10, Maître de 11 à 12.


## Nos références

- Vidéo : Monsieur Phi sur la conscience, proposée dans le cours.
- Texte : John Searle, « Esprits, cerveaux et programmes » (1980), le texte de la chambre chinoise.


## Le calcul de la branche Conscience

Pour chaque critère, une note sur 5 :

    note du critère = 5 × points gagnés / points possibles

Un exercice pas encore fait compte pour 0 point. La branche Conscience est la moyenne des trois critères.

Points possibles : C7.1 = 15 (exercices 1 et 2), C7.2 = 5 (exercice 4), C7.3 = 12 (exercices 6 et 7). Les exercices 3 et 5 sont « pour toi » : ils ne comptent pas.

Règle suivie : seules les réponses que le site peut vérifier rapportent des points. Ce qui est personnel (explications, valeurs, réponses écrites) est demandé, mais pas noté. Si un jour la Boussole est montrée à un employeur, la note ne repose que sur des choses vérifiables.

Exemple : C7.1 = 4,5, C7.2 = 5 et C7.3 = 3,8. La branche vaut (4,5 + 5 + 3,8) / 3 = 4,4 sur 5.

Le niveau du jour vient de la note de la branche :

- moins de 2,5 : Novice
- de 2,5 à moins de 3,5 : Compagnon
- de 3,5 à moins de 4,5 : Praticien
- 4,5 ou plus : Maître

Sur la page Ma Boussole, la personne clique aussi sur la marche où elle se place elle-même (son ressenti). Le site compare les deux : l'écart est présenté comme une information, pas comme une erreur.

Chaque parcours garde une photo de la branche dans l'historique. Quand on refait le parcours, la Boussole montre « ta version d'avant » avec un cercle vide.


## L'export vers LIANA

Sur la page Ma Boussole, la personne coche « J'accepte de transmettre ces résultats à LIANA », puis télécharge ou copie un fichier JSON. Il contient :

- les 7 branches (`conscience` a une note, les autres valent `null`) ;
- le niveau du jour et l'auto-positionnement ;
- la note de chaque critère ;
- le score de chaque exercice.

Les textes écrits par la personne (prompt, justifications, valeurs, tâches gardées) ne sont jamais exportés. Le format exact reste à définir avec l'équipe LIANA : il suffit de modifier la fonction `construireExport()` dans `script.js`.


## Règles LIANA respectées

- Consentement explicite avant les exercices, et une deuxième fois avant l'export.
- Aucun classement, aucune comparaison avec d'autres personnes.
- Les résultats restent dans le navigateur de la personne (`localStorage`, clé `aux-commandes-conscience-v1`). Elle peut tout effacer.
- Pas de badge ni de « Bravo ! » : un message discret (« Tu viens d'activer Conscience. ») et la branche qui pulse 2 secondes.
- Couleurs de la charte : marine #1F3864 pour les 4C, or #9E7C2E pour les 3C, gris #595959.


## Modifier le contenu

- Les textes des pages La conscience et Les 7C sont écrits directement dans `index.html`.
- Les définitions des 7C (croix et listes) sont dans le tableau `BRANCHES` de `script.js`.
- Les textes des exercices sont dans la partie 1 de `script.js` (`PAIRES_MOTS`, `ETIQUETTES_CARTE`, `ENTITES`, `SITUATIONS`, `PHRASES_SPIRALE`, `DILEMMES`, `QUESTIONS_MORALE`, `VALEURS`, `TACHES_IA`, `PROMPTS_REFLEXES`, `GRILLE_PROMPT`). On peut ajouter une situation, une phrase ou un dilemme sans toucher au reste : les points possibles sont recalculés par la fonction `pointsMaximum()`.
- Les exercices 3 et 7 utilisent la même fonction `construireBascules()` : une liste de phrases, chacune avec deux boutons à choisir.


## Sources

- Partie cours : textes de Clément, intégrés et reformulés sur la page La conscience.
- Cours « La Conscience et l'IA : maîtriser son esprit » (programme Bien à l'université, N. Conruyt et N. Payet).
- Document « Ma Boussole 7C » de LIANA (cadre de la Boussole, définitions des 7 compétences).
- Présentation de la SAé « Explore ta singularité » (référentiel des 7C et talents cachés face à l'IA).
- Exercice 2 : Rabelais, *Pantagruel* (1532) ; pour aller plus loin, Hans Jonas, *Le Principe responsabilité* (1979).
- Exercice 5 : Déclaration de Cambridge sur la conscience (2012) ; John Searle, la « chambre chinoise » (1980) ; pour aller plus loin, Thomas Nagel, « Quel effet cela fait-il d'être une chauve-souris ? » (1974) et Peter Godfrey-Smith, *Le Prince des profondeurs* (2018).
- Les autres exercices et la partie « Pour commencer » viennent du cours : la source est indiquée dans l'encadré « À savoir » de chaque page.


## Limites connues

- Le repérage des mots-clés du prompt est approximatif : le site le dit à la personne.
- Les résultats sont liés à un navigateur : sur un autre appareil, on repart de zéro.
- Les seuils des niveaux et les points sont une proposition, à ajuster avec la grille officielle EVAL 7C et les mentors.
