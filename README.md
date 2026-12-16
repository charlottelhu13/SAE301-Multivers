# Multivers Escape · SAÉ 301

Visite virtuelle personnalisée : un hall des portails en 3D (île flottante, 6 portails) et les univers Minecraft, Mario et Stranger Things.

## Arborescence

```
multivers-escape/
├── index.html                  Hall des portails (structure HTML)
├── minecraft.html              Univers Minecraft (structure HTML)
├── mario.html                  Univers Mario (structure HTML)
├── stranger-things.html        Univers Stranger Things (structure HTML)
├── build-univers.mjs           Regénère les versions tout-en-un (*.bundle.js) avec esbuild
├── css/
│   ├── hall.css                Interface du hall : chargement, HUD, questionnaire, réglages
│   ├── minecraft.css           Interface Minecraft : HUD pixel, anecdotes, objet-portail, avis
│   ├── mario.css               Interface Mario : compteurs, lunes, pouvoirs, commandes tactiles
│   └── stranger-things.css     Interface Stranger Things : dossiers tapés à la machine, chrono du Hawkins normal
├── js/
│   ├── commun/                 Partagé par toutes les pages
│   │   ├── apercu.js           Aperçu 3D du personnage (fenêtre des skins, image de la carte)
│   │   ├── epure.js            Vue épurée (bouton œil, touche V, R3) : seulement la carte et les compteurs
│   │   ├── inventaire.js       Objets à collectionner (liste, sauvegarde, icônes, panneau)
│   │   ├── manette.js          Manette : boutons, navigation dans les fenêtres à la croix
│   │   ├── perso.js            Modèle 3D du personnage (corps, écharpe, sac, chapeau)
│   │   ├── recap.js            Fin de parcours : statistiques, profil multivers, carte PNG
│   │   ├── skins.js            Skin : options (couleur, corps, sac, chapeau), sauvegarde, panneau
│   │   ├── sons.js             Bruitages synthétisés (Web Audio) : animaux, portail, pêche
│   │   └── stats.js            Compteurs du parcours (distance, sauts, pêche, minerais)
│   ├── hall/
│   │   ├── config.js           Liste des univers et redirections
│   │   ├── parcours.js         Parcours anonyme (RG01 à RG03, localStorage)
│   │   └── main.js             Moteur 3D : île, portails, pêche, personnage, caméra, ambiances
│   └── minecraft/
│       ├── config.js           API, page du hall, pages des autres univers, sons
│       ├── donnees.js          Charge data/minecraft.json
│       ├── animaux.js          Mouton, vache, cochon : modèles, promenade, collisions
│       └── main.js             Monde en voxels, portail du Nether, objet caché, anecdotes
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
├── js/mario.bundle.js          Version tout-en-un générée (ouverture de mario.html par double-clic)
├── js/stranger-things.bundle.js  Idem pour stranger-things.html
├── data/
│   ├── minecraft.json          Anecdotes, points d'intérêt, liens, objets, sources
│   ├── mario.json              Anecdotes, lunes, pouvoirs, liens et objets de Mario
│   └── stranger-things.json    Anecdotes, points d'intérêt, liens et objets de Stranger Things
├── sql/
│   ├── minecraft-donnees-test.sql   Mêmes données pour la base MySQL
│   ├── mario-donnees-test.sql
│   └── stranger-things-donnees-test.sql
└── README.md
```

## Lancer le site

Les scripts sont des modules JavaScript (`type="module"`). Le navigateur refuse de les charger si on ouvre `index.html` par double-clic (adresse `file://`), il faut donc passer par un serveur local :

- **VS Code** : extension *Live Server*, clic droit sur `index.html` → *Open with Live Server* ;
- **Python** : dans le dossier, `python -m http.server 8000`, puis ouvrir http://localhost:8000 ;
- **WAMP / MAMP / XAMPP** : copier le dossier dans `www` (ou `htdocs`).

Il faut une connexion Internet : Three.js et les polices sont chargés depuis un CDN. Mario et Stranger Things ont en plus une version tout-en-un (`js/mario.bundle.js`, `js/stranger-things.bundle.js`) qui se charge toute seule quand la page est ouverte par double-clic.

Pour regénérer ces deux fichiers après une modification du code : `npm install esbuild three@0.170.0` une fois dans le dossier, puis `node build-univers.mjs . mario mario data.js` et `node build-univers.mjs . stranger-things stranger-things donnees.js`.

## Où modifier quoi

| Besoin | Fichier |
|---|---|
| Ajouter la page d'un univers terminé | `pages` dans `js/hall/config.js`, `js/minecraft/config.js`, `js/mario/config.js` et `js/stranger-things/config.js` |
| Rediriger les portails vers les pages PHP | `redirection` et `url` dans `js/hall/config.js` |
| Brancher l'API REST du cahier des charges | `api` dans `js/hall/config.js` et dans le `config.js` de chaque univers (ex. `'/api'`) |
| Modifier les anecdotes de Stranger Things | `data/stranger-things.json` (et `sql/stranger-things-donnees-test.sql`) |
| Durée du Hawkins normal après une gaufre | `normal` dans `js/stranger-things/config.js` |
| Modifier les anecdotes Minecraft | `data/minecraft.json` (et `sql/` pour la base) |
| Changer l'apparence de l'interface | `css/hall.css`, `css/minecraft.css`, `css/mario.css`, `css/stranger-things.css` |
| Utiliser vos propres fichiers audio pour les animaux | `sons` dans `js/minecraft/config.js` |
| Déplacer le portail du Nether | `NETHER` en haut de la partie « monde » de `js/minecraft/main.js` |
| Changer les objets à collectionner ou leur cachette | `OBJETS` dans `js/commun/inventaire.js` |
| Déplacer la bouteille cachée dans Minecraft | `COLLECT` dans `js/minecraft/main.js` |
| Ajouter une couleur, un chapeau ou un sac | listes dans `js/commun/skins.js`, modèle dans `js/commun/perso.js` |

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
| ○ | Stranger Things : descendre du vélo (touche E) | Fermer, retour |

## Stranger Things : Hawkins, 1983

La ville est basculée dans le Monde à l'envers : ciel d'orage rouge, éclairs, spores, veines sombres sur les murs, habitants réduits à des échos bleus et Rôdeurs qui rôdent. Sept **gaufres** (diner, maison des bois, parc, collège, centre commercial, station-service, cabane) ramènent le **Hawkins normal** pendant une minute (cumulable jusqu'à 3 min, chrono en haut de l'écran) : voitures qui roulent, habitants à qui parler (E), fenêtres et néons allumés selon l'ambiance. Les gaufres reviennent au bout de 75 s.

- **Lampe torche** (F ou □) : son faisceau fait fuir les Rôdeurs ; un contact fait une *frayeur* (on est repoussé, compteur sur la carte de fin), jamais de défaite. Les bâtiments sont des refuges.
- **Vélos** (E ou ✕ pour monter, E ou ○ pour descendre) : devant le collège, la salle d'arcade, la maison des bois et le parc.
- **On entre** dans la salle d'arcade, le diner, la maison des bois et le hall du laboratoire (le toit disparaît, la caméra passe au-dessus).
- **Lieux** : rue principale (cinéma, bazar, arcade, diner, poste de police, radio-télévision), banlieue, collège et car scolaire, parc et kiosque, château d'eau, centre commercial, station-service, carrière, antenne radio, maison et cabane dans les bois, laboratoire national clôturé avec la faille.
- **Créatures, habitants, enseignes** : tous inventés pour la scène ; aucun personnage, logo, créature ni lieu de marque de la série n'est reproduit (hommage non officiel, mention dans les réglages).

Dans Mario, les pouvoirs ne sont valables que dans l'univers : on les perd en le quittant (objet-portail ou retour sur l'île). Les sources de chaque anecdote sont affichées dans sa fenêtre ; la mention des marques (hommage non officiel) est en bas des réglages de chaque univers.

## Fin de parcours

Le bouton *Terminer le parcours* (colonne de droite ou Réglages) demande une confirmation, puis clôt le parcours (RG03 : statut `termine`, date de fin, profil) et affiche une carte PNG de 1080 × 1350 à télécharger : profil multivers (trait dominant calculé dans `profil()` de `js/commun/recap.js`), skin du joueur, univers dans l'ordre de visite, anecdotes, objets, durée, distance, sauts, pêche, réactions, notes et avis. *Recommencer un parcours* efface le parcours, les objets et les compteurs (les réglages et le skin sont gardés) et ramène au questionnaire de départ.

Avec l'API (`api` dans `js/hall/config.js` et `js/minecraft/config.js`) :

| Appel | Contenu |
|---|---|
| `POST /parcours/{id}/terminer` | `{ profil, stats }` : à enregistrer dans `parcours.statut`, `date_fin` et `profil_resultat` |
| `GET /stats/entrees` | `{ total, parUnivers: { minecraft: 12, … } }` : affiche « x % des visiteurs sont entrés comme toi par … » sur la carte |

## Brancher un nouvel univers

Mario a été relié ainsi ; faire pareil pour Backrooms, Rick & Morty, Stranger Things et Totally Spies :

1. Copier la page (`backrooms.html`), son CSS et son dossier `js/backrooms/` dans l'arborescence.
2. Ajouter `backrooms: 'backrooms.html'` dans `pages` des fichiers `config.js` (hall et univers déjà là) : portails et objets-portails y mènent alors directement.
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

## Qualité graphique

Trois modes dans les réglages, communs au hall et aux univers : **Qualité** (tout activé : ombres, halo lumineux, haute résolution), **Équilibré** (sans ombres ni halo, moins d'herbe et de nuages) et **Performance** (textures réduites de moitié, résolution plus basse, sans anticrénelage : pour les petits PC). Le mode Performance est choisi automatiquement sur les machines très modestes ; passer en Performance ou en sortir recharge la page en gardant la position du joueur.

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
