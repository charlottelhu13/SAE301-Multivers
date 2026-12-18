<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Model;

/**
 * Table `scene` : La scène 3D d'un univers (Minecraft en a deux : le monde en blocs et le Nether).
 * Relations : appartient à un Univers ; contient des PointInteractif et, pour Mario, des Lune.
 */
class Scene extends Model
{
    protected const TABLE = 'scene';
    protected const CLE = ['id'];
    protected const COLONNES = ['id', 'univers_id', 'titre', 'description', 'image_fond'];

    protected ?int    $id = null;           // identifiant
    protected ?int    $universId = null;    // univers de la scène
    protected ?string $titre = null;        // titre de la scène
    protected ?string $description = null;  // description du décor
    protected ?string $imageFond = null;    // image de fond facultative

    /* ------------------------------------------------------------------ getters et setters */

    public function getId(): ?int
    {
        return $this->id;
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

    public function getTitre(): ?string
    {
        return $this->titre;
    }

    public function setTitre(?string $valeur): static
    {
        $this->titre = self::texte('titre', $valeur, 120);
        return $this;
    }

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(?string $valeur): static
    {
        $this->description = self::texte('description', $valeur, 65535);
        return $this;
    }

    public function getImageFond(): ?string
    {
        return $this->imageFond;
    }

    public function setImageFond(?string $valeur): static
    {
        $this->imageFond = self::texte('image_fond', $valeur, 255, false);
        return $this;
    }

    /* ------------------------------------------------------------------ recherches et relations */

    /** @return self[] scènes d'un univers */
    public static function deLUnivers(int $universId): array
    {
        return self::tous(['univers_id' => $universId], 'id');
    }

    public function univers(): ?Univers
    {
        return $this->universId === null ? null : Univers::trouver($this->universId);
    }

    /** @return PointInteractif[] */
    public function points(): array
    {
        return PointInteractif::tous(['scene_id' => $this->id], 'id');
    }

    /** @return Lune[] (seulement dans l'univers Mario) */
    public function lunes(): array
    {
        return Lune::tous(['scene_id' => $this->id], 'id');
    }
}
