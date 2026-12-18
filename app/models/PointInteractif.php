<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Model;

/**
 * Table `point_interactif` : Endroit de la scène où s'ouvre une anecdote, ou l'objet-portail (type portail).
 * pos_x et pos_y sont le x et le z du monde 3D, en mètres (le jeu calcule la hauteur du sol).
 * Relations : appartient à une Scene ; porte des Anecdote.
 */
class PointInteractif extends Model
{
    public const TYPES = ['anecdote', 'portail'];

    protected const TABLE = 'point_interactif';
    protected const CLE = ['id'];
    protected const COLONNES = ['id', 'scene_id', 'code', 'type', 'libelle', 'texte_alt', 'pos_x', 'pos_y'];

    protected ?int    $id = null;        // identifiant
    protected ?int    $sceneId = null;   // scène du point
    protected ?string $code = null;      // identifiant dans le jeu (ex. p-ghast)
    protected ?string $type = null;      // anecdote ou portail
    protected ?string $libelle = null;   // nom court du point
    protected ?string $texteAlt = null;  // texte lu par les lecteurs d'écran (accessibilité)
    protected ?float  $posX = null;      // x dans le monde 3D
    protected ?float  $posY = null;      // z dans le monde 3D

    /* ------------------------------------------------------------------ getters et setters */

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getSceneId(): ?int
    {
        return $this->sceneId;
    }

    public function setSceneId(?int $valeur): static
    {
        $this->sceneId = self::id('scene_id', $valeur);
        return $this;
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

    public function getType(): ?string
    {
        return $this->type;
    }

    public function setType(?string $valeur): static
    {
        $this->type = self::choix('type', $valeur, self::TYPES);
        return $this;
    }

    public function getLibelle(): ?string
    {
        return $this->libelle;
    }

    public function setLibelle(?string $valeur): static
    {
        $this->libelle = self::texte('libelle', $valeur, 120);
        return $this;
    }

    public function getTexteAlt(): ?string
    {
        return $this->texteAlt;
    }

    public function setTexteAlt(?string $valeur): static
    {
        $this->texteAlt = self::texte('texte_alt', $valeur, 255);
        return $this;
    }

    public function getPosX(): ?float
    {
        return $this->posX;
    }

    public function setPosX(?float $valeur): static
    {
        $this->posX = self::nombre('pos_x', $valeur, -99999.99, 99999.99);
        return $this;
    }

    public function getPosY(): ?float
    {
        return $this->posY;
    }

    public function setPosY(?float $valeur): static
    {
        $this->posY = self::nombre('pos_y', $valeur, -99999.99, 99999.99);
        return $this;
    }

    /* ------------------------------------------------------------------ recherches et relations */

    public function scene(): ?Scene
    {
        return $this->sceneId === null ? null : Scene::trouver($this->sceneId);
    }

    /** @return Anecdote[] */
    public function anecdotes(bool $activesSeulement = true): array
    {
        return Anecdote::tous($activesSeulement ? ['point_id' => $this->id, 'actif' => true] : ['point_id' => $this->id], 'id');
    }

    public function estPortail(): bool
    {
        return $this->type === 'portail';
    }

    /** Le point au format du jeu (data/<univers>.json) : id = code, x et z du monde 3D. */
    public function versJeu(): array
    {
        return ['id' => $this->code, 'type' => $this->type, 'libelle' => $this->libelle, 'texte_alt' => $this->texteAlt, 'x' => $this->posX, 'z' => $this->posY, 'scene_id' => $this->sceneId];
    }
}
