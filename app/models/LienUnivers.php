<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\DonneeInvalide;
use App\Core\Model;

/**
 * Table `lien_univers` : Passage possible d'un univers à un autre par l'objet-portail (RG05 à RG07). Clé : (source, cible).
 * poids_admin de 0 à 1, réglé dans le back-office. RG16 : la base refuse de supprimer un univers visé par un lien.
 * Relations : Univers source et Univers cible.
 */
class LienUnivers extends Model
{
    protected const TABLE = 'lien_univers';
    protected const CLE = ['univers_source_id', 'univers_cible_id'];
    protected const AUTO_INCREMENT = false;
    protected const COLONNES = ['univers_source_id', 'univers_cible_id', 'objet_nom', 'objet_image', 'poids_admin', 'actif'];

    protected ?int    $universSourceId = null;  // univers où se trouve l'objet-portail
    protected ?int    $universCibleId = null;   // univers où mène l'objet-portail
    protected ?string $objetNom = null;         // description de l'objet-portail
    protected ?string $objetImage = null;       // image facultative de l'objet
    protected ?float  $poidsAdmin = null;       // poids de 0 à 1 (RG05)
    protected ?bool   $actif = null;            // false = jamais proposé

    /* ------------------------------------------------------------------ getters et setters */

    public function getUniversSourceId(): ?int
    {
        return $this->universSourceId;
    }

    public function setUniversSourceId(?int $valeur): static
    {
        $this->universSourceId = self::id('univers_source_id', $valeur);
        return $this;
    }

    public function getUniversCibleId(): ?int
    {
        return $this->universCibleId;
    }

    public function setUniversCibleId(?int $valeur): static
    {
        $this->universCibleId = self::id('univers_cible_id', $valeur);
        return $this;
    }

    public function getObjetNom(): ?string
    {
        return $this->objetNom;
    }

    public function setObjetNom(?string $valeur): static
    {
        $this->objetNom = self::texte('objet_nom', $valeur, 160);
        return $this;
    }

    public function getObjetImage(): ?string
    {
        return $this->objetImage;
    }

    public function setObjetImage(?string $valeur): static
    {
        $this->objetImage = self::texte('objet_image', $valeur, 255, false);
        return $this;
    }

    public function getPoidsAdmin(): ?float
    {
        return $this->poidsAdmin;
    }

    public function setPoidsAdmin(?float $valeur): static
    {
        $this->poidsAdmin = self::nombre('poids_admin', $valeur, 0.0, 1.0);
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
        if ($this->universSourceId !== null && $this->universSourceId === $this->universCibleId) {
            throw new DonneeInvalide('univers_cible_id', 'Un lien ne peut pas mener à son propre univers.');
        }
    }

    /* ------------------------------------------------------------------ recherches et relations */

    /** @return self[] liens qui partent d'un univers, du plus fort au plus faible poids admin */
    public static function sortantsDe(int $universId, bool $actifsSeulement = true): array
    {
        $criteres = ['univers_source_id' => $universId];
        if ($actifsSeulement) {
            $criteres['actif'] = true;
        }
        return self::tous($criteres, 'poids_admin DESC, univers_cible_id');
    }

    public function source(): ?Univers
    {
        return $this->universSourceId === null ? null : Univers::trouver($this->universSourceId);
    }

    public function cible(): ?Univers
    {
        return $this->universCibleId === null ? null : Univers::trouver($this->universCibleId);
    }
}
