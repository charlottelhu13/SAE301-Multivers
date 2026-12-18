<?php
declare(strict_types=1);

namespace App\Core;

use LogicException;
use PDO;
use PDOException;
use PDOStatement;
use RuntimeException;
use Throwable;

/**
 * Connexion à la base MySQL, patron de conception singleton : une seule connexion PDO par requête HTTP,
 * partagée par tous les modèles. On l'obtient avec Database::getInstance(), jamais avec new.
 *
 * Toutes les requêtes passent par des requêtes préparées (requete(), lireTout(), executer()…) :
 * les valeurs sont envoyées à part du SQL, ce qui empêche l'injection SQL.
 */
final class Database
{
    private static ?Database $instance = null;
    private PDO $connexion;

    /** Privé : personne ne peut faire new Database(). */
    private function __construct()
    {
        $socket = Config::get('db.socket');
        $dsn = $socket
            ? sprintf('mysql:unix_socket=%s;dbname=%s;charset=%s', $socket, Config::get('db.nom'), Config::get('db.charset', 'utf8mb4'))
            : sprintf('mysql:host=%s;port=%d;dbname=%s;charset=%s', Config::get('db.hote'), (int) Config::get('db.port', 3306), Config::get('db.nom'), Config::get('db.charset', 'utf8mb4'));

        try {
            $this->connexion = new PDO($dsn, (string) Config::get('db.utilisateur'), (string) Config::get('db.mot_de_passe'), [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // toute erreur SQL devient une exception
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,       // lignes en tableaux associatifs
                PDO::ATTR_EMULATE_PREPARES   => false,                  // vraies requêtes préparées côté MySQL
                PDO::ATTR_STRINGIFY_FETCHES  => false,                  // les entiers restent des entiers
            ]);
        } catch (PDOException $e) {
            // Le message d'origine peut contenir l'hôte et l'utilisateur : il reste dans les journaux du serveur.
            error_log('Multivers Escape, connexion à la base : ' . $e->getMessage());
            throw new RuntimeException('Connexion à la base de données impossible.', 0, $e);
        }

        // Même fuseau horaire pour MySQL (NOW(), CURRENT_TIMESTAMP) et pour PHP.
        $this->connexion->exec("SET time_zone = '" . date('P') . "'");
    }

    /** Interdit la copie de l'instance. */
    private function __clone()
    {
    }

    /** Interdit la recréation de l'instance à partir d'une sauvegarde (unserialize). */
    public function __wakeup(): void
    {
        throw new LogicException('Database est un singleton : il ne peut pas être désérialisé.');
    }

    public static function getInstance(): self
    {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function getConnexion(): PDO
    {
        return $this->connexion;
    }

    /**
     * Prépare et exécute une requête. Paramètres positionnels (?) ou nommés (:nom).
     * Les entiers, booléens et NULL sont envoyés avec leur vrai type (utile pour LIMIT ?).
     */
    public function requete(string $sql, array $parametres = []): PDOStatement
    {
        $requete = $this->connexion->prepare($sql);
        $positionnels = array_is_list($parametres);
        foreach ($parametres as $cle => $valeur) {
            $nom = $positionnels ? $cle + 1 : (str_starts_with((string) $cle, ':') ? (string) $cle : ':' . $cle);
            $requete->bindValue($nom, is_bool($valeur) ? (int) $valeur : $valeur, match (true) {
                $valeur === null => PDO::PARAM_NULL,
                is_int($valeur), is_bool($valeur) => PDO::PARAM_INT,
                default => PDO::PARAM_STR,
            });
        }
        $requete->execute();
        return $requete;
    }

    /** Toutes les lignes du résultat. */
    public function lireTout(string $sql, array $parametres = []): array
    {
        return $this->requete($sql, $parametres)->fetchAll();
    }

    /** La première ligne, ou null s'il n'y en a pas. */
    public function lireLigne(string $sql, array $parametres = []): ?array
    {
        $ligne = $this->requete($sql, $parametres)->fetch();
        return $ligne === false ? null : $ligne;
    }

    /** La première colonne de la première ligne (un COUNT(*), un id…), ou null. */
    public function lireValeur(string $sql, array $parametres = []): mixed
    {
        $valeur = $this->requete($sql, $parametres)->fetchColumn();
        return $valeur === false ? null : $valeur;
    }

    /** INSERT, UPDATE ou DELETE : renvoie le nombre de lignes touchées. */
    public function executer(string $sql, array $parametres = []): int
    {
        return $this->requete($sql, $parametres)->rowCount();
    }

    public function dernierId(): int
    {
        return (int) $this->connexion->lastInsertId();
    }

    /**
     * Exécute $travail dans une transaction : tout est validé, ou tout est annulé si une exception survient.
     * Exemple : Database::getInstance()->transaction(fn () => ...);
     */
    public function transaction(callable $travail): mixed
    {
        $dejaOuverte = $this->connexion->inTransaction();
        if (!$dejaOuverte) {
            $this->connexion->beginTransaction();
        }
        try {
            $resultat = $travail($this);
            if (!$dejaOuverte) {
                $this->connexion->commit();
            }
            return $resultat;
        } catch (Throwable $e) {
            if (!$dejaOuverte && $this->connexion->inTransaction()) {
                $this->connexion->rollBack();
            }
            throw $e;
        }
    }
}
