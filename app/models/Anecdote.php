<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Model;

/**
 * Table `anecdote` : Contenu d'un point interactif : texte, quiz, son, avant/après ou objet à trouver (F4).
 * RG09 : commune (univers_entree_id NULL) ou réservée aux visiteurs entrés par un univers donné.
 * RG10 : densité essentiel ou riche. donnees_interaction (JSON) : questions du quiz, notes jouables, consigne, sources…
 * Relations : appartient à un PointInteractif ; univers d'entrée facultatif (Univers) ; découverte dans Decouverte.
 */
class Anecdote extends Model
{
    public const TYPES = ['texte', 'quiz', 'son', 'avant_apres', 'objet'];
    public const DENSITES = ['essentiel', 'riche'];

    protected const TABLE = 'anecdote';
    protected const CLE = ['id'];
    protected const COLONNES = ['id', 'point_id', 'univers_entree_id', 'type', 'titre', 'contenu', 'media', 'donnees_interaction', 'densite', 'actif'];

    protected ?int    $id = null;                  // identifiant
    protected ?int    $pointId = null;             // point qui porte l'anecdote
    protected ?int    $universEntreeId = null;     // null = commune ; sinon univers d'entrée requis (RG09)
    protected ?string $type = null;                // texte, quiz, son, avant_apres ou objet
    protected ?string $titre = null;               // titre
    protected ?string $contenu = null;             // texte de l'anecdote et ses sources
    protected ?string $media = null;               // fichier média facultatif
    protected ?array  $donneesInteraction = null;  // données du quiz, du son, de l'avant/après… (JSON)
    protected ?string $densite = null;             // essentiel ou riche (RG10)
    protected ?bool   $actif = null;               // false = masquée

    /* ------------------------------------------------------------------ getters et setters */

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getPointId(): ?int
    {
        return $this->pointId;
    }

    public function setPointId(?int $valeur): static
    {
        $this->pointId = self::id('point_id', $valeur);
        return $this;
    }

    public function getUniversEntreeId(): ?int
    {
        return $this->universEntreeId;
    }

    public function setUniversEntreeId(?int $valeur): static
    {
        $this->universEntreeId = self::id('univers_entree_id', $valeur, false);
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

    public function getTitre(): ?string
    {
        return $this->titre;
    }

    public function setTitre(?string $valeur): static
    {
        $this->titre = self::texte('titre', $valeur, 160);
        return $this;
    }

    public function getContenu(): ?string
    {
        return $this->contenu;
    }

    public function setContenu(?string $valeur): static
    {
        $this->contenu = self::texte('contenu', $valeur, 65535);
        return $this;
    }

    public function getMedia(): ?string
    {
        return $this->media;
    }

    public function setMedia(?string $valeur): static
    {
        $this->media = self::texte('media', $valeur, 255, false);
        return $this;
    }

    public function getDonneesInteraction(): ?array
    {
        return $this->donneesInteraction;
    }

    public function setDonneesInteraction(?array $valeur): static
    {
        $this->donneesInteraction = $valeur;
        return $this;
    }

    public function getDensite(): ?string
    {
        return $this->densite;
    }

    public function setDensite(?string $valeur): static
    {
        $this->densite = self::choix('densite', $valeur, self::DENSITES);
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

    public function point(): ?PointInteractif
    {
        return $this->pointId === null ? null : PointInteractif::trouver($this->pointId);
    }

    public function universEntree(): ?Univers
    {
        return $this->universEntreeId === null ? null : Univers::trouver($this->universEntreeId);
    }

    /** true si l'anecdote est montrée quel que soit l'univers d'entrée (RG09). */
    public function estCommune(): bool
    {
        return $this->universEntreeId === null;
    }
}
