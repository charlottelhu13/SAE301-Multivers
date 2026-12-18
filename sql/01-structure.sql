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
