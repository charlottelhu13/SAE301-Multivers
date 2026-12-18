<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Model;

/**
 * Table `univers` : Un des six univers du hall (un portail). actif = 0 : jamais proposé (RG08).
 * Relations : a des Scene ; source et cible de LienUnivers ; origine et cachette des Objet ; univers d'entrée des Parcours
 * et des Anecdote conditionnelles ; visité dans ParcoursUnivers ; noté dans Avis.
 */
class Univers extends Model
{
    protected const TABLE = 'univers';
    protected const CLE = ['id'];
    protected const COLONNES = ['id', 'slug', 'nom', 'description', 'categorie', 'couleur', 'image_portail', 'trait_profil', 'ordre_portail', 'actif'];

    protected ?int    $id = null;            // identifiant
    protected ?string $slug = null;          // identifiant dans le jeu et les adresses (ex. rick-morty)
    protected ?string $nom = null;           // nom affiché
    protected ?string $description = null;   // sous-titre affiché à l'approche du portail (F1)
    protected ?string $categorie = null;     // jeu vidéo, série animée…
    protected ?string $couleur = null;       // couleur du portail (#RRGGBB)
    protected ?string $imagePortail = null;  // image facultative du portail
    protected ?string $traitProfil = null;   // trait utilisé pour le profil multivers de la carte de fin
    protected ?int    $ordrePortail = null;  // place du portail autour de l'île
    protected ?bool   $actif = null;         // false = jamais proposé (RG08)

    /* ------------------------------------------------------------------ getters et setters */

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getSlug(): ?string
    {
        return $this->slug;
    }

    public function setSlug(?string $valeur): static
    {
        $this->slug = self::format('slug', $valeur, '/^[a-z0-9]+(-[a-z0-9]+)*$/', 'en minuscules, chiffres et tirets (ex. rick-morty)', 40);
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

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(?string $valeur): static
    {
        $this->description = self::texte('description', $valeur, 255);
        return $this;
    }

    public function getCategorie(): ?string
    {
        return $this->categorie;
    }

    public function setCategorie(?string $valeur): static
    {
        $this->categorie = self::texte('categorie', $valeur, 40);
        return $this;
    }

    public function getCouleur(): ?string
    {
        return $this->couleur;
    }

    public function setCouleur(?string $valeur): static
    {
        $this->couleur = self::format('couleur', $valeur, '/^#[0-9A-Fa-f]{6}$/', 'une couleur au format #RRGGBB', 7);
        return $this;
    }

    public function getImagePortail(): ?string
    {
        return $this->imagePortail;
    }

    public function setImagePortail(?string $valeur): static
    {
        $this->imagePortail = self::texte('image_portail', $valeur, 255, false);
        return $this;
    }

    public function getTraitProfil(): ?string
    {
        return $this->traitProfil;
    }

    public function setTraitProfil(?string $valeur): static
    {
        $this->traitProfil = self::texte('trait_profil', $valeur, 60);
        return $this;
    }

    public function getOrdrePortail(): ?int
    {
        return $this->ordrePortail;
    }

    public function setOrdrePortail(?int $valeur): static
    {
        $this->ordrePortail = self::entier('ordre_portail', $valeur, 1, 255);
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

    /* ------------------------------------------------------------------ recherches et relations */

    public static function trouverParSlug(string $slug): ?self
    {
        return self::trouverPar(['slug' => $slug]);
    }

    /** @return self[] univers actifs, dans l'ordre des portails (GET /api/univers) */
    public static function actifs(): array
    {
        return self::tous(['actif' => true], 'ordre_portail');
    }

    /** @return Scene[] */
    public function scenes(): array
    {
        return Scene::tous(['univers_id' => $this->id], 'id');
    }

    /** @return LienUnivers[] liens qui partent de cet univers, du plus fort au plus faible poids admin */
    public function liensSortants(bool $actifsSeulement = true): array
    {
        return LienUnivers::sortantsDe((int) $this->id, $actifsSeulement);
    }

    /** @return Objet[] objets d'autres univers cachés ici */
    public function objetsCaches(): array
    {
        return Objet::tous(['univers_cache_id' => $this->id], 'id');
    }
}
