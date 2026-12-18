<?php
declare(strict_types=1);

namespace App\Core;

use JsonSerializable;
use LogicException;
use ReflectionNamedType;
use ReflectionProperty;
use TypeError;

/**
 * Classe mère des 13 modèles (une classe par table). Elle fournit le CRUD commun, toujours en requêtes préparées :
 *
 *   $univers = Univers::trouver(3);                       // par clé primaire (ou null)
 *   $liste   = Anecdote::tous(['point_id' => 7, 'actif' => true], 'id');
 *   $n       = Avis::compter(['statut' => 'en_attente']);
 *   $avis = (new Avis())->setParcoursId(12)->setUniversId(3)->setNote(5);
 *   $avis->enregistrer();                                // INSERT, puis UPDATE aux appels suivants
 *   $avis->supprimer();
 *
 * Chaque modèle déclare sa table (TABLE), sa clé primaire (CLE), ses colonnes (COLONNES) et une propriété par colonne
 * (colonne univers_id → propriété $universId), avec ses getters et ses setters. Les setters vérifient les valeurs
 * et lèvent DonneeInvalide ; la base vérifie aussi (clés étrangères, contraintes CHECK).
 * Les colonnes JSON deviennent des tableaux PHP, les BOOLEAN des booléens, les DECIMAL des nombres.
 */
abstract class Model implements JsonSerializable
{
    /** Nom de la table. */
    protected const TABLE = '';
    /** Colonne(s) de la clé primaire (deux pour les tables d'association). */
    protected const CLE = ['id'];
    /** true si la clé est un id AUTO_INCREMENT rempli par MySQL à l'insertion. */
    protected const AUTO_INCREMENT = true;
    /** Toutes les colonnes de la table, dans l'ordre de 01-structure.sql. */
    protected const COLONNES = [];
    /** Colonnes jamais renvoyées en JSON par l'API (hash du mot de passe, jeton de session…). */
    protected const CACHEES = [];
    /** Colonnes remplies par MySQL, jamais écrites par PHP (ex. date_maj, mise à jour automatique). */
    protected const LECTURE_SEULE = [];

    /** true quand l'objet correspond à une ligne déjà présente dans la base. */
    private bool $enBase = false;
    /** Valeur de la clé au chargement : sert au WHERE des UPDATE et DELETE. */
    private array $cleOrigine = [];
    /** Cache des types PHP de chaque propriété, par classe. */
    private static array $types = [];

    /* ------------------------------------------------------------------ lecture */

    public static function getTable(): string
    {
        return static::TABLE;
    }

    public static function getColonnes(): array
    {
        return static::COLONNES;
    }

    public static function getCle(): array
    {
        return static::CLE;
    }

    /** Une ligne par sa clé primaire : trouver(3), ou trouver(12, 4) pour une clé sur deux colonnes. */
    public static function trouver(int|string ...$cle): ?static
    {
        if (count($cle) !== count(static::CLE)) {
            throw new LogicException(static::class . '::trouver() attend ' . count(static::CLE) . ' valeur(s) de clé.');
        }
        return static::trouverPar(array_combine(static::CLE, $cle));
    }

    /** La première ligne qui correspond aux critères, ou null. */
    public static function trouverPar(array $criteres): ?static
    {
        return static::tous($criteres, '', 1)[0] ?? null;
    }

    /**
     * Les lignes qui correspondent aux critères (colonne => valeur ; null donne IS NULL, un tableau donne IN).
     * $ordre : 'nom', 'ordre_portail DESC', 'univers_id, id'…
     * @return static[]
     */
    public static function tous(array $criteres = [], string $ordre = '', ?int $limite = null, int $decalage = 0): array
    {
        [$where, $parametres] = self::conditions($criteres);
        $sql = 'SELECT ' . self::listeColonnes() . ' FROM `' . static::TABLE . '`' . $where;
        $sql .= $ordre !== '' ? ' ORDER BY ' . self::ordre($ordre) : ' ORDER BY ' . self::listeColonnes(static::CLE);
        if ($limite !== null) {
            $sql .= ' LIMIT ? OFFSET ?';
            array_push($parametres, max(0, $limite), max(0, $decalage));
        }
        return static::depuisRequete($sql, $parametres);
    }

    public static function compter(array $criteres = []): int
    {
        [$where, $parametres] = self::conditions($criteres);
        return (int) Database::getInstance()->lireValeur('SELECT COUNT(*) FROM `' . static::TABLE . '`' . $where, $parametres);
    }

    public static function existe(int|string ...$cle): bool
    {
        return static::trouver(...$cle) !== null;
    }

    /** Exécute un SELECT écrit à la main et renvoie des objets du modèle (pour les requêtes avec jointure). */
    protected static function depuisRequete(string $sql, array $parametres = []): array
    {
        return array_map(fn (array $ligne) => static::depuisLigne($ligne), Database::getInstance()->lireTout($sql, $parametres));
    }

    /** Crée l'objet à partir d'une ligne de la base (les colonnes inconnues sont ignorées). */
    public static function depuisLigne(array $ligne): static
    {
        $objet = new static();
        $objet->hydrater($ligne);
        return $objet;
    }

    /* ------------------------------------------------------------------ écriture */

    public function estNouveau(): bool
    {
        return !$this->enBase;
    }

    /** INSERT si l'objet est nouveau, UPDATE sinon. Relit ensuite la ligne (valeurs par défaut, dates). */
    public function enregistrer(): static
    {
        $this->valider();
        $db = Database::getInstance();

        if ($this->estNouveau()) {
            $valeurs = [];
            foreach (static::COLONNES as $colonne) {
                if (in_array($colonne, static::LECTURE_SEULE, true)) {
                    continue;
                }
                $valeur = $this->valeurPourBase($colonne);
                if ($valeur !== null) { // NULL : on laisse la valeur par défaut de la table
                    $valeurs[$colonne] = $valeur;
                }
            }
            $db->executer(
                'INSERT INTO `' . static::TABLE . '` (' . self::listeColonnes(array_keys($valeurs)) . ') VALUES (' . implode(', ', array_fill(0, count($valeurs), '?')) . ')',
                array_values($valeurs),
            );
            if (static::AUTO_INCREMENT && $this->lirePropriete(static::CLE[0]) === null) {
                $this->{self::propriete(static::CLE[0])} = $db->dernierId();
            }
            $this->enBase = true;
            $this->cleOrigine = $this->valeursCle();
        } else {
            if ($this->valeursCle() !== $this->cleOrigine) {
                throw new LogicException('La clé primaire d’une ligne enregistrée ne peut pas changer (' . static::TABLE . ').');
            }
            $colonnes = array_values(array_diff(static::COLONNES, static::CLE, static::LECTURE_SEULE));
            $sql = 'UPDATE `' . static::TABLE . '` SET ' . implode(', ', array_map(fn ($c) => "`$c` = ?", $colonnes)) . self::whereCle();
            $db->executer($sql, [...array_map(fn ($c) => $this->valeurPourBase($c), $colonnes), ...array_values($this->cleOrigine)]);
        }
        return $this->rafraichir();
    }

    public function supprimer(): void
    {
        if ($this->estNouveau()) {
            throw new LogicException('Impossible de supprimer une ligne qui n’est pas enregistrée (' . static::TABLE . ').');
        }
        Database::getInstance()->executer('DELETE FROM `' . static::TABLE . '`' . self::whereCle(), array_values($this->cleOrigine));
        $this->enBase = false;
    }

    /** Relit la ligne dans la base (après un INSERT ou un UPDATE fait par MySQL). */
    public function rafraichir(): static
    {
        $ligne = Database::getInstance()->lireLigne('SELECT ' . self::listeColonnes() . ' FROM `' . static::TABLE . '`' . self::whereCle(), array_values($this->cleOrigine));
        if ($ligne === null) {
            throw new LogicException('Ligne introuvable dans ' . static::TABLE . '.');
        }
        $this->hydrater($ligne);
        return $this;
    }

    /**
     * Remplit l'objet avec les données reçues (corps JSON d'une requête), en passant par les setters,
     * mais seulement pour les champs autorisés : on ne laisse jamais le client choisir n'importe quelle colonne.
     *   $avis->remplir($requete->getCorps(), ['note', 'texte', 'pseudo']);
     */
    public function remplir(array $donnees, array $champs): static
    {
        foreach ($champs as $champ) {
            if (!array_key_exists($champ, $donnees)) {
                continue;
            }
            if (!in_array($champ, static::COLONNES, true)) {
                throw new LogicException("Colonne inconnue dans " . static::TABLE . " : $champ");
            }
            $setter = 'set' . ucfirst(self::propriete($champ));
            try {
                $this->$setter(self::convertirSaisie($champ, $donnees[$champ]));
            } catch (TypeError) {
                throw new DonneeInvalide($champ, "Type de valeur incorrect pour « $champ ».");
            }
        }
        return $this;
    }

    /** Vérifications qui portent sur plusieurs champs, appelées avant chaque enregistrement. */
    protected function valider(): void
    {
    }

    /* ------------------------------------------------------------------ conversion */

    /** Les colonnes et leurs valeurs PHP, sans les colonnes cachées. */
    public function versTableau(): array
    {
        $tableau = [];
        foreach (array_diff(static::COLONNES, static::CACHEES) as $colonne) {
            $tableau[$colonne] = $this->lirePropriete($colonne);
        }
        return $tableau;
    }

    public function jsonSerialize(): array
    {
        return $this->versTableau();
    }

    /* ------------------------------------------------------------------ vérification des valeurs (pour les setters) */

    /** Texte nettoyé des espaces au début et à la fin ; obligatoire ou non, longueur maximale en caractères. */
    protected static function texte(string $champ, ?string $valeur, int $max, bool $obligatoire = true): ?string
    {
        $valeur = $valeur === null ? null : trim($valeur);
        if ($valeur === null || $valeur === '') {
            if ($obligatoire) {
                throw new DonneeInvalide($champ, "Le champ « $champ » est obligatoire.");
            }
            return null;
        }
        if (mb_strlen($valeur) > $max) {
            throw new DonneeInvalide($champ, "Le champ « $champ » fait $max caractères au maximum.");
        }
        return $valeur;
    }

    /** Valeur parmi une liste fixe (les ENUM de la base). */
    protected static function choix(string $champ, ?string $valeur, array $choix, bool $obligatoire = true): ?string
    {
        if ($valeur === null && !$obligatoire) {
            return null;
        }
        if (!in_array($valeur, $choix, true)) {
            throw new DonneeInvalide($champ, "Le champ « $champ » doit valoir : " . implode(', ', $choix) . '.');
        }
        return $valeur;
    }

    /** Entier entre $min et $max (ou sans maximum). */
    protected static function entier(string $champ, ?int $valeur, int $min, ?int $max = null, bool $obligatoire = true): ?int
    {
        if ($valeur === null) {
            if ($obligatoire) {
                throw new DonneeInvalide($champ, "Le champ « $champ » est obligatoire.");
            }
            return null;
        }
        if ($valeur < $min || ($max !== null && $valeur > $max)) {
            throw new DonneeInvalide($champ, "Le champ « $champ » doit être compris entre $min et " . ($max ?? '∞') . '.');
        }
        return $valeur;
    }

    /** Nombre décimal entre $min et $max (coordonnées, poids). */
    protected static function nombre(string $champ, ?float $valeur, float $min, float $max, bool $obligatoire = true): ?float
    {
        if ($valeur === null) {
            if ($obligatoire) {
                throw new DonneeInvalide($champ, "Le champ « $champ » est obligatoire.");
            }
            return null;
        }
        if ($valeur < $min || $valeur > $max) {
            throw new DonneeInvalide($champ, "Le champ « $champ » doit être compris entre $min et $max.");
        }
        return $valeur;
    }

    /** Date et heure au format de MySQL : AAAA-MM-JJ HH:MM:SS. */
    protected static function dateHeure(string $champ, ?string $valeur, bool $obligatoire = false): ?string
    {
        if ($valeur === null || $valeur === '') {
            if ($obligatoire) {
                throw new DonneeInvalide($champ, "Le champ « $champ » est obligatoire.");
            }
            return null;
        }
        $date = \DateTimeImmutable::createFromFormat('Y-m-d H:i:s', $valeur);
        if ($date === false || $date->format('Y-m-d H:i:s') !== $valeur) {
            throw new DonneeInvalide($champ, "Le champ « $champ » doit être une date au format AAAA-MM-JJ HH:MM:SS.");
        }
        return $valeur;
    }

    /** Texte qui doit suivre un format (slug, code, couleur…). */
    protected static function format(string $champ, ?string $valeur, string $regex, string $explication, int $max): ?string
    {
        $valeur = static::texte($champ, $valeur, $max);
        if (preg_match($regex, $valeur) !== 1) {
            throw new DonneeInvalide($champ, "Le champ « $champ » doit être $explication.");
        }
        return $valeur;
    }

    /** Identifiant d'une autre table (clé étrangère) : entier positif. */
    protected static function id(string $champ, ?int $valeur, bool $obligatoire = true): ?int
    {
        return static::entier($champ, $valeur, 1, null, $obligatoire);
    }

    /* ------------------------------------------------------------------ outils internes */

    /** colonne univers_entree_id → propriété universEntreeId */
    private static function propriete(string $colonne): string
    {
        return lcfirst(str_replace('_', '', ucwords($colonne, '_')));
    }

    /** Type PHP déclaré pour la propriété d'une colonne : int, float, bool, string ou array. */
    private static function type(string $colonne): string
    {
        $classe = static::class;
        if (!isset(self::$types[$classe][$colonne])) {
            $type = (new ReflectionProperty($classe, self::propriete($colonne)))->getType();
            self::$types[$classe][$colonne] = $type instanceof ReflectionNamedType ? $type->getName() : 'mixed';
        }
        return self::$types[$classe][$colonne];
    }

    private function hydrater(array $ligne): void
    {
        foreach (static::COLONNES as $colonne) {
            if (array_key_exists($colonne, $ligne)) {
                $this->{self::propriete($colonne)} = self::convertirDepuisBase(self::type($colonne), $ligne[$colonne]);
            }
        }
        $this->enBase = true;
        $this->cleOrigine = $this->valeursCle();
    }

    private static function convertirDepuisBase(string $type, mixed $valeur): mixed
    {
        if ($valeur === null) {
            return null;
        }
        return match ($type) {
            'int'   => (int) $valeur,
            'float' => (float) $valeur,
            'bool'  => (bool) (int) $valeur,
            'array' => is_array($valeur) ? $valeur : json_decode((string) $valeur, true, 512, JSON_THROW_ON_ERROR),
            'string' => (string) $valeur,
            default => $valeur,
        };
    }

    /** Valeur reçue d'un formulaire ou d'un JSON, convertie dans le type de la propriété quand c'est sans ambiguïté. */
    private static function convertirSaisie(string $colonne, mixed $valeur): mixed
    {
        if ($valeur === null) {
            return null;
        }
        $type = self::type($colonne);
        return match (true) {
            $type === 'int' && is_string($valeur) && preg_match('/^-?\d+$/', $valeur) === 1 => (int) $valeur,
            $type === 'float' && (is_int($valeur) || (is_string($valeur) && is_numeric($valeur))) => (float) $valeur,
            $type === 'bool' && in_array($valeur, [0, 1, '0', '1'], true) => (bool) (int) $valeur,
            default => $valeur,
        };
    }

    private function lirePropriete(string $colonne): mixed
    {
        return $this->{self::propriete($colonne)};
    }

    private function valeurPourBase(string $colonne): mixed
    {
        $valeur = $this->lirePropriete($colonne);
        return match (true) {
            is_bool($valeur)  => (int) $valeur,
            is_array($valeur) => json_encode($valeur, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR),
            default           => $valeur,
        };
    }

    private function valeursCle(): array
    {
        $cle = [];
        foreach (static::CLE as $colonne) {
            $cle[$colonne] = $this->lirePropriete($colonne);
        }
        return $cle;
    }

    private static function listeColonnes(?array $colonnes = null): string
    {
        return implode(', ', array_map(fn (string $c) => "`$c`", $colonnes ?? static::COLONNES));
    }

    private static function whereCle(): string
    {
        return ' WHERE ' . implode(' AND ', array_map(fn (string $c) => "`$c` = ?", static::CLE));
    }

    /** Critères → WHERE préparé. Les noms de colonnes sont vérifiés (jamais pris tels quels depuis le client). */
    private static function conditions(array $criteres): array
    {
        $morceaux = [];
        $parametres = [];
        foreach ($criteres as $colonne => $valeur) {
            if (!in_array($colonne, static::COLONNES, true)) {
                throw new LogicException("Colonne inconnue dans " . static::TABLE . " : $colonne");
            }
            if ($valeur === null) {
                $morceaux[] = "`$colonne` IS NULL";
            } elseif (is_array($valeur)) {
                if ($valeur === []) {
                    $morceaux[] = '1 = 0';
                    continue;
                }
                $morceaux[] = "`$colonne` IN (" . implode(', ', array_fill(0, count($valeur), '?')) . ')';
                array_push($parametres, ...array_values($valeur));
            } else {
                $morceaux[] = "`$colonne` = ?";
                $parametres[] = $valeur;
            }
        }
        return [$morceaux ? ' WHERE ' . implode(' AND ', $morceaux) : '', $parametres];
    }

    /** 'nom, id DESC' → `nom` ASC, `id` DESC (colonnes vérifiées). */
    private static function ordre(string $ordre): string
    {
        $parties = [];
        foreach (explode(',', $ordre) as $partie) {
            if (!preg_match('/^\s*([a-z_]+)(?:\s+(ASC|DESC))?\s*$/i', $partie, $m) || !in_array($m[1], static::COLONNES, true)) {
                throw new LogicException("Tri invalide pour " . static::TABLE . " : $partie");
            }
            $parties[] = '`' . $m[1] . '` ' . strtoupper($m[2] ?? 'ASC');
        }
        return implode(', ', $parties);
    }
}
