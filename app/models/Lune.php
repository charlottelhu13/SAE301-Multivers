<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Model;

/**
 * Table `lune` : Lune à collecter, propre à l'univers Mario, avec un fait sourcé. Ici pos_y est la hauteur et pos_z la profondeur.
 * condition_apparition : toujours, bloc-cache, pieces:30, bouboules:5…
 * Relations : appartient à une Scene.
 */
class Lune extends Model
{
    protected const TABLE = 'lune';
    protected const CLE = ['id'];
    protected const COLONNES = ['id', 'scene_id', 'code', 'nom', 'indice', 'condition_apparition', 'pos_x', 'pos_y', 'pos_z', 'fait_titre', 'fait_texte', 'sources'];

    protected ?int    $id = null;                   // identifiant
    protected ?int    $sceneId = null;              // scène (Mario)
    protected ?string $code = null;                 // identifiant dans le jeu (ex. m-tuyau)
    protected ?string $nom = null;                  // nom de la lune
    protected ?string $indice = null;               // indice affiché au joueur
    protected ?string $conditionApparition = null;  // condition pour que la lune apparaisse
    protected ?float  $posX = null;                 // x dans le monde 3D
    protected ?float  $posY = null;                 // hauteur
    protected ?float  $posZ = null;                 // z dans le monde 3D
    protected ?string $faitTitre = null;            // titre du fait
    protected ?string $faitTexte = null;            // texte du fait
    protected ?array  $sources = null;              // sources du fait (JSON : titre, url)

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

    public function getNom(): ?string
    {
        return $this->nom;
    }

    public function setNom(?string $valeur): static
    {
        $this->nom = self::texte('nom', $valeur, 80);
        return $this;
    }

    public function getIndice(): ?string
    {
        return $this->indice;
    }

    public function setIndice(?string $valeur): static
    {
        $this->indice = self::texte('indice', $valeur, 255);
        return $this;
    }

    public function getConditionApparition(): ?string
    {
        return $this->conditionApparition;
    }

    public function setConditionApparition(?string $valeur): static
    {
        $this->conditionApparition = self::format('condition_apparition', $valeur, '/^[a-z-]+(:\\d+)?$/', 'un mot-clé, suivi au besoin de « :nombre » (ex. pieces:30)', 40);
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

    public function getPosZ(): ?float
    {
        return $this->posZ;
    }

    public function setPosZ(?float $valeur): static
    {
        $this->posZ = self::nombre('pos_z', $valeur, -99999.99, 99999.99);
        return $this;
    }

    public function getFaitTitre(): ?string
    {
        return $this->faitTitre;
    }

    public function setFaitTitre(?string $valeur): static
    {
        $this->faitTitre = self::texte('fait_titre', $valeur, 160);
        return $this;
    }

    public function getFaitTexte(): ?string
    {
        return $this->faitTexte;
    }

    public function setFaitTexte(?string $valeur): static
    {
        $this->faitTexte = self::texte('fait_texte', $valeur, 65535);
        return $this;
    }

    public function getSources(): ?array
    {
        return $this->sources;
    }

    public function setSources(?array $valeur): static
    {
        $this->sources = $valeur;
        return $this;
    }

    /* ------------------------------------------------------------------ recherches et relations */

    public static function trouverParCode(string $code): ?self
    {
        return self::trouverPar(['code' => $code]);
    }

    /** @return self[] */
    public static function deLaScene(int $sceneId): array
    {
        return self::tous(['scene_id' => $sceneId], 'id');
    }

    public function scene(): ?Scene
    {
        return $this->sceneId === null ? null : Scene::trouver($this->sceneId);
    }

    /** La lune au format du jeu (data/mario.json). */
    public function versJeu(): array
    {
        return ['id' => $this->code, 'nom' => $this->nom, 'indice' => $this->indice, 'condition' => $this->conditionApparition,
            'x' => $this->posX, 'y' => $this->posY, 'z' => $this->posZ,
            'fait' => ['titre' => $this->faitTitre, 'texte' => $this->faitTexte, 'sources' => $this->sources ?? []]];
    }
}
