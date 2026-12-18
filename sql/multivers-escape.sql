-- Multivers Escape (SAÉ 301) : base complète en un seul fichier (structure + données de test)
-- Généré par outils/generer-sql.mjs : ne pas modifier à la main, modifier les fichiers sources puis relancer npm run sql.

-- Multivers Escape (SAÉ 301) : structure de la base, 13 tables
-- MySQL 8 ou MariaDB 10.5 et plus · moteur InnoDB · utf8mb4
--
-- Ordre d'import :
--   1. 01-structure.sql            (ce fichier : crée les 13 tables et leurs clés étrangères)
--   2. 02-donnees-communes.sql     (univers, objets, admin de test)
--   3. les 6 fichiers <univers>-donnees-test.sql, dans n'importe quel ordre
-- ou multivers-escape.sql, qui contient les trois étapes dans cet ordre (un seul import dans phpMyAdmin).
--
-- Sélectionne d'abord la base dans phpMyAdmin : sur un hébergement (IUT, alwaysdata), elle existe déjà.
-- En local, on peut la créer avant l'import :
--   CREATE DATABASE multivers_escape CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
--   USE multivers_escape;
--
-- ATTENTION : ce script supprime puis recrée les 13 tables. Les données déjà présentes sont perdues.
--
-- Choix pour les suppressions (ON DELETE) :
--   - le contenu dépend de son univers : supprimer un univers supprime ses scènes, points, anecdotes, lunes et objets (CASCADE) ;
--   - les liens entre univers bloquent la suppression (RESTRICT, RG16) : le back-office supprime d'abord les liens
--     inactifs et les liens qui partent de l'univers ; s'il reste un lien actif qui pointe vers lui, MySQL refuse (erreur 1451) ;
--   - l'historique des visiteurs suit son parcours (CASCADE) ; les références facultatives passent à NULL (SET NULL).
--   Pour garder les statistiques d'un univers, il vaut mieux le désactiver (actif = 0, RG08) que le supprimer.
--
-- Compatibilité MySQL : aucune contrainte CHECK ne porte sur une colonne de clé étrangère qui a une action
-- CASCADE ou SET NULL (MySQL 8 le refuse, erreur 3823). Pas de trigger : l'import marche sans droits particuliers.

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS parcours_objet, decouverte, avis, parcours_univers, parcours, objet, lune, lien_univers, anecdote, point_interactif, scene, univers, admin;
SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------------------------------------
-- admin : comptes du back-office (RG15), la seule table de comptes (les visiteurs n'ont pas de compte, RG01)
-- ---------------------------------------------------------------------------
CREATE TABLE admin (
  id                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  identifiant         VARCHAR(50)  NOT NULL,
  email               VARCHAR(190) NOT NULL,
  mot_de_passe_hash   VARCHAR(255) NOT NULL COMMENT 'password_hash($mdp, PASSWORD_BCRYPT) : jamais le mot de passe en clair',
  derniere_connexion  DATETIME     NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_admin_identifiant (identifiant),
  UNIQUE KEY uq_admin_email (email),
  CONSTRAINT ck_admin_bcrypt CHECK (mot_de_passe_hash LIKE '$2_$%')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- univers : les 6 portails du hall
-- ---------------------------------------------------------------------------
CREATE TABLE univers (
  id             INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  slug           VARCHAR(40)      NOT NULL COMMENT 'identifiant dans le jeu et les adresses (ex. rick-morty)',
  nom            VARCHAR(80)      NOT NULL,
  description    VARCHAR(255)     NOT NULL COMMENT 'sous-titre affiché à l''approche du portail (F1)',
  categorie      VARCHAR(40)      NOT NULL,
  couleur        CHAR(7)          NOT NULL COMMENT 'couleur du portail, format #RRGGBB',
  image_portail  VARCHAR(255)     NULL,
  trait_profil   VARCHAR(60)      NOT NULL COMMENT 'trait utilisé par ProfilMultivers pour la carte de fin',
  ordre_portail  TINYINT UNSIGNED NOT NULL COMMENT 'place du portail autour de l''île',
  actif          BOOLEAN          NOT NULL DEFAULT 1 COMMENT '0 = jamais proposé (RG08)',
  PRIMARY KEY (id),
  UNIQUE KEY uq_univers_slug (slug),
  CONSTRAINT ck_univers_slug CHECK (slug REGEXP '^[a-z0-9]+(-[a-z0-9]+)*$'),
  CONSTRAINT ck_univers_couleur CHECK (couleur REGEXP '^#[0-9A-Fa-f]{6}$'),
  CONSTRAINT ck_univers_actif CHECK (actif IN (0, 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- scene : la scène 3D d'un univers (Minecraft en a deux : le monde en blocs et le Nether)
-- ---------------------------------------------------------------------------
CREATE TABLE scene (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  univers_id   INT UNSIGNED NOT NULL,
  titre        VARCHAR(120) NOT NULL,
  description  TEXT         NOT NULL,
  image_fond   VARCHAR(255) NULL,
  PRIMARY KEY (id),
  KEY ix_scene_univers (univers_id),
  CONSTRAINT fk_scene_univers FOREIGN KEY (univers_id) REFERENCES univers (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- point_interactif : un endroit de la scène où s'ouvre une anecdote, ou l'objet-portail
-- ---------------------------------------------------------------------------
CREATE TABLE point_interactif (
  id         INT UNSIGNED                 NOT NULL AUTO_INCREMENT,
  scene_id   INT UNSIGNED                 NOT NULL,
  code       VARCHAR(40)                  NOT NULL COMMENT 'identifiant du point dans le jeu (ex. p-ghast), unique dans sa scène',
  type       ENUM('anecdote', 'portail')  NOT NULL DEFAULT 'anecdote',
  libelle    VARCHAR(120)                 NOT NULL,
  texte_alt  VARCHAR(255)                 NOT NULL COMMENT 'lu par les lecteurs d''écran (accessibilité)',
  pos_x      DECIMAL(7,2)                 NOT NULL COMMENT 'x dans le monde 3D, en mètres',
  pos_y      DECIMAL(7,2)                 NOT NULL COMMENT 'z dans le monde 3D, en mètres (le jeu calcule la hauteur du sol)',
  PRIMARY KEY (id),
  UNIQUE KEY uq_point_code (scene_id, code),
  CONSTRAINT fk_point_scene FOREIGN KEY (scene_id) REFERENCES scene (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- anecdote : contenu d'un point (RG09 : commune ou réservée à un univers d'entrée ; RG10 : densité)
-- ---------------------------------------------------------------------------
CREATE TABLE anecdote (
  id                   INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  point_id             INT UNSIGNED  NOT NULL,
  code                 VARCHAR(40)   NOT NULL COMMENT 'identifiant de l''anecdote dans le jeu (ex. mc-ghast) : sert aux réactions',
  univers_entree_id    INT UNSIGNED  NULL COMMENT 'NULL = commune ; sinon montrée seulement aux visiteurs entrés par cet univers (RG09)',
  type                 ENUM('texte', 'quiz', 'son', 'avant_apres', 'objet') NOT NULL DEFAULT 'texte',
  titre                VARCHAR(160)  NOT NULL,
  contenu              TEXT          NOT NULL COMMENT 'texte de l''anecdote, suivi de ses sources',
  media                VARCHAR(255)  NULL,
  donnees_interaction  JSON          NULL COMMENT 'quiz, notes jouables, avant/après, consigne et sources (format JSON)',
  densite              ENUM('essentiel', 'riche') NOT NULL DEFAULT 'essentiel' COMMENT 'densité où l''anecdote est proposée (RG10)',
  priorite             TINYINT UNSIGNED NOT NULL DEFAULT 1 COMMENT 'ordre de choix quand on n''en garde que 3 ou 5 (RG10) : la plus petite d''abord, puis l''ordre d''ajout',
  actif                BOOLEAN       NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  UNIQUE KEY uq_anecdote_code (code),
  KEY ix_anecdote_point (point_id),
  KEY ix_anecdote_entree (univers_entree_id),
  CONSTRAINT fk_anecdote_point FOREIGN KEY (point_id) REFERENCES point_interactif (id) ON DELETE CASCADE,
  CONSTRAINT fk_anecdote_entree FOREIGN KEY (univers_entree_id) REFERENCES univers (id) ON DELETE CASCADE,
  CONSTRAINT ck_anecdote_actif CHECK (actif IN (0, 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- lien_univers : passage possible d'un univers à un autre par l'objet-portail (RG05 à RG07, RG16)
-- ---------------------------------------------------------------------------
CREATE TABLE lien_univers (
  univers_source_id  INT UNSIGNED  NOT NULL,
  univers_cible_id   INT UNSIGNED  NOT NULL,
  objet_nom          VARCHAR(160)  NOT NULL COMMENT 'description de l''objet-portail trouvé dans l''univers source',
  objet_image        VARCHAR(255)  NULL,
  poids_admin        DECIMAL(3,2)  NOT NULL DEFAULT 0.50 COMMENT 'de 0 à 1, réglé dans le back-office (RG05)',
  actif              BOOLEAN       NOT NULL DEFAULT 1,
  PRIMARY KEY (univers_source_id, univers_cible_id),
  KEY ix_lien_cible (univers_cible_id),
  CONSTRAINT fk_lien_source FOREIGN KEY (univers_source_id) REFERENCES univers (id) ON DELETE RESTRICT,
  CONSTRAINT fk_lien_cible FOREIGN KEY (univers_cible_id) REFERENCES univers (id) ON DELETE RESTRICT,
  CONSTRAINT ck_lien_boucle CHECK (univers_source_id <> univers_cible_id),
  CONSTRAINT ck_lien_poids CHECK (poids_admin BETWEEN 0 AND 1),
  CONSTRAINT ck_lien_actif CHECK (actif IN (0, 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- parcours : une visite anonyme, retrouvée grâce au jeton du cookie (RG01 à RG03)
-- ---------------------------------------------------------------------------
CREATE TABLE parcours (
  id                 INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  session_token      CHAR(64)         NOT NULL COMMENT 'jeton anonyme du cookie : bin2hex(random_bytes(32)) (RG01)',
  mode               ENUM('guide', 'exploration') NOT NULL,
  densite            ENUM('essentiel', 'riche')   NOT NULL,
  preferences        JSON             NULL COMMENT 'ambiance, graphismes, sons, animations réduites, caméra inversée, vue épurée, contraste élevé, skin',
  univers_entree_id  INT UNSIGNED     NULL COMMENT 'premier portail franchi (RG02) ; NULL tant que le visiteur est dans le hall',
  date_debut         DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_maj           DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'dernière activité : sert à l''expiration après 30 min (RG03)',
  date_fin           DATETIME         NULL,
  statut             ENUM('en_cours', 'termine', 'expire') NOT NULL DEFAULT 'en_cours',
  profil_resultat    VARCHAR(40)      NULL COMMENT 'profil de la carte de fin : aventurier, curieux, collectionneur, critique, pecheur, promeneur',
  stats              JSON             NULL COMMENT 'distance, sauts, pêche, minerais… pour la carte de fin',
  progression        TINYINT UNSIGNED NOT NULL DEFAULT 0 COMMENT 'en %, 100 = parcours complet (F13)',
  PRIMARY KEY (id),
  UNIQUE KEY uq_parcours_token (session_token),
  KEY ix_parcours_entree (univers_entree_id),
  KEY ix_parcours_statut (statut, date_maj),
  CONSTRAINT fk_parcours_entree FOREIGN KEY (univers_entree_id) REFERENCES univers (id) ON DELETE SET NULL,
  CONSTRAINT ck_parcours_progression CHECK (progression <= 100),
  CONSTRAINT ck_parcours_dates CHECK (date_fin IS NULL OR date_fin >= date_debut)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- parcours_univers : les univers visités pendant un parcours, dans l'ordre (flux pour le tableau de bord et RG05)
-- Un univers compte une seule fois par parcours : la clé primaire (parcours, univers) garde la première visite.
-- Revenir dans un univers depuis l'île ne crée pas de nouvelle ligne et ne change pas l'ordre.
-- ---------------------------------------------------------------------------
CREATE TABLE parcours_univers (
  parcours_id           INT UNSIGNED      NOT NULL,
  univers_id            INT UNSIGNED      NOT NULL,
  ordre                 TINYINT UNSIGNED  NOT NULL COMMENT '1 = univers d''entrée',
  univers_precedent_id  INT UNSIGNED      NULL COMMENT 'NULL = arrivé depuis le hall',
  temps_secondes        INT UNSIGNED      NOT NULL DEFAULT 0,
  termine               BOOLEAN           NOT NULL DEFAULT 0 COMMENT '1 = objet-portail trouvé',
  PRIMARY KEY (parcours_id, univers_id),
  UNIQUE KEY uq_parcours_univers_ordre (parcours_id, ordre),
  KEY ix_pu_univers (univers_id),
  KEY ix_pu_precedent (univers_precedent_id),
  CONSTRAINT fk_pu_parcours FOREIGN KEY (parcours_id) REFERENCES parcours (id) ON DELETE CASCADE,
  CONSTRAINT fk_pu_univers FOREIGN KEY (univers_id) REFERENCES univers (id) ON DELETE CASCADE,
  CONSTRAINT fk_pu_precedent FOREIGN KEY (univers_precedent_id) REFERENCES univers (id) ON DELETE SET NULL,
  CONSTRAINT ck_pu_ordre CHECK (ordre >= 1),
  CONSTRAINT ck_pu_termine CHECK (termine IN (0, 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- decouverte : anecdote ouverte pendant un parcours, avec la réaction du visiteur (F6)
-- ---------------------------------------------------------------------------
CREATE TABLE decouverte (
  parcours_id  INT UNSIGNED NOT NULL,
  anecdote_id  INT UNSIGNED NOT NULL,
  date_vue     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  reaction     ENUM('nul', 'bien', 'incroyable') NULL COMMENT 'NULL = lue sans réaction',
  PRIMARY KEY (parcours_id, anecdote_id),
  KEY ix_decouverte_anecdote (anecdote_id),
  CONSTRAINT fk_decouverte_parcours FOREIGN KEY (parcours_id) REFERENCES parcours (id) ON DELETE CASCADE,
  CONSTRAINT fk_decouverte_anecdote FOREIGN KEY (anecdote_id) REFERENCES anecdote (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- avis : note de 1 à 5 et avis court sur un univers visité (F7, RG11 à RG14), modéré par un admin (A6)
-- fk_avis_visite renvoie à parcours_univers : on ne peut noter qu'un univers visité pendant ce parcours (RG13).
-- ---------------------------------------------------------------------------
CREATE TABLE avis (
  id               INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  parcours_id      INT UNSIGNED     NOT NULL,
  univers_id       INT UNSIGNED     NOT NULL,
  note             TINYINT UNSIGNED NOT NULL,
  texte            VARCHAR(500)     NULL COMMENT '500 caractères maximum (RG12)',
  pseudo           VARCHAR(40)      NULL COMMENT 'facultatif (RG12)',
  statut           ENUM('en_attente', 'valide', 'refuse') NOT NULL DEFAULT 'en_attente' COMMENT 'seuls les avis validés sont affichés (RG11)',
  motif_refus      VARCHAR(255)     NULL,
  date_creation    DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  admin_id         INT UNSIGNED     NULL COMMENT 'admin qui a validé ou refusé l''avis',
  date_moderation  DATETIME         NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_avis_parcours_univers (parcours_id, univers_id),
  KEY ix_avis_univers_statut (univers_id, statut),
  KEY ix_avis_admin (admin_id),
  CONSTRAINT fk_avis_parcours FOREIGN KEY (parcours_id) REFERENCES parcours (id) ON DELETE CASCADE,
  CONSTRAINT fk_avis_univers FOREIGN KEY (univers_id) REFERENCES univers (id) ON DELETE CASCADE,
  CONSTRAINT fk_avis_visite FOREIGN KEY (parcours_id, univers_id) REFERENCES parcours_univers (parcours_id, univers_id) ON DELETE CASCADE,
  CONSTRAINT fk_avis_admin FOREIGN KEY (admin_id) REFERENCES admin (id) ON DELETE SET NULL,
  CONSTRAINT ck_avis_note CHECK (note BETWEEN 1 AND 5),
  CONSTRAINT ck_avis_refus CHECK (statut <> 'refuse' OR motif_refus IS NOT NULL)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- objet : objets à collectionner, chacun venu d'un univers et caché dans un autre (F12)
-- ---------------------------------------------------------------------------
CREATE TABLE objet (
  id                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  code                VARCHAR(40)  NOT NULL COMMENT 'identifiant utilisé par le jeu (inventaire, icône)',
  nom                 VARCHAR(120) NOT NULL,
  univers_origine_id  INT UNSIGNED NOT NULL COMMENT 'univers d''où vient l''objet',
  univers_cache_id    INT UNSIGNED NULL COMMENT 'univers où il est caché ; NULL = à pêcher dans le lac du hall',
  actif               BOOLEAN      NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  UNIQUE KEY uq_objet_code (code),
  KEY ix_objet_origine (univers_origine_id),
  KEY ix_objet_cache (univers_cache_id),
  CONSTRAINT fk_objet_origine FOREIGN KEY (univers_origine_id) REFERENCES univers (id) ON DELETE CASCADE,
  CONSTRAINT fk_objet_cache FOREIGN KEY (univers_cache_id) REFERENCES univers (id) ON DELETE CASCADE,
  CONSTRAINT ck_objet_actif CHECK (actif IN (0, 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- parcours_objet : objets ramassés pendant un parcours (inventaire commun)
-- ---------------------------------------------------------------------------
CREATE TABLE parcours_objet (
  parcours_id  INT UNSIGNED NOT NULL,
  objet_id     INT UNSIGNED NOT NULL,
  date_trouve  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (parcours_id, objet_id),
  KEY ix_po_objet (objet_id),
  CONSTRAINT fk_po_parcours FOREIGN KEY (parcours_id) REFERENCES parcours (id) ON DELETE CASCADE,
  CONSTRAINT fk_po_objet FOREIGN KEY (objet_id) REFERENCES objet (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- lune : lunes à collecter, propres à l'univers Mario, chacune avec un fait sourcé
-- Ici pos_y est la hauteur et pos_z la profondeur (coordonnées 3D complètes, contrairement à point_interactif).
-- ---------------------------------------------------------------------------
CREATE TABLE lune (
  id                    INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  scene_id              INT UNSIGNED  NOT NULL,
  code                  VARCHAR(40)   NOT NULL COMMENT 'identifiant utilisé par le jeu (ex. m-tuyau)',
  nom                   VARCHAR(80)   NOT NULL,
  indice                VARCHAR(255)  NOT NULL,
  condition_apparition  VARCHAR(40)   NOT NULL DEFAULT 'toujours' COMMENT 'toujours, bloc-cache, pieces:30, bouboules:5…',
  pos_x                 DECIMAL(7,2)  NOT NULL,
  pos_y                 DECIMAL(7,2)  NOT NULL,
  pos_z                 DECIMAL(7,2)  NOT NULL,
  fait_titre            VARCHAR(160)  NOT NULL,
  fait_texte            TEXT          NOT NULL,
  sources               JSON          NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_lune_code (code),
  KEY ix_lune_scene (scene_id),
  CONSTRAINT fk_lune_scene FOREIGN KEY (scene_id) REFERENCES scene (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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

-- Données de test : univers Minecraft (SAÉ 301 Multivers Escape)
-- Généré par outils/generer-sql.mjs à partir de data/minecraft.json. À importer après 01-structure.sql et 02-donnees-communes.sql.
-- Deux scènes : le monde en blocs et le Nether (on passe de l’une à l’autre par le portail d’obsidienne).
-- pos_x = x et pos_y = z dans le monde 3D (le site calcule la hauteur du sol).

SET NAMES utf8mb4;

INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, 'Le monde en blocs', 'Un morceau de monde en blocs flotte au-dessus des nuages : une cabane, un lac, une colline, une mine qui descend jusqu’à l’ardoise des profondeurs, et un portail d’obsidienne qui mène au Nether.', NULL FROM univers WHERE slug = 'minecraft';
SET @scene := LAST_INSERT_ID();
INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, 'Le Nether', 'Une caverne de netherrack sous un plafond hérissé de pierre lumineuse : une mer de lave traversée par le pont d’une forteresse, une forêt de champignons carmin et une vallée de sable des âmes. Le portail de retour est au même endroit que dans le monde en blocs.', NULL FROM univers WHERE slug = 'minecraft';
SET @scene_nether := LAST_INSERT_ID();

INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene_nether, 'p-ghast', 'anecdote', 'Panneau au bord de la mer de lave', 'Panneau en bois dans le Nether, au bord de la mer de lave, à l’entrée du pont de la forteresse : quiz sur le cri des ghasts', 29, 43);
SET @p_ghast := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-diamant', 'anecdote', 'Minerai de diamant', 'Minerai de diamant incrusté dans la paroi de la grotte, au fond de la mine : objet à miner', 5, 10);
SET @p_diamant := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-note', 'anecdote', 'Bloc musical', 'Bloc musical posé sur un bloc de laine, devant la cabane : anecdote sonore jouable', 41, 23);
SET @p_note := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-hauteur', 'anecdote', 'Panneau au bord de la falaise', 'Panneau au bord sud du monde, face aux couches de terrain : avant et après la hauteur du monde', 44, 60);
SET @p_hauteur := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-pupitre', 'anecdote', 'Pupitre avec un livre', 'Pupitre en bois portant un livre ouvert, au fond de la cabane', 38, 15);
SET @p_pupitre := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-panneau2', 'anecdote', 'Panneau près de l’arrivée', 'Second panneau en bois près du point d’arrivée', 35, 51);
SET @p_panneau2 := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-farlands', 'anecdote', 'Panneau au bout du monde', 'Panneau au bord nord du monde, devant des colonnes de terrain déformées', 35, 7);
SET @p_farlands := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-stranger', 'anecdote', 'Guirlande au bord du lac', 'Clôture décorée d’une guirlande lumineuse colorée, sur la rive sud du lac', 47, 45);
SET @p_stranger := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-sommet', 'anecdote', 'Panneau au sommet de la colline', 'Panneau planté au sommet de la colline', 16, 17);
SET @p_sommet := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene_nether, 'p-objet', 'portail', 'Objet étrange', 'Objet-portail : un objet venu d’un autre univers, posé sous l’abri de la forteresse du Nether, au bout du pont qui traverse la mer de lave', 31, 8);
SET @p_objet := LAST_INSERT_ID();

INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_ghast, 'mc-ghast', NULL, 'quiz', 'Le cri des ghasts', 'C’est bien le chat de Daniel Rosenfeld, alias C418, le compositeur qui a aussi créé une partie des bruitages du jeu. Il l’a raconté sur Reddit en décembre 2011 : quand on le réveille pendant sa sieste, son chat râle avec une voix étrangement humaine, et un micro traînait juste à côté. Les coups de feu ralentis ont vraiment servi, mais pour un autre son : faute de vrais bruits d’explosion, C418 a baissé la hauteur de bruits de tirs pour faire exploser les creepers.

Sources :
- Minecraft Wiki : Daniel Rosenfeld (C418) : https://minecraft.wiki/w/C418
- PC Gamer : comment le compositeur de Minecraft a enregistré ses bruitages : https://pcgamer.com/minecraft-sound-effects-c418-twenty-thousand-hertz', NULL, '{"question": "Les ghasts, ces grandes créatures flottantes du Nether, poussent des plaintes qui glacent le sang. D’où vient ce son ?", "choix": ["Du chat du compositeur, dérangé pendant sa sieste", "D’un bébé enregistré à la maternité", "De coups de feu ralentis", "De la voix de Notch passée dans un filtre"], "bonne": 0, "sources": [{"titre": "Minecraft Wiki : Daniel Rosenfeld (C418)", "url": "https://minecraft.wiki/w/C418"}, {"titre": "PC Gamer : comment le compositeur de Minecraft a enregistré ses bruitages", "url": "https://pcgamer.com/minecraft-sound-effects-c418-twenty-thousand-hertz"}]}', 'essentiel', 1, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_diamant, 'mc-diamant', NULL, 'objet', 'Le diamant se cache tout en bas', 'Depuis la mise à jour 1.18 (Caves & Cliffs partie II, novembre 2021), le minerai de diamant peut apparaître entre les couches Y 16 et Y -64, et il devient de plus en plus fréquent en descendant. Mais la roche-mère occupe le fond du monde jusque vers Y -60 : la couche la plus basse où l’on peut miner proprement est donc Y -59. Avant la 1.18, le diamant n’apparaissait qu’entre Y 0 et Y 15.

Sources :
- Minecraft Maps : meilleure couche pour le diamant (données de génération) : https://www.minecraftmaps.com/tools/ore-distribution/diamond
- Game8 : répartition des minerais avant et après la 1.18 : https://game8.co/games/Minecraft/archives/377343
- Mojang : notes de version de Caves & Cliffs partie II (30 novembre 2021) : https://feedback.minecraft.net/hc/en-us/articles/4414284658701', NULL, '{"action": "miner", "duree": 1.2, "sources": [{"titre": "Minecraft Maps : meilleure couche pour le diamant (données de génération)", "url": "https://www.minecraftmaps.com/tools/ore-distribution/diamond"}, {"titre": "Game8 : répartition des minerais avant et après la 1.18", "url": "https://game8.co/games/Minecraft/archives/377343"}, {"titre": "Mojang : notes de version de Caves & Cliffs partie II (30 novembre 2021)", "url": "https://feedback.minecraft.net/hc/en-us/articles/4414284658701"}], "consigne": "Un éclat bleu brille dans l’ardoise des profondeurs. Mine-le pour révéler l’anecdote."}', 'essentiel', 2, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_note, 'mc-note', NULL, 'son', 'Le bloc musical commence en fa dièse', 'Un bloc musical joue 25 notes, soit deux octaves complètes du fa dièse grave au fa dièse aigu : chaque clic le fait monter d’un demi-ton, puis il revient au début. Son instrument dépend seulement du bloc posé juste en dessous. De la laine donne une guitare, un bloc d’or des cloches, et la plupart des autres blocs une harpe. Le jeu compte 16 instruments en tout.

Sources :
- Minecraft Wiki : bloc musical (Note Block) : https://minecraft.wiki/w/Note_Block', NULL, '{"notes": 25, "depart": "F#3", "instruments": [{"id": "harpe", "nom": "Harpe (bloc ordinaire)", "octave": 0}, {"id": "guitare", "nom": "Guitare (laine)", "octave": -1}, {"id": "cloches", "nom": "Cloches (bloc d’or)", "octave": 2}], "transcription": "Chaque touche joue une note brève. La touche 1 est le fa dièse le plus grave, la touche 25 le plus aigu. La harpe sonne clair et pincé. La guitare sonne une octave plus bas, plus chaude. Les cloches sonnent deux octaves plus haut, très cristallines.", "sources": [{"titre": "Minecraft Wiki : bloc musical (Note Block)", "url": "https://minecraft.wiki/w/Note_Block"}]}', 'riche', 3, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_hauteur, 'mc-hauteur', NULL, 'avant_apres', 'Le monde a grandi de 128 blocs', 'Jusqu’à la version 1.17, on pouvait construire de la couche Y 0 à la couche Y 256. Le 30 novembre 2021, Caves & Cliffs partie II a repoussé les limites de Y -64 à Y 320, soit 50 % d’espace vertical en plus. Dans les anciens mondes mis à jour, l’ancienne couche de roche-mère à Y 0 a été remplacée par de l’ardoise des profondeurs, avec de nouvelles grottes en dessous.

Sources :
- Microsoft Learn : changement de hauteur du monde dans Caves & Cliffs partie II : https://learn.microsoft.com/en-us/minecraft/creator/documents/worldheightchange
- Mojang : notes de version de Caves & Cliffs partie II (30 novembre 2021) : https://feedback.minecraft.net/hc/en-us/articles/4414284658701
- Minecraft.net : Caves & Cliffs partie II, les nouveautés : https://www.minecraft.net/en-us/article/caves---cliffs-part-ii-the-features', NULL, '{"avant": {"label": "Avant la 1.18", "min": 0, "max": 256}, "apres": {"label": "Depuis la 1.18", "min": -64, "max": 320}, "sources": [{"titre": "Microsoft Learn : changement de hauteur du monde dans Caves & Cliffs partie II", "url": "https://learn.microsoft.com/en-us/minecraft/creator/documents/worldheightchange"}, {"titre": "Mojang : notes de version de Caves & Cliffs partie II (30 novembre 2021)", "url": "https://feedback.minecraft.net/hc/en-us/articles/4414284658701"}, {"titre": "Minecraft.net : Caves & Cliffs partie II, les nouveautés", "url": "https://www.minecraft.net/en-us/article/caves---cliffs-part-ii-the-features"}]}', 'riche', 4, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_pupitre, 'mc-endpoem', (SELECT id FROM univers WHERE slug = 'minecraft'), 'texte', 'Le poème de fin offert à tous', 'Le seul long texte du jeu, le poème qui défile après la victoire contre l’Ender Dragon, a été écrit en 2011 par l’écrivain irlandais Julian Gough, à la demande de Notch. En décembre 2022, Gough a révélé qu’il n’avait jamais signé de contrat avec Mojang ni avec Microsoft. Plutôt que d’aller en justice, il a placé son texte dans le domaine public, avec une licence CC0 : tout le monde peut désormais le copier et le réutiliser.

Sources :
- Wikipédia (en) : End Poem : https://en.wikipedia.org/wiki/End_Poem
- Wikisource : End Poem, version mise dans le domaine public (2022) : https://en.wikisource.org/wiki/End_Poem', NULL, '{"sources": [{"titre": "Wikipédia (en) : End Poem", "url": "https://en.wikipedia.org/wiki/End_Poem"}, {"titre": "Wikisource : End Poem, version mise dans le domaine public (2022)", "url": "https://en.wikisource.org/wiki/End_Poem"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_panneau2, 'mc-mario', (SELECT id FROM univers WHERE slug = 'mario'), 'texte', 'Le jour où Mario a débarqué', 'Le 17 mai 2016 en Amérique du Nord, Minecraft: Wii U Edition a reçu gratuitement le Super Mario Mash-Up Pack. Il apportait 40 skins, un monde préconstruit, et des textures et musiques inspirées de la série. Ce pack a ensuite été inclus dans toutes les versions de Minecraft sorties sur les consoles Nintendo.

Sources :
- Nintendo Everything : annonce du Super Mario Mash-Up Pack : https://nintendoeverything.com/minecraft-wii-u-edition-super-mario-mash-up-pack-revealed-retail-version-out-june-17/
- Nintendo UK : le Super Mario Mash-Up Pack pour Minecraft: Wii U Edition (09/05/2016) : https://www.nintendo.co.uk/en-gb/News/2016/May/Two-beloved-video-game-franchises-collide-in-the-Super-Mario-Mash-Up-Pack-for-Minecraft-Wii-U-Edition-1106071.html
- Super Mario Wiki : Minecraft : https://www.mariowiki.com/minecraft', NULL, '{"sources": [{"titre": "Nintendo Everything : annonce du Super Mario Mash-Up Pack", "url": "https://nintendoeverything.com/minecraft-wii-u-edition-super-mario-mash-up-pack-revealed-retail-version-out-june-17/"}, {"titre": "Nintendo UK : le Super Mario Mash-Up Pack pour Minecraft: Wii U Edition (09/05/2016)", "url": "https://www.nintendo.co.uk/en-gb/News/2016/May/Two-beloved-video-game-franchises-collide-in-the-Super-Mario-Mash-Up-Pack-for-Minecraft-Wii-U-Edition-1106071.html"}, {"titre": "Super Mario Wiki : Minecraft", "url": "https://www.mariowiki.com/minecraft"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_farlands, 'mc-farlands', (SELECT id FROM univers WHERE slug = 'backrooms'), 'texte', 'Les Far Lands, le vrai bout du monde', 'Dans les anciennes versions Java, entre 12 550 821 et 12 550 824 blocs du point d’apparition, le générateur de terrain se détraquait et dressait des murs de terrain gigantesques et absurdes : les Far Lands. Le bug a été corrigé avec la bêta 1.8. En mars 2011, Kurt J. Mac a commencé à marcher vers eux dans sa série Far Lands or Bust, en récoltant des dons pour des associations. Il les a atteints le 4 octobre 2025, après plus de 14 ans de voyage.

Sources :
- Minecraft Wiki : Far Lands (Java Edition) : https://minecraft.wiki/w/Far_Lands_(Java_Edition)
- PC Gamer : 14 ans de marche pour atteindre les Far Lands : https://www.pcgamer.com/games/survival-crafting/it-took-14-years-for-a-streamer-to-walk-to-the-far-lands-in-minecraft-but-his-long-journey-is-finally-over
- Guinness World Records : plus long voyage dans Minecraft : https://guinnessworldrecords.com/world-records/115885-longest-journey-in-minecraft', NULL, '{"sources": [{"titre": "Minecraft Wiki : Far Lands (Java Edition)", "url": "https://minecraft.wiki/w/Far_Lands_(Java_Edition)"}, {"titre": "PC Gamer : 14 ans de marche pour atteindre les Far Lands", "url": "https://www.pcgamer.com/games/survival-crafting/it-took-14-years-for-a-streamer-to-walk-to-the-far-lands-in-minecraft-but-his-long-journey-is-finally-over"}, {"titre": "Guinness World Records : plus long voyage dans Minecraft", "url": "https://guinnessworldrecords.com/world-records/115885-longest-journey-in-minecraft"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_stranger, 'mc-stranger', (SELECT id FROM univers WHERE slug = 'stranger-things'), 'texte', 'Hawkins en blocs', 'Le 27 octobre 2017, le jour de la sortie de la saison 2 de Stranger Things sur Netflix, Minecraft a mis en vente un pack officiel de skins tiré de la série. Il contenait 52 skins des personnages des deux premières saisons.

Sources :
- Engadget : Stranger Things débarque dans Minecraft (27/10/2017) : https://www.engadget.com/2017/10/27/stranger-things-invades-minecraft-skin-packs/
- Neowin : le pack de skins Stranger Things est disponible : https://www.neowin.net/news/stranger-things-skin-pack-now-available-for-minecraft/', NULL, '{"sources": [{"titre": "Engadget : Stranger Things débarque dans Minecraft (27/10/2017)", "url": "https://www.engadget.com/2017/10/27/stranger-things-invades-minecraft-skin-packs/"}, {"titre": "Neowin : le pack de skins Stranger Things est disponible", "url": "https://www.neowin.net/news/stranger-things-skin-pack-now-available-for-minecraft/"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_sommet, 'mc-packpng', (SELECT id FROM univers WHERE slug = 'rick-morty'), 'texte', 'Retrouver un monde parmi des milliards', 'L’icône par défaut des packs de ressources, pack.png, est la capture d’écran d’un vrai monde généré par le jeu. En janvier 2020, le youtubeur SalC1 a lancé la chasse à sa graine, le nombre qui génère ce monde précis. Grâce au projet Minecraft@Home, des bénévoles ont prêté la puissance de calcul de leurs ordinateurs pour tester les graines une à une. Le 5 septembre 2020, après huit mois de recherche, la graine a été trouvée : 3257840388504953787.

Sources :
- PC Gamer : le monde de pack.png a été retrouvé : https://www.pcgamer.com/the-iconic-minecraft-world-of-the-packpng-image-has-been-found
- Wikipédia (en) : Minecraft@Home : https://en.wikipedia.org/wiki/Minecraft@Home', NULL, '{"sources": [{"titre": "PC Gamer : le monde de pack.png a été retrouvé", "url": "https://www.pcgamer.com/the-iconic-minecraft-world-of-the-packpng-image-has-been-found"}, {"titre": "Wikipédia (en) : Minecraft@Home", "url": "https://en.wikipedia.org/wiki/Minecraft@Home"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_panneau2, 'mc-minceraft', (SELECT id FROM univers WHERE slug = 'totally-spies'), 'texte', 'Minceraft, le code secret de Notch', 'À chaque lancement de Minecraft Java, le titre a une chance sur 10 000 d’afficher « Minceraft », avec deux lettres inversées. Notch a glissé ce clin d’œil dans un code volontairement obscur, et il a longtemps été le seul à connaître son existence. Le Guinness World Records l’a classé comme l’écran titre le plus rare du jeu.

Sources :
- Guinness World Records : écran titre de Minecraft le plus rare : https://guinnessworldrecords.com/world-records/384818-rarest-minecraft-title-screen
- Twinfinite : faits méconnus sur Minecraft (Minceraft) : https://twinfinite.net/features/facts-you-didnt-know-about-minecraft/', NULL, '{"sources": [{"titre": "Guinness World Records : écran titre de Minecraft le plus rare", "url": "https://guinnessworldrecords.com/world-records/384818-rarest-minecraft-title-screen"}, {"titre": "Twinfinite : faits méconnus sur Minecraft (Minceraft)", "url": "https://twinfinite.net/features/facts-you-didnt-know-about-minecraft/"}]}', 'essentiel', 0, 1);

-- Liens sortants de Minecraft (poids admin de départ, RG05 : seuls comptent tant que le lien a été suivi moins de 20 fois)
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un morceau de mur jaune qui bourdonne sous un néon', NULL, 0.9, 1 FROM univers s, univers c WHERE s.slug = 'minecraft' AND c.slug = 'backrooms';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Une guirlande de Noël qui clignote toute seule', NULL, 0.6, 1 FROM univers s, univers c WHERE s.slug = 'minecraft' AND c.slug = 'stranger-things';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un tourbillon vert qui flotte dans le vide', NULL, 0.55, 1 FROM univers s, univers c WHERE s.slug = 'minecraft' AND c.slug = 'rick-morty';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Une pièce d’or qui tourne sur elle-même', NULL, 0.5, 1 FROM univers s, univers c WHERE s.slug = 'minecraft' AND c.slug = 'mario';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un poudrier rose qui cache un gadget', NULL, 0.35, 1 FROM univers s, univers c WHERE s.slug = 'minecraft' AND c.slug = 'totally-spies';

-- Données de test : univers Mario (SAÉ 301 Multivers Escape)
-- Généré par outils/generer-sql.mjs à partir de data/mario.json. À importer après 01-structure.sql et 02-donnees-communes.sql.
-- pos_x = x et pos_y = z dans le monde 3D (le site calcule la hauteur du sol).

SET NAMES utf8mb4;

INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, 'Le royaume des lunes', 'Une île de pelouse flotte au-dessus d’une mer de nuages : des tuyaux, des champignons géants qui font rebondir, des blocs à frapper et un château où l’on peut entrer. Un pont mène à une île-plage avec un lagon, un geyser et un phare. Treize lunes sont cachées. Sur un nuage, un objet venu d’un autre univers attend qu’on le touche.', NULL FROM univers WHERE slug = 'mario';
SET @scene := LAST_INSERT_ID();

INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-panneau', 'anecdote', 'Panneau au bord du chemin', 'Panneau en bois peint d’un point d’interrogation, près du point d’arrivée : quiz sur la casquette et la moustache', 4.5, 33);
SET @p_panneau := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-bloc', 'anecdote', 'Bloc doré à frapper', 'Bloc doré marqué d’un point d’interrogation, au milieu d’une rangée de briques au-dessus du chemin : saute dessous pour le frapper', 0, 24);
SET @p_bloc := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-arcade', 'anecdote', 'Borne d’arcade', 'Borne d’arcade au bord de la pelouse : anecdote sonore jouable, les cinq canaux de la console de 1985', -9, 27);
SET @p_arcade := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-affiche', 'anecdote', 'Panneau d’affichage', 'Grand panneau d’affichage sur deux poteaux : avant et après, de charpentier à plombier', 11, 27);
SET @p_affiche := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-tuyau', 'anecdote', 'Tuyau des voyageurs', 'Grand tuyau vert avec un écriteau : une anecdote qui dépend de l’univers par lequel tu es entré', 16, 6);
SET @p_tuyau := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-objet', 'portail', 'Objet étrange', 'Objet-portail : un objet venu d’un autre univers, posé sur un petit nuage devant le château. Clique dessus pour le toucher.', 6, -18);
SET @p_objet := LAST_INSERT_ID();

INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_panneau, 'ma-casquette', NULL, 'quiz', 'Une casquette pour économiser des pixels', 'Dans Donkey Kong (1981), le héros tient dans un carré de 16 × 16 pixels. Shigeru Miyamoto l’a expliqué dans les entretiens « Iwata demande » : impossible d’animer des cheveux avec si peu de points, alors une casquette les remplace ; la moustache dispense de dessiner une bouche et fait ressortir le nez ; la salopette, d’une autre couleur que la chemise, rend visible le mouvement des bras quand il court. Son apparence a donc été dictée par la technique avant de devenir célèbre.

Sources :
- Iwata demande : New Super Mario Bros. Wii, Miyamoto sur le premier dessin du personnage (Nintendo) : https://iwataasks.nintendo.com/interviews/wii/nsmb/0/1
- Iwata demande : la raison de la salopette (Nintendo UK) : https://nintendo.co.uk/Iwata-Asks/Iwata-Asks-New-Super-Mario-Bros-Wii/Volume-1/2-The-Reason-Mario-Wears-Overalls/2-The-Reason-Mario-Wears-Overalls-210759.html
- Shmuplations : entretien Miyamoto × Endo (Famimaga, 1986) : https://shmuplations.com/miyamotoxendo/', NULL, '{"question": "Pourquoi le héros porte-t-il une casquette et une moustache depuis son premier jeu, en 1981 ?", "choix": ["Pour économiser des pixels : pas de cheveux à animer, pas de bouche à dessiner", "Pour ressembler aux plombiers de New York", "Parce que le personnage devait d’abord être un marin", "Pour cacher un visage qui n’était pas encore dessiné"], "bonne": 0, "sources": [{"titre": "Iwata demande : New Super Mario Bros. Wii, Miyamoto sur le premier dessin du personnage (Nintendo)", "url": "https://iwataasks.nintendo.com/interviews/wii/nsmb/0/1"}, {"titre": "Iwata demande : la raison de la salopette (Nintendo UK)", "url": "https://nintendo.co.uk/Iwata-Asks/Iwata-Asks-New-Super-Mario-Bros-Wii/Volume-1/2-The-Reason-Mario-Wears-Overalls/2-The-Reason-Mario-Wears-Overalls-210759.html"}, {"titre": "Shmuplations : entretien Miyamoto × Endo (Famimaga, 1986)", "url": "https://shmuplations.com/miyamotoxendo/"}]}', 'essentiel', 1, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_bloc, 'ma-segale', NULL, 'objet', 'Il porte le prénom d’un propriétaire', 'À sa création, le héros de Donkey Kong n’avait pas vraiment de nom : on l’appelait « Jumpman ». Au début des années 1980, Nintendo of America louait un entrepôt à Tukwila, près de Seattle, à un promoteur immobilier nommé Mario Segale. D’après le récit le plus connu, il est passé réclamer un loyer en retard au moment où l’équipe cherchait un nom pour le personnage… et c’est le sien qui a été retenu. Nintendo a confirmé cette origine en 2015. Mario Segale est mort en 2018 ; il préférait qu’on le connaisse pour son entreprise plutôt que pour le jeu.

Sources :
- Wikipédia (en) : Mario Segale : https://en.wikipedia.org/wiki/Mario_Segale
- NPR : Mario Segale, l’inspiration du héros de Nintendo, est mort (2018) : https://www.npr.org/2018/11/02/663372770/mario-segale-inspiration-for-nintendos-hero-plumber-has-died', NULL, '{"action": "frapper", "sources": [{"titre": "Wikipédia (en) : Mario Segale", "url": "https://en.wikipedia.org/wiki/Mario_Segale"}, {"titre": "NPR : Mario Segale, l’inspiration du héros de Nintendo, est mort (2018)", "url": "https://www.npr.org/2018/11/02/663372770/mario-segale-inspiration-for-nintendos-hero-plumber-has-died"}], "consigne": "Un bloc doré flotte au-dessus du chemin. Saute juste dessous pour le frapper et faire sortir l’anecdote."}', 'essentiel', 2, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_arcade, 'ma-canaux', NULL, 'son', 'Cinq voix, pas une de plus', 'La console sur laquelle sort Super Mario Bros. en 1985 produit le son avec une petite unité intégrée à son processeur. Elle n’a que cinq canaux : deux ondes carrées, une onde triangulaire, un générateur de bruit et un canal d’échantillons très compressés. Chaque canal ne joue qu’une note à la fois, donc toute la musique et tous les bruitages d’un jeu doivent tenir dans ces cinq voix. La plupart des jeux n’utilisaient même que les quatre premiers : les échantillons prenaient trop de place dans la cartouche.

Sources :
- NESdev Wiki : l’unité sonore (APU) et ses cinq canaux : https://www.nesdev.org/wiki/APU
- Wikipédia (en) : Ricoh 2A03, le processeur et sa partie sonore : https://en.wikipedia.org/wiki/Ricoh_2A03', NULL, '{"canaux": [{"id": "pulse12", "nom": "Carré fin (12,5 %)", "type": "pulse", "duty": 0.125}, {"id": "pulse25", "nom": "Carré moyen (25 %)", "type": "pulse", "duty": 0.25}, {"id": "pulse50", "nom": "Carré plein (50 %)", "type": "pulse", "duty": 0.5}, {"id": "tri", "nom": "Triangle", "type": "triangle"}, {"id": "bruit", "nom": "Bruit", "type": "noise"}], "transcription": "Chaque bouton joue le même petit arpège (do, mi, sol, do) avec un seul canal. Plus le carré est fin, plus le son est nasillard ; le triangle, doux, servait souvent aux basses ; le bruit n’a pas de note précise et servait aux percussions et aux explosions. Le dernier bouton fait jouer les quatre canaux ensemble, comme dans un vrai jeu de l’époque.", "sources": [{"titre": "NESdev Wiki : l’unité sonore (APU) et ses cinq canaux", "url": "https://www.nesdev.org/wiki/APU"}, {"titre": "Wikipédia (en) : Ricoh 2A03, le processeur et sa partie sonore", "url": "https://en.wikipedia.org/wiki/Ricoh_2A03"}]}', 'riche', 3, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_affiche, 'ma-metier', NULL, 'avant_apres', 'Charpentier, puis plombier', 'En 1981, dans Donkey Kong, le héros escalade un chantier : c’est un charpentier, surnommé « Jumpman ». En 1983, l’arcade Mario Bros. le fait descendre dans les égouts de New York avec son frère Luigi, qui fait là sa première apparition en arcade. Le décor étant un réseau de tuyaux, et la salopette s’y prêtant bien, Shigeru Miyamoto décide qu’il sera désormais plombier.

Sources :
- Wikipédia (en) : Mario Bros. (développement) : https://en.wikipedia.org/wiki/Mario_Bros.
- Nippon.com : chronologie du personnage, de 1981 à aujourd’hui : https://www.nippon.com/en/japan-data/h02742/', NULL, '{"avant": {"annee": 1981, "jeu": "Donkey Kong", "nom": "Jumpman", "metier": "Charpentier", "lieu": "Un chantier, entre poutres et échelles"}, "apres": {"annee": 1983, "jeu": "Mario Bros.", "nom": "Mario (et son frère Luigi)", "metier": "Plombier", "lieu": "Les égouts de New York, pleins de tuyaux"}, "sources": [{"titre": "Wikipédia (en) : Mario Bros. (développement)", "url": "https://en.wikipedia.org/wiki/Mario_Bros."}, {"titre": "Nippon.com : chronologie du personnage, de 1981 à aujourd’hui", "url": "https://www.nippon.com/en/japan-data/h02742/"}]}', 'riche', 4, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_tuyau, 'ma-mar10', (SELECT id FROM univers WHERE slug = 'mario'), 'texte', 'MAR10, le jour du héros', 'Tu es entré directement par cet univers : tu fais partie des fans ! En anglais, le 10 mars s’abrège « Mar 10 », ce qui ressemble au mot MARIO. Les joueurs en ont fait la journée du personnage, fêtée chaque année. Ce jour-là, les médias de la région de Seattle racontent encore l’histoire de Mario Segale, le promoteur de Tukwila qui lui a donné son prénom (frappe le bloc doré pour la découvrir).

Sources :
- KIRO 7 : comment Mario a reçu le nom du propriétaire de Nintendo à Tukwila (journée MAR10) : https://www.kiro7.com/news/local/how-nintendos-mario-got-his-name-companys-tukwila-landlord/5UFM6S72WFFSBKZ5L6ET7ATQLU/
- FOX 13 Seattle : National Mario Day : https://www.fox13seattle.com/news/mario-day-how-a-seattle-man-inspired-the-name-of-nintendos-most-iconic-character', NULL, '{"sources": [{"titre": "KIRO 7 : comment Mario a reçu le nom du propriétaire de Nintendo à Tukwila (journée MAR10)", "url": "https://www.kiro7.com/news/local/how-nintendos-mario-got-his-name-companys-tukwila-landlord/5UFM6S72WFFSBKZ5L6ET7ATQLU/"}, {"titre": "FOX 13 Seattle : National Mario Day", "url": "https://www.fox13seattle.com/news/mario-day-how-a-seattle-man-inspired-the-name-of-nintendos-most-iconic-character"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_tuyau, 'ma-maker', (SELECT id FROM univers WHERE slug = 'minecraft'), 'texte', 'Des millions de niveaux construits bloc par bloc', 'Tu viens d’un monde où l’on construit tout soi-même ? Ici aussi. Avec Super Mario Maker 2, sorti sur Switch le 28 juin 2019, les joueurs créent leurs propres niveaux en posant blocs, tuyaux et ennemis. Ils en avaient partagé plus de 2 millions en moins de deux semaines, plus de 10 millions en janvier 2020 et plus de 26 millions en mai 2021. Le premier Super Mario Maker, sur Wii U, avait mis environ neuf mois pour atteindre 7,2 millions.

Sources :
- Gematsu : Super Mario Maker 2 dépasse 10 millions de niveaux (janvier 2020) : https://www.gematsu.com/2020/01/super-mario-maker-2-tops-10-million-uploaded-courses
- Nintendo Life : plus de 26 millions de niveaux (mai 2021) : https://www.nintendolife.com/news/2021/05/super_mario_maker_2_players_have_now_uploaded_more_than_26_million_courses
- Shacknews : 5 millions de niveaux, et les 7,2 millions du premier épisode : https://shacknews.com/article/113329/super-mario-maker-2-five-million-courses-uploaded', NULL, '{"sources": [{"titre": "Gematsu : Super Mario Maker 2 dépasse 10 millions de niveaux (janvier 2020)", "url": "https://www.gematsu.com/2020/01/super-mario-maker-2-tops-10-million-uploaded-courses"}, {"titre": "Nintendo Life : plus de 26 millions de niveaux (mai 2021)", "url": "https://www.nintendolife.com/news/2021/05/super_mario_maker_2_players_have_now_uploaded_more_than_26_million_courses"}, {"titre": "Shacknews : 5 millions de niveaux, et les 7,2 millions du premier épisode", "url": "https://shacknews.com/article/113329/super-mario-maker-2-five-million-courses-uploaded"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_tuyau, 'ma-minus', (SELECT id FROM univers WHERE slug = 'backrooms'), 'texte', 'Le Minus World, un niveau dont on ne sort pas', 'Tu connais les lieux dont on ne sort jamais. Super Mario Bros. (1985) a le sien : le « Minus World ». En passant à travers un mur au bon endroit du niveau 1-2, on trompe le jeu, qui envoie vers un monde numéroté « -1 » : un niveau aquatique qui recommence à l’infini. La seule issue est de perdre ou d’éteindre la console. Le magazine Nintendo Power le décrivait comme un monde d’eau sans fin dont personne ne s’est jamais échappé. Shigeru Miyamoto a assuré que ce n’était pas voulu.

Sources :
- Wikipédia (en) : Minus World : https://en.wikipedia.org/wiki/Minus_World
- Super Mario Wiki : Minus World : https://www.mariowiki.com/Minus_World', NULL, '{"sources": [{"titre": "Wikipédia (en) : Minus World", "url": "https://en.wikipedia.org/wiki/Minus_World"}, {"titre": "Super Mario Wiki : Minus World", "url": "https://www.mariowiki.com/Minus_World"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_tuyau, 'ma-1983', (SELECT id FROM univers WHERE slug = 'stranger-things'), 'texte', '1983, l’année de Hawkins', 'Tu arrives de Hawkins, en 1983 ? Cette année-là, les salles d’arcade accueillent Mario Bros. (sorti au Japon le 21 juin 1983) : le héros y devient plombier et son frère Luigi y apparaît pour la première fois en arcade. Le 15 juillet 1983, Nintendo lance au Japon sa première console de salon, la Famicom, qui deviendra la NES en Occident.

Sources :
- Super Mario Wiki : Mario Bros. (dates de sortie) : https://www.mariowiki.com/Mario_Bros._(game)
- History.com : l’histoire de Super Mario : https://www.history.com/articles/super-mario-history-nintendo-donkey-kong-facts', NULL, '{"sources": [{"titre": "Super Mario Wiki : Mario Bros. (dates de sortie)", "url": "https://www.mariowiki.com/Mario_Bros._(game)"}, {"titre": "History.com : l’histoire de Super Mario", "url": "https://www.history.com/articles/super-mario-history-nintendo-donkey-kong-facts"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_tuyau, 'ma-warp', (SELECT id FROM univers WHERE slug = 'rick-morty'), 'texte', 'Des raccourcis entre les mondes', 'Toi qui sautes de dimension en dimension, tu vas aimer les « zones de distorsion » : dans Super Mario Bros., des tuyaux cachés permettent de sauter des mondes entiers. Les speedrunners s’en servent pour finir le jeu le plus vite possible. Le 31 octobre 2026, Niftski l’a terminé en 4 min 54 s 299, à deux images seulement de 4 min 54 s 265, le temps considéré comme parfait, calculé avec des outils assistés par ordinateur.

Sources :
- Dexerto : Niftski bat le record en 4:54.299 (31 octobre 2026) : https://www.dexerto.com/gaming/niftski-breaks-super-mario-bros-world-record-in-mario-costume-as-perfect-run-comes-within-2-frames-3423721/
- Wikipédia (en) : Niftski : https://en.wikipedia.org/wiki/Niftski', NULL, '{"sources": [{"titre": "Dexerto : Niftski bat le record en 4:54.299 (31 octobre 2026)", "url": "https://www.dexerto.com/gaming/niftski-breaks-super-mario-bros-world-record-in-mario-costume-as-perfect-run-comes-within-2-frames-3423721/"}, {"titre": "Wikipédia (en) : Niftski", "url": "https://en.wikipedia.org/wiki/Niftski"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_tuyau, 'ma-peach', (SELECT id FROM univers WHERE slug = 'totally-spies'), 'texte', 'Une princesse qui change de mission', 'Les espionnes ont des gadgets ; la princesse du royaume a des costumes. Dans Princess Peach: Showtime!, sorti sur Switch le 22 mars 2024, elle tient enfin le premier rôle : sur la scène d’un théâtre, elle se transforme en détective qui interroge les témoins, en ninja qui se cache dans le décor, en voleuse, en escrimeuse ou en pâtissière, chaque costume changeant complètement la façon de jouer.

Sources :
- Nintendo : les transformations de Princess Peach: Showtime! : https://www.nintendo.com/my/news/article/4B6a1C79qwaPF2p9dtLoha
- Super Mario Wiki : Princess Peach: Showtime! : https://www.mariowiki.com/Princess_Peach_Showtime!', NULL, '{"sources": [{"titre": "Nintendo : les transformations de Princess Peach: Showtime!", "url": "https://www.nintendo.com/my/news/article/4B6a1C79qwaPF2p9dtLoha"}, {"titre": "Super Mario Wiki : Princess Peach: Showtime!", "url": "https://www.mariowiki.com/Princess_Peach_Showtime!"}]}', 'essentiel', 0, 1);

-- Liens sortants de Mario (poids admin de départ, RG05 : seuls comptent tant que le lien a été suivi moins de 20 fois)
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un bloc d’herbe parfaitement cubique, qui n’a rien à faire ici', NULL, 0.9, 1 FROM univers s, univers c WHERE s.slug = 'mario' AND c.slug = 'minecraft';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un tourbillon vert qui flotte dans le vide', NULL, 0.6, 1 FROM univers s, univers c WHERE s.slug = 'mario' AND c.slug = 'rick-morty';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un poudrier rose qui cache un gadget', NULL, 0.55, 1 FROM univers s, univers c WHERE s.slug = 'mario' AND c.slug = 'totally-spies';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Une guirlande de Noël qui clignote toute seule', NULL, 0.5, 1 FROM univers s, univers c WHERE s.slug = 'mario' AND c.slug = 'stranger-things';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un morceau de mur jaune qui bourdonne sous un néon', NULL, 0.4, 1 FROM univers s, univers c WHERE s.slug = 'mario' AND c.slug = 'backrooms';

-- Lunes de l'univers Mario (table lune, propre à cet univers : le jeu les lit aussi dans data/mario.json).
-- Elles ne passent pas par le filtrage RG09/RG10 : ce sont des objets à collecter, chacun avec un fait sourcé.

INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-tuyau', 'Au sommet du grand tuyau', 'Trois tuyaux comme un escalier. Le dernier est trop haut pour un seul saut.', 'toujours', 14, 5.9, 15, 'Son nom de famille vient d’un film', 'Pendant longtemps, le héros n’avait qu’un prénom. Interrogé par Game Informer, Shigeru Miyamoto raconte que les scénaristes du film hollywoodien de 1993 avaient besoin d’un nom de famille : puisqu’on parle des « Mario Bros. », quelqu’un a proposé « Mario ». Il dit avoir beaucoup ri en l’apprenant. En septembre 2015, lors des 30 ans de Super Mario Bros. au Japon, il a pourtant confirmé : son nom complet est Mario Mario, et son frère s’appelle Luigi Mario.', '[{"titre": "Game Informer : Miyamoto et Tezuka répondent aux questions des fans", "url": "https://gameinformer.com/b/features/archive/2015/09/10/miyamoto-tezuka-interview.aspx"}, {"titre": "Nintendo Everything : Miyamoto confirme « Mario Mario » (14 septembre 2015)", "url": "https://nintendoeverything.com/?p=218517"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-bloc', 'Le bloc qu’on ne voit pas', 'Entre le champignon rose et le chemin, quelque chose scintille dans le vide. Saute dessous.', 'bloc-cache', -6, 1.4, 13.6, 'Le premier niveau est un cours déguisé', 'World 1-1, le tout premier niveau de Super Mario Bros. (1985), a été pensé comme un tutoriel sans aucun texte. Miyamoto l’a raconté à Eurogamer en 2015 : tout y est placé pour que le joueur comprenne seul qu’il faut avancer vers la droite, sauter et frapper les blocs. Le premier ennemi devait même être une tortue, remplacée par un adversaire plus simple à éviter pour ne pas décourager dès les premières secondes. Presque toutes les mécaniques du jeu sont des variations de ce niveau.', '[{"titre": "Game Developer : comment Miyamoto a construit World 1-1", "url": "https://gamedeveloper.com/design/how-miyamoto-built-i-super-mario-bros-i-legendary-world-1-1"}, {"titre": "Wikipédia (en) : World 1-1", "url": "https://en.wikipedia.org/wiki/World_1-1"}, {"titre": "Business Insider : la tortue remplacée dans le premier niveau", "url": "https://www.businessinsider.in/the-mushrooms-in-super-mario-bros-got-their-name-because-a-programmer-completely-misinterpreted-what-they-were/articleshow/48977777.cms"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-pieces', 'Trente pièces', 'Ramasse 30 pièces sur l’île ou dans les blocs : une lune apparaîtra près de l’arrivée.', 'pieces:30', 0, 1.4, 33, '880 lunes, et pas une de plus', 'Super Mario Odyssey (2017) cache 880 lunes différentes. Le compteur peut monter jusqu’à 999, mais les 119 dernières s’achètent avec des pièces dans les boutiques du jeu. Pour voir la fin de l’histoire, 124 lunes suffisent : moins d’une sur sept.', '[{"titre": "Super Mario Wiki : listes des lunes de Super Mario Odyssey", "url": "https://www.mariowiki.com/Lists_of_Power_Moons"}, {"titre": "TheGamer : combien de temps pour finir Super Mario Odyssey", "url": "https://www.thegamer.com/super-mario-odyssey-how-long-to-beat/"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-pilon', 'La dalle étoile', 'Une dalle marquée d’une étoile, à l’est. Il faut frapper fort, avec tout le poids du corps.', 'pilon', 16, 1.5, -12, '52 choses à capturer', 'Dans Super Mario Odyssey, le chapeau vivant du héros lui permet de « capturer » des ennemis et des objets pour en prendre le contrôle. La liste officielle du jeu en compte 52 : une grenouille, un taxi, un tyrannosaure, une plaque d’égout, une lettre… et même Yoshi, en dernière position.', '[{"titre": "Super Mario Wiki : la capture et la liste des 52 captures", "url": "https://www.mariowiki.com/Capture"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-briques', 'La brique fêlée', 'Sur le socle de pierre à l’ouest, une brique n’est pas comme les autres. Écrase-la.', 'briques', -18, 1.6, -6, 'Il casse les briques avec le poing', 'On croit qu’il casse les briques avec la tête. En septembre 2015, pour les 30 ans de la série, Nintendo a fait répondre Shigeru Miyamoto aux mythes des fans en vidéo : non, c’est avec le poing levé. Dans la même vidéo, il confirme aussi que le nom du héros vient du propriétaire d’un entrepôt de Nintendo of America.', '[{"titre": "CinemaBlend : le créateur confirme une rumeur vieille de plusieurs décennies", "url": "https://cinemablend.com/games/Super-Mario-Bros-3-Designer-Confirms-Decades-Fan-Rumor-84877.html"}, {"titre": "GamesRadar : Miyamoto répond aux mythes de Mario (10 septembre 2015)", "url": "https://gamesradar.com/miyamoto-mario-myths"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-plume', 'L’îlot des nuages', 'Un îlot flotte au nord-ouest, loin du château. Personne ne saute aussi loin… à moins de planer.', 'toujours', -27, 8.6, -43, 'Les nuages sont des buissons', 'Dans Super Mario Bros. (1985), les nuages du ciel et les buissons du sol sont le même petit dessin, simplement repeint : blanc dans le ciel, vert au sol. La mémoire de la cartouche était si limitée que chaque image réutilisée faisait gagner de la place.', '[{"titre": "Today I Found Out : les nuages et les buissons de Super Mario Bros. sont les mêmes", "url": "https://www.todayifoundout.com/?p=52"}, {"titre": "Creative Bloq : ce détail de Super Mario Bros.", "url": "https://www.creativebloq.com/3d/video-game-design/this-sneaky-design-detail-in-super-mario-bros-has-blown-my-mind"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-chateau', 'En haut du donjon', 'Un escalier longe le château. Sur le toit, la tour centrale demande un saut de plus.', 'toujours', 0, 9.9, -35, 'Super Mario Bros. 3 est une pièce de théâtre', 'Le jeu de 1988 s’ouvre sur un rideau qui se lève, les blocs semblent vissés au décor et les plateformes pendent à des câbles. Les fans y voyaient une scène de théâtre. Le 10 septembre 2015, dans une vidéo de Nintendo UK, on demande à Miyamoto si tout le jeu n’était qu’un spectacle : il répond « oui ».', '[{"titre": "Game Informer : Super Mario Bros. 3 n’était qu’une pièce, selon Miyamoto", "url": "https://gameinformer.com/b/news/archive/2015/09/10/super-mario-bros-3-was-all-just-a-play-for-your-amusement-says-miyamoto.aspx"}, {"titre": "GamesRadar : Miyamoto répond aux mythes de Mario", "url": "https://gamesradar.com/miyamoto-mario-myths"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-anecdotes', 'La lune des curieux', 'Trouve toutes les anecdotes de l’île : une lune apparaîtra au-dessus de la fontaine.', 'anecdotes', 0, 3, 4, 'La première chanson avec des paroles', '« Jump Up, Super Star! », le thème de Super Mario Odyssey, est le premier morceau chanté de la série principale, selon Nintendo of America. L’équipe a essayé plusieurs styles avant de choisir un jazz joyeux, enregistré avec 17 musiciens. La musique est de Naoto Kubo ; la voix anglaise est celle de Kate Higgins (créditée Kate Davis) et la voix japonaise celle d’Aimi Mukohara.', '[{"titre": "Super Mario Wiki : écran-titre de Super Mario Odyssey (citation de Nintendo of America)", "url": "https://www.mariowiki.com/Title_Screen_(Super_Mario_Odyssey)"}, {"titre": "Super Mario Wiki : Jump Up, Super Star!", "url": "https://www.mariowiki.com/1-Up_Girl"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-champignon', 'Au-dessus du champignon rose', 'Le grand champignon rose fait rebondir. Tout en haut, il faut encore un petit coup de pouce.', 'toujours', -14, 11, 18, 'L’ennemi champignon a été créé en dernier', 'Le petit ennemi en forme de champignon de Super Mario Bros. a été ajouté à la toute fin du développement, raconte Takashi Tezuka dans les entretiens « Iwata demande ». Miyamoto voulait un « mauvais champignon » pour répondre au bon champignon qui fait grandir. Tezuka précise que c’est un shiitaké ; son nom japonais, Kuribō, vient pourtant de « kuri », la châtaigne, parce qu’un programmeur avait pris le dessin pour une châtaigne.', '[{"titre": "HotHardware : Miyamoto explique la conception de World 1-1", "url": "https://hothardware.com/news/gaming-legend-shigeru-miyamoto-explains-design-philosophy-behind-super-mario-bros-world-1-1"}, {"titre": "Nintendo (Iwata demande) : appliquer une idée à la terre et au ciel", "url": "https://nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-New-Super-Mario-Bros-Wii/Volume-2/5-Applying-A-Single-Idea-To-Both-Land-And-Sky/5-Applying-A-Single-Idea-To-Both-Land-And-Sky-233080.html"}, {"titre": "Business Insider : l’origine du nom japonais de l’ennemi", "url": "https://www.businessinsider.in/the-mushrooms-in-super-mario-bros-got-their-name-because-a-programmer-completely-misinterpreted-what-they-were/articleshow/48977777.cms"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-turbo', 'L’îlot de l’ouest', 'À l’ouest, un îlot flotte au-delà du bord. Prends de l’élan, saute… et fonce.', 'toujours', -49, 3.2, -2, 'Une nouvelle voix après 27 ans', 'Charles Martinet a prêté sa voix au héros dans les jeux depuis Super Mario 64 (1996). En août 2023, Nintendo annonce qu’il arrête ce rôle pour devenir « ambassadeur Mario ». Sa relève, Kevin Afghani, a été révélée en octobre 2023, juste avant la sortie de Super Mario Bros. Wonder le 20 octobre.', '[{"titre": "AWN : Nintendo annonce le nouvel acteur de Mario", "url": "https://awn.com/news/nintendo-announces-new-mario-voice-actor"}, {"titre": "Nintendo Life : qui est la voix de Mario aujourd’hui ?", "url": "https://www.nintendolife.com/guides/who-is-the-voice-of-mario-now-super-mario-voice-actors-past-and-present"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-tableaux', 'Les quatre tableaux', 'Entre dans le château par la grande porte. Quatre tableaux ondulent quand on s’en approche : va les voir tous.', 'tableaux', 0, 1.6, -34.4, 'Des tableaux qui servent de portes', 'Dans Super Mario 64 (1996), le château de la princesse sert de carrefour : pour rejoindre la plupart des niveaux, on saute à l’intérieur des tableaux accrochés aux murs. Super Mario Odyssey (2017) reprend l’idée : des tableaux, souvent cachés, font voyager d’un royaume à l’autre. Et dans Odyssey, le château du royaume Champignon reprend le plan de celui de Super Mario 64.', '[{"titre": "Super Mario Wiki : les tableaux (Super Mario 64, Super Mario Odyssey)", "url": "https://mariowiki.com/Painting"}, {"titre": "Wikipédia (en) : Super Mario 64", "url": "https://en.wikipedia.org/wiki/Super_Mario_64"}, {"titre": "Super Mario Wiki : le royaume Champignon de Super Mario Odyssey", "url": "https://www.mariowiki.com/Mushroom_Kingdom_(Super_Mario_Odyssey)"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-phare', 'En haut du phare', 'Sur l’île-plage, un escalier tourne autour du phare. Le toit de la lanterne est encore un peu plus haut.', 'toujours', 58.5, 11.1, 11, 'Une mer qui pétille', 'Dans Super Mario Odyssey, le royaume de la mer et sa ville, Bubblaine, bordent une mer gazeuse. Quatre fontaines projettent l’eau de mer vers une tour de verre, où elle devient une boisson : l’eau pétillante (Sparkle Water). La ville s’inspire de la Côte d’Azur, et son nom japonais, Shuwashuwāna, vient du pétillement d’une boisson gazeuse.', '[{"titre": "Super Mario Wiki : le royaume de la mer (Seaside Kingdom)", "url": "https://www.mariowiki.com/Seaside_Kingdom"}, {"titre": "Super Mario Wiki : Sparkle Water", "url": "https://www.mariowiki.com/Sparkle_Water"}, {"titre": "Mario Wiki (Fandom) : Bubblaine", "url": "https://mario.fandom.com/wiki/Bubblaine"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-lagon', 'Le geyser du lagon', 'Nage jusqu’au milieu du lagon : le geyser t’enverra dans les airs.', 'toujours', 51, 8.2, 23, 'Le jet d’eau s’appelle J.E.T. en français', 'Dans Super Mario Sunshine (2002), le héros nettoie une île tropicale avec un appareil à eau porté sur le dos. En anglais, c’est F.L.U.D.D., pour Flash Liquidizer Ultra Dousing Device ; en français, il devient J.E.T., le « Jerrycan Expérimental Transformable ». Pendant le développement, une buse en forme de pistolet à eau a même été abandonnée à cause d’une polémique aux États-Unis.', '[{"titre": "Super Mario Wiki : F.L.U.D.D.", "url": "https://www.mariowiki.com/F.L.U.D.D."}, {"titre": "SmashWiki : F.L.U.D.D. (noms dans les autres langues, dont J.E.T.)", "url": "https://www.ssbwiki.com/High_Pressure_F.L.U.D.D."}, {"titre": "Super Mario Wiki : les buses de F.L.U.D.D. et le pistolet à eau abandonné", "url": "https://www.mariowiki.com/Nozzle"}]');
INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, 'm-bouboules', 'Cinq Bouboules', 'Des boules de laine se promènent sur l’île et te foncent dessus. Saute-leur sur la tête : à la cinquième, une lune apparaît près de l’arrivée.', 'bouboules:5', 7, 1.4, 31, 'Une seule image pour marcher', 'Dans Super Mario Bros. (1985), le petit ennemi champignon n’a qu’un seul dessin. Pour le faire marcher, le jeu retourne cette image de gauche à droite, encore et encore : c’est ce qui lui donne sa démarche un peu bancale. Le manuel américain le présentait comme un champignon qui a trahi le royaume Champignon pour rejoindre l’armée des tortues. Trente-deux ans plus tard, dans Super Mario Odyssey, on peut le capturer et empiler ses semblables en une tour qui marche.', '[{"titre": "Wikipédia (en) : Goomba (animation et apparitions)", "url": "https://en.wikipedia.org/wiki/Goomba"}, {"titre": "Super Mario Wiki : Goomba (création, manuel de Super Mario Bros.)", "url": "https://www.mariowiki.com/Goomba"}]');

-- Données de test : univers Stranger Things (SAÉ 301 Multivers Escape)
-- Généré par outils/generer-sql.mjs à partir de data/stranger-things.json. À importer après 01-structure.sql et 02-donnees-communes.sql.
-- pos_x = x et pos_y = z dans le monde 3D (le site calcule la hauteur du sol).

SET NAMES utf8mb4;

INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, 'Hawkins, 1983', 'Une petite ville du Midwest posée sur une île flottante, basculée dans le Monde à l’envers : ciel d’orage rouge, spores en suspension, lianes sur les murs et ombres qui rôdent. Rue principale avec cinéma, salle d’arcade et diner, collège, centre commercial, maison isolée dans les bois, cabane, carrière et laboratoire national clôturé. Des gaufres ramènent le Hawkins normal pendant une minute. Au fond du laboratoire, un objet venu d’un autre univers attend devant la faille.', NULL FROM univers WHERE slug = 'stranger-things';
SET @scene := LAST_INSERT_ID();

INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-affichage', 'anecdote', 'Panneau d’affichage de la ville', 'Panneau d’affichage en bois couvert d’annonces, sur le trottoir à l’entrée de la ville : quiz sur le premier titre de la série', 5.7, 84);
SET @p_affichage := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-jukebox', 'anecdote', 'Juke-box du diner', 'Juke-box lumineux au fond du diner : la chanson de 1985 devenue numéro 1 en 2022, avec un curseur avant / après', 20.2, 46.4);
SET @p_jukebox := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-synthe', 'anecdote', 'Synthétiseur de la salle d’arcade', 'Synthétiseur analogique posé sur un pied, près de l’entrée de la salle d’arcade : son jouable, formes d’onde et filtre', -10.6, 25.2);
SET @p_synthe := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-boite', 'anecdote', 'Boîte aux lettres de la maison des bois', 'Boîte aux lettres en métal sur un poteau, au bout du chemin de la petite maison isolée dans les bois', -10.4, -68.6);
SET @p_boite := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-cabine', 'anecdote', 'Cabine téléphonique des voyageurs', 'Cabine téléphonique sur le trottoir de la rue principale : une anecdote qui dépend de l’univers par lequel tu es entré', 5.9, 42.6);
SET @p_cabine := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-objet', 'portail', 'Objet étrange devant la faille', 'Objet-portail : un objet venu d’un autre univers, posé devant la faille rouge au fond du hall du laboratoire', -80, -86.6);
SET @p_objet := LAST_INSERT_ID();

INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_affichage, 'st-montauk', NULL, 'quiz', 'La série devait s’appeler Montauk', 'Avant de devenir Stranger Things, le projet des frères Duffer s’appelait « Montauk » et se passait à Long Island, près de New York. Le titre reprenait le « projet Montauk », une théorie du complot sur des expériences secrètes qui auraient eu lieu dans une ancienne base militaire de cette ville. L’histoire a ensuite été déplacée dans une petite ville inventée de l’Indiana : Hawkins. Coïncidence ou clin d’œil, l’un des soldats du film Predator (1987) porte déjà ce nom.

Sources :
- Yahoo News : 10 choses à savoir sur Stranger Things (titre Montauk, Long Island, nom de Hawkins) : https://uk.news.yahoo.com/10-things-might-not-know-stranger-things-142823706.html
- Showbiz Cheat Sheet : le titre de départ de la série : https://www.cheatsheet.com/news/stranger-things-completely-different-title-hit-netflix.html
- HowStuffWorks : 16 anecdotes sur Stranger Things : https://entertainment.howstuffworks.com/stranger-things-16-cool-facts-you-probably-didnt-know.htm', NULL, '{"question": "Sous quel titre la série a-t-elle d’abord été imaginée ?", "choix": ["Montauk", "Hawkins", "Le Monde à l’envers", "Indiana 1983"], "bonne": 0, "sources": [{"titre": "Yahoo News : 10 choses à savoir sur Stranger Things (titre Montauk, Long Island, nom de Hawkins)", "url": "https://uk.news.yahoo.com/10-things-might-not-know-stranger-things-142823706.html"}, {"titre": "Showbiz Cheat Sheet : le titre de départ de la série", "url": "https://www.cheatsheet.com/news/stranger-things-completely-different-title-hit-netflix.html"}, {"titre": "HowStuffWorks : 16 anecdotes sur Stranger Things", "url": "https://entertainment.howstuffworks.com/stranger-things-16-cool-facts-you-probably-didnt-know.htm"}]}', 'essentiel', 1, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_jukebox, 'st-kate', NULL, 'avant_apres', 'Une chanson de 1985, numéro 1 en 2022', '« Running Up That Hill », de Kate Bush, sort en août 1985 et monte jusqu’à la 3e place du classement britannique. En 2022, la saison 4 en fait la chanson préférée d’une des héroïnes : le titre est écouté en masse et devient numéro 1 au Royaume-Uni le 17 juin 2022, 37 ans après sa sortie. Kate Bush bat trois records d’un coup : 44 ans entre ses deux numéros 1 (le premier, « Wuthering Heights », date de 1978), le plus long délai pour qu’un titre atteigne la 1re place, et l’artiste féminine la plus âgée à être numéro 1, à 63 ans.

Sources :
- Official Charts : la fiche de Running Up That Hill (3e en 1985, 1re en 2022) : https://officialcharts.com/songs/kate-bush-running-up-that-hill/
- Official Charts : Kate Bush numéro 1 et triple recordwoman : https://www.officialcharts.com/chart-news/kate-bushs-running-up-that-hill-is-official-charts-number-1-single-singer-becomes-3-x-official-charts-record-breaker-with-stranger-things-success__36605
- Guinness World Records : les records battus par la chanson : https://www.guinnessworldrecords.com/news/2022/6/kate-bushs-running-up-that-hill-breaks-records-after-stranger-things-success-708717
- NME : numéro 1, 37 ans après sa sortie : https://www.nme.com/news/music/kate-bush-reaches-number-one-with-running-up-that-hill-37-years-after-release-3250046', NULL, '{"avant": {"annee": 1985, "place": 3, "age": 27, "label": "Sortie du single"}, "apres": {"annee": 2022, "place": 1, "age": 63, "label": "Après la saison 4"}, "sources": [{"titre": "Official Charts : la fiche de Running Up That Hill (3e en 1985, 1re en 2022)", "url": "https://officialcharts.com/songs/kate-bush-running-up-that-hill/"}, {"titre": "Official Charts : Kate Bush numéro 1 et triple recordwoman", "url": "https://www.officialcharts.com/chart-news/kate-bushs-running-up-that-hill-is-official-charts-number-1-single-singer-becomes-3-x-official-charts-record-breaker-with-stranger-things-success__36605"}, {"titre": "Guinness World Records : les records battus par la chanson", "url": "https://www.guinnessworldrecords.com/news/2022/6/kate-bushs-running-up-that-hill-breaks-records-after-stranger-things-success-708717"}, {"titre": "NME : numéro 1, 37 ans après sa sortie", "url": "https://www.nme.com/news/music/kate-bush-reaches-number-one-with-running-up-that-hill-37-years-after-release-3250046"}]}', 'essentiel', 2, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_synthe, 'st-generique', NULL, 'son', 'Un générique né sur des synthés analogiques', 'La musique du générique est signée Kyle Dixon et Michael Stein, membres du groupe texan S U R V I V E, connu pour ses synthétiseurs analogiques. Les frères Duffer les ont contactés après avoir entendu leur musique dans le film The Guest. Ce générique leur a valu l’Emmy de la meilleure musique de générique en 2017. Les lettres rouges du titre, dessinées par le studio Imaginary Forces avec la police ITC Benguiat, s’inspirent des couvertures des romans de Stephen King des années 80.

Sources :
- Television Academy (Emmys) : Kyle Dixon, Emmy 2017 de la musique de générique : https://www.emmys.com/bios/kyle-dixon
- Wikipédia (en) : la musique de Stranger Things : https://en.wikipedia.org/wiki/Music_of_Stranger_Things
- Apple Music : biographie de Kyle Dixon et Michael Stein (The Guest, synthétiseurs) : https://music.apple.com/ng/artist/kyle-dixon-michael-stein/1143131681
- Art of the Title : le générique d’Imaginary Forces (ITC Benguiat, Stephen King) : https://www.artofthetitle.com/title/stranger-things', NULL, '{"formes": [{"id": "sawtooth", "nom": "Dent de scie"}, {"id": "square", "nom": "Carré"}, {"id": "triangle", "nom": "Triangle"}], "notes": [50, 53, 57, 62, 60, 57, 53, 57], "tempo": 118, "transcription": "Huit notes jouées en boucle (ré, fa, la, ré, do, la, fa, la) : un arpège en ré mineur créé pour cette scène. Le curseur du filtre rend le son plus sourd ou plus brillant, comme le bouton « cutoff » d’un synthétiseur analogique.", "sources": [{"titre": "Television Academy (Emmys) : Kyle Dixon, Emmy 2017 de la musique de générique", "url": "https://www.emmys.com/bios/kyle-dixon"}, {"titre": "Wikipédia (en) : la musique de Stranger Things", "url": "https://en.wikipedia.org/wiki/Music_of_Stranger_Things"}, {"titre": "Apple Music : biographie de Kyle Dixon et Michael Stein (The Guest, synthétiseurs)", "url": "https://music.apple.com/ng/artist/kyle-dixon-michael-stein/1143131681"}, {"titre": "Art of the Title : le générique d’Imaginary Forces (ITC Benguiat, Stephen King)", "url": "https://www.artofthetitle.com/title/stranger-things"}]}', 'riche', 3, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_boite, 'st-maison', NULL, 'objet', 'La maison des bois existe vraiment', 'La maison isolée où vit l’une des familles de la série est une vraie maison de Fayetteville, en Géorgie, construite vers 1900. Elle a été mise en vente en 2022 pour environ 300 000 dollars, rachetée grâce à un financement participatif, et elle se loue aujourd’hui sur Airbnb. Comme presque toute la série, Hawkins a été tournée en Géorgie : son centre-ville est celui de Jackson, une petite ville au sud d’Atlanta.

Sources :
- The Atlanta Journal-Constitution : la maison mise en vente à Fayetteville : https://ajc.com/life/private-quarters/stranger-things-byers-house-for-sale-in-fayetteville-georgia/RF4D67NEJRCDTI5YKW45PHL75I
- Atlanta News First : la maison disponible sur Airbnb (2024) : https://www.atlantanewsfirst.com/2024/10/29/photos-byers-house-stranger-things-now-available-airbnb-fayetteville/
- NME : la maison de la série à vendre : https://www.nme.com/news/tv/stranger-things-the-byers-family-home-is-up-for-sale-3316038
- Yahoo : les lieux de tournage de la série (Jackson, Géorgie) : https://www.yahoo.com/entertainment/tv/articles/where-stranger-things-filmed-locations-123000953.html', NULL, '{"action": "ouvrir", "sources": [{"titre": "The Atlanta Journal-Constitution : la maison mise en vente à Fayetteville", "url": "https://ajc.com/life/private-quarters/stranger-things-byers-house-for-sale-in-fayetteville-georgia/RF4D67NEJRCDTI5YKW45PHL75I"}, {"titre": "Atlanta News First : la maison disponible sur Airbnb (2024)", "url": "https://www.atlantanewsfirst.com/2024/10/29/photos-byers-house-stranger-things-now-available-airbnb-fayetteville/"}, {"titre": "NME : la maison de la série à vendre", "url": "https://www.nme.com/news/tv/stranger-things-the-byers-family-home-is-up-for-sale-3316038"}, {"titre": "Yahoo : les lieux de tournage de la série (Jackson, Géorgie)", "url": "https://www.yahoo.com/entertainment/tv/articles/where-stranger-things-filmed-locations-123000953.html"}], "consigne": "Trouve la boîte aux lettres au bout du chemin de la petite maison isolée dans les bois."}', 'riche', 4, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_cabine, 'st-demogorgon', (SELECT id FROM univers WHERE slug = 'stranger-things'), 'texte', 'Un nom emprunté à Donjons et Dragons', 'Dans le premier épisode, les garçons jouent à Donjons et Dragons au sous-sol. Quand une créature s’en prend à la ville, ils lui donnent le nom du pire monstre de leur partie : le Démogorgon. Dans le jeu, ce seigneur démon à deux têtes existe depuis 1976 et le supplément Eldritch Wizardry, et son nom vient de bien plus loin, de textes anciens et médiévaux. Les deux créatures ne se ressemblent pas du tout : seul le nom a été emprunté.

Sources :
- Wikipédia (en) : Demogorgon, des textes anciens à Donjons et Dragons : https://www.wikipedia.org/wiki/Demogorgon
- Wizards of the Coast : la légende du Démogorgon dans Donjons et Dragons : https://dnd.wizards.com/lore/demogorgon
- Mental Floss : l’histoire du Démogorgon : https://www.mentalfloss.com/article/87800/otherworldly-history-demogorgon', NULL, '{"sources": [{"titre": "Wikipédia (en) : Demogorgon, des textes anciens à Donjons et Dragons", "url": "https://www.wikipedia.org/wiki/Demogorgon"}, {"titre": "Wizards of the Coast : la légende du Démogorgon dans Donjons et Dragons", "url": "https://dnd.wizards.com/lore/demogorgon"}, {"titre": "Mental Floss : l’histoire du Démogorgon", "url": "https://www.mentalfloss.com/article/87800/otherworldly-history-demogorgon"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_cabine, 'st-skins', (SELECT id FROM univers WHERE slug = 'minecraft'), 'texte', 'Hawkins en blocs', 'Le 27 octobre 2017, jour de la sortie de la saison 2, Mojang a publié un pack de skins officiel Stranger Things pour Minecraft : 52 skins des personnages des deux premières saisons, vendus environ 3 dollars sur les versions Bedrock, sur Nintendo Switch et sur PlayStation 4. Tu viens de quitter le monde en blocs : ici, tout est arrondi.

Sources :
- Neowin : le pack de 52 skins Stranger Things pour Minecraft : https://www.neowin.net/news/stranger-things-skin-pack-now-available-for-minecraft/
- Nintendo : le pack sur Minecraft Nintendo Switch Edition (27/10/2017) : https://nintendo.co.uk/DLC/Stranger-Things-Skin-Pack-1365634.html
- Engadget : Stranger Things débarque dans les skins de Minecraft : https://www.engadget.com/2017/10/27/stranger-things-invades-minecraft-skin-packs/', NULL, '{"sources": [{"titre": "Neowin : le pack de 52 skins Stranger Things pour Minecraft", "url": "https://www.neowin.net/news/stranger-things-skin-pack-now-available-for-minecraft/"}, {"titre": "Nintendo : le pack sur Minecraft Nintendo Switch Edition (27/10/2017)", "url": "https://nintendo.co.uk/DLC/Stranger-Things-Skin-Pack-1365634.html"}, {"titre": "Engadget : Stranger Things débarque dans les skins de Minecraft", "url": "https://www.engadget.com/2017/10/27/stranger-things-invades-minecraft-skin-packs/"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_cabine, 'st-jeu', (SELECT id FROM univers WHERE slug = 'mario'), 'texte', 'Un jeu 16 bits sorti le même jour que la saison 3', 'Stranger Things 3: The Game, un jeu d’aventure en coopération au style 16 bits façon Super Nintendo, est sorti le 4 juillet 2019, le jour même de la mise en ligne de la saison 3. Sa date avait été annoncée pendant une présentation Nintendo consacrée aux jeux indépendants, en mars 2019. On y explore Hawkins avec douze personnages jouables.

Sources :
- Gematsu : Stranger Things 3: The Game sort le 4 juillet : https://gematsu.com/2019/03/stranger-things-3-the-game-launches-july-4
- Metro US (Variety) : douze personnages jouables : https://metro.us/stranger-things-3-video-game-coming-in-july
- MobileSyrup : un style 16 bits façon Super Nintendo : https://mobilesyrup.com/?p=609484', NULL, '{"sources": [{"titre": "Gematsu : Stranger Things 3: The Game sort le 4 juillet", "url": "https://gematsu.com/2019/03/stranger-things-3-the-game-launches-july-4"}, {"titre": "Metro US (Variety) : douze personnages jouables", "url": "https://metro.us/stranger-things-3-video-game-coming-in-july"}, {"titre": "MobileSyrup : un style 16 bits façon Super Nintendo", "url": "https://mobilesyrup.com/?p=609484"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_cabine, 'st-mall', (SELECT id FROM univers WHERE slug = 'backrooms'), 'texte', 'Un centre commercial vide, rempli pour la série', 'Pour la saison 3, l’équipe a transformé une aile désertée du Gwinnett Place Mall, un vrai centre commercial de Duluth, en Géorgie, ouvert en 1984, en centre commercial flambant neuf des années 80. Le tournage y a duré de mai à novembre 2018. Une fois les décors retirés, il est redevenu ce qu’il était : des couloirs vides et silencieux, comme ceux que tu viens de quitter.

Sources :
- Wikipédia (en) : Gwinnett Place Mall : https://en.wikipedia.org/wiki/Gwinnett_Place_Mall
- TMZ : le vrai centre commercial du tournage est vide : https://www.tmz.com/2019/07/09/stranger-things-starcourt-mall-real-vacant-dont-visit-torn-down/
- The Architect’s Newspaper : le décor du centre commercial : https://www.archpaper.com/?p=265296', NULL, '{"sources": [{"titre": "Wikipédia (en) : Gwinnett Place Mall", "url": "https://en.wikipedia.org/wiki/Gwinnett_Place_Mall"}, {"titre": "TMZ : le vrai centre commercial du tournage est vide", "url": "https://www.tmz.com/2019/07/09/stranger-things-starcourt-mall-real-vacant-dont-visit-torn-down/"}, {"titre": "The Architect’s Newspaper : le décor du centre commercial", "url": "https://www.archpaper.com/?p=265296"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_cabine, 'st-labo', (SELECT id FROM univers WHERE slug = 'rick-morty'), 'texte', 'Le vrai laboratoire a été démoli', 'Les extérieurs du laboratoire national de Hawkins ont été filmés au bâtiment A du campus Briarcliff de l’université Emory, à Atlanta : un ancien hôpital psychiatrique, le Georgia Mental Health Institute, racheté par l’université en 1998 puis laissé à l’abandon. Le bâtiment a été démoli en 2026. Un labo secret dans un hôpital désaffecté : de quoi plaire à un savant fou.

Sources :
- Université Emory : les tournages sur le campus Briarcliff : https://news.emory.edu/features/2022/05/scene-campus
- Wikipédia (en) : Georgia Mental Health Institute : https://wikipedia.com/wiki/Georgia_Mental_Health_Institute
- Atlanta News First : l’hôpital abandonné du tournage est démoli (2026) : https://www.atlantanewsfirst.com/2026/11/12/emory-owned-abandoned-hospital-used-stranger-things-demolished/', NULL, '{"sources": [{"titre": "Université Emory : les tournages sur le campus Briarcliff", "url": "https://news.emory.edu/features/2022/05/scene-campus"}, {"titre": "Wikipédia (en) : Georgia Mental Health Institute", "url": "https://wikipedia.com/wiki/Georgia_Mental_Health_Institute"}, {"titre": "Atlanta News First : l’hôpital abandonné du tournage est démoli (2026)", "url": "https://www.atlantanewsfirst.com/2026/11/12/emory-owned-abandoned-hospital-used-stranger-things-demolished/"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_cabine, 'st-ecole', (SELECT id FROM univers WHERE slug = 'totally-spies'), 'texte', 'Un vrai lycée fermé pour l’école de Hawkins', 'Le collège et le lycée de Hawkins sont un seul et même bâtiment : l’ancien Patrick Henry High School de Stockbridge, en Géorgie, fermé en 2015 puis loué pour des tournages. Avant sa démolition, la ville a voulu garder les briques de la façade où l’on lisait le nom du lycée de la série. Des élèves qui sauvent le monde après les cours : ça te rappelle quelqu’un ?

Sources :
- Wikipédia (en) : Patrick Henry High School (Stockbridge) : https://en.wikipedia.org/wiki/Patrick_Henry_High_School_(Stockbridge,_Georgia)
- The Atlanta Journal-Constitution : Stockbridge veut sauver un morceau de l’école : https://ajc.com/news/atlanta-news/stockbridge-seeking-to-save-a-piece-of-stranger-things-school/GF24747D4JF6VBUVNDHBO7TBOY
- Odd Stops : le lieu de tournage du collège et du lycée : https://oddstops.com/hawkins-middle-school', NULL, '{"sources": [{"titre": "Wikipédia (en) : Patrick Henry High School (Stockbridge)", "url": "https://en.wikipedia.org/wiki/Patrick_Henry_High_School_(Stockbridge,_Georgia)"}, {"titre": "The Atlanta Journal-Constitution : Stockbridge veut sauver un morceau de l’école", "url": "https://ajc.com/news/atlanta-news/stockbridge-seeking-to-save-a-piece-of-stranger-things-school/GF24747D4JF6VBUVNDHBO7TBOY"}, {"titre": "Odd Stops : le lieu de tournage du collège et du lycée", "url": "https://oddstops.com/hawkins-middle-school"}]}', 'essentiel', 0, 1);

-- Liens sortants de Stranger Things (poids admin de départ, RG05 : seuls comptent tant que le lien a été suivi moins de 20 fois)
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un morceau de moquette jaune et humide qui bourdonne sous un néon', NULL, 0.8, 1 FROM univers s, univers c WHERE s.slug = 'stranger-things' AND c.slug = 'backrooms';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un tourbillon vert qui flotte devant la faille', NULL, 0.7, 1 FROM univers s, univers c WHERE s.slug = 'stranger-things' AND c.slug = 'rick-morty';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un bloc d’herbe parfaitement cubique, tombé par la faille', NULL, 0.55, 1 FROM univers s, univers c WHERE s.slug = 'stranger-things' AND c.slug = 'minecraft';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un poudrier rose qui cache un gadget', NULL, 0.45, 1 FROM univers s, univers c WHERE s.slug = 'stranger-things' AND c.slug = 'totally-spies';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Une pièce d’or étoilée qui tourne toute seule devant la faille', NULL, 0.4, 1 FROM univers s, univers c WHERE s.slug = 'stranger-things' AND c.slug = 'mario';

-- Données de test : univers Backrooms (SAÉ 301 Multivers Escape)
-- Généré par outils/generer-sql.mjs à partir de data/backrooms.json. À importer après 01-structure.sql et 02-donnees-communes.sql.
-- Une scène : le niveau 0, qui se répète à l’infini dans le jeu (carré de 126 m de côté qui boucle sur lui-même).
-- pos_x = x et pos_y = z dans le monde 3D, en mètres. Le sol est plat, sauf l’escalier.

SET NAMES utf8mb4;

INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, 'Le niveau 0', 'Des pièces jaunes vides qui se répètent à l’infini : moquette humide, papier peint jauni, néons qui grésillent. Des murs poussent là où il ne faut pas, une voiture sort du plafond et un escalier monte dans le vide. Un interrupteur peut tout éteindre.', NULL FROM univers WHERE slug = 'backrooms';
SET @scene := LAST_INSERT_ID();

INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-sortie', 'anecdote', 'Écritures « SORTIE ? » au mur', 'Flèches et mot « SORTIE ? » tracés au feutre noir sur le papier peint jaune, à côté d’un couloir : quiz sur l’origine de la légende', 70.5, 57.18);
SET @p_sortie := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-empreintes', 'anecdote', 'Empreintes de chaussures', 'Traces humides de chaussures sur la moquette, qui sortent d’un mur : elles n’apparaissent qu’après avoir éteint puis rallumé la lumière', 55.5, 70.5);
SET @p_empreintes := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-neon', 'anecdote', 'Néon qui clignote', 'Dalle lumineuse du plafond qui grésille et clignote : anecdote sonore jouable sur le bourdonnement des néons', 70.5, 67.5);
SET @p_neon := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-photo', 'anecdote', 'Photo jaunie punaisée', 'Vieille photo punaisée au mur, montrant une pièce jaune vide : avant et après le lieu de la photo d’origine', 80.82, 73.5);
SET @p_photo := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-plan', 'anecdote', 'Plan d’évacuation', 'Plan d’évacuation encadré au mur : un labyrinthe couvert de points « Vous êtes ici », sans aucune sortie', 49.5, 54.18);
SET @p_plan := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-mur', 'anecdote', 'Mur qui flotte', 'Pan de mur tapissé suspendu dans le vide, qui ne touche ni le sol ni le plafond', 82.5, 55.5);
SET @p_mur := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-escalier', 'anecdote', 'Escalier qui monte dans le plafond', 'Escalier recouvert de moquette qui monte et disparaît dans le plafond : en haut, on se retrouve en bas', 43.5, 76.5);
SET @p_escalier := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-voiture', 'anecdote', 'Voiture dans le plafond', 'Avant d’une berline américaine des années 1970 qui dépasse du plafond, capot vers le bas, au milieu des dalles cassées', 88.5, 67.5);
SET @p_voiture := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-cassette', 'anecdote', 'Cassette VHS au sol', 'Cassette vidéo VHS abandonnée sur la moquette, avec une étiquette manuscrite et un bout de bande déroulé', 61.5, 82.5);
SET @p_cassette := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-porte', 'anecdote', 'Porte qui donne sur un mur', 'Porte entrouverte posée contre le mur : derrière, il n’y a que le même papier peint', 73.5, 86.82);
SET @p_porte := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-objet', 'portail', 'Pistolet à portail', 'Objet-portail : un pistolet à portail vert, posé sur la moquette dans la zone sans lumière, aux murs sales', 34.5, 37.5);
SET @p_objet := LAST_INSERT_ID();

INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_sortie, 'br-origine', NULL, 'quiz', 'Une légende née sur un forum', 'Le 12 mai 2019, sur le forum anonyme 4chan, la rubrique consacrée au paranormal (/x/) lance un fil : il faut poster des images qui donnent l’impression que quelque chose cloche. Une photo de pièces jaunes vides y circule, et un anonyme invente l’histoire : en « noclippant » hors de la réalité au mauvais endroit, on tombe dans les Backrooms, avec leur moquette humide, leur jaune partout et le bourdonnement sans fin des néons.

Sources :
- Wikipédia (en) : The Backrooms : https://en.wikipedia.org/wiki/The_Backrooms
- Vice : comment une photo de bureau est devenue un croque-mitaine d’Internet : https://www.vice.com/en/article/is-the-backrooms-real', NULL, '{"question": "Où est née la légende des Backrooms ?", "choix": ["Sur un forum anonyme, en 2019", "Dans un jeu vidéo d’horreur sorti en 1998", "Dans un roman de Stephen King", "Dans un épisode de série télévisée"], "bonne": 0, "sources": [{"titre": "Wikipédia (en) : The Backrooms", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}, {"titre": "Vice : comment une photo de bureau est devenue un croque-mitaine d’Internet", "url": "https://www.vice.com/en/article/is-the-backrooms-real"}]}', 'essentiel', 1, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_empreintes, 'br-kane', NULL, 'objet', 'Une fausse cassette, un vrai phénomène', 'En janvier 2022, Kane Parsons, 16 ans, publie sur YouTube « The Backrooms (Found Footage) » : une fausse vidéo de caméscope tournée dans ces couloirs. Tout est fabriqué sur ordinateur avec Blender, un logiciel 3D gratuit, et After Effects ; le décor lui a demandé environ un mois. La vidéo dépasse les 78 millions de vues et lance une web-série qui en cumule plus de 197 millions.

Sources :
- Wikipédia (en) : The Backrooms (Kane Parsons et la web-série) : https://en.wikipedia.org/wiki/The_Backrooms
- Rotten Tomatoes : tout ce qu’on sait sur le film Backrooms : https://editorial.rottentomatoes.com/article/everything-we-know-about-backrooms/', NULL, '{"action": "eteindre-rallumer", "attente": 5, "sources": [{"titre": "Wikipédia (en) : The Backrooms (Kane Parsons et la web-série)", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}, {"titre": "Rotten Tomatoes : tout ce qu’on sait sur le film Backrooms", "url": "https://editorial.rottentomatoes.com/article/everything-we-know-about-backrooms/"}], "consigne": "Quelqu’un est passé pendant que la lumière était éteinte. Les traces sortent tout droit du mur."}', 'essentiel', 2, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_neon, 'br-bourdon', NULL, 'son', 'Le bourdonnement des néons', 'Le bourdonnement des vieux néons ne vient pas du tube mais de son ballast magnétique : sa bobine se dilate et se contracte deux fois par cycle du courant. En Europe, où le courant alterne à 50 Hz, le néon chante donc à 100 Hz ; aux États-Unis (60 Hz), il chante à 120 Hz, le son décrit par la légende. Depuis le début des années 2000, les nouvelles installations n’utilisent plus de ballasts magnétiques.

Sources :
- Make: pourquoi les néons bourdonnent-ils ? : https://makezine.com/article/maker-news/ask-make-why-do-flourescent-lights/
- Wikipédia (en) : lampes fluorescentes et santé (ballasts magnétiques, 100 et 120 Hz) : https://en.wikipedia.org/wiki/Fluorescent_lamps_and_health', NULL, '{"tons": [{"hz": 100, "nom": "Europe · 100 Hz"}, {"hz": 120, "nom": "États-Unis · 120 Hz"}], "transcription": "Deux bourdonnements graves et continus : le premier à 100 Hz, le second à 120 Hz, un peu plus aigu.", "sources": [{"titre": "Make: pourquoi les néons bourdonnent-ils ?", "url": "https://makezine.com/article/maker-news/ask-make-why-do-flourescent-lights/"}, {"titre": "Wikipédia (en) : lampes fluorescentes et santé (ballasts magnétiques, 100 et 120 Hz)", "url": "https://en.wikipedia.org/wiki/Fluorescent_lamps_and_health"}]}', 'riche', 3, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_photo, 'br-photo', NULL, 'avant_apres', 'La vraie pièce jaune', 'La photo d’origine a été retrouvée en mai 2024 par une communauté Discord. Elle a été prise le 12 juin 2002, pendant les travaux d’un ancien magasin de meubles d’Oshkosh, dans le Wisconsin, puis publiée en mars 2003 sur le blog de chantier d’un magasin de modélisme. Les cloisons jaunes ont disparu depuis : la pièce est devenue une piste de voitures télécommandées.

Sources :
- Wikipédia (en) : The Backrooms (origine de la photo) : https://en.wikipedia.org/wiki/The_Backrooms
- Boing Boing : la photo d’origine identifiée à Oshkosh : https://boingboing.net/2024/05/30/original-backrooms-photo-of-yellowing-office-dungeon-finally-identified-as-oshkosh-hobbytown.html
- PBS Wisconsin : comment un magasin de meubles d’Oshkosh est devenu un portail : https://pbswisconsin.org/article/how-a-furniture-store-in-oshkosh-became-a-portal-to-another-dimension/', NULL, '{"avant": {"label": "2002 : un magasin en travaux"}, "apres": {"label": "Aujourd’hui : une piste de voitures télécommandées"}, "sources": [{"titre": "Wikipédia (en) : The Backrooms (origine de la photo)", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}, {"titre": "Boing Boing : la photo d’origine identifiée à Oshkosh", "url": "https://boingboing.net/2024/05/30/original-backrooms-photo-of-yellowing-office-dungeon-finally-identified-as-oshkosh-hobbytown.html"}, {"titre": "PBS Wisconsin : comment un magasin de meubles d’Oshkosh est devenu un portail", "url": "https://pbswisconsin.org/article/how-a-furniture-store-in-oshkosh-became-a-portal-to-another-dimension/"}]}', 'riche', 4, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_plan, 'br-taille', (SELECT id FROM univers WHERE slug = 'backrooms'), 'texte', 'Trois fois la Terre', 'Le message de 2019 donne une taille aux Backrooms : environ 600 millions de miles carrés de pièces vides découpées au hasard. Cela fait à peu près 1,55 milliard de km², soit trois fois la surface de la Terre. Sur ce plan d’évacuation, cherche la sortie : il n’y en a pas.

Sources :
- Wikipédia (en) : The Backrooms (le texte de 2019) : https://en.wikipedia.org/wiki/The_Backrooms', NULL, '{"sources": [{"titre": "Wikipédia (en) : The Backrooms (le texte de 2019)", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_mur, 'br-spectateur', (SELECT id FROM univers WHERE slug = 'minecraft'), 'texte', 'Le noclip officiel de Minecraft', 'Minecraft a son propre « noclip » : le mode Spectateur, apparu dans la version 1.8 sortie en septembre 2014. Le joueur y devient invisible, vole et traverse les blocs sans rien toucher. D’après la légende, c’est exactement en passant à travers les murs qu’on finit dans les Backrooms.

Sources :
- Minecraft Wiki : la mise à jour 1.8 (The Bountiful Update) : https://minecraft.miraheze.org/wiki/1.8_The_Bountiful_Update
- PC Gamer : Minecraft ajoute le mode Spectateur (snapshot 14w05a) : https://www.pcgamer.com/uk/minecraft-introduces-spectator-mode-in-latest-snapshot-has-sold-over-14-million-copies', NULL, '{"sources": [{"titre": "Minecraft Wiki : la mise à jour 1.8 (The Bountiful Update)", "url": "https://minecraft.miraheze.org/wiki/1.8_The_Bountiful_Update"}, {"titre": "PC Gamer : Minecraft ajoute le mode Spectateur (snapshot 14w05a)", "url": "https://www.pcgamer.com/uk/minecraft-introduces-spectator-mode-in-latest-snapshot-has-sold-over-14-million-copies"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_escalier, 'br-escalier', (SELECT id FROM univers WHERE slug = 'mario'), 'texte', 'L’escalier sans fin', 'Dans Super Mario 64 (1996), l’escalier qui mène au dernier combat ne finit jamais tant que Mario n’a pas 70 étoiles : il a beau monter, il ne gagne pas un mètre. La musique de Koji Kondo s’appuie sur le son de Shepard, une illusion sonore qui semble monter sans arrêt. Essaie de grimper celui-ci jusqu’en haut.

Sources :
- Super Mario Wiki : l’escalier sans fin : https://www.mariowiki.com/Endless_stairs
- Super Mario Wiki : la musique « The Endless Stairs » : https://mariowiki.com/The_Endless_Stairs', NULL, '{"sources": [{"titre": "Super Mario Wiki : l’escalier sans fin", "url": "https://www.mariowiki.com/Endless_stairs"}, {"titre": "Super Mario Wiki : la musique « The Endless Stairs »", "url": "https://mariowiki.com/The_Endless_Stairs"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_voiture, 'br-noclip', (SELECT id FROM univers WHERE slug = 'rick-morty'), 'texte', 'Traverser les murs, version 1993', 'Avant les pistolets à portail, il y avait le « noclip » : un code de triche qui coupe les collisions pour traverser murs et plafonds, comme cette voiture. Dans Doom (1993), il fallait taper IDSPISPOPD, une blague née chez les fans ; Doom II l’a raccourci en IDCLIP. Le mot « noclip » est ensuite devenu la commande la plus connue des consoles de jeux PC.

Sources :
- Doom Wiki : les codes de triche de Doom : https://doomwiki.org/wiki/IDKFA
- Giant Bomb : le noclip : https://giantbomb.com/no-clip/3015-157/', NULL, '{"sources": [{"titre": "Doom Wiki : les codes de triche de Doom", "url": "https://doomwiki.org/wiki/IDKFA"}, {"titre": "Giant Bomb : le noclip", "url": "https://giantbomb.com/no-clip/3015-157/"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_cassette, 'br-film', (SELECT id FROM univers WHERE slug = 'stranger-things'), 'texte', 'Produit par l’équipe de Stranger Things', 'La web-série de Kane Parsons est devenue un film, Backrooms, sorti au cinéma le 29 mai 2026 chez A24. Parmi ses producteurs : Shawn Levy, Dan Cohen et Dan Levine, de 21 Laps Entertainment, la société qui produit Stranger Things. Le film a dépassé les 200 millions de dollars de recettes.

Sources :
- The A.V. Club : A24 part dans les Backrooms (producteurs) : https://www.avclub.com/a24-backrooms-movie-green-lit
- Wikipédia (en) : 21 Laps Entertainment : https://en.wikipedia.org/wiki/21_Laps_Entertainment
- TMJ4 : le film a rapporté plus de 200 millions de dollars : https://www.tmj4.com/original-photo-behind-backrooms-horror-film-was-taken-in-oshkosh', NULL, '{"sources": [{"titre": "The A.V. Club : A24 part dans les Backrooms (producteurs)", "url": "https://www.avclub.com/a24-backrooms-movie-green-lit"}, {"titre": "Wikipédia (en) : 21 Laps Entertainment", "url": "https://en.wikipedia.org/wiki/21_Laps_Entertainment"}, {"titre": "TMJ4 : le film a rapporté plus de 200 millions de dollars", "url": "https://www.tmj4.com/original-photo-behind-backrooms-horror-film-was-taken-in-oshkosh"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_porte, 'br-liminal', (SELECT id FROM univers WHERE slug = 'totally-spies'), 'texte', 'Un mot né en France', 'Les Backrooms sont l’exemple le plus connu des « espaces liminaux ». Le mot vient du latin limen, le seuil : en 1909, l’ethnologue Arnold van Gennep publie en France « Les Rites de passage » et y décrit la phase liminale, ce moment où l’on a quitté un état sans être encore arrivé dans le suivant. Comme Totally Spies, imaginée par les Français Vincent Chalvon-Demersay et David Michel, l’idée vient de France.

Sources :
- Wikipédia (en) : la liminalité (Arnold van Gennep, 1909) : https://en.wikipedia.org/wiki/Liminality
- Wikipédia (en) : The Backrooms (exemple d’espace liminal) : https://en.wikipedia.org/wiki/The_Backrooms
- Wikipédia (en) : Totally Spies! : https://en.wikipedia.org/wiki/Totally_Spies!', NULL, '{"sources": [{"titre": "Wikipédia (en) : la liminalité (Arnold van Gennep, 1909)", "url": "https://en.wikipedia.org/wiki/Liminality"}, {"titre": "Wikipédia (en) : The Backrooms (exemple d’espace liminal)", "url": "https://en.wikipedia.org/wiki/The_Backrooms"}, {"titre": "Wikipédia (en) : Totally Spies!", "url": "https://en.wikipedia.org/wiki/Totally_Spies!"}]}', 'essentiel', 0, 1);

-- Liens sortants de Backrooms (poids admin de départ, RG05 : seuls comptent tant que le lien a été suivi moins de 20 fois)
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur une petite ville des années 80 où grésillent des guirlandes', NULL, 0.85, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'stranger-things';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur un garage-labo plein de fioles vertes', NULL, 0.7, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'rick-morty';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur un monde fait de blocs', NULL, 0.6, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'minecraft';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur un royaume de plateformes et de pièces d’or', NULL, 0.35, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'mario';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un pistolet à portail, réglé sur le QG ensoleillé d’une agence d’espionnes', NULL, 0.3, 1 FROM univers s, univers c WHERE s.slug = 'backrooms' AND c.slug = 'totally-spies';

-- Données de test : univers Totally Spies (SAÉ 301 Multivers Escape)
-- Généré par outils/generer-sql.mjs à partir de data/totally-spies.json. À importer après 01-structure.sql et 02-donnees-communes.sql.
-- Une scène : la ville ensoleillée (campus, avenue, centre commercial, plage) ; le QG secret est sous le campus et la tour du repaire sur une île au large.
-- pos_x = x et pos_y = z dans le monde 3D, en mètres. Le point de l’objet-portail est dans le QG, 40 m sous le campus.

SET NAMES utf8mb4;

INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, 'Beverly Hills et le QG secret', 'Une ville chic et ensoleillée de Californie : plage, campus au bord de l’océan, centre commercial aux boutiques meublées, place du Soleil, café, cinéma, villas. Sous le campus, un QG secret d’agence d’espionnage avec ses écrans géants et son labo de gadgets ; au large, la tour d’une savante folle.', NULL FROM univers WHERE slug = 'totally-spies';
SET @scene := LAST_INSERT_ID();

INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-kiosque', 'anecdote', 'Kiosque à journaux', 'Kiosque hexagonal couvert de magazines sur la place du Soleil : quiz sur l’idée de départ de la série', -2, 35.8);
SET @p_kiosque := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-micro', 'anecdote', 'Radio du campus', 'Petite cabine vitrée avec un micro et un panneau « ON AIR », au bord du campus : anecdote sur les voix françaises', -3.6, 10.5);
SET @p_micro := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-cinema', 'anecdote', 'Hall du Ciné Palace', 'Affiches d’un film d’espionnes au fond du hall du cinéma : avant / après de la « fabulisation »', 25, 85.6);
SET @p_cinema := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-agence', 'anecdote', 'Agence de voyages Évasion', 'Affiche de Singapour dans l’agence de voyages des Galeries du Soleil : quiz sur la saison 7', -73.4, 51.5);
SET @p_agence := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-tv', 'anecdote', 'Écran géant des Galeries', 'Grand écran sur la façade du centre commercial : anecdote sur les débuts de la série à la télévision', -19.4, 45);
SET @p_tv := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-arcade', 'anecdote', 'Borne d’arcade de Game Zone', 'Borne d’arcade dans la boutique de jeux vidéo des Galeries : anecdote sur un jeu en ligne', -52.7, 82.2);
SET @p_arcade := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-console', 'anecdote', 'Présentoir des consoles', 'Présentoir de consoles portables dans la boutique Game Zone : anecdote sur les premiers jeux', -58, 77.6);
SET @p_console := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-antenne', 'anecdote', 'Camion de la télévision', 'Camion de télévision garé sur la place, parabole dépliée : anecdote sur les chaînes de diffusion', 4.4, 58);
SET @p_antenne := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-mall', 'anecdote', 'Entrée des Galeries du Soleil', 'Grande arche rose à l’entrée du centre commercial : anecdote sur le point de départ de la série', -19.6, 59);
SET @p_mall := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-compoudrier', 'anecdote', 'Poudrier géant de Beauté Pop', 'Poudrier géant ouvert au milieu de la boutique de maquillage : anecdote sur le gadget des espionnes', -43, 78);
SET @p_compoudrier := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-objet', 'portail', 'Objet venu d’un autre univers', 'Vitrine des pièces à conviction du QG : un objet tombé d’un autre univers, saisi par l’agence', -23, 18);
SET @p_objet := LAST_INSERT_ID();

INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_kiosque, 'ts-origine', NULL, 'quiz', 'Une série née de la pop des années 2000', 'Totally Spies! a été imaginée par deux Français, Vincent Chalvon-Demersay et David Michel, au studio parisien Marathon. Leur constat de départ : à la télévision, les séries d’action visaient presque toutes les garçons, alors que la pop culture du moment était dominée par Britney Spears et les Spice Girls. Ils ont donc inventé trois lycéennes de Beverly Hills qui sauvent le monde entre deux séances de shopping, avec un style graphique influencé par l’animation japonaise.

Sources :
- Wikipédia (en) : liste des personnages (entretien de David Michel avec WorldScreen) : https://en.wikipedia.org/wiki/List_of_Totally_Spies!_characters
- Wikipédia (en) : Totally Spies! : https://en.wikipedia.org/wiki/Totally_Spies!', NULL, '{"question": "D’où vient l’idée de Totally Spies! ?", "choix": ["Du succès des girls bands et de Britney Spears", "D’un manga japonais des années 1980", "D’un roman d’espionnage britannique", "D’une émission de télé-réalité"], "bonne": 0, "sources": [{"titre": "Wikipédia (en) : liste des personnages (entretien de David Michel avec WorldScreen)", "url": "https://en.wikipedia.org/wiki/List_of_Totally_Spies!_characters"}, {"titre": "Wikipédia (en) : Totally Spies!", "url": "https://en.wikipedia.org/wiki/Totally_Spies!"}]}', 'essentiel', 1, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_micro, 'ts-voix', NULL, 'objet', 'Deux rôles pour une seule voix', 'En version française, Sam est doublée par Claire Guyot, Clover par Fily Keita et Alex par Céline Mauge… qui prête aussi sa voix à Mandy, la grande rivale des trois filles au lycée. En version originale, c’est l’inverse qui se produit côté Sam : Jennifer Hale, la voix anglaise de Sam, double aussi Mandy. Quant à Jerry, le directeur de l’agence, il parle en français avec la voix de Jean-Claude Donda.

Sources :
- TVmaze : distribution de Totally Spies! : https://www.tvmaze.com/shows/6459/totally-spies/cast
- The Movie Database : Totally Spies! (2001) : https://www.themoviedb.org/tv/2808', NULL, '{"sources": [{"titre": "TVmaze : distribution de Totally Spies!", "url": "https://www.tvmaze.com/shows/6459/totally-spies/cast"}, {"titre": "The Movie Database : Totally Spies! (2001)", "url": "https://www.themoviedb.org/tv/2808"}], "consigne": "Tu as trouvé le micro de la radio du campus. Approche-toi : une histoire de voix t’attend."}', 'essentiel', 2, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_cinema, 'ts-film', NULL, 'avant_apres', 'Le film qui raconte le début', 'En 2009, la série passe au cinéma : Totally Spies! Le film raconte comment Sam, Clover et Alex ont été recrutées. Avant-première au Grand Rex, à Paris, le 28 juin 2009, sortie en salles le 22 juillet : c’est le premier long métrage tiré d’une série du programme jeunesse de TF1. Dans l’histoire, des gens disparaissent après être passés dans une machine qui les « fabulise », c’est-à-dire qui les relooke de la tête aux pieds. Le film a coûté environ 5 millions d’euros et rapporté autour de 1,3 million de dollars dans le monde.

Sources :
- Wikipédia (en) : Totally Spies! The Movie : https://en.wikipedia.org/wiki/Totally_Spies!_The_Movie
- Unifrance : Totally Spies! Le film : https://www.unifrance.org/film/29727/totally-spies
- Box Office Mojo : Totally Spies! The Movie : https://www.boxofficemojo.com/releasegroup/gr2452181509', NULL, '{"avant": {"label": "Avant la machine"}, "apres": {"label": "Après la « fabulisation »"}, "sources": [{"titre": "Wikipédia (en) : Totally Spies! The Movie", "url": "https://en.wikipedia.org/wiki/Totally_Spies!_The_Movie"}, {"titre": "Unifrance : Totally Spies! Le film", "url": "https://www.unifrance.org/film/29727/totally-spies"}, {"titre": "Box Office Mojo : Totally Spies! The Movie", "url": "https://www.boxofficemojo.com/releasegroup/gr2452181509"}]}', 'riche', 3, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_agence, 'ts-singapour', NULL, 'quiz', 'Onze ans d’absence, puis Singapour', 'Après six saisons et 156 épisodes, entre 2001 et 2013, la série s’arrête… puis revient onze ans plus tard. La saison 7 commence le 12 mai 2024 sur Gulli : les trois espionnes quittent Beverly Hills pour Singapour, et la production a travaillé avec une consultante culturelle, Elaine Chiew, pour représenter la ville avec justesse. Vendue dans 220 territoires et traduite en 60 langues, elle est la série animée numéro un en France en novembre 2024, et une adaptation avec de vrais acteurs est en développement.

Sources :
- AWN : la saison 7 arrive sur Cartoon Network (2024) : https://awn.com/news/totally-spies-season-7-heads-cartoon-network-emea
- Puremédias : tout savoir sur le retour de la série sur Gulli (2024) : https://www.ozap.com/actu/-totally-spies-date-de-diffusion-nouvelle-ville-nouveau-look-tout-savoir-sur-le-retour-de-la-serie-animee-phenomene-sur-gulli/643648
- Banijay : la saison 7 arrive sur ITVX et POP (2025) : https://www.banijay.com/blog/2025/05/19/totally-spies-season-7-deploys-to-uks-itvx-and-pop/', NULL, '{"question": "Dans quelle ville les espionnes s’installent-elles pour la saison 7 ?", "choix": ["Singapour", "Tokyo", "Londres", "Miami"], "bonne": 0, "sources": [{"titre": "AWN : la saison 7 arrive sur Cartoon Network (2024)", "url": "https://awn.com/news/totally-spies-season-7-heads-cartoon-network-emea"}, {"titre": "Puremédias : tout savoir sur le retour de la série sur Gulli (2024)", "url": "https://www.ozap.com/actu/-totally-spies-date-de-diffusion-nouvelle-ville-nouveau-look-tout-savoir-sur-le-retour-de-la-serie-animee-phenomene-sur-gulli/643648"}, {"titre": "Banijay : la saison 7 arrive sur ITVX et POP (2025)", "url": "https://www.banijay.com/blog/2025/05/19/totally-spies-season-7-deploys-to-uks-itvx-and-pop/"}]}', 'riche', 4, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_tv, 'ts-tf1', (SELECT id FROM univers WHERE slug = 'totally-spies'), 'texte', 'Achetée en deux minutes', 'Toi qui es entré par Totally Spies, voici une histoire de coulisses : d’après Vincent Chalvon-Demersay, TF1 a accepté la série « en deux minutes chrono ». Diffusée d’abord aux États-Unis, le 3 novembre 2001 sur ABC Family, elle cartonne vite en France : la semaine du 22 avril 2002, elle est numéro un chez les 4-14 ans, garçons et filles confondus. En 2026, la série fête ses 25 ans.

Sources :
- Kidscreen : Totally Spies!, lauréate 2002 : https://kidscreen.com/?p=10685
- Wikipédia (en) : Totally Spies! : https://en.wikipedia.org/wiki/Totally_Spies!
- Banijay : les 25 ans de Totally Spies! (2026) : https://www.banijay.com/blog/2026/03/19/banijay-kids-family-serves-up-new-totally-spies-licensing-partnerships/', NULL, '{"sources": [{"titre": "Kidscreen : Totally Spies!, lauréate 2002", "url": "https://kidscreen.com/?p=10685"}, {"titre": "Wikipédia (en) : Totally Spies!", "url": "https://en.wikipedia.org/wiki/Totally_Spies!"}, {"titre": "Banijay : les 25 ans de Totally Spies! (2026)", "url": "https://www.banijay.com/blog/2026/03/19/banijay-kids-family-serves-up-new-totally-spies-licensing-partnerships/"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_arcade, 'ts-roblox', (SELECT id FROM univers WHERE slug = 'minecraft'), 'texte', 'Des espionnes dans un monde de briques', 'Tu viens d’un monde de blocs ? Les espionnes aussi sont passées par un jeu où l’on construit tout : le 25 novembre 2024, pour le retour de la série, Cartoon Network a lancé un événement Totally Spies! dans son monde Roblox, Cartoon Network Game On!. Les joueurs y entraînaient la nouvelle promotion d’agents secrets aux trois qualités qu’il faut maîtriser : l’espionnage, l’agilité et l’intelligence, avec un objet de tenue à gagner.

Sources :
- Kidscreen : Totally Spies! débarque sur Roblox (2024) : https://kidscreen.com/?p=216777
- AWN : la saison 7 arrive sur Cartoon Network (2024) : https://awn.com/news/totally-spies-season-7-heads-cartoon-network-emea', NULL, '{"sources": [{"titre": "Kidscreen : Totally Spies! débarque sur Roblox (2024)", "url": "https://kidscreen.com/?p=216777"}, {"titre": "AWN : la saison 7 arrive sur Cartoon Network (2024)", "url": "https://awn.com/news/totally-spies-season-7-heads-cartoon-network-emea"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_console, 'ts-gba', (SELECT id FROM univers WHERE slug = 'mario'), 'texte', 'Les espionnes sur console Nintendo', 'Tu arrives du royaume de Mario ? Les Spies sont passées par les consoles Nintendo bien avant toi : leur premier jeu, édité par Atari et développé par le studio canadien Mistic Software, sort sur Game Boy Advance en novembre 2005 en Amérique du Nord, puis en février 2006 en Europe. Particularité rare : il affiche plusieurs illustrations différentes de « game over » au lieu d’un seul écran. Une suite, Totally Spies! 2 : Undercover, sort fin 2006 sur Nintendo DS et Game Boy Advance.

Sources :
- Wikipédia (en) : Totally Spies! (jeu vidéo) : https://en.wikipedia.org/wiki/Totally_Spies!_(video_game)
- Wikipédia (en) : Totally Spies! 2: Undercover : https://en.wikipedia.org/wiki/Totally_Spies!_2:_Undercover', NULL, '{"sources": [{"titre": "Wikipédia (en) : Totally Spies! (jeu vidéo)", "url": "https://en.wikipedia.org/wiki/Totally_Spies!_(video_game)"}, {"titre": "Wikipédia (en) : Totally Spies! 2: Undercover", "url": "https://en.wikipedia.org/wiki/Totally_Spies!_2:_Undercover"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_antenne, 'ts-cartoon', (SELECT id FROM univers WHERE slug = 'rick-morty'), 'texte', 'Voisins de chaîne', 'Toi qui arrives de chez Rick et Morty : aux États-Unis, Totally Spies! démarre le 3 novembre 2001 sur ABC Family, puis passe sur Cartoon Network moins de deux ans plus tard. C’est sur cette même chaîne qu’Adult Swim, le bloc de programmes du soir pour les adultes, lance Rick et Morty en décembre 2013. Et c’est encore Cartoon Network qui diffuse la saison 7 des Spies en 2024, aux États-Unis comme en Europe.

Sources :
- Wikipédia (en) : Totally Spies! : https://en.wikipedia.org/wiki/Totally_Spies!
- Wikipédia (en) : Rick and Morty : https://en.wikipedia.org/wiki/Rick_and_Morty
- Cartoon Brew : la saison 7 sur Cartoon Network : https://www.cartoonbrew.com/tv/totally-spies-season-seven-cartoon-network-228245.html', NULL, '{"sources": [{"titre": "Wikipédia (en) : Totally Spies!", "url": "https://en.wikipedia.org/wiki/Totally_Spies!"}, {"titre": "Wikipédia (en) : Rick and Morty", "url": "https://en.wikipedia.org/wiki/Rick_and_Morty"}, {"titre": "Cartoon Brew : la saison 7 sur Cartoon Network", "url": "https://www.cartoonbrew.com/tv/totally-spies-season-seven-cartoon-network-228245.html"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_mall, 'ts-mall', (SELECT id FROM univers WHERE slug = 'backrooms'), 'texte', 'Tout commence dans un centre commercial', 'Tu as erré dans les Backrooms ? Les centres commerciaux déserts sont un classique des lieux « liminaux ». Chez les Spies, le centre commercial est au contraire le cœur de la vie de Beverly Hills… et le point de départ de toute l’histoire : trois lycéennes ordinaires y déjouent sans le vouloir un crime international, et c’est ce qui fait basculer leur vie dans l’espionnage.

Sources :
- Apple TV : présentation de la série : https://tv.apple.com/no/show/totally-spies/umc.cmc.3tgwbzjdxtduair62jrjvujp5
- Wikipédia (en) : Totally Spies! : https://en.wikipedia.org/wiki/Totally_Spies!', NULL, '{"sources": [{"titre": "Apple TV : présentation de la série", "url": "https://tv.apple.com/no/show/totally-spies/umc.cmc.3tgwbzjdxtduair62jrjvujp5"}, {"titre": "Wikipédia (en) : Totally Spies!", "url": "https://en.wikipedia.org/wiki/Totally_Spies!"}]}', 'essentiel', 0, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_compoudrier, 'ts-compoudrier', (SELECT id FROM univers WHERE slug = 'stranger-things'), 'texte', 'Le poudrier qui téléphone', 'À Hawkins, en 1983, on se parle au talkie-walkie. Les Spies, elles, ont dès 2001 un « compoudrier » : un poudrier de maquillage qui cache un communicateur, l’un de leurs gadgets fétiches. Le premier iPhone ne sera présenté qu’en janvier 2007. Quand la saison 7 a été annoncée, la presse française a d’ailleurs lancé : « Préparez vos compoudriers ».

Sources :
- Puremédias : tout savoir sur le retour de la série sur Gulli (2024) : https://www.ozap.com/actu/-totally-spies-date-de-diffusion-nouvelle-ville-nouveau-look-tout-savoir-sur-le-retour-de-la-serie-animee-phenomene-sur-gulli/643648
- Apple : présentation du premier iPhone (2007) : https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/', NULL, '{"sources": [{"titre": "Puremédias : tout savoir sur le retour de la série sur Gulli (2024)", "url": "https://www.ozap.com/actu/-totally-spies-date-de-diffusion-nouvelle-ville-nouveau-look-tout-savoir-sur-le-retour-de-la-serie-animee-phenomene-sur-gulli/643648"}, {"titre": "Apple : présentation du premier iPhone (2007)", "url": "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/"}]}', 'essentiel', 0, 1);

-- Liens sortants de Totally Spies (poids admin de départ, RG05 : seuls comptent tant que le lien a été suivi moins de 20 fois)
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Une pièce d’or qui tourne sur elle-même sans jamais tomber', NULL, 0.7, 1 FROM univers s, univers c WHERE s.slug = 'totally-spies' AND c.slug = 'mario';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Une guirlande de Noël qui clignote toute seule', NULL, 0.65, 1 FROM univers s, univers c WHERE s.slug = 'totally-spies' AND c.slug = 'stranger-things';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un tourbillon vert qui flotte dans le vide', NULL, 0.55, 1 FROM univers s, univers c WHERE s.slug = 'totally-spies' AND c.slug = 'rick-morty';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un bloc d’herbe parfaitement cubique, saisi sur la plage', NULL, 0.5, 1 FROM univers s, univers c WHERE s.slug = 'totally-spies' AND c.slug = 'minecraft';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Un morceau de mur jaune qui bourdonne sous un néon', NULL, 0.3, 1 FROM univers s, univers c WHERE s.slug = 'totally-spies' AND c.slug = 'backrooms';

-- Données de test : univers Rick & Morty (SAÉ 301 Multivers Escape)
-- Généré par outils/generer-sql.mjs à partir de data/rick-morty.json. À importer après 01-structure.sql et 02-donnees-communes.sql.
-- Une scène, trois lieux reliés par la soucoupe : le garage flottant (autour de x = 0), la dimension 35-C (autour de x = 600) et, en mode « Beaucoup d’anecdotes », le Point privé (autour de x = -600). Garage, cockpit, 35-C et Point privé comptent pour une seule visite.
-- pos_x = x et pos_y = z dans le monde 3D, en mètres. Les points de la batterie et de l’autoradio suivent la soucoupe : leur position est celle de l’allée.

SET NAMES utf8mb4;

INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, 'Le garage suspendu et la dimension 35-C', 'Un garage de banlieue et son allée, arrachés au temps : ils flottent dans un vide étoilé où dérivent des chats. Dans le garage, un établi encombré, des écrans, un tableau blanc couvert de lignes temporelles. Sur l’allée, une soucoupe bricolée : on s’assoit au volant, on répare le circuit de la batterie et on file vers la dimension 35-C, son ciel jaune, ses falaises ocre et ses Méga-Arbres violets ; au pied de la falaise, un lanceur de portails attend sur un rocher. Avec beaucoup d’anecdotes, l’autoradio capte une drôle de musique et une fiche mène au Point privé de Rick.', NULL FROM univers WHERE slug = 'rick-morty';
SET @scene := LAST_INSERT_ID();

INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-chat', 'anecdote', 'Chat flottant', 'Au bord de l’allée, un chat flotte dans le vide, hors du temps : anecdote sur les chats de Schrödinger', 7, 4.6);
SET @p_chat := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-batterie', 'anecdote', 'Batterie de la soucoupe', 'Jauge de batterie du tableau de bord de la soucoupe : mini-jeu des trois molettes, puis anecdote sur la batterie habitée', 8.6, 0);
SET @p_batterie := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-fruit', 'anecdote', 'Méga-Fruit', 'Dans le bosquet de la dimension 35-C, un Méga-Fruit rose tombé d’un Méga-Arbre : anecdote sur les Méga-Graines', 630, 6);
SET @p_fruit := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-radio', 'anecdote', 'Autoradio de la soucoupe', 'Autoradio sous le tableau de bord de la soucoupe : un curseur de fréquence à régler jusqu’à passer sous 10 % de statique, puis anecdote sur le Snake Jazz', 8.6, 0);
SET @p_radio := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-toilettes', 'anecdote', 'Toilettes du Point privé', 'Au Point privé, des toilettes en plein air sur une dalle basse, au bord d’un ruisseau, sous les aurores : anecdote sur le refuge de Rick', -597.6, -2.6);
SET @p_toilettes := LAST_INSERT_ID();
INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (@scene, 'p-lanceur', 'portail', 'Rocher au pied de la falaise', 'Dans la dimension 35-C, au pied de la falaise, juste après la descente par la paroi : un lanceur de portails posé sur un rocher plat, sa fiole verte allumée. C’est l’objet-portail vers un autre univers', 616.4, -3.2);
SET @p_lanceur := LAST_INSERT_ID();

INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_chat, 'rm-chats', NULL, 'texte', 'Les chats de Schrödinger', 'Au début de la saison 2, dans l’épisode « A Rickle in Time », Rick ouvre la porte du garage : il n’y a plus ni allée ni rue, seulement un vide hors du temps où flottent des chats. Ce sont des chats de Schrödinger, un clin d’œil à l’expérience de pensée imaginée en 1935 par le physicien Erwin Schrödinger : un chat enfermé dans une boîte serait à la fois vivant et mort tant que personne n’ouvre la boîte pour l’observer. Dans le même épisode, l’incertitude fait se dédoubler le temps : l’écran se coupe en plusieurs lignes temporelles, comme sur le tableau blanc du garage.

Sources :
- Adult Swim · Rick and Morty, saison 2, épisode 1 « A Rickle in Time » : https://www.adultswim.com/videos/rick-and-morty/a-rickle-in-time
- Wikipédia (anglais) · A Rickle in Time : https://en.wikipedia.org/wiki/A_Rickle_in_Time
- Wikipédia · Chat de Schrödinger : https://fr.wikipedia.org/wiki/Chat_de_Schr%C3%B6dinger', NULL, '{"sources": [{"titre": "Adult Swim · Rick and Morty, saison 2, épisode 1 « A Rickle in Time »", "url": "https://www.adultswim.com/videos/rick-and-morty/a-rickle-in-time"}, {"titre": "Wikipédia (anglais) · A Rickle in Time", "url": "https://en.wikipedia.org/wiki/A_Rickle_in_Time"}, {"titre": "Wikipédia · Chat de Schrödinger", "url": "https://fr.wikipedia.org/wiki/Chat_de_Schr%C3%B6dinger"}]}', 'essentiel', 1, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_batterie, 'rm-batterie', NULL, 'texte', 'Une batterie habitée', 'D’où vient l’électricité du vaisseau ? Dans « The Ricks Must Be Crazy » (saison 2, épisode 6), le vaisseau de Rick tombe en panne et l’on découvre ce qu’il y a dans la batterie : un micro-univers complet, avec sa planète et ses habitants. Rick leur a apporté l’électricité ; eux la produisent en piétinant des « Gooble Boxes », sans savoir que l’essentiel de cette énergie part alimenter la voiture de Rick. Le circuit que tu viens de rétablir suit le même chemin : micro-univers, batterie, puis instruments du tableau de bord.

Sources :
- Script de l’épisode « The Ricks Must Be Crazy » (S2E6), page 5 : https://assets.scriptslug.com/live/pdf/scripts/rick-and-morty-206-the-ricks-must-be-crazy-2014.pdf#page=5
- Wikipédia (anglais) · The Ricks Must Be Crazy : https://en.wikipedia.org/wiki/The_Ricks_Must_Be_Crazy', NULL, '{"schema": ["Micro-univers", "Batterie", "Instruments"], "sources": [{"titre": "Script de l’épisode « The Ricks Must Be Crazy » (S2E6), page 5", "url": "https://assets.scriptslug.com/live/pdf/scripts/rick-and-morty-206-the-ricks-must-be-crazy-2014.pdf#page=5"}, {"titre": "Wikipédia (anglais) · The Ricks Must Be Crazy", "url": "https://en.wikipedia.org/wiki/The_Ricks_Must_Be_Crazy"}], "consigne": "Micro-univers → Batterie → Instruments"}', 'essentiel', 2, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_fruit, 'rm-graines', NULL, 'texte', 'Le pouvoir des Méga-Graines', 'Dès le tout premier épisode (« Pilot », 2013), Rick emmène Morty dans la dimension 35-C pour récolter des Méga-Graines, cachées dans les fruits d’immenses Méga-Arbres. Pour passer la douane interdimensionnelle, Morty doit les cacher sur lui. Quand elles se dissolvent, il devient brièvement très intelligent : il récite la racine carrée de pi et le premier principe de la thermodynamique… avant que les effets secondaires ne le laissent se tordre de douleur sur le sol pendant des heures.

Sources :
- Transcription de l’épisode « Pilot » (Rick and Morty Wiki) : https://rickandmorty.fandom.com/wiki/Pilot_%28Rick_and_Morty%29/Transcript
- Wikipédia (anglais) · Pilot (Rick and Morty) : https://en.wikipedia.org/wiki/Pilot_(Rick_and_Morty)', NULL, '{"sources": [{"titre": "Transcription de l’épisode « Pilot » (Rick and Morty Wiki)", "url": "https://rickandmorty.fandom.com/wiki/Pilot_%28Rick_and_Morty%29/Transcript"}, {"titre": "Wikipédia (anglais) · Pilot (Rick and Morty)", "url": "https://en.wikipedia.org/wiki/Pilot_(Rick_and_Morty)"}]}', 'essentiel', 3, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_radio, 'rm-jazz', NULL, 'texte', 'Le jazz des serpents', 'Dans « Rattlestar Ricklactica » (saison 4, épisode 5, diffusé en décembre 2019), Morty est mordu par un serpent venu de l’espace. Rick prépare un antivenin, puis emmène Morty sur la planète des serpents ; sur place, il allume une station de radio locale et tombe sur le Snake Jazz, une musique faite uniquement de sifflements rythmés. Morty en rapporte sur Terre, et Summer finit par l’écouter avec ses amies dans sa chambre. Le morceau est signé Ryan Elder, le compositeur de la série.

Sources :
- Wikipédia (anglais) · Rattlestar Ricklactica (S4E5) : https://en.wikipedia.org/wiki/Rattlestar_Ricklactica
- Bleeding Cool · Ryan Elder raconte la création du Snake Jazz : https://bleedingcool.com/tv/rick-and-morty-composer-ryan-elder-talks-sweet-sound-of-snake-jazz
- California Herps · résumé de l’épisode (la radio des serpents) : https://www.californiaherps.com/films/snakefilms/RickAndMorty.html
- Écoute officielle · Snake Jazz (vidéo officielle, YouTube) : https://www.youtube.com/watch?v=uhmfYxVoUug
- Extrait vidéo (YouTube) : https://www.youtube.com/watch?v=X1Y8WoMi0Bg
- Qobuz · single Snake Jazz (feat. Ryan Elder) : https://www.qobuz.com/us-en/album/snake-jazz-feat-ryan-elder-from-rick-and-morty-season-4-rick-and-morty/grhpuqm2f1asc', NULL, '{"sources": [{"titre": "Wikipédia (anglais) · Rattlestar Ricklactica (S4E5)", "url": "https://en.wikipedia.org/wiki/Rattlestar_Ricklactica"}, {"titre": "Bleeding Cool · Ryan Elder raconte la création du Snake Jazz", "url": "https://bleedingcool.com/tv/rick-and-morty-composer-ryan-elder-talks-sweet-sound-of-snake-jazz"}, {"titre": "California Herps · résumé de l’épisode (la radio des serpents)", "url": "https://www.californiaherps.com/films/snakefilms/RickAndMorty.html"}, {"titre": "Écoute officielle · Snake Jazz (vidéo officielle, YouTube)", "url": "https://www.youtube.com/watch?v=uhmfYxVoUug"}, {"titre": "Extrait vidéo (YouTube)", "url": "https://www.youtube.com/watch?v=X1Y8WoMi0Bg"}, {"titre": "Qobuz · single Snake Jazz (feat. Ryan Elder)", "url": "https://www.qobuz.com/us-en/album/snake-jazz-feat-ryan-elder-from-rick-and-morty-season-4-rick-and-morty/grhpuqm2f1asc"}]}', 'riche', 4, 1);
INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (@p_toilettes, 'rm-toilettes', NULL, 'texte', 'Les toilettes au bout de l’univers', 'Dans « The Old Man and the Seat » (saison 4, épisode 2, diffusé en novembre 2019), Rick a installé des toilettes sur une planète déserte et magnifique, rien que pour lui : l’endroit où il vient enfin être tranquille. Un jour, il découvre que quelqu’un d’autre s’en est servi. Il remonte la piste jusqu’à Tony, un employé de bureau qui, depuis la mort de sa femme, avait lui aussi trouvé ce refuge pour s’isoler. Rick finit par l’épargner. En anglais, Tony a la voix de Jeffrey Wright.

Sources :
- Wikipédia (anglais) · The Old Man and the Seat (S4E2) : https://en.wikipedia.org/wiki/The_Old_Man_and_the_Seat
- Inverse · critique de l’épisode (Tony et les toilettes de Rick) : https://inverse.com/article/61004-rick-and-morty-season-4-episode-2-old-man-and-the-seat-review
- Extrait vidéo (YouTube) : https://www.youtube.com/watch?v=MU4WlERyyBY', NULL, '{"sources": [{"titre": "Wikipédia (anglais) · The Old Man and the Seat (S4E2)", "url": "https://en.wikipedia.org/wiki/The_Old_Man_and_the_Seat"}, {"titre": "Inverse · critique de l’épisode (Tony et les toilettes de Rick)", "url": "https://inverse.com/article/61004-rick-and-morty-season-4-episode-2-old-man-and-the-seat-review"}, {"titre": "Extrait vidéo (YouTube)", "url": "https://www.youtube.com/watch?v=MU4WlERyyBY"}]}', 'riche', 5, 1);

-- Liens sortants de Rick & Morty (poids admin de départ, RG05 : seuls comptent tant que le lien a été suivi moins de 20 fois)
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Le cadran du lanceur affiche une petite ville des années 80 où grésillent des guirlandes', NULL, 0.75, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'stranger-things';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Le cadran du lanceur affiche des couloirs jaunes et bourdonne comme un néon de bureau', NULL, 0.7, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'backrooms';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Le cadran du lanceur affiche un monde en blocs parfaitement carrés', NULL, 0.65, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'minecraft';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Le cadran du lanceur affiche une ville ensoleillée et un poudrier rose', NULL, 0.5, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'totally-spies';
INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, 'Le cadran du lanceur affiche un royaume de plateformes et de pièces d’or', NULL, 0.45, 1 FROM univers s, univers c WHERE s.slug = 'rick-morty' AND c.slug = 'mario';
