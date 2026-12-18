-- Données de test communes (SAÉ 301 Multivers Escape) : univers, objets à collectionner, admin de test
-- Généré par outils/generer-sql.mjs à partir de js/hall/config.js et js/commun/inventaire.js. À importer après 01-structure.sql.

SET NAMES utf8mb4;

-- Les 6 univers, dans l'ordre des portails du hall (nom, sous-titre et couleur affichés par le jeu)
INSERT INTO univers (slug, nom, description, categorie, couleur, image_portail, trait_profil, ordre_portail, actif) VALUES
  ('minecraft', 'Minecraft', 'Monde en blocs', 'Jeu vidéo', '#5DBB46', NULL, 'Créatif·ve', 1, 1),
  ('mario', 'Mario', 'Royaume des plateformes', 'Jeu vidéo', '#E52521', NULL, 'Joueur·se', 2, 1),
  ('rick-morty', 'Rick & Morty', 'Garage interdimensionnel', 'Série animée', '#97CE4C', NULL, 'Déjanté·e', 3, 1),
  ('backrooms', 'Backrooms', 'Niveau 0', 'Légende Internet', '#E5D27A', NULL, 'Intrépide', 4, 1),
  ('stranger-things', 'Stranger Things', 'Hawkins, 1983', 'Série TV', '#FF8A3D', NULL, 'Nostalgique', 5, 1),
  ('totally-spies', 'Totally Spies', 'QG du WOOHP', 'Série animée', '#FF4FB4', NULL, 'Pétillant·e', 6, 1);

-- Objets à collectionner (F12) : chacun vient d'un univers et se cache dans un autre ; le poisson en blocs se pêche dans le hall
INSERT INTO objet (code, nom, univers_origine_id, univers_cache_id, actif) SELECT 'poisson-cubique', 'Poisson en blocs', o.id, NULL, 1 FROM univers o WHERE o.slug = 'minecraft';
INSERT INTO objet (code, nom, univers_origine_id, univers_cache_id, actif) SELECT 'eau-amande', 'Bouteille d’eau d’amande', o.id, c.id, 1 FROM univers o, univers c WHERE o.slug = 'backrooms' AND c.slug = 'minecraft';
INSERT INTO objet (code, nom, univers_origine_id, univers_cache_id, actif) SELECT 'poudrier', 'Poudrier-gadget', o.id, c.id, 1 FROM univers o, univers c WHERE o.slug = 'totally-spies' AND c.slug = 'backrooms';
INSERT INTO objet (code, nom, univers_origine_id, univers_cache_id, actif) SELECT 'piece-etoile', 'Pièce d’or étoilée', o.id, c.id, 1 FROM univers o, univers c WHERE o.slug = 'mario' AND c.slug = 'totally-spies';
INSERT INTO objet (code, nom, univers_origine_id, univers_cache_id, actif) SELECT 'gaufre', 'Gaufre surgelée', o.id, c.id, 1 FROM univers o, univers c WHERE o.slug = 'stranger-things' AND c.slug = 'mario';
INSERT INTO objet (code, nom, univers_origine_id, univers_cache_id, actif) SELECT 'fiole-verte', 'Fiole de liquide vert', o.id, c.id, 1 FROM univers o, univers c WHERE o.slug = 'rick-morty' AND c.slug = 'stranger-things';

-- Admin de test : identifiant admin, mot de passe MultiversAdmin2026 (haché en bcrypt).
-- À supprimer ou à changer avant la mise en ligne.
INSERT INTO admin (identifiant, email, mot_de_passe_hash, derniere_connexion) VALUES ('admin', 'admin@multivers-escape.test', '$2y$12$gzK9BmJj7ZyUQU/qFQfHz.Jjzltekr1SJyXKNt1qeILTMpL1qjmKe', NULL);
