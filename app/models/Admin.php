<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Config;
use App\Core\DonneeInvalide;
use App\Core\Model;

/**
 * Table `admin` : Compte du back-office (RG15). Seule table de comptes : les visiteurs n'en ont pas (RG01).
 * Le mot de passe n'est jamais stocké en clair : definirMotDePasse() le hache en bcrypt, verifierMotDePasse() le contrôle.
 * Relations : modère des Avis (avis.admin_id).
 */
class Admin extends Model
{
    protected const TABLE = 'admin';
    protected const CLE = ['id'];
    protected const COLONNES = ['id', 'identifiant', 'email', 'mot_de_passe_hash', 'derniere_connexion'];
    protected const CACHEES = ['mot_de_passe_hash'];

    protected ?int    $id = null;                 // identifiant
    protected ?string $identifiant = null;        // nom de connexion
    protected ?string $email = null;              // adresse e-mail
    protected ?string $motDePasseHash = null;     // hash bcrypt (password_hash)
    protected ?string $derniereConnexion = null;  // date de la dernière connexion

    /* ------------------------------------------------------------------ getters et setters */

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getIdentifiant(): ?string
    {
        return $this->identifiant;
    }

    public function setIdentifiant(?string $valeur): static
    {
        $this->identifiant = self::format('identifiant', $valeur, '/^[A-Za-z0-9._-]{3,50}$/', 'fait de 3 à 50 lettres, chiffres, points, tirets ou soulignés', 50);
        return $this;
    }

    public function getEmail(): ?string
    {
        return $this->email;
    }

    public function setEmail(?string $valeur): static
    {
        $valeur = self::texte('email', $valeur, 190);
        if (filter_var($valeur, FILTER_VALIDATE_EMAIL) === false) {
            throw new DonneeInvalide('email', 'Adresse e-mail invalide.');
        }
        $this->email = $valeur;
        return $this;
    }

    public function getMotDePasseHash(): ?string
    {
        return $this->motDePasseHash;
    }

    public function setMotDePasseHash(?string $valeur): static
    {
        if ($valeur === null || preg_match('/^\$2[aby]\$\d{2}\$[.\/A-Za-z0-9]{53}$/', $valeur) !== 1) {
            throw new DonneeInvalide('mot_de_passe_hash', 'Hash bcrypt attendu : utiliser definirMotDePasse() avec le mot de passe en clair.');
        }
        $this->motDePasseHash = $valeur;
        return $this;
    }

    public function getDerniereConnexion(): ?string
    {
        return $this->derniereConnexion;
    }

    public function setDerniereConnexion(?string $valeur): static
    {
        $this->derniereConnexion = self::dateHeure('derniere_connexion', $valeur);
        return $this;
    }

    /* ------------------------------------------------------------------ recherches et relations */

    public static function trouverParIdentifiant(string $identifiant): ?self
    {
        return self::trouverPar(['identifiant' => $identifiant]);
    }

    /** Vérifie la règle du cahier des charges (12 caractères, une majuscule, un chiffre), puis hache en bcrypt. */
    public function definirMotDePasse(string $motDePasse): static
    {
        $minimum = (int) Config::get('securite.mdp_longueur_min', 12);
        if (mb_strlen($motDePasse) < $minimum || preg_match('/[A-Z]/', $motDePasse) !== 1 || preg_match('/\d/', $motDePasse) !== 1) {
            throw new DonneeInvalide('mot_de_passe', "Le mot de passe doit faire au moins $minimum caractères, dont une majuscule et un chiffre.");
        }
        $this->motDePasseHash = password_hash($motDePasse, PASSWORD_BCRYPT, ['cost' => (int) Config::get('securite.bcrypt_cout', 12)]);
        return $this;
    }

    public function verifierMotDePasse(string $motDePasse): bool
    {
        return $this->motDePasseHash !== null && password_verify($motDePasse, $this->motDePasseHash);
    }

    /** true si le hash a été fait avec un autre coût que celui de la configuration (à refaire après une connexion réussie). */
    public function doitRehacher(): bool
    {
        return $this->motDePasseHash !== null && password_needs_rehash($this->motDePasseHash, PASSWORD_BCRYPT, ['cost' => (int) Config::get('securite.bcrypt_cout', 12)]);
    }

    /** Enregistre la date de connexion (tableau de bord, sécurité). */
    public function noterConnexion(): static
    {
        $this->derniereConnexion = date('Y-m-d H:i:s');
        return $this->enregistrer();
    }

    /** @return Avis[] avis modérés par cet admin */
    public function avisModeres(): array
    {
        return Avis::tous(['admin_id' => $this->id], 'date_moderation DESC');
    }
}
