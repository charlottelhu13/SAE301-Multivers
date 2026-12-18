# Multivers Escape · SAÉ 301

Visite virtuelle personnalisée : un hall des portails en 3D (île flottante, 6 portails) et les univers Minecraft, Mario, Stranger Things, Backrooms, Totally Spies et Rick & Morty. Le site se lit en français ou en anglais.

## Arborescence

```
multivers-escape/
├── index.html                  Hall des portails : la page d'accueil, seule page HTML à la racine
├── univers/                    Une page HTML par univers (on y arrive par les portails du hall)
│   ├── minecraft.html
│   ├── mario.html
│   ├── stranger-things.html
│   ├── backrooms.html
│   ├── totally-spies.html
│   └── rick-morty.html
├── admin/index.php             Espace administrateur (back-office) : connexion, tableau de bord, CRUD, modération
├── api/                        Point d'entrée de l'API REST (voir « Back-end PHP »)
├── app/                        Back-end PHP en MVC : config, core, models, controllers, services, routes, views (interdit au navigateur)
├── outils/                     Scripts qui regénèrent des fichiers (npm run …, voir « Regénérer les fichiers ») ; interdit au navigateur
│   ├── generer-site.mjs        js/commun/site.js (univers, anecdotes, lunes) à partir de data/*.json
│   ├── generer-langue.mjs      js/commun/langue-en.js (traduction anglaise) à partir de data/en/
│   ├── generer-sql.mjs         Données de test SQL (sql/) à partir de data/*.json, du hall et de l'inventaire
│   ├── build-univers.mjs       Versions tout-en-un des univers (js/bundles/) avec esbuild
│   └── mot-de-passe-admin.php  Changer le mot de passe d'un admin, ou créer un compte (en ligne de commande)
├── tests/                      Tests du back-end et du back-office (php tests/…)
├── package.json                Les commandes npm run … et les outils de construction (esbuild, three)
├── .gitignore, .gitattributes  Fichiers jamais envoyés sur GitHub ; fins de ligne identiques sur Mac et Windows
├── css/
│   ├── hall.css                Interface du hall : chargement, HUD, questionnaire, réglages
│   ├── admin.css               Espace admin, dans le style du hall (ciel, panneaux de verre, Fredoka, boutons blancs)
│   ├── mobile.css              Version mobile (téléphone, tablette), chargée en dernier par les 7 pages ; sans effet sur ordinateur
│   ├── minecraft.css           Interface Minecraft : HUD pixel, anecdotes, objet-portail, avis
│   ├── mario.css               Interface Mario : compteurs, lunes, pouvoirs, commandes tactiles
│   ├── stranger-things.css     Interface Stranger Things : dossiers tapés à la machine, chrono du Hawkins normal
│   ├── backrooms.css           Interface Backrooms : HUD façon caméscope, fiches en papier jauni, surimpression VHS
│   ├── totally-spies.css       Interface Totally Spies : cartes pop roses à contour épais, gadgets, combos, bulles de dialogue
│   └── rick-morty.css          Interface Rick & Morty : panneaux bleu nuit à liseré citron vert, titres manuscrits, barre du cockpit, mini-jeu des molettes
├── js/
│   ├── commun/                 Partagé par toutes les pages
│   │   ├── extras.js           Bouton île, barre de progression, pages Progression, Anecdotes, Mentions légales et Connexion des réglages, contraste élevé, langue, touches clavier/manette
│   │   ├── api.js              Lien entre le jeu et l'API (fetch en async/await, envois gardés si l'API ne répond pas)
│   │   ├── connexion-admin.js  Onglet Connexion des réglages : accès à l'espace admin
│   │   ├── tactile.js          Version mobile : bouton Menu, « Tourne ton téléphone », joystick du hall, actions tactiles
│   │   ├── mentions.js         Texte des mentions légales (éditeur, œuvres et ayants droit, polices, cookie de session, données personnelles)
│   │   ├── langue.js           Traduction de l'interface en anglais (dictionnaire + motifs, textes ajoutés traduits à la volée)
│   │   ├── langue-en.js        Dictionnaire français → anglais (généré)
│   │   ├── site.js             Liste des univers, de toutes les anecdotes et des lunes (généré)
│   │   ├── apercu.js           Aperçu 3D du personnage (fenêtre des skins, image de la carte)
│   │   ├── epure.js            Vue épurée (bouton œil, touche V, R3) : seulement la carte et les compteurs
│   │   ├── inventaire.js       Objets à collectionner (liste, sauvegarde, icônes, panneau)
│   │   ├── manette.js          Manette : boutons, navigation dans les fenêtres à la croix
│   │   ├── perso.js            Modèle 3D du personnage (corps, écharpe, sac, chapeau)
│   │   ├── recap.js            Fin de parcours : statistiques, profil multivers, progression finale en %, carte PNG
│   │   ├── skins.js            Skin : options (couleur, corps, sac, chapeau), sauvegarde, panneau
│   │   ├── sons.js             Bruitages synthétisés (Web Audio) : animaux, portail, pêche
│   │   └── stats.js            Compteurs du parcours (distance, sauts, pêche, minerais, voyages dans le Nether)
│   ├── admin/                  Back-office : fetch en async/await + gabarits <template> de app/views/admin/gabarits/ (AJAX niveau 3)
│   │   ├── back-office.js      Onglets, durée de session, déconnexion
│   │   ├── api.js              Appels à /api/admin/… avec le jeton CSRF
│   │   ├── gabarits.js         Copie un <template> et le remplit avec le JSON (textContent : pas d'injection)
│   │   ├── tableau-de-bord.js  Tuiles, graphiques en barres, tableaux
│   │   ├── crud.js             Univers, scènes, points, anecdotes, liens : liste, filtre, recherche, formulaires
│   │   ├── avis.js             Modération des avis
│   │   ├── options.js, ui.js   Listes déroulantes ; annonces, fenêtres, formulaires, infobulles
│   │   └── connexion.js        Page de connexion
│   ├── hall/
│   │   ├── config.js           Liste des univers et redirections
│   │   ├── parcours.js         Parcours anonyme (RG01 à RG03, localStorage)
│   │   └── main.js             Moteur 3D : île, portails, pêche, personnage, caméra, ambiances
│   └── minecraft/
│       ├── config.js           API, page du hall, pages des autres univers, sons
│       ├── donnees.js          Charge data/minecraft.json
│       ├── animaux.js          Mouton, vache, cochon : modèles, promenade, collisions
│       └── main.js             Monde en voxels et Nether (deux dimensions), portails, objet caché, anecdotes
├── js/mario/                   Univers Mario (Charlotte), découpé par rôle
│   ├── config.js, data.js, main.js   Réglages, chargement de data/mario.json, boucle de jeu
│   ├── core/                   Rendu, commandes (clavier, souris, tactile, manette), sons, musique, API, sauvegarde
│   ├── world/                  Île, château, plage, eau, ciel, herbe, textures
│   ├── gameplay/               Voyageur, caméra, pièces, lunes, pouvoirs, ennemis, balises, points, objet-portail, objet caché
│   └── ui/                     Fenêtres, anecdotes, lunes, voyage, avis, carte, multivers.js (fonctions communes)
├── js/stranger-things/         Univers Stranger Things (Timéo)
│   ├── config.js, donnees.js   Réglages (API, pages, durée du Hawkins normal), chargement de data/stranger-things.json
│   ├── outils.js               Hasard, boîtes aux UV en mètres, fusion du décor, collisions, bascule vers le Monde à l'envers
│   ├── textures.js             Textures dessinées par le code (bardage, briques, asphalte, intérieurs, fenêtres, enseignes)
│   ├── monde.js                Île, relief, routes, bâtiments, intérieurs, arbres, décor de rue, carrière, laboratoire
│   ├── vehicules.js            Voitures des années 80 (qui roulent ou garées), car scolaire, vélos
│   ├── gens.js                 Habitants (un maillage articulé par personne), enfants à vélo, échos du Monde à l'envers
│   ├── creatures.js            Les Rôdeurs (créatures inventées), repoussés par la lampe torche
│   ├── ambiance.js             Ciel, éclairs, brouillard, spores, néons, écrans, post-traitement
│   ├── sons.js                 Bruitages synthétisés (tonnerre, Rôdeurs, gaufre, synthé)
│   └── main.js                 Joueur, caméra, gaufres, lampe, vélo, anecdotes, objet-portail, interface
├── js/backrooms/               Univers Backrooms (Thomas)
│   ├── config.js, donnees.js   Réglages (API, pages, noir : pas et coupure de courant), chargement de data/backrooms.json
│   ├── niveau.js               Plan du niveau 0 (grille de 42 × 42 cases de 3 m qui boucle sur elle-même), murs irréguliers, lumière précalculée
│   ├── textures.js             Textures dessinées par le code : papier peint, moquette, faux plafond, crasse, écritures, empreintes, plan, photo
│   ├── monde.js                Murs, sol, plafond, dalles lumineuses, décors (chaises à 5 pieds, voiture, escalier, porte, cassette, pistolet à portail…)
│   ├── sons.js                 Bourdonnement des néons, grésillements, interrupteur, pas au loin, souffle et parasites de l'entité (Web Audio, pas de musique)
│   ├── vhs.js                  Effet caméscope VHS et parasites quand l'entité approche (passe de post-traitement)
│   ├── clone.js                Le clone déformé qui marche dans les couloirs dès l'arrivée
│   ├── entite.js               L'entité qui te poursuit : modèle, peau dessinée par le code, chemin dans les couloirs, capture
│   └── main.js                 Joueur, caméra (3e personne ou caméscope), interrupteur, coupures, lampe torche, anecdotes, objet-portail, interface
├── js/totally-spies/           Univers Totally Spies (Adélie)
│   ├── config.js, donnees.js   Réglages (API, pages, vie en mission), chargement de data/totally-spies.json
│   ├── textures.js             Textures dessinées par le code : 16 motifs peints (herbe, sable, dallage, tuiles, bois, tissu, feuillage, écorce, marbre, mosaïque, pierre…), enseignes, affiches, badges, écrans du QG
│   ├── batisseur.js            Style de la série (aplats, ombres colorées selon l'heure, murs dégradés, vitres à reflets blancs, contours violets), fusion du décor, collisions (boîtes, cylindres, toits en pente, dômes)
│   ├── decor.js                Mobilier et décors : palmiers, arbres ronds, fenêtres arrondies, hublots, murs à vitrines, canapé rond, bar-aquarium, juke-box, portants, étagères…
│   ├── monde.js                Plage, campus Mali-U, centre commercial (9 boutiques), place du Soleil, café, cinéma, villas, pont, tour de la méchante, QG secret, balises, campagne autour de la ville
│   ├── pnj.js                  Personnages inventés (étudiants, commerçants, agents, passants, sbires) : modèle, poses (assis, allongé), chien Biscuit
│   ├── combat.js               Arts martiaux : coups, combos, garde et parade, sbires, bulles d'impact, paillettes
│   ├── vehicules.js            Voitures arrondies : décapotable rose et coupé jaune à conduire, voitures qui circulent
│   ├── gadgets.js              Les 5 gadgets : nom, description, icône, modèle 3D
│   ├── sons.js                 Bruitages synthétisés (coups, gadgets, tubes, moteur, vagues, voix des personnages)
│   └── main.js                 Joueur, caméra, combats, gadgets, passages secrets, ascenseurs, voiture, mission, dialogues, petits services, flèche guide, anecdotes, objet-portail, interface
├── js/rick-morty/              Univers Rick & Morty (Gérald)
│   ├── config.js, donnees.js   Réglages (API, pages), chargement de data/rick-morty.json
│   ├── textures.js             Textures dessinées par le code : 16 motifs peints (béton taché, bois, OSB, carton, métal brossé, tôle usée, roche en strates, écorce, tissu, asphalte fissuré, bardage, bardeaux, mousse, terre), tableau blanc, écrans, étiquettes, cadrans, badges, ciel étoilé
│   ├── batisseur.js            Même base que Totally Spies, réglée pour la série : aplats doux, ombres colorées, traits fins et sombres, fusion du décor, collisions
│   ├── monde.js                Garage et allée flottants, chats du vide, soucoupe (coque + cockpit, autoradio, écran de navigation), dimension 35-C (plateau, falaise, bosquet des Méga-Arbres, lanceur de portails au pied de la falaise), ciel, lumières, cartes
│   ├── prive.js                Le Point privé (clairière de nuit, ruisseau, cristaux, aurores, toilettes) : chargé au premier voyage seulement
│   ├── autoradio.js            Autoradio du cockpit : 13 crans, profil de statique propre au parcours, deux pistes audio mélangées
│   ├── sons.js                 Bruitages synthétisés (néons, vide, réacteur, portail, molettes, bottes, miaulements, vent)
│   └── main.js                 Joueur, caméra, cockpit à la première personne, voyage (35-C ou Point privé), mini-jeu de la batterie, autoradio, console Destinations, bottes et falaise, guide, anecdotes, objet-portail, interface
├── js/bundles/                 Versions tout-en-un générées (npm run bundles) : mario, stranger-things, backrooms, totally-spies,
│                               rick-morty .bundle.js, chargées quand un univers est ouvert par double-clic
├── data/
│   ├── minecraft.json          Anecdotes, points d'intérêt, liens, objets, sources
│   ├── mario.json              Anecdotes, lunes, pouvoirs, liens et objets de Mario
│   ├── stranger-things.json    Anecdotes, points d'intérêt, liens et objets de Stranger Things
│   ├── backrooms.json          Anecdotes, points d'intérêt, liens et objets des Backrooms
│   ├── totally-spies.json      Anecdotes, points d'intérêt, liens et objets de Totally Spies
│   └── rick-morty.json         Anecdotes, points d'intérêt, liens et objets de Rick & Morty
├── audio/rick-morty/           snake-jazz.mp3 (morceau de l'autoradio, voir « Droits ») et statique-radio.mp3 (boucle de statique de 4 s)
├── sql/                        Base MySQL / MariaDB (voir « Base de données »)
│   ├── multivers-escape.sql         Tout en un : structure + données de test (un seul import dans phpMyAdmin)
│   ├── 01-structure.sql             Les 13 tables, clés étrangères et contraintes (écrit à la main)
│   ├── 02-donnees-communes.sql      Univers, objets à collectionner, admin de test (généré)
│   ├── minecraft-donnees-test.sql   Scènes, points, anecdotes et liens de Minecraft (deux scènes : monde en blocs et Nether, généré)
│   ├── mario-donnees-test.sql       Idem pour Mario, avec les 14 lunes
│   ├── stranger-things-donnees-test.sql
│   ├── backrooms-donnees-test.sql
│   ├── totally-spies-donnees-test.sql
│   └── rick-morty-donnees-test.sql
└── README.md
```

## Lancer le site

Les scripts sont des modules JavaScript (`type="module"`). Le navigateur refuse de les charger si on ouvre `index.html` par double-clic (adresse `file://`), il faut donc passer par un serveur local :

- **VS Code** : extension *Live Server*, clic droit sur `index.html` → *Open with Live Server* ;
- **Python** : dans le dossier, `python -m http.server 8000`, puis ouvrir http://localhost:8000 ;
- **WAMP / MAMP / XAMPP** : copier le dossier dans `www` (ou `htdocs`).

Les pages des univers sont dans `univers/` : leurs liens vers `css/`, `js/`, `audio/` et le hall commencent donc par `../`, et le hall les ouvre avec `univers/<univers>.html` (`pages` de `js/hall/config.js`). Entre deux univers, les liens restent `mario.html`, `backrooms.html`… (même dossier).

Il faut une connexion Internet : Three.js et les polices sont chargés depuis un CDN. Mario, Stranger Things, Backrooms, Totally Spies et Rick & Morty ont en plus une version tout-en-un (`js/bundles/<univers>.bundle.js`) qui se charge toute seule quand la page est ouverte par double-clic.

### Regénérer les fichiers

Certains fichiers sont fabriqués à partir d'autres : on ne les modifie pas à la main. Il faut [Node.js](https://nodejs.org) (version 18 ou plus) ; une seule fois dans le dossier du site : `npm install` (installe esbuild et three dans `node_modules/`, ignoré par Git). Les commandes marchent pareil sur Mac, Windows et Linux, depuis la racine du site :

| Commande | Quand | Ce qu'elle refait |
|---|---|---|
| `npm run site` | après une modification de `data/*.json` | `js/commun/site.js` (outils/generer-site.mjs) |
| `npm run langue` | après une modification de `data/en/` ou d'un texte traduit | `js/commun/langue-en.js` (outils/generer-langue.mjs) |
| `npm run sql` | après une modification de `data/*.json` | le dossier `sql/` sauf `01-structure.sql` (outils/generer-sql.mjs) |
| `npm run bundles` | après une modification du code d'un univers ou de `js/commun/` | `js/bundles/*.bundle.js` (outils/build-univers.mjs) ; un seul : `node outils/build-univers.mjs mario` |
| `npm run donnees` | les trois premières d'un coup | |
| `npm run tout` | tout, avant un rendu | |

## Où modifier quoi

| Besoin | Fichier |
|---|---|
| Ajouter la page d'un univers terminé | `pages` dans `js/hall/config.js` et dans le `config.js` de chaque univers (Minecraft, Mario, Stranger Things, Backrooms, Totally Spies) |
| Rediriger les portails vers les pages PHP | `redirection` et `url` dans `js/hall/config.js` |
| Brancher l'API REST du cahier des charges | `api` dans `js/hall/config.js` et dans le `config.js` de chaque univers (ex. `'/api'`) |
| Modifier les anecdotes de Stranger Things | `data/stranger-things.json`, puis `npm run sql` pour la base |
| Durée du Hawkins normal après une gaufre | `normal` dans `js/stranger-things/config.js` |
| Modifier les anecdotes Minecraft | `data/minecraft.json`, puis `npm run sql` pour la base |
| Modifier les anecdotes des Backrooms | `data/backrooms.json`, puis `npm run sql` pour la base |
| Temps dans le noir avant les pas, coupure de courant (Backrooms) | `noir.pas` et `noir.cycle` dans `js/backrooms/config.js` |
| Vitesse, vue et ouïe de l'entité (Backrooms) | `ENTITE` en haut de `js/backrooms/entite.js` |
| Plan du niveau 0, zone sans lumière, murs | `creerNiveau()` et `ZONE_NOIRE` dans `js/backrooms/niveau.js` |
| Textures des Backrooms (papier peint, moquette, plafond) | `js/backrooms/textures.js` |
| Modifier les anecdotes de Totally Spies | `data/totally-spies.json`, puis `npm run sql` pour la base |
| Combos, dégâts et portée des coups (Totally Spies) | `COMBOS` et `BASE` en haut de `js/totally-spies/combat.js` |
| Gadgets : nom, description, temps de recharge | `GADGETS` dans `js/totally-spies/gadgets.js` |
| Dialogues des personnages, sbires de la mission | `PERSOS()` et la partie « mission » de `js/totally-spies/main.js` ; positions des sbires : `sbiresSol` et `sbiresToit` dans `js/totally-spies/monde.js` |
| Vie du joueur en mission | `mission.pv` dans `js/totally-spies/config.js` |
| Couleurs des ombres et des trois lumières (jour, coucher, nuit) | `AMB` dans `js/totally-spies/monde.js` ; ombrage : `serie()` dans `js/totally-spies/batisseur.js` ; motifs peints : `js/totally-spies/textures.js` |
| Ajouter un meuble ou un décor | `js/totally-spies/decor.js` ; positions des lieux, boutiques et balises : `js/totally-spies/monde.js` |
| Modifier les anecdotes de Rick & Morty | `data/rick-morty.json`, puis `npm run sql` pour la base |
| Lumières du garage (atelier, secours) et de 35-C | `AMB` dans `js/rick-morty/monde.js` ; motifs peints : `js/rick-morty/textures.js` |
| Emplacements de la soucoupe, durée du voyage | `LIEUX` dans `js/rick-morty/monde.js` ; `updateVol()` dans `js/rick-morty/main.js` |
| Les trois molettes de la batterie | `BRANCHES` dans `js/rick-morty/main.js` |
| Autoradio : fichiers audio, crans, seuil de 10 %, pourcentages | `radio` dans `js/rick-morty/config.js` ; `CRANS`, `SEUIL` et `creerProfil()` dans `js/rick-morty/autoradio.js` |
| Point privé : décor, emplacement de la soucoupe | `js/rick-morty/prive.js` ; `LIEUX.prive` dans `js/rick-morty/monde.js` |
| Changer l'apparence de l'interface | `css/hall.css`, `css/minecraft.css`, `css/mario.css`, `css/stranger-things.css`, `css/backrooms.css`, `css/totally-spies.css`, `css/rick-morty.css` |
| Utiliser vos propres fichiers audio pour les animaux | `sons` dans `js/minecraft/config.js` |
| Déplacer le portail du Nether | `NETHER` (monde en blocs) et `NPORT` (Nether) dans la partie « monde » de `js/minecraft/main.js` |
| Modifier le Nether (mer de lave, pont, forteresse, forêt carmin, vallée des âmes) | `generateNether()` dans `js/minecraft/main.js` ; les points du Nether ont `"scene": "nether"` dans `data/minecraft.json` |
| Changer les objets à collectionner ou leur cachette | `OBJETS` dans `js/commun/inventaire.js` |
| Déplacer la bouteille cachée dans Minecraft | `COLLECT` dans `js/minecraft/main.js` |
| Ajouter une couleur, un chapeau ou un sac | listes dans `js/commun/skins.js`, modèle dans `js/commun/perso.js` |
| Traduction anglaise d'un texte de l'interface | `data/en/interface.json` (« phrase française » : « English sentence », `{0}` `{1}` = parties variables), puis `npm run langue` et `npm run bundles` |
| Traduction anglaise d'une anecdote, d'une lune, d'un pouvoir | `data/en/anecdotes-*.json`, `data/en/lunes.json`, `data/en/pouvoirs.json` (rangés par identifiant), puis `npm run langue` |
| Ce qui compte dans la barre de progression et la page Progression | `elements()` dans `js/commun/extras.js` |
| Mentions légales (hébergeur et contact à la mise en ligne, œuvres, cookie) | `EDITION` et `SECTIONS` dans `js/commun/mentions.js`, traduction dans `data/en/interface.json`, puis `npm run langue` et `npm run bundles` |
| Couleurs du mode « Contraste élevé » | fin de `css/commun.css` (règles `body.contraste`) |
| Page Anecdotes des réglages, présentation des univers sur les panneaux du hall | `npm run site` après chaque modification de `data/*.json` ; panneaux : `makeSign()` et `presenter()` dans `js/hall/main.js` |
| Délai de réapparition des gaufres (Stranger Things) | `normal.retourGaufre` dans `js/stranger-things/config.js` (180 s) |
| Univers, scènes, points, anecdotes, liens et avis, sans toucher aux fichiers | l'espace admin (`admin/`) : les changements vont dans la base, que le jeu lit dès que l'API répond. `data/*.json` reste la version de secours du jeu sans serveur |

## Outils communs à toutes les pages

- **Bouton île** (à côté de l'œil, et dans les réglages) : retour à l'île principale après confirmation. Tout ce qui a été trouvé est gardé. Il reste affiché en vue épurée.
- **Barre de progression** (0 à 100 %) sous les compteurs : anecdotes, objet-portail, objets à collectionner et défis de l'univers (lunes, pouvoirs et balises de Mario, gadgets et passages de Totally Spies, gaufres et vélo de Stranger Things, Nether et minerais de Minecraft, batterie et dimension 35-C de Rick & Morty, pêche du hall). Dans le hall, la barre compte tout le multivers. En vue épurée, le cadre se réduit à la barre seule.
- **Réglages en cinq pages** : *Réglages*, *Progression* (tout ce qu'il y a à faire et à récolter, coché au fur et à mesure, et l'avancement de chaque univers), *Anecdotes* (toutes les anecdotes du site avec leurs sources, floutées tant qu'on n'a pas confirmé vouloir les voir), *Mentions légales* (aussi ouverte par le bouton *Mentions légales* de la première page) et *Connexion* (accès à l'espace admin, voir « Espace administrateur »).
- **Mentions légales** (`js/commun/mentions.js`) : éditeur, œuvres citées et leurs ayants droit, polices et bibliothèques, cookie de session (à quoi il sert, combien de temps il dure) et stockage local, données personnelles. Le seul cookie visiteur est strictement nécessaire (RG01), donc exempté de consentement : pas de bandeau. À la mise en ligne, remplir `EDITION.hebergeur` (et `EDITION.contact` si besoin).
- **Contraste élevé** (case dans les Réglages) : textes blancs sur fond noir opaque, boutons cernés de blanc, choix actif et focus en jaune, pour tous les panneaux, fenêtres et boutons. Le choix vaut pour tout le site (`contraste` dans `multivers-hall`) ; tant qu'il n'a pas été fait, le site suit le réglage du système (`prefers-contrast: more`).
- **Terminer le parcours** : bouton dans le HUD (colonne de droite) et dans les Réglages de chaque page, avec la confirmation « Êtes-vous sûr de terminer maintenant ? ».
- **Langue** : *Français* ou *English*, en tête des réglages (et en haut de l'écran d'accueil du hall). Le choix vaut pour tout le site. Les textes dessinés dans la 3D (panneaux, enseignes) et la carte PNG de fin restent en français ; les titres des sources restent en français et sont marqués `lang="fr"` pour les lecteurs d'écran.
- **Touches affichées** : l'encadré passe tout seul sur *Manette* dès qu'une manette est branchée ou utilisée, et revient sur *Clavier* dès qu'on joue au clavier ou à la souris.
- **Panneaux du hall** : devant chaque portail, un petit panneau « Présentation » ; s'en approcher (✕ / E) ou cliquer dessus présente l'univers (auteur, nombre d'anecdotes, avancement) avec un bouton pour y entrer.
- **Manette dans les fenêtres** : les curseurs (avant / après) se déplacent avec la croix ← →, le stick gauche ou L1 / R1 ; ✕ les envoie d'un coup au bout.
- **Parcours** : les pages enregistrent le parcours toutes les minutes, pour qu'il n'expire pas pendant une longue visite d'un univers (pouvoirs de Mario, gadgets de Totally Spies… sont gardés quand on revient).

## Commandes

Le bouton *Clavier / Manette* de l'encadré des touches change les touches affichées (il passe tout seul sur *Manette* quand une manette est utilisée). Manette PlayStation ou Xbox, partout (hall et univers) :

| Bouton | En jeu | Dans une fenêtre |
|---|---|---|
| Stick gauche / stick droit | Marcher / caméra | Stick gauche : choisir |
| ✕ (A) | Interagir ou sauter | Valider |
| ○ (B) | – | Fermer, retour |
| △ (Y) | Inventaire | Inventaire |
| Options (Menu) | Réglages | Réglages |
| Croix ↑ / ↓ | Zoomer / dézoomer | Choisir |
| Croix ← | Changer l'ambiance (jour, coucher de soleil, nuit) | Choisir |
| Croix → | Mon personnage (skins) | Choisir |
| R2 | Courir | – |
| R3 (clic du stick droit) | Vue épurée : seulement la carte et les compteurs (touche V, bouton œil) | – |
| Pavé tactile | Mario : voyage rapide (touche T) | – |
| Share | Mario : carnet des lunes (touche L ou clic sur le compteur de lunes) | – |
| □ · ○ ou L2 | Mario : turbo · pilonnage (commandes rappelées sur chaque pouvoir) | – |
| □ | Stranger Things : lampe torche (touche F) | – |
| L2 | Backrooms : caméscope VHS en vue subjective (touche C, bouton sous la carte) | – |
| □ | Backrooms : lampe torche, seulement dans le noir (touche F) | – |
| ○ | Stranger Things : descendre du vélo (touche E) | Fermer, retour |
| □ · ○ · R1 (maintenu) | Totally Spies : poing (J) · pied (K) · garde (L) | – |
| L1 · L2 | Totally Spies : utiliser le gadget (G) · gadget suivant (R) | – |
| ○ · ✕ | Totally Spies, en voiture : descendre (E) · klaxon (Espace) | – |
| ✕ · □ · R1 · ○ | Rick & Morty, dans la soucoupe : volant (Entrée) · batterie (E) · voyants (T) · descendre (X) | – |
| L1 · L2 | Rick & Morty, dans la soucoupe, avec beaucoup d'anecdotes : autoradio (R) · destinations (N) | – |

## Stranger Things : Hawkins, 1983

La ville est basculée dans le Monde à l'envers : ciel d'orage rouge, éclairs, spores, veines sombres sur les murs, habitants réduits à des échos bleus et Rôdeurs qui rôdent. Sept **gaufres** (diner, maison des bois, parc, collège, centre commercial, station-service, cabane) ramènent le **Hawkins normal** pendant une minute (cumulable jusqu'à 3 min, chrono en haut de l'écran) : voitures qui roulent, habitants à qui parler (E), fenêtres et néons allumés selon l'ambiance. Les gaufres reviennent au bout de 75 s.

- **Lampe torche** (F ou □) : son faisceau fait fuir les Rôdeurs ; un contact fait une *frayeur* (on est repoussé, compteur sur la carte de fin), jamais de défaite. Les bâtiments sont des refuges.
- **Vélos** (E ou ✕ pour monter, E ou ○ pour descendre) : devant le collège, la salle d'arcade, la maison des bois et le parc.
- **On entre** dans la salle d'arcade, le diner, la maison des bois et le hall du laboratoire (le toit disparaît, la caméra passe au-dessus).
- **Lieux** : rue principale (cinéma, bazar, arcade, diner, poste de police, radio-télévision), banlieue, collège et car scolaire, parc et kiosque, château d'eau, centre commercial, station-service, carrière, antenne radio, maison et cabane dans les bois, laboratoire national clôturé avec la faille.
- **Créatures, habitants, enseignes** : tous inventés pour la scène ; aucun personnage, logo, créature ni lieu de marque de la série n'est reproduit (hommage non officiel, mention dans les réglages).

Dans Mario, les pouvoirs ne sont valables que dans l'univers : on les perd en le quittant (objet-portail ou retour sur l'île). Les sources de chaque anecdote sont affichées dans sa fenêtre ; la mention des marques (hommage non officiel) est en bas des réglages de chaque univers.

## Backrooms : le niveau 0

Des pièces jaunes vides qui se répètent vraiment : le niveau fait 126 × 126 m et boucle sur lui-même dans les deux sens (on revient par l'autre bord, sans couture). Moquette humide, papier peint jauni, faux plafond, néons qui bourdonnent, aucune musique. Des murs poussent là où il ne faut pas : trop courts, décollés, décalés, qui ne touchent pas le plafond, ou qui flottent.

- **Textures réalistes** : chaque matière a sa couleur, son relief et sa rugosité, dessinés par le code. L'éclairage des dalles est précalculé au chargement (murs qui font de l'ombre, coins plus sombres, taches d'humidité), puis les dalles les plus proches éclairent vraiment.
- **Caméscope VHS** (touche C, L2, petit carré sous la carte) : vue subjective, bavure des couleurs, lignes, grain, « ● REC », compteur, date et heure. Le carré reste affiché en vue épurée. L'option « Réduire les animations » donne une image stable.
- **Interrupteur** (pièce d'arrivée) : tout s'éteint, le silence tombe. Au bout de 5 secondes, des pas au loin. En rallumant, des empreintes humides sortent d'un mur : c'est l'anecdote « objet ».
- **Coupure de courant toutes les minutes** (`noir.cycle` dans `js/backrooms/config.js`) : la lumière revient seule au bout d'une minute, ou à l'interrupteur. Le minuteur s'arrête pendant la lecture d'une fiche.
- **Lampe torche** (touche F, □ sur la manette, bouton sous le caméscope) : seulement dans le noir, elle s'éteint quand la lumière revient. Elle éclaire loin… et l'entité te voit de loin.
- **L'entité** (`js/backrooms/entite.js`, réglages dans `ENTITE`) : une créature inventée pour le projet (2,6 m, membres très fins et trop longs, côtes saillantes, peau noire et humide, mâchoire béante, deux points pâles dans les orbites). Elle rôde dès l'arrivée et revient vers le joueur. Elle te repère à la vue (17 m, 6,5 m dans le noir sans lampe) ou à l'ouïe (course 11 m, marche 4,5 m), se fige, te regarde, puis court par à-coups en suivant les couloirs : plus vite que la marche, moins vite que la course. Près d'elle, l'image se brouille (parasites VHS) et le son grésille ; les bords de l'écran rougissent pendant la poursuite. Si elle t'attrape, retour à la pièce de départ, au centre du niveau. Elle s'arrête quand une fenêtre est ouverte. L'option « Réduire les animations » enlève les saccades et les disparitions.
- **Lieux** : écritures « SORTIE ? », chaises à cinq pieds fondues dans la moquette, avant d'une berline américaine des années 70 dans le plafond, escalier sans fin (on redescend en arrivant en haut), porte qui donne sur un mur, plan d'évacuation sans sortie, photo jaunie, cassette VHS, néon qui clignote, zone sans lumière aux murs sales.
- **Clone** : dès l'arrivée, un double du joueur (même skin) apparaît hors du champ de vision et marche dans les couloirs, avec une partie du corps étirée et un bras, une jambe ou des yeux en trop. Vu de trop près ou fixé trop longtemps, il disparaît et revient ailleurs quelques secondes plus tard.
- **Objet-portail** : un pistolet à portail (Rick & Morty), dans la zone sans lumière, là dès le début (point vert sur la carte, au bord quand il est loin). **Objet à collectionner** : le poudrier de Totally Spies.

## Totally Spies : Beverly Hills et le QG secret

Une petite ville chic et ensoleillée de Californie, dans le style des décors de la série : couleurs vives, ombres violettes douces, murs peints un peu plus sombres en bas (comme à l'aérographe), arêtes arrondies, verrières turquoise à montants en losanges et reflets blancs, toits de tuiles canal avec faîtières, fenêtres arrondies à éventail, moulures, colonnes et balustrades, palmiers à vraies palmes, arbres et buissons feuillus, plantes tropicales, eau des piscines animée (reflets qui ondulent). Le ciel violet et rose du mode mission est gardé tout le temps (plus foncé la nuit). Trois lumières, comme les trois versions d'un même décor dans la série : **plein soleil**, **coucher de soleil** (tout devient rouge orangé) et **nuit** (bleu violet, fenêtres allumées) ; la mission passe la ville en rose et allume aussi les fenêtres. Les fenêtres allumées sont posées exactement sur les vitres (rectangulaires, arrondies ou hublots). Titres en **Baloo 2**, textes en **Fredoka** (Google Fonts, licence libre OFL).

- **Qualité graphique** : motifs en 512 px, ombres douces 4096, halo et anticrénelage ×4 en *Qualité* ; motifs en 256 px, ombres douces 2048, anticrénelage ×2 en *Équilibré* (la zone d'ombre suit le joueur, calée sur la grille des texels pour éviter les bords en dents de scie et le scintillement) ; motifs en 128 px, sans ombres ni halo, moins de passants et de voitures en *Performance*.
- **Lieux** (la ville fait environ 200 × 160 m) : plage et promenade (camion de glaces, tour des sauveteurs, volley, cabines), campus Mali-U (portique aux deux tours orange, lycée lilas au dôme bleu où l'on entre, résidence, piscine et plongeoir, radio), centre commercial « Galeries du Soleil » (atrium vitré, fontaine, 9 boutiques meublées : mode avec cabine d'essayage, chaussures, bijoux, jeux vidéo, maquillage, glacier, agence de voyages, photo, disquaire), place du Soleil (kiosque, camion de télévision, café Azur et cinéma Ciné Palace où l'on entre), villas (villa de verre avec salon au canapé rond enfoncé, bar-aquarium, fauteuil-œuf, juke-box et mezzanine ; villa rose au dôme et son jacuzzi en cœur ; maison aux fenêtres arrondies ; villa méditerranéenne), pont et île de la tour de la méchante.
- **Intérieurs** : le toit ou le plafond du bâtiment où l'on se trouve disparaît, la caméra se rapproche et le nom du lieu s'affiche.
- **Balises** : étoile jaune avec une colonne de lumière pour chaque anecdote (coche verte une fois lue ; la colonne s'efface de près pour ne pas barrer les façades et les écrans), balise rose « QG » avec une colonne rose pour chaque entrée secrète, flèche guide en haut de l'écran (anecdote la plus proche, puis entrée du QG et objet-portail), étoiles et losanges sur la carte, avec une légende.
- **QG secret de l'agence**, sous la ville : salle des tubes d'arrivée, centre de commandement (écrans géants, globe, terminal de mission, ascenseur vers les 4 sorties), labo des gadgets, porte « haute sécurité » et salle des pièces à conviction (objet-portail). 4 entrées : le **casier n° 7** du lycée, la **cabine photo** de Photo Minute, le **canapé rond** de la villa de verre et le **jacuzzi en cœur** de la villa rose.
- **Combats** : J (□) poing, K (○) pied, L (R1, maintenu) garde ; une garde levée juste avant le coup fait une parade. Combos : J J J *Triple éclair*, J J K *Talon tournoyant*, K K *Double fouetté*, J K *Uppercut paillettes*, K en l'air *Plongeon du talon*.
- **Gadgets** (au labo, G ou L1 pour utiliser, R ou L2 pour changer) : lunettes à rayons X, sèche-cheveux grappin (vers les anneaux roses d'accroche), bottes à réaction (super saut, double saut, vol), rouge à lèvres laser, parfum endormant.
- **Personnages** (tous inventés) : une vingtaine de personnes à qui parler (commerçants, étudiants, clients assis, vacanciers allongés, passants) et le chien Biscuit.
- **Activités** : cabine d'essayage (changer de look), glaces au camion et chez Glaces Coco, juke-box (mélodie inventée), plongeoir qui propulse très haut, piscines où l'on peut entrer, voitures qui circulent.
- **Vol** : avec le sac à dos *Fusée* (Mon personnage) ou les bottes à réaction, garder Espace (✕) enfoncé en l'air fait monter, jusqu'à 58 m ; les flammes sortent du sac (ou des bottes). On lâche pour redescendre.
- **Trois voitures à conduire** : la décapotable rose (parking du campus), le coupé sport jaune (abri à côté de la villa de verre) et la berline violette (devant la villa rose). E pour monter et descendre, Maj ou R2 turbo, Espace klaxon.
- **Petits services** : retrouver Biscuit, le chien de Mme Ortega ; apporter une glace à Jade ; récupérer les lunettes de Malik en haut de la tour des sauveteurs (compteur à côté des anecdotes).
- **Mission** (facultative, au terminal du QG ou avec l'agente Vega) : l'objectif s'affiche en haut, sous la flèche guide, puis s'efface tout seul ; il revient à chaque sbire K.O. ou cristal brisé. 8 sbires en ville, puis le pont s'ouvre, ascenseur vitré jusqu'au sommet de la tour, 3 sbires et 3 cristaux à briser. Vie : 5 cœurs ; à K.O., retour au QG.
- **Objet-portail** : dans la vitrine de la salle des pièces à conviction du QG. **Objet à collectionner** : la pièce d'or étoilée de Mario, tout en haut du dôme bleu du lycée (grappin ou bottes).
- **Droits** : hommage non officiel. Aucun logo, personnage, image, musique ni police de la série : décors, personnages, gadgets et méchante ont été créés par l'équipe (mention dans les réglages).

## Rick & Morty : le garage suspendu et la dimension 35-C

Deux lieux dans la même scène, reliés par la soucoupe (trois avec beaucoup d'anecdotes : le Point privé). Garage, cockpit, 35-C et Point privé comptent pour **une seule visite** (un seul `rick-morty` dans `parcours.visites`). L'état propre à l'univers est rangé dans le parcours (`parcours.rm` : lieu de la soucoupe, bottes, molettes, batterie, dernière position sûre, profil de l'autoradio, coordonnées du Point privé, destination choisie) avec l'identifiant du parcours : il est repris après un rechargement et remis à zéro pour un nouveau parcours. Anecdotes : **3** en « Peu d'anecdotes », **5** en « Beaucoup d'anecdotes » (+ autoradio et toilettes du Point privé).

- **Style** : aplats doux et ombres colorées (bleu-vert dans le garage, violettes sur 35-C), traits fins presque noirs, matières peintes par le code (béton taché d'huile, montants de bois, OSB, carton, tôle usée et rivetée, roche ocre en strates avec fissures, écorce violette, tissu de siège usé, asphalte fissuré…). Titres manuscrits **Kalam** (à défaut Ink Free, puis cursive), étiquettes techniques en **Space Mono**, interface commune en **Fredoka** (Google Fonts, licence OFL). Couleurs de la charte : #16242C, #B4F53B, #84D7EA, #F9D85A, #9165B5, portail #97CE4C.
- **Garage** : on arrive près de la porte de la maison (fermée), en 3e personne. Montants apparents, néons, établi encombré au milieu (écrans cathodiques, fioles de liquide vert, appareil démonté, étau), tableau blanc sur pieds derrière l'établi avec un schéma **inventé** de lignes temporelles qui se dédoublent, étagère et sa guirlande (simple décor), rangements, congélateur, tondeuse, grande porte ouverte sur le vide.
- **Le vide** : le garage, l'allée fissurée et un bout de maison forment un fragment qui flotte dans un vide étoilé ; des chats dérivent autour (anecdote « Les chats de Schrödinger » au bord de la pelouse). Murets invisibles au bord, et retour au dernier point sûr si l'on tombe quand même.
- **Soucoupe** (E pour monter) : vue assise à la première personne, verrière, volant, deux cadrans, jauge de batterie, voyants, vis et câbles ; on regarde autour en glissant. **Entrée** (✕) ou clic sur le volant : décollage, portail vert, arrivée de l'autre côté (≈ 5 s ; en fondu avec « Réduire les animations »), une seule activation pendant le trajet. **E** (□) : batterie. **T** (R1) : autotest des voyants. **X** (○) : descendre.
- **Mini-jeu « Rétablis le circuit »** : trois molettes à deux positions (Alimentation, Relais, Instruments), toutes ouvertes au départ ; tracé du circuit, état écrit en toutes lettres et compteur « x / 3 branches », dans n'importe quel ordre, sans limite de temps (touches 1, 2, 3 ou clic). À 3 : schéma *Micro-univers → Batterie → Instruments* et anecdote « Une batterie habitée », comptée une seule fois. Quitter avant la fin ramène au cockpit ; rouvrir après relit la fiche. Tout l'affichage se déduit des trois booléens (`parcours.rm.molettes`).
- **Autoradio** (beaucoup d'anecdotes ; **R** ou L1 dans la soucoupe, ou clic sur la radio sous le tableau de bord, à gauche) : curseur à 13 crans de 104,8 à 106,0 MHz (souris, clavier, toucher, manette : ← → un cran par appui). Le panneau affiche la fréquence, le pourcentage de statique et l'état du signal. Chaque parcours a son profil (fréquence optimale entre 105,2 et 105,6 MHz, pourcentages qui varient un peu autour, toujours un cran à 5 % ou moins), tiré de l'identifiant du parcours : il ne change ni à la fermeture ni au rechargement. On démarre sur une fréquence très brouillée. **« Découvrir l'anecdote »** n'apparaît que strictement sous 10 % (à 10 % : « Seuil atteint ») et disparaît si l'on quitte le bon cran avant d'ouvrir la fiche ; ensuite « Relire » reste disponible. Son : la musique et une boucle de statique, chargées à la première ouverture (seulement si les sons sont activés), mélangées selon le pourcentage avec de courts fondus, arrêtées à la fermeture. Sans fichier ou sans son, tout le reste fonctionne.
- **Point privé** (beaucoup d'anecdotes) : une fiche aimantée sur le tableau blanc donne les coordonnées 04-02-17 (E pour l'examiner). La console **Destinations** du cockpit (**N** ou L2, ou clic sur l'écran NAV) affiche le Point privé verrouillé, puis sélectionnable ; le volant lance le trajet. Le trajet habituel garage ↔ 35-C reste celui par défaut : la sélection ne vaut que pour le départ suivant. La clairière (chargée au premier voyage) : nuit, ruisseau, cristaux, aurores, sapins et montagnes, et des toilettes en plein air sur une dalle basse (anecdote « Les toilettes au bout de l'univers »). La soucoupe ramène au garage.
- **35-C** : la soucoupe se pose sur le plateau, près du bord de la falaise. Ciel jaune, nuages verts, planète à anneaux, roche ocre en strates, rochers à œil (les yeux suivent le voyageur), Méga-Arbres violets aux fruits roses en contrebas. Les **bottes** attendent sur un rocher plat : tant qu'on ne les a pas enfilées, la descente est impossible et le HUD l'indique (« Falaise · bottes requises »). Ensuite, le chemin balisé en vert se descend (et se remonte) en marchant sur la paroi. En bas, le **Méga-Fruit** (anecdote « Le pouvoir des Méga-Graines »). La soucoupe reste sur le plateau.
- **Objet-portail** : le lanceur de portails (modèle original de l'équipe), posé sur un rocher plat au pied de la falaise de 35-C, juste après la descente par la paroi (son repère n'apparaît qu'à portée), ouvre l'aiguillage commun (guidé : 1 univers ; exploration : jusqu'à 2), sans univers déjà visité, ni l'univers d'entrée, ni Rick & Morty ; poids du graphe local (RG05) : Stranger Things puis Backrooms en premier. Plus rien de disponible : retour au hall. Pas d'objet à collectionner caché ici (la fiole verte de Rick & Morty reste dans Stranger Things, l'inventaire garde 6 objets).
- **Réglages** : éclairage *Lampes de l'atelier* ou *Éclairage de secours* (rouge), *Sons d'ambiance* à part (néons, vide, vent), plus les réglages communs.
- **Droits** : hommage non officiel. Aucun logo, personnage, image ni police de la série : garage, soucoupe, lanceur de portails, dimension 35-C, Point privé, schémas et bruitages ont été créés par l'équipe (mention dans les réglages). **Seule exception : la musique de l'autoradio**, `audio/rick-morty/snake-jazz.mp3`, est le morceau officiel *Snake Jazz* (feat. Ryan Elder) fourni par l'équipe : ne le distribuer qu'avec l'autorisation requise. Sans ce fichier (le supprimer suffit, ou changer `radio.musique` dans `config.js`), l'autoradio reste jouable et la fiche renvoie vers l'écoute officielle. La statique (`statique-radio.mp3`) est un bruit radio synthétisé par l'équipe ; on peut la remplacer par un vrai enregistrement libre (par exemple un fichier CC0 de Freesound) au même chemin.

## Fin de parcours

Le bouton *Terminer le parcours* (colonne de droite ou Réglages) demande une confirmation, puis clôt le parcours (RG03 : statut `termine`, date de fin, profil) et affiche une carte PNG de 1080 × 1350 à télécharger : profil multivers (trait dominant calculé dans `profil()` de `js/commun/recap.js`), skin du joueur, univers dans l'ordre de visite, anecdotes, objets, durée, distance, sauts, pêche, réactions, notes et avis. *Recommencer un parcours* efface le parcours, les objets et les compteurs (les réglages et le skin sont gardés) et ramène au questionnaire de départ.

La fenêtre de fin et la carte affichent aussi la **progression finale en %** : le même calcul que la barre du hall (tout le multivers : anecdotes, objets-portails, objets à collectionner et défis de chaque univers ; 100 % = parcours « platine »), avec `toutLeMultivers()` de `js/commun/extras.js`.

Quand l'API PHP répond (voir « API du parcours ») : `POST /api/parcours/{id}/fin` clôt le parcours dans la base (statut `termine`, date de fin, profil, statistiques, progression) et `GET /api/stats/entrees` donne la phrase « x % des visiteurs sont entrés comme toi par … » en bas de la carte.

## Base de données

MySQL 8 ou MariaDB 10.5 et plus, InnoDB, utf8mb4. Les 13 tables du cahier des charges : `admin`, `univers`, `scene`, `point_interactif`, `anecdote`, `lien_univers`, `parcours`, `parcours_univers`, `decouverte`, `avis`, `objet`, `parcours_objet`, `lune`.

**Installer** : dans phpMyAdmin, sélectionner la base (sur un hébergement, elle existe déjà), puis importer `sql/multivers-escape.sql`. Ou, fichier par fichier : `01-structure.sql`, `02-donnees-communes.sql`, puis les six `<univers>-donnees-test.sql` dans n'importe quel ordre. Attention : `01-structure.sql` supprime puis recrée les tables.

**Admin de test** : identifiant `admin`, mot de passe `MultiversAdmin2026`, haché en bcrypt (`$2y$12$…`, vérifiable avec `password_verify`). À supprimer ou à changer avant la mise en ligne.

**Données** : reprises du jeu actuel par `npm run sql` (univers et couleurs de `js/hall/config.js`, objets de `js/commun/inventaire.js`, scènes, points, anecdotes, liens et lunes de `data/*.json`). Après une modification de `data/*.json`, relancer `npm run sql` : il réécrit tout le dossier `sql/` sauf `01-structure.sql`. Les remarques en tête de chaque fichier d'univers sont gardées. La catégorie et le trait de profil de chaque univers n'existent pas dans le jeu : ce sont des valeurs de départ, réglées dans `CATEGORIE` et `TRAIT` en haut de `outils/generer-sql.mjs`.

**Règles tenues par la base elle-même** :

| Règle | Comment |
|---|---|
| Un univers compte une seule fois par parcours (la première visite ; y revenir depuis l'île ne change pas l'ordre) | clé primaire (`parcours_id`, `univers_id`) de `parcours_univers` |
| RG05 : poids admin de 0 à 1 | contrainte `ck_lien_poids` ; un lien ne peut pas pointer vers son propre univers (`ck_lien_boucle`) |
| RG11, RG12 : statut de l'avis, 500 caractères | `ENUM` du statut, `VARCHAR(500)` ; un refus demande un motif (`ck_avis_refus`) |
| RG13 : une note par univers et par parcours, seulement si l'univers a été visité | clé unique (`parcours_id`, `univers_id`) et clé étrangère `fk_avis_visite` vers `parcours_univers` |
| RG15 : mot de passe haché | `ck_admin_bcrypt` refuse un mot de passe en clair |
| RG16 : pas de suppression d'un univers visé par des liens | `ON DELETE RESTRICT` sur `lien_univers` : le back-office supprime d'abord les liens inactifs et ceux qui partent de l'univers ; s'il reste un lien actif vers lui, MySQL refuse (erreur 1451) |

Supprimer un univers supprime son contenu (scènes, points, anecdotes, lunes, objets) ; supprimer un parcours supprime son historique (visites, découvertes, avis, objets). Pour garder les statistiques d'un univers, mieux vaut le désactiver (`actif = 0`, RG08).

Colonnes ajoutées à la liste du cahier des charges :
- `parcours.date_maj` : dernière activité, pour l'expiration après 30 min (RG03) ;
- `objet.code`, `point_interactif.code` et `anecdote.code` : identifiants utilisés par le jeu (`gaufre`, `p-ghast`, `mc-ghast`), comme `lune.code` ; le jeu reconnaît ainsi les anecdotes de la base et place leurs points dans sa scène 3D ;
- `anecdote.priorite` : ordre de choix quand on n'en garde que 3 ou 5 (RG10), comme dans le jeu ;
- `avis.admin_id` et `avis.date_moderation` : l'association « Admin modère les Avis » de l'UML.

## Back-end PHP

PHP 8.1 ou plus, orienté objet, en MVC, sans framework ni Composer : configuration, connexion à la base, routeur de l'API, un modèle par table, les routes du jeu (parcours, univers, anecdotes, avis, objets, statistiques) et celles du back-office (`/api/admin/…`).

```
api/
├── index.php            Point d'entrée unique de l'API : toutes les adresses /api/... arrivent ici
└── .htaccess            Réécriture d'URL : /api/etat → api/index.php (module Apache mod_rewrite)
app/                     Code du back-end, jamais lu directement par le navigateur (.htaccess : accès refusé)
├── bootstrap.php        Démarrage : chargement automatique des classes, configuration, erreurs
├── config/
│   ├── config.php                 Réglages par défaut, versionnés (base, sessions, sécurité)
│   ├── config.local.exemple.php   Modèle à copier en config.local.php
│   └── config.local.php           Vos mots de passe : ignoré par Git, à créer sur chaque machine
├── core/                Le socle, commun à tout le back-end
│   ├── Database.php     Connexion PDO en singleton, requêtes préparées, transactions
│   ├── Model.php        Classe mère des modèles : trouver, tous, compter, enregistrer, supprimer…
│   ├── Router.php       Associe méthode + chemin à l'action d'un contrôleur ; erreurs en JSON
│   ├── Request.php      La requête reçue (chemin, paramètres, corps JSON, cookies)
│   ├── Response.php     La réponse JSON (code HTTP, en-têtes)
│   ├── Config.php       Lecture de la configuration : Config::get('db.hote')
│   ├── HttpException.php    Erreur avec son code HTTP (404, 422…)
│   ├── DonneeInvalide.php   Valeur refusée par un modèle (renvoyée en 422 avec le nom du champ)
│   ├── Session.php      Session de l'admin (cookie multivers_admin, 1 h, jeton CSRF) ; jamais ouverte pour un visiteur
│   ├── Limiteur.php     Trop de tentatives de connexion : 5 échecs en 15 min → 429
│   └── Vue.php          Affiche un gabarit de views/ ; e() échappe le HTML
├── models/              Les modèles du MVC : une classe par table (13), propriétés, getters, setters, relations
├── controllers/         Les contrôleurs du MVC : Controller.php (classe mère), EtatController (route technique),
│   │                    ParcoursController (parcours, objets), UniversController (scène, anecdotes, avis),
│   │                    AnecdoteController (réactions), StatsController (statistiques), AvecParcours (cookie du visiteur)
│   └── admin/           Back-office : AdminController (session + CSRF exigés), ConnexionController, TableauDeBordController,
│                        CrudController (classe mère du CRUD) et ses filles Univers/Scenes/Points/AnecdotesAdminController,
│                        LiensAdminController, AvisAdminController (modération)
├── routes/api.php       La liste des routes de l'API
├── services/            MoteurAiguillage (univers suivant, RG05 à RG07), ProfilMultivers (carte de fin),
│                        TableauDeBord (statistiques A7) et ListesAdmin (listes du back-office avec leurs compteurs)
└── views/admin/         Les vues HTML du back-office : gabarit.php, connexion.php, back-office.php,
                         et gabarits/ (les <template> : tableau de bord, CRUD, avis)
tests/test-back-end.php     78 tests : singleton, modèles comparés à la vraie base, routeur
tests/test-api-parcours.php 45 tests des routes du parcours (cookie, RG02 à RG08, fin, expiration)
tests/test-api-univers.php  40 tests : anecdotes identiques au jeu (RG09, RG10), réactions, avis (RG11 à RG13), objets
tests/test-admin.php        69 vérifications du back-office : connexion, CSRF, tableau de bord, CRUD, RG16, modération
tests/api-parcours.http     Exemples de requêtes à lancer dans VS Code (extension REST Client)
```

**Le chemin d'une requête** : `GET /api/etat` → `api/.htaccess` → `api/index.php` → `Router` trouve la route dans `app/routes/api.php` → `EtatController::afficher()` → modèles ou `Database` → `Response` en JSON. C'est le MVC : le modèle parle à la base, le contrôleur décide, et la vue est le JSON pour l'API, les pages de `app/views/admin/` pour le back-office. Les contrôleurs ne contiennent pas de SQL : il est dans les modèles et les services.

**Installer en local** (WAMP, MAMP ou XAMPP) :
1. Mettre le dossier du site dans `www/` (ou `htdocs/`), importer `sql/multivers-escape.sql` dans phpMyAdmin.
2. Copier `app/config/config.local.exemple.php` en `app/config/config.local.php` et y mettre l'utilisateur et le mot de passe de MySQL.
3. Ouvrir `http://localhost/<dossier>/api/etat` : la réponse doit contenir `"base": "connectée"` et `"tables": 13`.
4. Lancer les tests : `php tests/test-back-end.php` (78 tests ; la base n'est pas modifiée).

Sans `mod_rewrite`, les adresses `/api/index.php/etat` ou `/api/index.php?route=/etat` marchent aussi. Si le jeu est ouvert avec Live Server (autre adresse que l'API), ajouter son adresse dans `api.origines` de `config.local.php`.

**Écrire un modèle** : `Univers::trouver(3)`, `Univers::trouverParSlug('mario')`, `Anecdote::tous(['point_id' => 7, 'actif' => true], 'id')`, `Avis::compter(['statut' => 'en_attente'])`, `(new Avis())->setParcoursId(12)->setUniversId(3)->setNote(5)->setStatut('en_attente')->enregistrer()`. Les setters vérifient les valeurs (note de 1 à 5, 500 caractères…) ; `remplir($corps, ['note', 'texte'])` ne prend que les champs autorisés. Le hash du mot de passe et le jeton de session ne sortent jamais en JSON. `$parcours->entrerDans($universId, $precedentId)` enregistre une visite : la première fixe l'univers d'entrée (RG02) ; revenir dans un univers déjà visité depuis l'île est permis mais ne compte pas, le parcours garde l'ordre des premières visites.

**Ajouter une route** : une ligne dans `app/routes/api.php`, par exemple `$router->get('/univers', [UniversController::class, 'actifs']);`, et la classe `app/controllers/UniversController.php` (qui hérite de `Controller`) avec la méthode `actifs(array $parametres)`.

**Sur l'hébergement** : `debug` à `false` (réglage par défaut) ; les erreurs détaillées vont dans le journal du serveur, jamais dans les réponses. Ne pas envoyer le dossier `.git` sur le serveur.

### L'arborescence du cahier des charges et le syllabus

Le Google Doc (choix techniques) prévoit : `index.php` (pages), `api/index.php` (API), `admin/index.php` (back-office), `app/` (core : Database, Router, Auth ; models ; services : MoteurAiguillage, ProfilMultivers ; controllers ; views), `public/` (le jeu), `sql/`, `tests/`, `docs/`.

| Dossier | Rôle | Ce qu'il apporte pour le syllabus |
|---|---|---|
| `app/core/Database.php` | connexion à la base en singleton | POO niveau 4 : « classes pour la connexion à la base de données + patron de conception singleton » |
| `app/models/` | une classe par table, avec attributs et méthodes | POO niveau 3 : toutes les classes du diagramme UML implémentées |
| `app/services/` | MoteurAiguillage, ProfilMultivers | les deux classes de l'UML qui ne sont pas des tables |
| `api/` + `app/controllers/` + `app/routes/` | API REST en JSON | API et AJAX : le jeu chargera ses données de façon asynchrone |
| `admin/` + `app/controllers/admin/` + `app/views/admin/` | back-office : CRUD, modération, tableau de bord, par l'API | administration des données niveau 3 (ajout, suppression, mise à jour et API) ; AJAX niveau 3 (plusieurs éléments en AJAX + templates HTML) |
| `sql/` | les 13 tables et les données de test | base de données niveau 3 |
| `tests/` | tests du back-end | « un ensemble de tests pour le recettage », à compléter par des tests fonctionnels |
| `docs/` (à venir) | `prompts.md` | « tous les prompts utilisés doivent être sauvegardés » |

Le syllabus demande aussi que le dossier SITE garde une organisation claire et contienne le dossier `.git`. Différence avec le Google Doc : le jeu est encore à la racine du projet, pas dans `public/`. Il n'a pas été déplacé pour ne pas casser les chemins du jeu ni les branches en cours. Avant le rendu, soit on le déplace dans `public/`, soit on corrige la ligne du Google Doc.

## API du parcours

Le parcours anonyme est enregistré dans la base dès que l'API répond. Il n'y a pas de compte : le visiteur est reconnu grâce au jeton du cookie `multivers_parcours` (RG01). Réponses en JSON ; erreurs au format `{ "erreur": { "code": 422, "message": "…", "champ": "mode" } }`.

| Route | Rôle | Réponse |
|---|---|---|
| `POST /api/parcours` | clic sur « Jouer » : `{ "mode": "guide" \| "exploration", "densite": "essentiel" \| "riche", "preferences": { … } }` | 201, `{ "parcours": { … } }`, cookie posé |
| `GET /api/parcours/{id}` | reprendre le parcours (F9) | 200, parcours, univers d'entrée, visites, objets |
| `PATCH /api/parcours/{id}` | changer `mode`, `densite`, `progression` ou `preferences` | 200 |
| `POST /api/parcours/{id}/univers` | entrer dans un univers : `{ "slug": "mario", "depuis": "minecraft" }` | 201 (compte), 200 (déjà visité : ne compte pas) |
| `GET /api/parcours/{id}/suivant` | objet-portail : `?depuis=slug` facultatif (sinon le dernier univers du parcours) | 200, `[ { slug, nom, couleur, objet, score, calcul, detail } ]` : 1 en mode guidé, 2 en exploration, `[]` si tout est visité |
| `POST /api/parcours/{id}/fin` | « Terminer le parcours » : `{ "progression": 35, "stats": { … } }` (facultatifs) | 200, carte de fin : profil, trait dominant, comparaison, visites ; cookie supprimé |
| `POST /api/parcours/{id}/objets` | objet ramassé : `{ "code": "gaufre" }` ; il doit être caché dans un univers visité (ou dans le lac du hall) | 201 (nouveau), 200 (déjà dans l'inventaire) |
| `GET /api/stats/entrees` | part des visiteurs par univers d'entrée (publique, anonyme) | 200, `{ "total": 12, "parUnivers": { "mario": 4, … }, "univers": [ { slug, nom, couleur, visiteurs, pourcentage } ] }` |

Routes des univers (le visiteur est reconnu par son cookie) :

| Route | Rôle | Réponse |
|---|---|---|
| `GET /api/univers` | portails actifs du hall | 200, `[ { slug, nom, description, categorie, couleur, ordre_portail } ]` |
| `GET /api/univers/{slug}/anecdotes` | anecdotes montrées au visiteur : son univers d'entrée (RG09) et sa densité (RG10), 3 ou 5 par ordre de priorité | 200, `{ univers, densite, univers_entree, anecdotes: [ … ] }` |
| `GET /api/univers/{slug}/scene` | la même chose, avec les scènes, les points et les lunes (Mario) | 200 |
| `POST /api/anecdotes/{id}/reaction` | `{ "reaction": "nul" \| "bien" \| "incroyable" }` (F6) ; `{id}` = code du jeu (`mc-ghast`) ou id de la base ; un nouveau clic remplace la réaction | 201 (première), 200 (remplacée), avec le total des réactions de tous les visiteurs |
| `GET /api/univers/{slug}/avis` | les 20 derniers avis validés (RG11) | 200, `[ { pseudo, note, texte, date } ]` |
| `POST /api/univers/{slug}/avis` | `{ "note": 4, "texte": "…", "pseudo": "…" }` (F7) : univers visité pendant le parcours, un seul avis par univers (RG13), 500 caractères (RG12) | 201, `{ "statut": "en_attente", "message": "Avis envoyé, visible après validation." }` ; 409 si déjà noté |

Sans parcours (pas de cookie), `/anecdotes` et `/scene` acceptent `?densite=essentiel|riche&entree=mario`. Les anecdotes sont renvoyées au format du jeu (`data/<univers>.json`) : le test compare les 84 cas (6 univers × 2 densités × 7 entrées) avec le filtre du jeu, champ par champ.

**Cookie (RG01)** : jeton de 64 caractères tiré au hasard (`random_bytes`), HttpOnly (illisible par le JavaScript), SameSite=Lax, Secure en HTTPS, limité au dossier `api/`. Il dure 30 minutes et repart à 30 minutes à chaque appel, comme l'expiration du parcours ; il est supprimé à la fin du parcours. Le jeton n'apparaît jamais dans les réponses JSON. Sans cookie : 401 ; cookie d'un autre parcours : 403 ; parcours inexistant : 404.

**Fin du parcours (RG03)** : par le bouton (`/fin`), ou après 30 minutes sans activité : le parcours passe alors en `expire` (date de fin = dernière activité) dès qu'on y touche, et `Parcours::expirerInactifs()` clôt d'un coup les parcours abandonnés à chaque nouveau parcours. Un parcours terminé ou expiré ne se modifie plus (409) ; sa carte de fin reste disponible. Un nouveau « Jouer » dans le même navigateur clôt l'ancien parcours.

**Univers suivant (RG04 à RG08)**, dans `app/services/MoteurAiguillage.php`. Le lien A → B part de l'univers A où le visiteur a trouvé l'objet-portail (comme dans le jeu) :

score(A → B) = poids_admin × 0,3 + taux_transition × 0,4 + note × 0,3

- `poids_admin` : réglé dans le back-office (0 à 1) ;
- `taux_transition` : passages de A vers B ÷ tous les départs de A (colonne `univers_precedent_id` de `parcours_univers`) ;
- `note` : moyenne des notes de B (avis non refusés) des visiteurs arrivés dans B depuis A, ramenée de 1-5 à 0-1 (0,5 sans avis) ;
- sous 20 passages A → B, seul le poids admin compte : au début, tout le monde a la même proposition.

Univers déjà visités exclus (RG04), univers et liens inactifs aussi (RG08). Mode guidé : le meilleur (RG06) ; exploration : les deux meilleurs (RG07). Exemple vérifié par les tests : après 45 parcours partis de Minecraft, 24 vers Rick & Morty notés 5/5 et 21 vers les Backrooms notés 1/5, Rick & Morty passe à 0,6783 et les Backrooms tombent de 0,9 à 0,4567.

**Côté jeu : le jeu branché sur l'API** (`js/commun/api.js`, `fetch` en async/await) :

| Moment du jeu | Appel | Si l'API ne répond pas |
|---|---|---|
| Clic sur « Jouer » (`js/hall/parcours.js`) | `POST /parcours` (cookie posé) | parcours local, tout le jeu reste local |
| Arrivée dans un univers (`js/commun/extras.js` et le client de l'univers) | `POST /parcours/{id}/univers` | envoi gardé, renvoyé plus tard |
| Chargement de la scène | `GET /univers/{slug}/scene` : anecdotes lues dans la base (les points 3D restent ceux du jeu) | anecdotes de `data/<univers>.json` |
| Réaction nul / bien / incroyable | `POST /anecdotes/{code}/reaction` | envoi gardé |
| Avis (« Avis envoyé, visible après validation. ») | `POST /univers/{slug}/avis` ; un refus (déjà noté, parcours expiré) affiche la raison donnée par l'API | envoi gardé, même message |
| Objet ramassé (`js/commun/inventaire.js`) | `POST /parcours/{id}/objets` | envoi gardé |
| Objet-portail | `GET /parcours/{id}/suivant?depuis=<univers>` | calcul local (poids admin) |
| « Terminer le parcours » (`js/commun/recap.js`) | `POST /parcours/{id}/fin`, puis `GET /stats/entrees` pour « x % des visiteurs sont entrés comme toi » | envoi gardé ; carte sans la phrase de comparaison |

Chaque appel abandonne au bout de 6 secondes. Après un appel sans réponse (ou une erreur 5xx), les suivants n'attendent plus pendant 30 secondes : le jeu bascule tout de suite sur ses données locales. Les envois gardés sont dans le navigateur (`multivers-api-attente`) et repartent dans l'ordre à chaque page, dès que l'API répond ; un envoi refusé par l'API est abandonné. Un univers n'utilise l'API que si le parcours a été créé par elle (`api: apiDuJeu()` dans son `config.js`). Sans serveur PHP (Live Server, double-clic), le jeu reste entièrement local, comme avant. L'adresse de l'API est trouvée à partir de `js/commun/api.js` (`../../api`), depuis `index.html` comme depuis `univers/` ; pour une API sur une autre adresse, remplir `API_FIXE` dans ce fichier.

**Tester le jeu branché** (WAMP, MAMP ou XAMPP, base importée, `config.local.php` réglé) :
1. Ouvrir le hall par le serveur (`http://localhost/<dossier>/`), « Jouer », entrer dans un univers : dans phpMyAdmin, une ligne dans `parcours` et une dans `parcours_univers`.
2. Désactiver une anecdote dans phpMyAdmin (`actif = 0`) et recharger l'univers : le compteur « Anecdotes 0/3 » change, preuve que les anecdotes viennent de la base.
3. Envoyer un avis : message « Avis envoyé, visible après validation. », ligne `en_attente` dans `avis`. Un deuxième avis sur le même univers : « Tu as déjà noté cet univers pendant ce parcours. »
4. « Terminer le parcours » : `parcours.statut` passe à `termine`, la carte affiche « x % des visiteurs sont entrés comme toi par … ».
5. Couper MySQL (WAMP : arrêter le service MySQL) en pleine partie : le jeu continue avec ses données locales, l'avis affiche le même message. Relancer MySQL, revenir au hall : les envois gardés arrivent dans la base.
6. Ouvrir le jeu avec Live Server (sans PHP) : tout marche comme avant, sans rien dans la base.

**Tester** :
- `php tests/test-api-parcours.php` (45 tests) et `php tests/test-api-univers.php` (40 tests) : la base n'est pas modifiée ;
- `tests/api-parcours.http` : les mêmes appels à la main dans VS Code (extension REST Client) ;
- en ligne de commande, avec un fichier de cookies (`-c` l'écrit, `-b` le renvoie) :

```
curl -i -c cookies.txt -X POST http://localhost/<dossier>/api/parcours -H "Content-Type: application/json" -d "{\"mode\":\"guide\",\"densite\":\"essentiel\"}"
curl -b cookies.txt -X POST http://localhost/<dossier>/api/parcours/1/univers -H "Content-Type: application/json" -d "{\"slug\":\"mario\"}"
curl -b cookies.txt http://localhost/<dossier>/api/parcours/1/suivant
curl -b cookies.txt -X POST http://localhost/<dossier>/api/parcours/1/fin -H "Content-Type: application/json" -d "{\"progression\":35}"
```

## Espace administrateur (back-office)

**Y aller** : `http://localhost/<dossier>/admin/`, ou depuis le jeu : *Réglages* → dernier onglet *Connexion* (hall et six univers). Après la connexion dans l'onglet, *Ouvrir l'espace admin* l'ouvre dans un nouvel onglet du navigateur : la partie en cours n'est pas quittée. Il faut le serveur PHP et la base : ouvert par double-clic, l'onglet explique qu'il faut MAMP, XAMPP ou WAMP. Le style est celui du hall (ciel, panneaux de verre, Fredoka, boutons blancs) ; le contraste élevé choisi dans le jeu vaut aussi ici.

Compte de test : `admin` / `MultiversAdmin2026`. **Avant la mise en ligne**, le changer : `php outils/mot-de-passe-admin.php admin "UnNouveauMotDePasse2027"` (au moins 12 caractères, une majuscule, un chiffre) ; la même commande avec une adresse e-mail en plus crée un autre compte.

| Onglet | Ce qu'on y fait |
|---|---|
| Tableau de bord (A7) | Parcours (en cours, terminés, expirés, taux de fin, durée et progression moyennes), univers d'entrée (RG02), notes (moyenne et répartition de 1 à 5), avis par statut, réactions, objets trouvés, modes et densités choisis, parcours des 14 derniers jours, tableau par univers, passages les plus suivis (matrice des flux), anecdotes préférées. Chaque graphique a sa version tableau. Que des chiffres anonymes (RG17). |
| Univers (A2) | Créer, modifier, supprimer. Décocher *Actif* retire un portail du hall et de l'aiguillage sans rien effacer (RG08). Suppression refusée tant qu'un lien actif mène à l'univers (RG16) ou s'il a déjà des visites. |
| Scènes, Points (A3) | Les lieux de chaque univers et leurs points cliquables (il faut un point pour accrocher une anecdote). Filtre par univers. |
| Anecdotes (A4) | Titre, contenu, type, densité (RG10), priorité, réservée à une entrée (RG09), données d'interaction en JSON (quiz…), active ou non ; avec les réactions des visiteurs. Ce qui est enregistré ici est ce que le jeu affiche (il lit la base). |
| Liens (A5) | Univers de départ → d'arrivée, objet-portail, poids admin de 0 à 1 (RG05), actif ; avec les passages réels. |
| Avis (A6) | En attente, validés, refusés : *Valider* (l'avis apparaît dans le jeu), *Refuser* (motif obligatoire, RG11), *Corriger* (retirer une donnée personnelle), *Supprimer*. La pastille de l'onglet compte les avis en attente. |

**AJAX niveau 3 (templates HTML)** : le HTML de tout ce qui se répète (ligne de tableau, carte d'avis, tuile, barre de graphique, formulaire) est écrit dans les vues PHP, dans des balises `<template>` (`app/views/admin/gabarits/`). Le JavaScript (`js/admin/`) charge le JSON de l'API avec `fetch` en async/await, copie le gabarit et le remplit : chaque élément marqué `data-champ="nom"` reçoit la valeur par `textContent`, donc un avis ou un pseudo ne peut jamais devenir du HTML. Pour changer l'apparence d'une ligne ou d'un formulaire, on touche le gabarit, pas le JavaScript. Les règles des champs (`required`, `maxlength`, `pattern`, `min`, `max`) sont celles des modèles PHP ; l'API revérifie de toute façon et sa réponse 422 s'affiche sous le bon champ. Le jeu, lui, n'a pas changé.

**Sécurité** :
- mot de passe haché en bcrypt (RG15), vérifié par `password_verify` ; même message que l'identifiant existe ou non ;
- 5 échecs en 15 minutes depuis la même adresse : 429 jusqu'à la fin du quart d'heure (`app/core/Limiteur.php`) ;
- session `multivers_admin` : HttpOnly, SameSite=Strict, Secure en HTTPS, nouvel identifiant à chaque connexion, fermée après 1 h sans activité (le compte à rebours est dans la barre) ; un simple visiteur ne reçoit jamais ce cookie ;
- jeton CSRF : chaque modification (POST, PATCH, DELETE) envoie l'en-tête `X-CSRF-Token`, sinon 403 ;
- `admin/index.php` interdit l'affichage dans une iframe et limite les scripts à ceux du site (Content-Security-Policy) ; `app/`, `sql/` et `outils/` sont fermés au navigateur.

**Routes** (toutes en JSON ; sans session : 401) :

| Route | Rôle |
|---|---|
| `POST /api/admin/connexion` | `{ "identifiant", "mot_de_passe" }` → admin et jeton CSRF ; 401, 429 |
| `POST /api/admin/deconnexion` · `GET /api/admin/moi` | fermer la session · admin connecté, jeton, secondes restantes |
| `GET /api/admin/stats` | tableau de bord |
| `GET`, `POST /api/admin/{univers\|scenes\|points\|anecdotes}` | liste (`?univers=slug` pour filtrer) · création (201) |
| `PATCH`, `DELETE /api/admin/{univers\|scenes\|points\|anecdotes}/{id}` | modification · suppression (204) |
| `GET`, `POST /api/admin/liens` · `PATCH`, `DELETE /api/admin/liens/{source}/{cible}` | liens entre univers, désignés par leurs slugs |
| `GET /api/admin/avis?statut=en_attente\|valide\|refuse\|tous&univers=slug` | avis et compteurs |
| `PATCH /api/admin/avis/{id}` · `DELETE /api/admin/avis/{id}` | `{ "statut": "valide" }`, `{ "statut": "refuse", "motif_refus": "…" }`, `{ "texte", "pseudo" }` · suppression |

**Tester** : `php tests/test-admin.php` (69 vérifications, la base n'est pas modifiée).

## Version mobile (téléphone et tablette)

Un seul site pour l'ordinateur et le téléphone (responsive) : sur ordinateur, rien ne change. Tout ce qui suit ne s'active que sur un écran tactile (`body.touch`) ; le code est dans `js/commun/tactile.js` (installé par `installerExtras`, donc dans les 7 pages) et `css/mobile.css` (chargée en dernier).

- **Commandes** : joystick en bas à gauche pour marcher (à fond, on court dans le hall), glisser un autre doigt n'importe où ailleurs pour tourner la caméra (les deux en même temps), boutons d'action en bas à droite : *Sauter* tout au coin, *Agir* à côté, puis ceux de l'univers (Turbo et Pilon de Mario, Lampe de Stranger Things, Poing, Pied, Gadget et Garde de Totally Spies). Les boutons réagissent dès que le doigt les touche : on peut sauter ou agir en gardant l'autre pouce sur le joystick. La lampe et le caméscope des Backrooms, les gadgets de Totally Spies et le tableau de bord de la soucoupe (où le joystick s'efface) se touchent directement à l'écran. Toucher un panneau « Présentation » du hall présente l’univers, comme au clic.
- **Aucun bouton n'en recouvre un autre** : sur un téléphone (moins de 560 points de haut en paysage), le nom de l'univers reste seul en haut à gauche ; en haut à droite, la progression, la carte et quatre boutons ronds (vue épurée, île, personnage et **Menu** ☰) ; *Noter l'univers*, *Inventaire*, *Réglages*, *Voyage* et *Terminer le parcours* sont rangés dans le Menu. Pendant qu'une fenêtre est ouverte, le joystick et les boutons d'action s'effacent.
- **Messages** : « E ou Entrée : lire l'anecdote » devient « Agir : lire l'anecdote », « Touche I pour l'inventaire » devient « Inventaire dans le Menu ☰ », « Touche C : le caméscope » devient « Bouton VHS : le caméscope » (en français et en anglais) ; l'encadré des touches du clavier est caché. La taille des textes ne bouge pas quand on tourne l'iPhone (Safari les grossit sinon en paysage).
- **Mode paysage** : en portrait, un écran « Tourne ton téléphone » s'affiche dès qu'on joue (univers, ou hall après *Jouer*) et le jeu se met en pause derrière ; il disparaît quand on tourne le téléphone. *Continuer en portrait* reste possible pour la visite (accessibilité : on ne force jamais une orientation) ; sur Android, *Plein écran en paysage* bloque la rotation. L'écran d'accueil du hall et les menus marchent dans les deux sens. Les tablettes ne sont pas concernées.
- **Graphismes** : la qualité *Équilibré* (par défaut) calcule déjà l'image à 1 pixel par point, soit 9 fois moins de pixels que l'écran d'un iPhone ; *Performance* dans les réglages si un téléphone ancien rame.
- **Tester sans téléphone** : dans Chrome, F12 → icône téléphone (*Toggle device toolbar*), choisir un iPhone ou un Pixel, tourner l'écran avec l'icône de rotation, puis recharger la page (le tactile est détecté au chargement). Sur un vrai téléphone : même réseau Wi-Fi que l'ordinateur, puis `http://<adresse IP de l'ordinateur>/<dossier>/` (MAMP : `http://<IP>:8888/<dossier>/`).

Vérifié sur iPhone 13 et iPhone SE simulés, Pixel 7 et iPad, en portrait et en paysage : aucun bouton ne se chevauche, tout tient dans l'écran, le joystick fait avancer dans les 7 pages, le jeu est bien en pause derrière « Tourne ton téléphone ».

## Mise en ligne

1. **PHP 8.1 ou plus** (panneau de l'hébergeur ; chez alwaysdata : *Environnement* → *PHP*). Avec une version plus ancienne, `api/` et `admin/` affichent un message qui le dit.
2. **Envoyer tous les fichiers** (FTP ou Git), sauf `node_modules/`. Sur le serveur, créer `app/config/config.local.php` à partir de `config.local.exemple.php` avec les codes de la base donnés par l'hébergeur (ce fichier n'est jamais sur GitHub).
3. **Créer la base** et y importer `sql/multivers-escape.sql` (phpMyAdmin, en utf8mb4).
4. **Vérifier l'API** : ouvrir `https://<site>/api/etat`. Réponse attendue : `{"statut":"ok","base":"connectée","tables":13}`.
5. **Ouvrir l'espace admin** : `https://<site>/admin/`, ou *Réglages* → *Connexion* dans le jeu.
6. **Changer le mot de passe admin** : avec un accès SSH, `php outils/mot-de-passe-admin.php admin "NouveauMotDePasse2027"`. Sans SSH : sur l'ordinateur, `php -r "echo password_hash('NouveauMotDePasse2027', PASSWORD_BCRYPT, ['cost' => 12]);"`, puis dans phpMyAdmin : `UPDATE admin SET mot_de_passe_hash = '<le résultat>' WHERE identifiant = 'admin';`.

| Ce qu'on voit | Cause | Que faire |
|---|---|---|
| `/api/etat` : page « Not Found » de l'hébergeur | l'hébergeur ignore `api/.htaccess` (pas de réécriture d'adresses) | rien : le jeu et l'admin passent tout seuls par `api/index.php/…` (vérifier `https://<site>/api/index.php/etat`). Mais `app/`, `sql/` et `outils/` ne sont alors pas protégés : supprimer `sql/` et `outils/` du serveur (inutiles en ligne) |
| `/api/etat` : `"base":"injoignable"` (503) ; admin : « La base de données ne répond pas » | réglages de `config.local.php` | hôte, port, nom de la base, utilisateur et mot de passe donnés par l'hébergeur |
| page blanche ou erreur 500 | version de PHP, ou fichier manquant | version de PHP ; journal d'erreurs de l'hébergeur |
| admin : « Le serveur a renvoyé une page au lieu des données » | protection anti-robots de l'hébergeur (hébergeurs gratuits) | la désactiver dans le panneau de l’hébergeur si c’est possible, sinon choisir un hébergeur sans cette protection |
| accents cassés (« Ã© ») | l'hébergeur annonce un autre encodage que UTF-8 | ajouter un fichier `.htaccess` à la racine du site avec la ligne `AddDefaultCharset UTF-8` |

Testé comme chez un hébergeur : site à la racine d'un domaine, et serveur qui ignore les `.htaccess` (l'espace admin passe entièrement par `api/index.php/…`).

## Sur Mac (MAMP)

Le code est le même sur Mac et sur Windows : PHP, MySQL, JavaScript et les commandes `npm run …` ne changent pas. Ce qui change, c'est l'installation :

1. **MAMP** (gratuit) : mettre le dossier du site dans `/Applications/MAMP/htdocs/`, lancer MAMP puis *Start*. Le site est sur `http://localhost:8888/<dossier>/` (Apache écoute sur le port 8888, pas 80), phpMyAdmin dans *WebStart* → *Tools*.
2. **MySQL de MAMP** : port **8889**, utilisateur `root`, mot de passe `root`. Dans `app/config/config.local.php` : `'hote' => '127.0.0.1'`, `'port' => 8889`, `'utilisateur' => 'root'`, `'mot_de_passe' => 'root'`. Avec `localhost`, PHP passe par le fichier socket de MySQL et ne regarde pas le port : écrire `127.0.0.1` évite ce piège (autre solution : `'socket' => '/Applications/MAMP/tmp/mysql/mysql.sock'`).
3. **Majuscules dans les noms de fichiers** : le disque du Mac les ignore (`Mario.html` et `mario.html`, c'est pareil), un hébergement Linux non. Un lien écrit avec la mauvaise casse marche sur le Mac et casse une fois en ligne : garder tous les noms de fichiers et de dossiers en minuscules, comme maintenant.
4. **Terminal** (zsh) : `php` n'est pas toujours installé. Prendre celui de MAMP (`/Applications/MAMP/bin/php/php8.x.x/bin/php tests/test-admin.php`) ou l'installer avec Homebrew (`brew install php`). Pour les essais avec `curl`, mettre le JSON entre apostrophes : `-d '{"slug":"mario"}'` (les `\"` sont pour Windows).
5. **Node.js** pour `npm run …` : l'installeur de nodejs.org, ou `brew install node`.
6. **Fichiers cachés** : macOS crée des `.DS_Store` dans chaque dossier ouvert dans le Finder ; ils sont ignorés par Git (`.gitignore`). `.gitattributes` garde les mêmes fins de ligne sur Mac et Windows, pour que Git ne voie pas tous les fichiers comme modifiés quand on travaille à plusieurs.
7. **Safari** : les tests automatiques ont été faits dans Chrome ; ouvrir aussi le jeu et le back-office dans Safari avant la soutenance. Les deux cookies (`multivers_parcours`, `multivers_admin`) sont posés par le site lui-même, pas par un autre site : la protection anti-pistage de Safari ne les vise pas.

## Brancher un nouvel univers

Mario, Stranger Things, Backrooms, Totally Spies et Rick & Morty ont été reliés ainsi :

1. Copier la page dans `univers/` (`univers/backrooms.html`, liens en `../css/`, `../js/`, `../index.html`), son CSS dans `css/` et son dossier `js/backrooms/`.
2. Ajouter `backrooms: 'univers/backrooms.html'` dans `pages` de `js/hall/config.js`, et `backrooms: 'backrooms.html'` dans `pages` du `config.js` des autres univers : portails et objets-portails y mènent alors directement. Dans le `config.js` du nouvel univers : `hall: '../index.html'` et `api: apiDuJeu()`.
3. Lire et écrire les mêmes clés du navigateur : `multivers-hall` (réglages communs : `quality` = `qualite` / `equilibre` / `performance`, `sons`, `amb`, `controle`, `touches`) et `multivers-parcours` (parcours RG01 à RG03). Quand le parcours précédent est `termine`, appeler `nouveauParcours()` de `js/commun/stats.js`.
4. Pour les fonctions communes, s'inspirer de `js/mario/ui/multivers.js` : inventaire et objet caché (`js/commun/inventaire.js`), personnage et skins (`perso.js`, `skins.js`, `apercu.js`), manette (`manette.js`), fin de parcours (`recap.js`), compteurs (`stats.js`).
5. L'objet caché de l'univers est indiqué dans `OBJETS` de `js/commun/inventaire.js` (ex. le poudrier de Totally Spies est caché dans les Backrooms).

## Skins

Le bouton avec la tête du personnage (ou → sur la manette) ouvre *Mon personnage* : couleur, corps, sac à dos et chapeau. Le choix est gardé dans le `localStorage` (clé `multivers-skin`) et suit le joueur dans tous les univers.

## Objets à collectionner

Chaque univers a perdu un objet dans un autre univers (le multivers se mélange). L'inventaire (bouton *Inventaire* ou touche **I**) est commun à toutes les pages : il est enregistré dans le `localStorage` du navigateur (clé `multivers-inventaire`).

| Objet | Vient de | Caché dans |
|---|---|---|
| Poisson en blocs | Minecraft | Hall (à pêcher : canne dans le tonneau au bord du lac) |
| Bouteille d'eau d'amande | Backrooms | Minecraft (derrière la cabane) |
| Poudrier-gadget | Totally Spies | Backrooms |
| Pièce d'or étoilée | Mario | Totally Spies |
| Gaufre surgelée | Stranger Things | Mario (derrière le phare de la plage) |
| Fiole de liquide vert | Rick & Morty | Stranger Things |

Pour cacher l'objet dans son univers, chaque page importe `js/commun/inventaire.js` et appelle `ajouterObjet('identifiant')` quand le joueur le ramasse, puis `rendreInventaire(élément)` pour afficher le panneau (voir `ouvrirInventaire()` dans `js/minecraft/main.js`, le CSS des classes `inv-…` est dans `css/minecraft.css`).

## Le Nether (Minecraft)

Le portail d'obsidienne du monde en blocs est ouvert : rester environ 2 secondes dedans fait passer dans le Nether, une deuxième dimension de même taille (64 × 64 blocs) organisée autrement. C'est une caverne fermée de netherrack : le portail de retour est au même endroit, une mer de lave occupe le centre et le pont d'une forteresse la traverse. L'objet-portail est sous l'abri de la forteresse, au bout du pont. L'anecdote sur le cri des ghasts est sur un panneau, à l'entrée du pont. Une forêt carmin et une vallée de sable des âmes complètent la caverne. On rentre par le même portail. Dans la base, le Nether est une deuxième `scene` de l'univers Minecraft.

## Qualité graphique

Trois modes dans les réglages, communs au hall et aux univers : **Qualité** (tout activé : ombres, halo lumineux, haute résolution), **Équilibré** (sans ombres ni halo, moins d'herbe et de nuages) et **Performance** (textures réduites de moitié, résolution plus basse, sans anticrénelage : pour les petits PC). Au lancement du jeu (nouvel onglet ou nouvelle visite), la qualité repart sur **Équilibré** ; ensuite, le choix du joueur est gardé d'une page à l'autre. Passer en Performance ou en sortir recharge la page en gardant la position du joueur.

Dans Stranger Things, la ville est découpée en carrés de 48 m : seuls les carrés dans le champ de la caméra et dans la distance d'affichage (260 m en Qualité, 180 m en Équilibré, 120 m en Performance, cachée par le brouillard) sont dessinés. Les arbres passent en version simplifiée au loin, les passants lointains ne sont plus animés, les lampadaires éclairent le sol par des halos peints au lieu de vraies lumières, et les ombres sont recalculées toutes les 2 ou 3 images. Si l'image met trop de temps à sortir, la résolution baisse un peu toute seule, puis remonte quand ça va mieux (`cull()` et `resolutionDynamique()` dans `js/stranger-things/main.js`).

## Technologies

HTML5, CSS3, JavaScript (modules ES), Three.js 0.170 (WebGL), JSON, SQL (MySQL). Les shaders GLSL sont écrits dans les fichiers JS (pratique standard avec Three.js). Toutes les textures et tous les sons sont générés par le code : aucune image ni fichier audio externe.

## Sources des anecdotes Minecraft

- **Le cri des ghasts** : [Minecraft Wiki : Daniel Rosenfeld (C418)](https://minecraft.wiki/w/C418) · [PC Gamer : comment le compositeur de Minecraft a enregistré ses bruitages](https://pcgamer.com/minecraft-sound-effects-c418-twenty-thousand-hertz)
- **Le diamant se cache tout en bas** : [Minecraft Maps : meilleure couche pour le diamant (données de génération)](https://www.minecraftmaps.com/tools/ore-distribution/diamond) · [Game8 : répartition des minerais avant et après la 1.18](https://game8.co/games/Minecraft/archives/377343) · [Mojang : notes de version de Caves & Cliffs partie II (30 novembre 2021)](https://feedback.minecraft.net/hc/en-us/articles/4414284658701)
- **Le bloc musical commence en fa dièse** : [Minecraft Wiki : bloc musical (Note Block)](https://minecraft.wiki/w/Note_Block)
- **Le monde a grandi de 128 blocs** : [Microsoft Learn : changement de hauteur du monde dans Caves & Cliffs partie II](https://learn.microsoft.com/en-us/minecraft/creator/documents/worldheightchange) · [Mojang : notes de version de Caves & Cliffs partie II (30 novembre 2021)](https://feedback.minecraft.net/hc/en-us/articles/4414284658701) · [Minecraft.net : Caves & Cliffs partie II, les nouveautés](https://www.minecraft.net/en-us/article/caves---cliffs-part-ii-the-features)
- **Le poème de fin offert à tous** : [Wikipédia (en) : End Poem](https://en.wikipedia.org/wiki/End_Poem) · [Wikisource : End Poem, version mise dans le domaine public (2022)](https://en.wikisource.org/wiki/End_Poem)
- **Le jour où Mario a débarqué** : [Nintendo Everything : annonce du Super Mario Mash-Up Pack](https://nintendoeverything.com/minecraft-wii-u-edition-super-mario-mash-up-pack-revealed-retail-version-out-june-17/) · [Nintendo UK : le Super Mario Mash-Up Pack pour Minecraft: Wii U Edition (09/05/2016)](https://www.nintendo.co.uk/en-gb/News/2016/May/Two-beloved-video-game-franchises-collide-in-the-Super-Mario-Mash-Up-Pack-for-Minecraft-Wii-U-Edition-1106071.html) · [Super Mario Wiki : Minecraft](https://www.mariowiki.com/minecraft)
- **Les Far Lands, le vrai bout du monde** : [Minecraft Wiki : Far Lands (Java Edition)](https://minecraft.wiki/w/Far_Lands_(Java_Edition)) · [PC Gamer : 14 ans de marche pour atteindre les Far Lands](https://www.pcgamer.com/games/survival-crafting/it-took-14-years-for-a-streamer-to-walk-to-the-far-lands-in-minecraft-but-his-long-journey-is-finally-over) · [Guinness World Records : plus long voyage dans Minecraft](https://guinnessworldrecords.com/world-records/115885-longest-journey-in-minecraft)
- **Hawkins en blocs** : [Engadget : Stranger Things débarque dans Minecraft (27/10/2017)](https://www.engadget.com/2017/10/27/stranger-things-invades-minecraft-skin-packs/) · [Neowin : le pack de skins Stranger Things est disponible](https://www.neowin.net/news/stranger-things-skin-pack-now-available-for-minecraft/)
- **Retrouver un monde parmi des milliards** : [PC Gamer : le monde de pack.png a été retrouvé](https://www.pcgamer.com/the-iconic-minecraft-world-of-the-packpng-image-has-been-found) · [Wikipédia (en) : Minecraft@Home](https://en.wikipedia.org/wiki/Minecraft@Home)
- **Minceraft, le code secret de Notch** : [Guinness World Records : écran titre de Minecraft le plus rare](https://guinnessworldrecords.com/world-records/384818-rarest-minecraft-title-screen) · [Twinfinite : faits méconnus sur Minecraft (Minceraft)](https://twinfinite.net/features/facts-you-didnt-know-about-minecraft/)

## Sources des anecdotes Backrooms

- **Une légende née sur un forum** : [Wikipédia (en) : The Backrooms](https://en.wikipedia.org/wiki/The_Backrooms) · [Vice : comment une photo de bureau est devenue un croque-mitaine d’Internet](https://www.vice.com/en/article/is-the-backrooms-real)
- **Une fausse cassette, un vrai phénomène** : [Wikipédia (en) : The Backrooms](https://en.wikipedia.org/wiki/The_Backrooms) · [Rotten Tomatoes : tout ce qu’on sait sur le film Backrooms](https://editorial.rottentomatoes.com/article/everything-we-know-about-backrooms/)
- **Le bourdonnement des néons** : [Make: pourquoi les néons bourdonnent-ils ?](https://makezine.com/article/maker-news/ask-make-why-do-flourescent-lights/) · [Wikipédia (en) : lampes fluorescentes et santé](https://en.wikipedia.org/wiki/Fluorescent_lamps_and_health)
- **La vraie pièce jaune** : [Wikipédia (en) : The Backrooms](https://en.wikipedia.org/wiki/The_Backrooms) · [Boing Boing : la photo d’origine identifiée à Oshkosh](https://boingboing.net/2024/05/30/original-backrooms-photo-of-yellowing-office-dungeon-finally-identified-as-oshkosh-hobbytown.html) · [PBS Wisconsin](https://pbswisconsin.org/article/how-a-furniture-store-in-oshkosh-became-a-portal-to-another-dimension/)
- **Trois fois la Terre** : [Wikipédia (en) : The Backrooms](https://en.wikipedia.org/wiki/The_Backrooms)
- **Le noclip officiel de Minecraft** : [Minecraft Wiki : la mise à jour 1.8](https://minecraft.miraheze.org/wiki/1.8_The_Bountiful_Update) · [PC Gamer : le mode Spectateur (snapshot 14w05a)](https://www.pcgamer.com/uk/minecraft-introduces-spectator-mode-in-latest-snapshot-has-sold-over-14-million-copies)
- **L’escalier sans fin** : [Super Mario Wiki : l’escalier sans fin](https://www.mariowiki.com/Endless_stairs) · [Super Mario Wiki : « The Endless Stairs »](https://mariowiki.com/The_Endless_Stairs)
- **Traverser les murs, version 1993** : [Doom Wiki : les codes de triche](https://doomwiki.org/wiki/IDKFA) · [Giant Bomb : le noclip](https://giantbomb.com/no-clip/3015-157/)
- **Produit par l’équipe de Stranger Things** : [The A.V. Club](https://www.avclub.com/a24-backrooms-movie-green-lit) · [Wikipédia (en) : 21 Laps Entertainment](https://en.wikipedia.org/wiki/21_Laps_Entertainment) · [TMJ4 : plus de 200 millions de dollars](https://www.tmj4.com/original-photo-behind-backrooms-horror-film-was-taken-in-oshkosh)
- **Un mot né en France** : [Wikipédia (en) : la liminalité](https://en.wikipedia.org/wiki/Liminality) · [Wikipédia (en) : Totally Spies!](https://en.wikipedia.org/wiki/Totally_Spies!)

## Sources des anecdotes Totally Spies

- **Une série née de la pop des années 2000** : [Wikipédia (en) : liste des personnages (entretien de David Michel avec WorldScreen)](https://en.wikipedia.org/wiki/List_of_Totally_Spies!_characters) · [Wikipédia (en) : Totally Spies!](https://en.wikipedia.org/wiki/Totally_Spies!)
- **Deux rôles pour une seule voix** : [TVmaze : distribution de Totally Spies!](https://www.tvmaze.com/shows/6459/totally-spies/cast) · [The Movie Database : Totally Spies! (2001)](https://www.themoviedb.org/tv/2808)
- **Le film qui raconte le début** : [Wikipédia (en) : Totally Spies! The Movie](https://en.wikipedia.org/wiki/Totally_Spies!_The_Movie) · [Unifrance : Totally Spies! Le film](https://www.unifrance.org/film/29727/totally-spies) · [Box Office Mojo : Totally Spies! The Movie](https://www.boxofficemojo.com/releasegroup/gr2452181509)
- **Onze ans d’absence, puis Singapour** : [AWN : la saison 7 arrive sur Cartoon Network (2024)](https://awn.com/news/totally-spies-season-7-heads-cartoon-network-emea) · [Puremédias : tout savoir sur le retour de la série sur Gulli (2024)](https://www.ozap.com/actu/-totally-spies-date-de-diffusion-nouvelle-ville-nouveau-look-tout-savoir-sur-le-retour-de-la-serie-animee-phenomene-sur-gulli/643648) · [Banijay : la saison 7 arrive sur ITVX et POP (2025)](https://www.banijay.com/blog/2025/05/19/totally-spies-season-7-deploys-to-uks-itvx-and-pop/)
- **Achetée en deux minutes** : [Kidscreen : Totally Spies!, lauréate 2002](https://kidscreen.com/?p=10685) · [Wikipédia (en) : Totally Spies!](https://en.wikipedia.org/wiki/Totally_Spies!) · [Banijay : les 25 ans de Totally Spies! (2026)](https://www.banijay.com/blog/2026/03/19/banijay-kids-family-serves-up-new-totally-spies-licensing-partnerships/)
- **Des espionnes dans un monde de briques** : [Kidscreen : Totally Spies! débarque sur Roblox (2024)](https://kidscreen.com/?p=216777) · [AWN : la saison 7 arrive sur Cartoon Network (2024)](https://awn.com/news/totally-spies-season-7-heads-cartoon-network-emea)
- **Les espionnes sur console Nintendo** : [Wikipédia (en) : Totally Spies! (jeu vidéo)](https://en.wikipedia.org/wiki/Totally_Spies!_(video_game)) · [Wikipédia (en) : Totally Spies! 2: Undercover](https://en.wikipedia.org/wiki/Totally_Spies!_2:_Undercover)
- **Voisins de chaîne** : [Wikipédia (en) : Totally Spies!](https://en.wikipedia.org/wiki/Totally_Spies!) · [Wikipédia (en) : Rick and Morty](https://en.wikipedia.org/wiki/Rick_and_Morty) · [Cartoon Brew : la saison 7 sur Cartoon Network](https://www.cartoonbrew.com/tv/totally-spies-season-seven-cartoon-network-228245.html)
- **Tout commence dans un centre commercial** : [Apple TV : présentation de la série](https://tv.apple.com/no/show/totally-spies/umc.cmc.3tgwbzjdxtduair62jrjvujp5) · [Wikipédia (en) : Totally Spies!](https://en.wikipedia.org/wiki/Totally_Spies!)
- **Le poudrier qui téléphone** : [Puremédias : tout savoir sur le retour de la série sur Gulli (2024)](https://www.ozap.com/actu/-totally-spies-date-de-diffusion-nouvelle-ville-nouveau-look-tout-savoir-sur-le-retour-de-la-serie-animee-phenomene-sur-gulli/643648) · [Apple : présentation du premier iPhone (2007)](https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/)

## Sources des anecdotes Rick & Morty

- **Les chats de Schrödinger** : [Adult Swim : « A Rickle in Time » (S2E1)](https://www.adultswim.com/videos/rick-and-morty/a-rickle-in-time) · [Wikipédia (en) : A Rickle in Time](https://en.wikipedia.org/wiki/A_Rickle_in_Time) · [Wikipédia : Chat de Schrödinger](https://fr.wikipedia.org/wiki/Chat_de_Schr%C3%B6dinger)
- **Une batterie habitée** : [Script de « The Ricks Must Be Crazy » (S2E6), page 5](https://assets.scriptslug.com/live/pdf/scripts/rick-and-morty-206-the-ricks-must-be-crazy-2014.pdf#page=5) · [Wikipédia (en) : The Ricks Must Be Crazy](https://en.wikipedia.org/wiki/The_Ricks_Must_Be_Crazy)
- **Le jazz des serpents** : [Wikipédia (en) : Rattlestar Ricklactica](https://en.wikipedia.org/wiki/Rattlestar_Ricklactica) · [Bleeding Cool : Ryan Elder et le Snake Jazz](https://bleedingcool.com/tv/rick-and-morty-composer-ryan-elder-talks-sweet-sound-of-snake-jazz) · [California Herps : résumé de l'épisode](https://www.californiaherps.com/films/snakefilms/RickAndMorty.html) · [Écoute officielle (YouTube)](https://www.youtube.com/watch?v=uhmfYxVoUug) · [Qobuz : single](https://www.qobuz.com/us-en/album/snake-jazz-feat-ryan-elder-from-rick-and-morty-season-4-rick-and-morty/grhpuqm2f1asc)
- **Les toilettes au bout de l'univers** : [Wikipédia (en) : The Old Man and the Seat](https://en.wikipedia.org/wiki/The_Old_Man_and_the_Seat) · [Inverse : critique de l'épisode](https://inverse.com/article/61004-rick-and-morty-season-4-episode-2-old-man-and-the-seat-review) · [Extrait vidéo (YouTube)](https://www.youtube.com/watch?v=MU4WlERyyBY)
- **Le pouvoir des Méga-Graines** : [Transcription de « Pilot » (Rick and Morty Wiki)](https://rickandmorty.fandom.com/wiki/Pilot_%28Rick_and_Morty%29/Transcript) · [Wikipédia (en) : Pilot (Rick and Morty)](https://en.wikipedia.org/wiki/Pilot_(Rick_and_Morty))

## Sources des anecdotes Stranger Things

- **La série devait s’appeler Montauk** : [Yahoo News : 10 choses à savoir sur Stranger Things (titre Montauk, Long Island, nom de Hawkins)](https://uk.news.yahoo.com/10-things-might-not-know-stranger-things-142823706.html) · [Showbiz Cheat Sheet : le titre de départ de la série](https://www.cheatsheet.com/news/stranger-things-completely-different-title-hit-netflix.html) · [HowStuffWorks : 16 anecdotes sur Stranger Things](https://entertainment.howstuffworks.com/stranger-things-16-cool-facts-you-probably-didnt-know.htm)
- **Une chanson de 1985, numéro 1 en 2022** : [Official Charts : la fiche de Running Up That Hill (3e en 1985, 1re en 2022)](https://officialcharts.com/songs/kate-bush-running-up-that-hill/) · [Official Charts : Kate Bush numéro 1 et triple recordwoman](https://www.officialcharts.com/chart-news/kate-bushs-running-up-that-hill-is-official-charts-number-1-single-singer-becomes-3-x-official-charts-record-breaker-with-stranger-things-success__36605) · [Guinness World Records : les records battus par la chanson](https://www.guinnessworldrecords.com/news/2022/6/kate-bushs-running-up-that-hill-breaks-records-after-stranger-things-success-708717) · [NME : numéro 1, 37 ans après sa sortie](https://www.nme.com/news/music/kate-bush-reaches-number-one-with-running-up-that-hill-37-years-after-release-3250046)
- **Un générique né sur des synthés analogiques** : [Television Academy (Emmys) : Kyle Dixon, Emmy 2017 de la musique de générique](https://www.emmys.com/bios/kyle-dixon) · [Wikipédia (en) : la musique de Stranger Things](https://en.wikipedia.org/wiki/Music_of_Stranger_Things) · [Apple Music : biographie de Kyle Dixon et Michael Stein (The Guest, synthétiseurs)](https://music.apple.com/ng/artist/kyle-dixon-michael-stein/1143131681) · [Art of the Title : le générique d’Imaginary Forces (ITC Benguiat, Stephen King)](https://www.artofthetitle.com/title/stranger-things)
- **La maison des bois existe vraiment** : [The Atlanta Journal-Constitution : la maison mise en vente à Fayetteville](https://ajc.com/life/private-quarters/stranger-things-byers-house-for-sale-in-fayetteville-georgia/RF4D67NEJRCDTI5YKW45PHL75I) · [Atlanta News First : la maison disponible sur Airbnb (2024)](https://www.atlantanewsfirst.com/2024/10/29/photos-byers-house-stranger-things-now-available-airbnb-fayetteville/) · [NME : la maison de la série à vendre](https://www.nme.com/news/tv/stranger-things-the-byers-family-home-is-up-for-sale-3316038) · [Yahoo : les lieux de tournage de la série (Jackson, Géorgie)](https://www.yahoo.com/entertainment/tv/articles/where-stranger-things-filmed-locations-123000953.html)
- **Un nom emprunté à Donjons et Dragons** : [Wikipédia (en) : Demogorgon, des textes anciens à Donjons et Dragons](https://www.wikipedia.org/wiki/Demogorgon) · [Wizards of the Coast : la légende du Démogorgon dans Donjons et Dragons](https://dnd.wizards.com/lore/demogorgon) · [Mental Floss : l’histoire du Démogorgon](https://www.mentalfloss.com/article/87800/otherworldly-history-demogorgon)
- **Hawkins en blocs** : [Neowin : le pack de 52 skins Stranger Things pour Minecraft](https://www.neowin.net/news/stranger-things-skin-pack-now-available-for-minecraft/) · [Nintendo : le pack sur Minecraft Nintendo Switch Edition (27/10/2017)](https://nintendo.co.uk/DLC/Stranger-Things-Skin-Pack-1365634.html) · [Engadget : Stranger Things débarque dans les skins de Minecraft](https://www.engadget.com/2017/10/27/stranger-things-invades-minecraft-skin-packs/)
- **Un jeu 16 bits sorti le même jour que la saison 3** : [Gematsu : Stranger Things 3: The Game sort le 4 juillet](https://gematsu.com/2019/03/stranger-things-3-the-game-launches-july-4) · [Metro US (Variety) : douze personnages jouables](https://metro.us/stranger-things-3-video-game-coming-in-july) · [MobileSyrup : un style 16 bits façon Super Nintendo](https://mobilesyrup.com/?p=609484)
- **Un centre commercial vide, rempli pour la série** : [Wikipédia (en) : Gwinnett Place Mall](https://en.wikipedia.org/wiki/Gwinnett_Place_Mall) · [TMZ : le vrai centre commercial du tournage est vide](https://www.tmz.com/2019/07/09/stranger-things-starcourt-mall-real-vacant-dont-visit-torn-down/) · [The Architect’s Newspaper : le décor du centre commercial](https://www.archpaper.com/?p=265296)
- **Le vrai laboratoire a été démoli** : [Université Emory : les tournages sur le campus Briarcliff](https://news.emory.edu/features/2022/05/scene-campus) · [Wikipédia (en) : Georgia Mental Health Institute](https://wikipedia.com/wiki/Georgia_Mental_Health_Institute) · [Atlanta News First : l’hôpital abandonné du tournage est démoli (2026)](https://www.atlantanewsfirst.com/2026/11/12/emory-owned-abandoned-hospital-used-stranger-things-demolished/)
- **Un vrai lycée fermé pour l’école de Hawkins** : [Wikipédia (en) : Patrick Henry High School (Stockbridge)](https://en.wikipedia.org/wiki/Patrick_Henry_High_School_(Stockbridge,_Georgia)) · [The Atlanta Journal-Constitution : Stockbridge veut sauver un morceau de l’école](https://ajc.com/news/atlanta-news/stockbridge-seeking-to-save-a-piece-of-stranger-things-school/GF24747D4JF6VBUVNDHBO7TBOY) · [Odd Stops : le lieu de tournage du collège et du lycée](https://oddstops.com/hawkins-middle-school)
