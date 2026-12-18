<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Model;

/**
 * Table `decouverte` : Anecdote ouverte pendant un parcours, avec la réaction du visiteur (F6). Clé : (parcours, anecdote).
 * Relations : Parcours ; Anecdote.
 */
class Decouverte extends Model
{
    public const REACTIONS = ['nul', 'bien', 'incroyable'];

    protected const TABLE = 'decouverte';
    protected const CLE = ['parcours_id', 'anecdote_id'];
    protected const AUTO_INCREMENT = false;
    protected const COLONNES = ['parcours_id', 'anecdote_id', 'date_vue', 'reaction'];

    protected ?int    $parcoursId = null;  // parcours
    protected ?int    $anecdoteId = null;  // anecdote lue
    protected ?string $dateVue = null;     // date de lecture
    protected ?string $reaction = null;    // nul, bien, incroyable, ou null sans réaction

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

    public function getAnecdoteId(): ?int
    {
        return $this->anecdoteId;
    }

    public function setAnecdoteId(?int $valeur): static
    {
        $this->anecdoteId = self::id('anecdote_id', $valeur);
        return $this;
    }

    public function getDateVue(): ?string
    {
        return $this->dateVue;
    }

    public function setDateVue(?string $valeur): static
    {
        $this->dateVue = self::dateHeure('date_vue', $valeur);
        return $this;
    }

    public function getReaction(): ?string
    {
        return $this->reaction;
    }

    public function setReaction(?string $valeur): static
    {
        $this->reaction = self::choix('reaction', $valeur, self::REACTIONS, false);
        return $this;
    }

    /* ------------------------------------------------------------------ recherches et relations */

    /** @return self[] */
    public static function duParcours(int $parcoursId): array
    {
        return self::tous(['parcours_id' => $parcoursId], 'date_vue, anecdote_id');
    }

    public function parcours(): ?Parcours
    {
        return $this->parcoursId === null ? null : Parcours::trouver($this->parcoursId);
    }

    public function anecdote(): ?Anecdote
    {
        return $this->anecdoteId === null ? null : Anecdote::trouver($this->anecdoteId);
    }
}
