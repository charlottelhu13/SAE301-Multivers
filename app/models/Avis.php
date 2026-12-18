<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\DonneeInvalide;
use App\Core\Model;

/**
 * Table `avis` : Note de 1 à 5 et avis court sur un univers visité (F7). RG11 : en attente, validé ou refusé ; seuls les
 * validés sont affichés. RG12 : 500 caractères, pseudo facultatif. RG13 : un avis par univers et par parcours, et seulement
 * si l'univers a été visité (la base le vérifie avec parcours_univers).
 * Relations : Parcours ; Univers ; Admin qui l'a modéré (A6).
 */
class Avis extends Model
{
    public const STATUTS = ['en_attente', 'valide', 'refuse'];

    protected const TABLE = 'avis';
    protected const CLE = ['id'];
    protected const COLONNES = ['id', 'parcours_id', 'univers_id', 'note', 'texte', 'pseudo', 'statut', 'motif_refus', 'date_creation', 'admin_id', 'date_moderation'];

    protected ?int    $id = null;              // identifiant
    protected ?int    $parcoursId = null;      // parcours de l'auteur
    protected ?int    $universId = null;       // univers noté
    protected ?int    $note = null;            // note de 1 à 5
    protected ?string $texte = null;           // avis court, 500 caractères maximum (RG12)
    protected ?string $pseudo = null;          // pseudo facultatif (RG12)
    protected ?string $statut = null;          // en_attente, valide ou refuse (RG11)
    protected ?string $motifRefus = null;      // motif obligatoire en cas de refus
    protected ?string $dateCreation = null;    // date d'envoi
    protected ?int    $adminId = null;         // admin qui a modéré l'avis
    protected ?string $dateModeration = null;  // date de la modération

    /* ------------------------------------------------------------------ getters et setters */

    public function getId(): ?int
    {
        return $this->id;
    }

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

    public function getNote(): ?int
    {
        return $this->note;
    }

    public function setNote(?int $valeur): static
    {
        $this->note = self::entier('note', $valeur, 1, 5);
        return $this;
    }

    public function getTexte(): ?string
    {
        return $this->texte;
    }

    public function setTexte(?string $valeur): static
    {
        $this->texte = self::texte('texte', $valeur, 500, false);
        return $this;
    }

    public function getPseudo(): ?string
    {
        return $this->pseudo;
    }

    public function setPseudo(?string $valeur): static
    {
        $this->pseudo = self::texte('pseudo', $valeur, 40, false);
        return $this;
    }

    public function getStatut(): ?string
    {
        return $this->statut;
    }

    public function setStatut(?string $valeur): static
    {
        $this->statut = self::choix('statut', $valeur, self::STATUTS);
        return $this;
    }

    public function getMotifRefus(): ?string
    {
        return $this->motifRefus;
    }

    public function setMotifRefus(?string $valeur): static
    {
        $this->motifRefus = self::texte('motif_refus', $valeur, 255, false);
        return $this;
    }

    public function getDateCreation(): ?string
    {
        return $this->dateCreation;
    }

    public function setDateCreation(?string $valeur): static
    {
        $this->dateCreation = self::dateHeure('date_creation', $valeur);
        return $this;
    }

    public function getAdminId(): ?int
    {
        return $this->adminId;
    }

    public function setAdminId(?int $valeur): static
    {
        $this->adminId = self::id('admin_id', $valeur, false);
        return $this;
    }

    public function getDateModeration(): ?string
    {
        return $this->dateModeration;
    }

    public function setDateModeration(?string $valeur): static
    {
        $this->dateModeration = self::dateHeure('date_moderation', $valeur);
        return $this;
    }

    /* ------------------------------------------------------------------ vérification avant enregistrement */

    protected function valider(): void
    {
        if ($this->statut === 'refuse' && $this->motifRefus === null) {
            throw new DonneeInvalide('motif_refus', 'Un avis refusé doit avoir un motif.');
        }
    }

    /* ------------------------------------------------------------------ recherches et relations */

    /** @return self[] avis validés d'un univers, les plus récents d'abord (RG11) */
    public static function publiesPour(int $universId): array
    {
        return self::tous(['univers_id' => $universId, 'statut' => 'valide'], 'date_creation DESC');
    }

    /** @return self[] avis à modérer, les plus anciens d'abord */
    public static function enAttente(): array
    {
        return self::tous(['statut' => 'en_attente'], 'date_creation');
    }

    public function estPublie(): bool
    {
        return $this->statut === 'valide';
    }

    public function parcours(): ?Parcours
    {
        return $this->parcoursId === null ? null : Parcours::trouver($this->parcoursId);
    }

    public function univers(): ?Univers
    {
        return $this->universId === null ? null : Univers::trouver($this->universId);
    }

    public function admin(): ?Admin
    {
        return $this->adminId === null ? null : Admin::trouver($this->adminId);
    }
}
