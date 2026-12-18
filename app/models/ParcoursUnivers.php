<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\DonneeInvalide;
use App\Core\Model;

/**
 * Table `parcours_univers` : Un univers visité pendant un parcours, avec son rang : ce sont les flux du tableau de bord et du calcul RG05.
 * Un univers compte une seule fois par parcours : la clé (parcours, univers) garde la première visite. Revenir dans un
 * univers depuis l'île ne crée pas de nouvelle ligne et ne change pas l'ordre (RG04 : il n'est plus proposé par l'objet-portail).
 * Relations : Parcours ; Univers visité ; Univers précédent (null = arrivé depuis le hall).
 */
class ParcoursUnivers extends Model
{
    protected const TABLE = 'parcours_univers';
    protected const CLE = ['parcours_id', 'univers_id'];
    protected const AUTO_INCREMENT = false;
    protected const COLONNES = ['parcours_id', 'univers_id', 'ordre', 'univers_precedent_id', 'temps_secondes', 'termine'];

    protected ?int  $parcoursId = null;          // parcours
    protected ?int  $universId = null;           // univers visité
    protected ?int  $ordre = null;               // rang de la visite (1 = univers d'entrée)
    protected ?int  $universPrecedentId = null;  // univers d'où vient le visiteur, null = hall
    protected ?int  $tempsSecondes = null;       // temps passé dans l'univers
    protected ?bool $termine = null;             // true = objet-portail trouvé

    /* ------------------------------------------------------------------ getters et setters */

    public function getParcoursId(): ?int
    {
        return $this->parcoursId;
    }

    public function setParcoursId(?int $valeur): static
    {
        $this->parcoursId = self::id('parcours_id', $valeur);
        return $this;
    }

    public function getUniversId(): ?int
    {
        return $this->universId;
    }

    public function setUniversId(?int $valeur): static
    {
        $this->universId = self::id('univers_id', $valeur);
        return $this;
    }

    public function getOrdre(): ?int
    {
        return $this->ordre;
    }

    public function setOrdre(?int $valeur): static
    {
        $this->ordre = self::entier('ordre', $valeur, 1, 255);
        return $this;
    }

    public function getUniversPrecedentId(): ?int
    {
        return $this->universPrecedentId;
    }

    public function setUniversPrecedentId(?int $valeur): static
    {
        $this->universPrecedentId = self::id('univers_precedent_id', $valeur, false);
        return $this;
    }

    public function getTempsSecondes(): ?int
    {
        return $this->tempsSecondes;
    }

    public function setTempsSecondes(?int $valeur): static
    {
        $this->tempsSecondes = self::entier('temps_secondes', $valeur, 0);
        return $this;
    }

    public function estTermine(): ?bool
    {
        return $this->termine;
    }

    public function setTermine(?bool $valeur): static
    {
        $this->termine = $valeur;
        return $this;
    }

    /* ------------------------------------------------------------------ vérification avant enregistrement */

    protected function valider(): void
    {
        if ($this->universPrecedentId !== null && $this->universPrecedentId === $this->universId) {
            throw new DonneeInvalide('univers_precedent_id', 'L’univers précédent ne peut pas être l’univers visité.');
        }
    }

    /* ------------------------------------------------------------------ recherches et relations */

    /** @return self[] univers visités pendant un parcours, dans l'ordre */
    public static function duParcours(int $parcoursId): array
    {
        return self::tous(['parcours_id' => $parcoursId], 'ordre');
    }

    public function parcours(): ?Parcours
    {
        return $this->parcoursId === null ? null : Parcours::trouver($this->parcoursId);
    }

    public function univers(): ?Univers
    {
        return $this->universId === null ? null : Univers::trouver($this->universId);
    }

    public function universPrecedent(): ?Univers
    {
        return $this->universPrecedentId === null ? null : Univers::trouver($this->universPrecedentId);
    }
}
