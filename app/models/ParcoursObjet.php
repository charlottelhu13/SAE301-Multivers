<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Model;

/**
 * Table `parcours_objet` : Objet ramassé pendant un parcours (inventaire commun). Clé : (parcours, objet).
 * Relations : Parcours ; Objet.
 */
class ParcoursObjet extends Model
{
    protected const TABLE = 'parcours_objet';
    protected const CLE = ['parcours_id', 'objet_id'];
    protected const AUTO_INCREMENT = false;
    protected const COLONNES = ['parcours_id', 'objet_id', 'date_trouve'];

    protected ?int    $parcoursId = null;  // parcours
    protected ?int    $objetId = null;     // objet ramassé
    protected ?string $dateTrouve = null;  // date de la trouvaille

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

    public function getObjetId(): ?int
    {
        return $this->objetId;
    }

    public function setObjetId(?int $valeur): static
    {
        $this->objetId = self::id('objet_id', $valeur);
        return $this;
    }

    public function getDateTrouve(): ?string
    {
        return $this->dateTrouve;
    }

    public function setDateTrouve(?string $valeur): static
    {
        $this->dateTrouve = self::dateHeure('date_trouve', $valeur);
        return $this;
    }

    /* ------------------------------------------------------------------ recherches et relations */

    /** @return self[] */
    public static function duParcours(int $parcoursId): array
    {
        return self::tous(['parcours_id' => $parcoursId], 'date_trouve, objet_id');
    }

    public function parcours(): ?Parcours
    {
        return $this->parcoursId === null ? null : Parcours::trouver($this->parcoursId);
    }

    public function objet(): ?Objet
    {
        return $this->objetId === null ? null : Objet::trouver($this->objetId);
    }
}
