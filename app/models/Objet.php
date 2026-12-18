<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\DonneeInvalide;
use App\Core\Model;

/**
 * Table `objet` : Objet à collectionner (F12) : il vient d'un univers et se cache dans un autre ; univers_cache_id null = à pêcher
 * dans le lac du hall. code = identifiant utilisé par le jeu (inventaire, icône), comme poudrier ou gaufre.
 * Relations : Univers d'origine ; Univers où il est caché ; ramassé dans ParcoursObjet.
 */
class Objet extends Model
{
    protected const TABLE = 'objet';
    protected const CLE = ['id'];
    protected const COLONNES = ['id', 'code', 'nom', 'univers_origine_id', 'univers_cache_id', 'actif'];

    protected ?int    $id = null;                // identifiant
    protected ?string $code = null;              // identifiant dans le jeu (ex. poudrier)
    protected ?string $nom = null;               // nom affiché
    protected ?int    $universOrigineId = null;  // univers d'où vient l'objet
    protected ?int    $universCacheId = null;    // univers où il est caché, null = hall
    protected ?bool   $actif = null;             // false = retiré du jeu

    /* ------------------------------------------------------------------ getters et setters */

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getCode(): ?string
    {
        return $this->code;
    }

    public function setCode(?string $valeur): static
    {
        $this->code = self::format('code', $valeur, '/^[a-z0-9]+(-[a-z0-9]+)*$/', 'en minuscules, chiffres et tirets (ex. rick-morty)', 40);
        return $this;
    }

    public function getNom(): ?string
    {
        return $this->nom;
    }

    public function setNom(?string $valeur): static
    {
        $this->nom = self::texte('nom', $valeur, 120);
        return $this;
    }

    public function getUniversOrigineId(): ?int
    {
        return $this->universOrigineId;
    }

    public function setUniversOrigineId(?int $valeur): static
    {
        $this->universOrigineId = self::id('univers_origine_id', $valeur);
        return $this;
    }

    public function getUniversCacheId(): ?int
    {
        return $this->universCacheId;
    }

    public function setUniversCacheId(?int $valeur): static
    {
        $this->universCacheId = self::id('univers_cache_id', $valeur, false);
        return $this;
    }

    public function estActif(): ?bool
    {
        return $this->actif;
    }

    public function setActif(?bool $valeur): static
    {
        $this->actif = $valeur;
        return $this;
    }

    /* ------------------------------------------------------------------ vérification avant enregistrement */

    protected function valider(): void
    {
        if ($this->universCacheId !== null && $this->universCacheId === $this->universOrigineId) {
            throw new DonneeInvalide('univers_cache_id', 'Un objet se cache dans un autre univers que le sien.');
        }
    }

    /* ------------------------------------------------------------------ recherches et relations */

    public static function trouverParCode(string $code): ?self
    {
        return self::trouverPar(['code' => $code]);
    }

    public function origine(): ?Univers
    {
        return $this->universOrigineId === null ? null : Univers::trouver($this->universOrigineId);
    }

    public function cache(): ?Univers
    {
        return $this->universCacheId === null ? null : Univers::trouver($this->universCacheId);
    }

    /** true pour l'objet à pêcher dans le lac du hall. */
    public function estDansLeHall(): bool
    {
        return $this->universCacheId === null;
    }
}
