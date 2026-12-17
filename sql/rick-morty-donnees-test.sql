-- Données de test : univers Rick & Morty (SAÉ 301 Multivers Escape)
-- Généré à partir de data/rick-morty.json. Les univers doivent déjà exister (slugs du hall).
-- Une scène, deux lieux reliés par la soucoupe : le garage flottant (autour de x = 0) et la dimension 35-C (autour de x = 600). Garage, cockpit et 35-C comptent pour une seule visite.
-- pos_x = x et pos_y = z dans le monde 3D, en mètres. Le point de la batterie suit la soucoupe (garage ou plateau de 35-C) : sa position est celle de l’allée.

SET NAMES utf8mb4;

INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, 'Le garage suspendu et la dimension 35-C', 'Un garage de banlieue et son allée, arrachés au temps : ils flottent dans un vide étoilé où dérivent des chats. Dans le garage, un établi encombré, des écrans, un tableau blanc couvert de lignes temporelles et une étagère où clignote une guirlande. Sur l’allée, une soucoupe bricolée : on s’assoit au volant, on répare le circuit de la batterie et on file vers la dimension 35-C, son ciel jaune, ses falaises ocre et ses Méga-Arbres violets.', NULL FROM univers WHERE slug = 'rick-morty';
SET @scene := LAST_INSERT_ID();

INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Chat flottant', 'Au bord de l’allée, un chat flotte dans le vide, hors du temps : anecdote sur les chats de Schrödinger', 7.0, 4.6);
SET @p_chat := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Batterie de la soucoupe', 'Jauge de batterie du tableau de bord de la soucoupe : mini-jeu des trois molettes, puis anecdote sur la batterie habitée', 8.6, 0);
SET @p_batterie := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'anecdote', 'Méga-Fruit', 'Dans le bosquet de la dimension 35-C, un Méga-Fruit rose tombé d’un Méga-Arbre : anecdote sur les Méga-Graines', 630, 6);
SET @p_fruit := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'portail', 'Guirlande de l’étagère', 'Sur l’étagère du garage, une guirlande lumineuse qui clignote toute seule : l’objet-portail vers un autre univers', -3.7, -0.9);
SET @p_guirlande := LAST_INSERT_ID();

INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_chat, NULL, 'texte', 'Les chats de Schrödinger', 'Au début de la saison 2, dans l’épisode « A Rickle in Time », Rick ouvre la porte du garage : il n’y a plus ni allée ni rue, seulement un vide hors du temps où flottent des chats. Ce sont des chats de Schrödinger, un clin d’œil à l’expérience de pensée imaginée en 1935 par le physicien Erwin Schrödinger : un chat enfermé dans une boîte serait à la fois vivant et mort tant que personne n’ouvre la boîte pour l’observer. Dans le même épisode, l’incertitude fait se dédoubler le temps : l’écran se coupe en plusieurs lignes temporelles, comme sur le tableau blanc du garage.

Sources :
- Adult Swim · Rick and Morty, saison 2, épisode 1 « A Rickle in Time » : https://www.adultswim.com/videos/rick-and-morty/a-rickle-in-time
- Wikipédia (anglais) · A Rickle in Time : https://en.wikipedia.org/wiki/A_Rickle_in_Time
- Wikipédia · Chat de Schrödinger : https://fr.wikipedia.org/wiki/Chat_de_Schr%C3%B6dinger', NULL, '{"sources": [{"titre": "Adult Swim · Rick and Morty, saison 2, épisode 1 « A Rickle in Time »", "url": "https://www.adultswim.com/videos/rick-and-morty/a-rickle-in-time"}, {"titre": "Wikipédia (anglais) · A Rickle in Time", "url": "https://en.wikipedia.org/wiki/A_Rickle_in_Time"}, {"titre": "Wikipédia · Chat de Schrödinger", "url": "https://fr.wikipedia.org/wiki/Chat_de_Schr%C3%B6dinger"}]}', 'essentiel', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_batterie, NULL, 'texte', 'Une batterie habitée', 'D’où vient l’électricité du vaisseau ? Dans « The Ricks Must Be Crazy » (saison 2, épisode 6), le vaisseau de Rick tombe en panne et l’on découvre ce qu’il y a dans la batterie : un micro-univers complet, avec sa planète et ses habitants. Rick leur a apporté l’électricité ; eux la produisent en piétinant des « Gooble Boxes », sans savoir que l’essentiel de cette énergie part alimenter la voiture de Rick. Le circuit que tu viens de rétablir suit le même chemin : micro-univers, batterie, puis instruments du tableau de bord.

Sources :
- Script de l’épisode « The Ricks Must Be Crazy » (S2E6), page 5 : https://assets.scriptslug.com/live/pdf/scripts/rick-and-morty-206-the-ricks-must-be-crazy-2014.pdf#page=5
- Wikipédia (anglais) · The Ricks Must Be Crazy : https://en.wikipedia.org/wiki/The_Ricks_Must_Be_Crazy', NULL, '{"schema": ["Micro-univers", "Batterie", "Instruments"], "sources": [{"titre": "Script de l’épisode « The Ricks Must Be Crazy » (S2E6), page 5", "url": "https://assets.scriptslug.com/live/pdf/scripts/rick-and-morty-206-the-ricks-must-be-crazy-2014.pdf#page=5"}, {"titre": "Wikipédia (anglais) · The Ricks Must Be Crazy", "url": "https://en.wikipedia.org/wiki/The_Ricks_Must_Be_Crazy"}], "consigne": "Micro-univers → Batterie → Instruments"}', 'essentiel', 1);
INSERT INTO anecdote (point_id, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, actif) VALUES (@p_fruit, NULL, 'texte', 'Le pouvoir des Méga-Graines', 'Dès le tout premier épisode (« Pilot », 2013), Rick emmène Morty dans la dimension 35-C pour récolter des Méga-Graines, cachées dans les fruits d’immenses Méga-Arbres. Pour passer la douane interdimensionnelle, Morty doit les cacher sur lui. Quand elles se dissolvent, il devient brièvement très intelligent : il récite la racine carrée de pi et le premier principe de la thermodynamique… avant que les effets secondaires ne le laissent se tordre de douleur sur le sol pendant des heures.

Sources :
- Transcription de l’épisode « Pilot » (Rick and Morty Wiki) : https://rickandmorty.fandom.com/wiki/Pilot_%28Rick_and_Morty%29/Transcript
- Wikipédia (anglais) · Pilot (Rick and Morty) : https://en.wikipedia.org/wiki/Pilot_(Rick_and_Morty)', NULL, '{"sources": [{"titre": "Transcription de l’épisode « Pilot » (Rick and Morty Wiki)", "url": "https://rickandmorty.fandom.com/wiki/Pilot_%28Rick_and_Morty%29/Transcript"}, {"titre": "Wikipédia (anglais) · Pilot (Rick and Morty)", "url": "https://en.wikipedia.org/wiki/Pilot_(Rick_and_Morty)"}]}', 'essentiel', 1);

-- Liens sortants de Rick & Morty (poids admin de départ, RG05 : seuls comptent tant que le lien a été suivi moins de 20 fois)
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Les ampoules clignotent comme une guirlande de Noël dans un salon des années 80', NULL, 0.75, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'stranger-things';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Les ampoules virent au jaune pâle et bourdonnent comme un néon de bureau', NULL, 0.7, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'backrooms';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Une ampoule s’est changée en petit cube d’herbe parfaitement carré', NULL, 0.65, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'minecraft';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Une ampoule s’est changée en poudrier rose qui cache un gadget', NULL, 0.5, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'totally-spies';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Une ampoule tourne sur elle-même comme une pièce d’or', NULL, 0.45, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'mario';
