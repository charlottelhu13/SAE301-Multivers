<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Database;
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
    protected const COLONNES = ['id', 'point_id', 'code', 'univers_entree_id', 'type', 'titre', 'contenu', 'media', 'donnees_interaction', 'densite', 'priorite', 'actif'];

    protected ?int    $id = null;                  // identifiant
    protected ?int    $pointId = null;             // point qui porte l'anecdote
    protected ?string $code = null;                // identifiant dans le jeu (ex. mc-ghast)
    protected ?int    $universEntreeId = null;     // null = commune ; sinon univers d'entrée requis (RG09)
    protected ?string $type = null;                // texte, quiz, son, avant_apres ou objet
    protected ?string $titre = null;               // titre
    protected ?string $contenu = null;             // texte de l'anecdote et ses sources
    protected ?string $media = null;               // fichier média facultatif
    protected ?array  $donneesInteraction = null;  // données du quiz, du son, de l'avant/après… (JSON)
    protected ?string $densite = null;             // essentiel ou riche (RG10)
    protected ?int    $priorite = null;            // ordre de choix quand on n'en garde que 3 ou 5 (RG10)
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

    public function getCode(): ?string
    {
        return $this->code;
    }

    public function setCode(?string $valeur): static
    {
        $this->code = self::format('code', $valeur, '/^[a-z0-9]+(-[a-z0-9]+)*$/', 'en minuscules, chiffres et tirets (ex. rick-morty)', 40);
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

    public function getPriorite(): ?int
    {
        return $this->priorite;
    }

    public function setPriorite(?int $valeur): static
    {
        $this->priorite = self::entier('priorite', $valeur, 0, 255);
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

    public static function trouverParCode(string $code): ?self
    {
        return self::trouverPar(['code' => $code]);
    }

    /** Par identifiant de la base (12) ou par code du jeu (mc-ghast). */
    public static function trouverParIdOuCode(string $idOuCode): ?self
    {
        return ctype_digit($idOuCode) ? self::trouver((int) $idOuCode) : self::trouverParCode($idOuCode);
    }

    /**
     * Les anecdotes d'un univers montrées à un visiteur, comme filtrerAnecdotes() dans le jeu :
     * RG09 : communes, ou réservées à son univers d'entrée ; RG10 : densité essentiel (3) ou riche (5, essentiel compris),
     * triées par priorité puis par ordre d'ajout. Les anecdotes et les points inactifs sont exclus.
     * @return self[]
     */
    public static function pourVisiteur(int $universId, string $densite, ?int $universEntreeId): array
    {
        return self::depuisRequete(
            'SELECT a.* FROM anecdote a
               JOIN point_interactif p ON p.id = a.point_id
               JOIN scene s ON s.id = p.scene_id
              WHERE s.univers_id = ? AND a.actif = 1
                AND (a.univers_entree_id IS NULL OR a.univers_entree_id = ?)
                AND (? = \'riche\' OR a.densite = \'essentiel\')
              ORDER BY a.priorite, a.id
              LIMIT ?',
            [$universId, $universEntreeId ?? 0, $densite, $densite === 'riche' ? 5 : 3],
        );
    }

    /** true si l'anecdote peut être montrée à un visiteur entré par cet univers (RG09). */
    public function estVisiblePour(?int $universEntreeId): bool
    {
        return (bool) $this->actif && ($this->universEntreeId === null || $this->universEntreeId === $universEntreeId);
    }

    /**
     * L'anecdote au format du jeu (data/<univers>.json) : id = code, point = code du point, univers_entree = slug,
     * contenu sans la liste des sources (rendue à part), consigne et sources sorties de donnees_interaction.
     */
    public function versJeu(): array
    {
        $donnees = $this->donneesInteraction ?? [];
        $sources = $donnees['sources'] ?? [];
        $consigne = $donnees['consigne'] ?? null;
        unset($donnees['sources'], $donnees['consigne']);
        $contenu = (string) $this->contenu;
        if ($sources) {
            $suffixe = "\n\nSources :\n" . implode("\n", array_map(fn (array $s) => '- ' . ($s['titre'] ?? '') . ' : ' . ($s['url'] ?? ''), $sources));
            if (str_ends_with($contenu, $suffixe)) {
                $contenu = substr($contenu, 0, -strlen($suffixe));
            }
        }
        $codes = Database::getInstance()->lireLigne(
            'SELECT p.code AS point, u.slug AS entree FROM point_interactif p LEFT JOIN univers u ON u.id = ? WHERE p.id = ?',
            [$this->universEntreeId ?? 0, $this->pointId],
        );
        return [
            'id' => $this->code, 'id_base' => $this->id, 'point' => $codes['point'] ?? null, 'univers_entree' => $codes['entree'] ?? null,
            'type' => $this->type, 'densite' => $this->densite, 'priorite' => $this->priorite, 'titre' => $this->titre,
            'consigne' => $consigne, 'contenu' => $contenu, 'donnees_interaction' => $donnees === [] ? null : $donnees,
            'sources' => $sources, 'actif' => $this->actif,
        ];
    }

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
