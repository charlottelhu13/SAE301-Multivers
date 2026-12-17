-- Données de test : univers Backrooms (SAÉ 301 Multivers Escape)
-- Généré par generer-sql.mjs à partir de data/backrooms.json. À importer après 01-structure.sql et 02-donnees-communes.sql.
-- Une scène : le niveau 0, qui se répète à l’infini dans le jeu (carré de 126 m de côté qui boucle sur lui-même).
-- pos_x = x et pos_y = z dans le monde 3D, en mètres. Le sol est plat, sauf l’escalier.

SET NAMES utf8mb4;

INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, 'Le niveau 0', 'Des pièces jaunes vides qui se répètent à l’infini : moquette humide, papier peint jauni, néons qui grésillent. Des murs poussent là où il ne faut pas, une voiture sort du plafond et un escalier monte dans le vide. Un interrupteur peut tout éteindre.', NULL FROM univers WHERE slug = 'backrooms';
SET @scene := LAST_INSERT_ID();

INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Écritures « SORTIE ? » au mur', 'Flèches et mot « SORTIE ? » tracés au feutre noir sur le papier peint jaune, à côté d’un couloir : quiz sur l’origine de la légende', 70.5, 57.18);
SET @p_sortie := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Empreintes de chaussures', 'Traces humides de chaussures sur la moquette, qui sortent d’un mur : elles n’apparaissent qu’après avoir éteint puis rallumé la lumière', 55.5, 70.5);
SET @p_empreintes := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Néon qui clignote', 'Dalle lumineuse du plafond qui grésille et clignote : anecdote sonore jouable sur le bourdonnement des néons', 70.5, 67.5);
SET @p_neon := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Photo jaunie punaisée', 'Vieille photo punaisée au mur, montrant une pièce jaune vide : avant et après le lieu de la photo d’origine', 80.82, 73.5);
SET @p_photo := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Plan d’évacuation', 'Plan d’évacuation encadré au mur : un labyrinthe couvert de points « Vous êtes ici », sans aucune sortie', 49.5, 54.18);
SET @p_plan := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Mur qui flotte', 'Pan de mur tapissé suspendu dans le vide, qui ne touche ni le sol ni le plafond', 82.5, 55.5);
SET @p_mur := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Escalier qui monte dans le plafond', 'Escalier recouvert de moquette qui monte et disparaît dans le plafond : en haut, on se retrouve en bas', 43.5, 76.5);
SET @p_escalier := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Voiture dans le plafond', 'Avant d’une berline américaine des années 1970 qui dépasse du plafond, capot vers le bas, au milieu des dalles cassées', 88.5, 67.5);
SET @p_voiture := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Cassette VHS au sol', 'Cassette vidéo VHS abandonnée sur la moquette, avec une étiquette manuscrite et un bout de bande déroulé', 61.5, 82.5);
SET @p_cassette := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Porte qui donne sur un mur', 'Porte entrouverte posée contre le mur : derrière, il n’y a que le même papier peint', 73.5, 86.82);
SET @p_porte := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'portail', 'Pistolet à portail', 'Objet-portail : un pistolet à portail vert, posé sur la moquette dans la zone sans lumière, aux murs sales', 34.5, 37.5);
SET @p_objet := LAST_INSERT_ID();

INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_sortie, NULL, 'quiz', 'Une légende née sur un forum', 'Le 12 mai 2019, sur le forum anonyme 4chan, la rubrique consacrée au paranormal (/x/) lance un fil : il faut poster des images qui donnent l’impression que quelque chose cloche. Une photo de pièces jaunes vides y circule, et un anonyme invente l’histoire : en « noclippant » hors de la réalité au mauvais endroit, on tombe dans les Backrooms, avec leur moquette humide, leur jaune partout et le bourdonnement sans fin des néons.

Sources :
- Wikipédia (en) : The Backrooms : https://en.wikipedia.org/wiki/The_Backrooms
- Vice : comment une photo de bureau est devenue un croque-mitaine d’Internet : https://www.vice.com/en/article/is-the-backrooms-real', NULL, '{"question": "Où est née la légende des Backrooms ?", "choix": ["Sur un forum anonyme, en 2019", "Dans un jeu vidéo d’horreur sorti en 1998", "Dans un roman de Stephen King", "Dans un épisode de série télévisée"], "bonne": 0, "sources": [{"titre": "Wikipédia (en) : The Backrooms", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}, {"titre": "Vice : comment une photo de bureau est devenue un croque-mitaine d’Internet", "url": "https://www.vice.com/en/article/is-the-backrooms-real"}]}', 'essentiel', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_empreintes, NULL, 'objet', 'Une fausse cassette, un vrai phénomène', 'En janvier 2022, Kane Parsons, 16 ans, publie sur YouTube « The Backrooms (Found Footage) » : une fausse vidéo de caméscope tournée dans ces couloirs. Tout est fabriqué sur ordinateur avec Blender, un logiciel 3D gratuit, et After Effects ; le décor lui a demandé environ un mois. La vidéo dépasse les 78 millions de vues et lance une web-série qui en cumule plus de 197 millions.

Sources :
- Wikipédia (en) : The Backrooms (Kane Parsons et la web-série) : https://en.wikipedia.org/wiki/The_Backrooms
- Rotten Tomatoes : tout ce qu’on sait sur le film Backrooms : https://editorial.rottentomatoes.com/article/everything-we-know-about-backrooms/', NULL, '{"action": "eteindre-rallumer", "attente": 5, "sources": [{"titre": "Wikipédia (en) : The Backrooms (Kane Parsons et la web-série)", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}, {"titre": "Rotten Tomatoes : tout ce qu’on sait sur le film Backrooms", "url": "https://editorial.rottentomatoes.com/article/everything-we-know-about-backrooms/"}], "consigne": "Quelqu’un est passé pendant que la lumière était éteinte. Les traces sortent tout droit du mur."}', 'essentiel', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_neon, NULL, 'son', 'Le bourdonnement des néons', 'Le bourdonnement des vieux néons ne vient pas du tube mais de son ballast magnétique : sa bobine se dilate et se contracte deux fois par cycle du courant. En Europe, où le courant alterne à 50 Hz, le néon chante donc à 100 Hz ; aux États-Unis (60 Hz), il chante à 120 Hz, le son décrit par la légende. Depuis le début des années 2000, les nouvelles installations n’utilisent plus de ballasts magnétiques.

Sources :
- Make: pourquoi les néons bourdonnent-ils ? : https://makezine.com/article/maker-news/ask-make-why-do-flourescent-lights/
- Wikipédia (en) : lampes fluorescentes et santé (ballasts magnétiques, 100 et 120 Hz) : https://en.wikipedia.org/wiki/Fluorescent_lamps_and_health', NULL, '{"tons": [{"hz": 100, "nom": "Europe · 100 Hz"}, {"hz": 120, "nom": "États-Unis · 120 Hz"}], "transcription": "Deux bourdonnements graves et continus : le premier à 100 Hz, le second à 120 Hz, un peu plus aigu.", "sources": [{"titre": "Make: pourquoi les néons bourdonnent-ils ?", "url": "https://makezine.com/article/maker-news/ask-make-why-do-flourescent-lights/"}, {"titre": "Wikipédia (en) : lampes fluorescentes et santé (ballasts magnétiques, 100 et 120 Hz)", "url": "https://en.wikipedia.org/wiki/Fluorescent_lamps_and_health"}]}', 'riche', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_photo, NULL, 'avant_apres', 'La vraie pièce jaune', 'La photo d’origine a été retrouvée en mai 2024 par une communauté Discord. Elle a été prise le 12 juin 2002, pendant les travaux d’un ancien magasin de meubles d’Oshkosh, dans le Wisconsin, puis publiée en mars 2003 sur le blog de chantier d’un magasin de modélisme. Les cloisons jaunes ont disparu depuis : la pièce est devenue une piste de voitures télécommandées.

Sources :
- Wikipédia (en) : The Backrooms (origine de la photo) : https://en.wikipedia.org/wiki/The_Backrooms
- Boing Boing : la photo d’origine identifiée à Oshkosh : https://boingboing.net/2024/05/30/original-backrooms-photo-of-yellowing-office-dungeon-finally-identified-as-oshkosh-hobbytown.html
- PBS Wisconsin : comment un magasin de meubles d’Oshkosh est devenu un portail : https://pbswisconsin.org/article/how-a-furniture-store-in-oshkosh-became-a-portal-to-another-dimension/', NULL, '{"avant": {"label": "2002 : un magasin en travaux"}, "apres": {"label": "Aujourd’hui : une piste de voitures télécommandées"}, "sources": [{"titre": "Wikipédia (en) : The Backrooms (origine de la photo)", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}, {"titre": "Boing Boing : la photo d’origine identifiée à Oshkosh", "url": "https://boingboing.net/2024/05/30/original-backrooms-photo-of-yellowing-office-dungeon-finally-identified-as-oshkosh-hobbytown.html"}, {"titre": "PBS Wisconsin : comment un magasin de meubles d’Oshkosh est devenu un portail", "url": "https://pbswisconsin.org/article/how-a-furniture-store-in-oshkosh-became-a-portal-to-another-dimension/"}]}', 'riche', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_plan, (SELECT id FROM univers WHERE slug = 'backrooms'), 'texte', 'Trois fois la Terre', 'Le message de 2019 donne une taille aux Backrooms : environ 600 millions de miles carrés de pièces vides découpées au hasard. Cela fait à peu près 1,55 milliard de km², soit trois fois la surface de la Terre. Sur ce plan d’évacuation, cherche la sortie : il n’y en a pas.

Sources :
- Wikipédia (en) : The Backrooms (le texte de 2019) : https://en.wikipedia.org/wiki/The_Backrooms', NULL, '{"sources": [{"titre": "Wikipédia (en) : The Backrooms (le texte de 2019)", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}]}', 'essentiel', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_mur, (SELECT id FROM univers WHERE slug = 'minecraft'), 'texte', 'Le noclip officiel de Minecraft', 'Minecraft a son propre « noclip » : le mode Spectateur, apparu dans la version 1.8 sortie en septembre 2014. Le joueur y devient invisible, vole et traverse les blocs sans rien toucher. D’après la légende, c’est exactement en passant à travers les murs qu’on finit dans les Backrooms.

Sources :
- Minecraft Wiki : la mise à jour 1.8 (The Bountiful Update) : https://minecraft.miraheze.org/wiki/1.8_The_Bountiful_Update
- PC Gamer : Minecraft ajoute le mode Spectateur (snapshot 14w05a) : https://www.pcgamer.com/uk/minecraft-introduces-spectator-mode-in-latest-snapshot-has-sold-over-14-million-copies', NULL, '{"sources": [{"titre": "Minecraft Wiki : la mise à jour 1.8 (The Bountiful Update)", "url": "https://minecraft.miraheze.org/wiki/1.8_The_Bountiful_Update"}, {"titre": "PC Gamer : Minecraft ajoute le mode Spectateur (snapshot 14w05a)", "url": "https://www.pcgamer.com/uk/minecraft-introduces-spectator-mode-in-latest-snapshot-has-sold-over-14-million-copies"}]}', 'essentiel', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_escalier, (SELECT id FROM univers WHERE slug = 'mario'), 'texte', 'L’escalier sans fin', 'Dans Super Mario 64 (1996), l’escalier qui mène au dernier combat ne finit jamais tant que Mario n’a pas 70 étoiles : il a beau monter, il ne gagne pas un mètre. La musique de Koji Kondo s’appuie sur le son de Shepard, une illusion sonore qui semble monter sans arrêt. Essaie de grimper celui-ci jusqu’en haut.

Sources :
- Super Mario Wiki : l’escalier sans fin : https://www.mariowiki.com/Endless_stairs
- Super Mario Wiki : la musique « The Endless Stairs » : https://mariowiki.com/The_Endless_Stairs', NULL, '{"sources": [{"titre": "Super Mario Wiki : l’escalier sans fin", "url": "https://www.mariowiki.com/Endless_stairs"}, {"titre": "Super Mario Wiki : la musique « The Endless Stairs »", "url": "https://mariowiki.com/The_Endless_Stairs"}]}', 'essentiel', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_voiture, (SELECT id FROM univers WHERE slug = 'rick-morty'), 'texte', 'Traverser les murs, version 1993', 'Avant les pistolets à portail, il y avait le « noclip » : un code de triche qui coupe les collisions pour traverser murs et plafonds, comme cette voiture. Dans Doom (1993), il fallait taper IDSPISPOPD, une blague née chez les fans ; Doom II l’a raccourci en IDCLIP. Le mot « noclip » est ensuite devenu la commande la plus connue des consoles de jeux PC.

Sources :
- Doom Wiki : les codes de triche de Doom : https://doomwiki.org/wiki/IDKFA
- Giant Bomb : le noclip : https://giantbomb.com/no-clip/3015-157/', NULL, '{"sources": [{"titre": "Doom Wiki : les codes de triche de Doom", "url": "https://doomwiki.org/wiki/IDKFA"}, {"titre": "Giant Bomb : le noclip", "url": "https://giantbomb.com/no-clip/3015-157/"}]}', 'essentiel', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_cassette, (SELECT id FROM univers WHERE slug = 'stranger-things'), 'texte', 'Produit par l’équipe de Stranger Things', 'La web-série de Kane Parsons est devenue un film, Backrooms, sorti au cinéma le 29 mai 2026 chez A24. Parmi ses producteurs : Shawn Levy, Dan Cohen et Dan Levine, de 21 Laps Entertainment, la société qui produit Stranger Things. Le film a dépassé les 200 millions de dollars de recettes.

Sources :
- The A.V. Club : A24 part dans les Backrooms (producteurs) : https://www.avclub.com/a24-backrooms-movie-green-lit
- Wikipédia (en) : 21 Laps Entertainment : https://en.wikipedia.org/wiki/21_Laps_Entertainment
- TMJ4 : le film a rapporté plus de 200 millions de dollars : https://www.tmj4.com/original-photo-behind-backrooms-horror-film-was-taken-in-oshkosh', NULL, '{"sources": [{"titre": "The A.V. Club : A24 part dans les Backrooms (producteurs)", "url": "https://www.avclub.com/a24-backrooms-movie-green-lit"}, {"titre": "Wikipédia (en) : 21 Laps Entertainment", "url": "https://en.wikipedia.org/wiki/21_Laps_Entertainment"}, {"titre": "TMJ4 : le film a rapporté plus de 200 millions de dollars", "url": "https://www.tmj4.com/original-photo-behind-backrooms-horror-film-was-taken-in-oshkosh"}]}', 'essentiel', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_porte, (SELECT id FROM univers WHERE slug = 'totally-spies'), 'texte', 'Un mot né en France', 'Les Backrooms sont l’exemple le plus connu des « espaces liminaux ». Le mot vient du latin limen, le seuil : en 1909, l’ethnologue Arnold van Gennep publie en France « Les Rites de passage » et y décrit la phase liminale, ce moment où l’on a quitté un état sans être encore arrivé dans le suivant. Comme Totally Spies, imaginée par les Français Vincent Chalvon-Demersay et David Michel, l’idée vient de France.

Sources :
- Wikipédia (en) : la liminalité (Arnold van Gennep, 1909) : https://en.wikipedia.org/wiki/Liminality
- Wikipédia (en) : The Backrooms (exemple d’espace liminal) : https://en.wikipedia.org/wiki/The_Backrooms
- Wikipédia (en) : Totally Spies! : https://en.wikipedia.org/wiki/Totally_Spies!', NULL, '{"sources": [{"titre": "Wikipédia (en) : la liminalité (Arnold van Gennep, 1909)", "url": "https://en.wikipedia.org/wiki/Liminality"}, {"titre": "Wikipédia (en) : The Backrooms (exemple d’espace liminal)", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}, {"titre": "Wikipédia (en) : Totally Spies!", "url": "https://en.wikipedia.org/wiki/Totally_Spies!"}]}', 'essentiel', 1);

-- Liens sortants de Backrooms (poids admin de départ, RG05 : seuls comptent tant que le lien a été suivi moins de 20 fois)
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur une petite ville des années 80 où grésillent des guirlandes', NULL, 0.85, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'stranger-things';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur un garage-labo plein de fioles vertes', NULL, 0.7, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'rick-morty';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur un monde fait de blocs', NULL, 0.6, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'minecraft';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur un royaume de plateformes et de pièces d’or', NULL, 0.35, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'mario';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur le QG ensoleillé d’une agence d’espionnes', NULL, 0.3, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'totally-spies';
