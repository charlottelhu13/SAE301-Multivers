<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Config;
use App\Core\Database;
use App\Core\Model;

/**
 * Table `parcours` : Une visite anonyme, retrouvée grâce au jeton du cookie (RG01). Pas de compte, pas de donnée personnelle (RG17).
 * RG02 : univers_entree_id = premier portail franchi. RG03 : expire après 30 min sans activité (date_maj).
 * Relations : univers d'entrée (Univers) ; visites (ParcoursUnivers), découvertes (Decouverte), objets (ParcoursObjet), avis (Avis).
 */
class Parcours extends Model
{
    public const MODES = ['guide', 'exploration'];
    public const DENSITES = ['essentiel', 'riche'];
    public const STATUTS = ['en_cours', 'termine', 'expire'];

    protected const TABLE = 'parcours';
    protected const CLE = ['id'];
    protected const COLONNES = ['id', 'session_token', 'mode', 'densite', 'preferences', 'univers_entree_id', 'date_debut', 'date_maj', 'date_fin', 'statut', 'profil_resultat', 'stats', 'progression'];
    protected const CACHEES = ['session_token'];
    protected const LECTURE_SEULE = ['date_maj'];

    protected ?int    $id = null;               // identifiant
    protected ?string $sessionToken = null;     // jeton anonyme du cookie (64 caractères hexadécimaux)
    protected ?string $mode = null;             // guide ou exploration (F2)
    protected ?string $densite = null;          // essentiel ou riche (RG10)
    protected ?array  $preferences = null;      // réglages : ambiance, graphismes, sons, contraste élevé, skin… (JSON)
    protected ?int    $universEntreeId = null;  // premier portail franchi (RG02), null dans le hall
    protected ?string $dateDebut = null;        // début du parcours
    protected ?string $dateMaj = null;          // dernière activité (remplie par MySQL)
    protected ?string $dateFin = null;          // fin du parcours
    protected ?string $statut = null;           // en_cours, termine ou expire (RG03)
    protected ?string $profilResultat = null;   // profil de la carte de fin (aventurier, curieux…)
    protected ?array  $stats = null;            // statistiques de la carte de fin (JSON)
    protected ?int    $progression = null;      // progression en % (F13)

    /* ------------------------------------------------------------------ getters et setters */

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getSessionToken(): ?string
    {
        return $this->sessionToken;
    }

    public function setSessionToken(?string $valeur): static
    {
        $this->sessionToken = self::format('session_token', $valeur, '/^[0-9a-f]{64}$/', 'un jeton de 64 caractères hexadécimaux (Parcours::nouveauJeton())', 64);
        return $this;
    }

    public function getMode(): ?string
    {
        return $this->mode;
    }

    public function setMode(?string $valeur): static
    {
        $this->mode = self::choix('mode', $valeur, self::MODES);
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

    public function getPreferences(): ?array
    {
        return $this->preferences;
    }

    public function setPreferences(?array $valeur): static
    {
        $this->preferences = $valeur;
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

    public function getDateDebut(): ?string
    {
        return $this->dateDebut;
    }

    public function setDateDebut(?string $valeur): static
    {
        $this->dateDebut = self::dateHeure('date_debut', $valeur);
        return $this;
    }

    public function getDateMaj(): ?string
    {
        return $this->dateMaj;
    }

    public function getDateFin(): ?string
    {
        return $this->dateFin;
    }

    public function setDateFin(?string $valeur): static
    {
        $this->dateFin = self::dateHeure('date_fin', $valeur);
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

    public function getProfilResultat(): ?string
    {
        return $this->profilResultat;
    }

    public function setProfilResultat(?string $valeur): static
    {
        $this->profilResultat = self::texte('profil_resultat', $valeur, 40, false);
        return $this;
    }

    public function getStats(): ?array
    {
        return $this->stats;
    }

    public function setStats(?array $valeur): static
    {
        $this->stats = $valeur;
        return $this;
    }

    public function getProgression(): ?int
    {
        return $this->progression;
    }

    public function setProgression(?int $valeur): static
    {
        $this->progression = self::entier('progression', $valeur, 0, 100);
        return $this;
    }

    /* ------------------------------------------------------------------ recherches et relations */

    /** Jeton aléatoire pour le cookie du visiteur (RG01). */
    public static function nouveauJeton(): string
    {
        return bin2hex(random_bytes(32));
    }

    public static function trouverParJeton(string $jeton): ?self
    {
        return preg_match('/^[0-9a-f]{64}$/', $jeton) === 1 ? self::trouverPar(['session_token' => $jeton]) : null;
    }

    public function estTermine(): bool
    {
        return $this->statut === 'termine';
    }

    /** Terminé (bouton) ou expiré (30 min sans activité) : on ne peut plus le modifier. */
    public function estClos(): bool
    {
        return $this->statut === 'termine' || $this->statut === 'expire';
    }

    /** RG03 : passe le parcours en « expire » s'il est resté 30 min sans activité. Renvoie true s'il vient d'expirer. */
    public function expirerSiInactif(): bool
    {
        if ($this->statut !== 'en_cours' || !$this->estExpire()) {
            return false;
        }
        $this->dateFin = max((string) $this->dateMaj, (string) $this->dateDebut); // fin = dernière activité
        $this->statut = 'expire';
        $this->enregistrer();
        return true;
    }

    /** RG03 : expire d'un coup tous les parcours restés 30 min sans activité (pour des statistiques à jour). */
    public static function expirerInactifs(?int $dureeSecondes = null): int
    {
        return Database::getInstance()->executer(
            "UPDATE parcours SET statut = 'expire', date_fin = GREATEST(date_maj, date_debut) WHERE statut = 'en_cours' AND date_maj < NOW() - INTERVAL ? SECOND",
            [$dureeSecondes ?? (int) Config::get('session.duree_parcours', 1800)],
        );
    }

    /** RG03 : fin du parcours par le bouton « Terminer le parcours ». Sans effet sur un parcours déjà clos. */
    public function terminer(?string $profil, ?array $stats, ?int $progression): static
    {
        if ($this->estClos()) {
            return $this;
        }
        $this->setStatut('termine')->setDateFin(date('Y-m-d H:i:s'))->setProfilResultat($profil)->setStats($stats);
        if ($progression !== null) {
            $this->setProgression($progression);
        }
        return $this->enregistrer();
    }

    /** Dernier univers ajouté au parcours (le plus grand rang), ou null s'il est encore dans le hall. */
    public function derniereVisite(): ?ParcoursUnivers
    {
        return ParcoursUnivers::tous(['parcours_id' => $this->id], 'ordre DESC', 1)[0] ?? null;
    }

    /** Nombre de parcours par univers d'entrée (RG02) : [slug => nombre], pour « x % sont entrés comme toi ». */
    public static function repartitionEntrees(): array
    {
        $lignes = Database::getInstance()->lireTout(
            'SELECT u.slug, COUNT(p.id) AS n FROM univers u LEFT JOIN parcours p ON p.univers_entree_id = u.id GROUP BY u.id, u.slug, u.ordre_portail ORDER BY u.ordre_portail'
        );
        return array_map('intval', array_column($lignes, 'n', 'slug'));
    }

    /** RG03 : un parcours en cours expire après 30 min sans activité (durée dans la configuration). */
    public function estExpire(?int $dureeSecondes = null): bool
    {
        if ($this->statut === 'expire') {
            return true;
        }
        $duree = $dureeSecondes ?? (int) Config::get('session.duree_parcours', 1800);
        return $this->statut === 'en_cours' && $this->dateMaj !== null && strtotime($this->dateMaj) < time() - $duree;
    }

    /** Note une activité du visiteur : remet date_maj à maintenant, même si rien d'autre ne change. */
    public function toucher(): static
    {
        Database::getInstance()->executer('UPDATE parcours SET date_maj = CURRENT_TIMESTAMP WHERE id = ?', [$this->id]);
        return $this->rafraichir();
    }

    public function universEntree(): ?Univers
    {
        return $this->universEntreeId === null ? null : Univers::trouver($this->universEntreeId);
    }

    /**
     * Le visiteur entre dans un univers (depuis l'île ou par un objet-portail).
     * Première visite : elle est ajoutée à la suite du parcours, et la toute première fixe l'univers d'entrée (RG02).
     * Retour dans un univers déjà visité : permis, mais il ne compte pas : le parcours et son ordre ne changent pas.
     */
    public function entrerDans(int $universId, ?int $universPrecedentId = null): ParcoursUnivers
    {
        $deja = ParcoursUnivers::trouver((int) $this->id, $universId);
        if ($deja !== null) {
            $this->toucher();
            return $deja;
        }
        return Database::getInstance()->transaction(function () use ($universId, $universPrecedentId): ParcoursUnivers {
            $visite = (new ParcoursUnivers())
                ->setParcoursId((int) $this->id)
                ->setUniversId($universId)
                ->setOrdre(ParcoursUnivers::compter(['parcours_id' => $this->id]) + 1)
                ->setUniversPrecedentId($universPrecedentId === $universId ? null : $universPrecedentId)
                ->setTempsSecondes(0)
                ->setTermine(false)
                ->enregistrer();
            if ($this->universEntreeId === null) {
                $this->setUniversEntreeId($universId)->enregistrer();
            }
            $this->toucher();
            return $visite;
        });
    }

    public function aVisite(int $universId): bool
    {
        return ParcoursUnivers::existe((int) $this->id, $universId);
    }

    /** @return ParcoursUnivers[] univers visités, dans l'ordre */
    public function visites(): array
    {
        return ParcoursUnivers::duParcours((int) $this->id);
    }

    /** @return Decouverte[] */
    public function decouvertes(): array
    {
        return Decouverte::duParcours((int) $this->id);
    }

    /** @return ParcoursObjet[] */
    public function objets(): array
    {
        return ParcoursObjet::duParcours((int) $this->id);
    }

    /** @return Avis[] */
    public function avis(): array
    {
        return Avis::tous(['parcours_id' => $this->id], 'id');
    }
}
