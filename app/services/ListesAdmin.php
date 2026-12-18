<?php
declare(strict_types=1);

namespace App\Services;

use App\Core\Database;
use App\Models\Anecdote;
use App\Models\Avis;
use App\Models\LienUnivers;
use App\Models\PointInteractif;
use App\Models\Scene;
use App\Models\Univers;

/**
 * Listes du back-office : chaque ligne de la table avec ce qu'il faut pour l'afficher sans autre requête
 * (slug de l'univers, nombre de points, réactions…). Les filtres valent null quand ils ne sont pas demandés.
 */
final class ListesAdmin
{
    private Database $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    public function univers(): array
    {
        $chiffres = [];
        foreach ($this->db->lireTout(
            "SELECT u.id,
                    (SELECT COUNT(*) FROM scene s WHERE s.univers_id = u.id) AS scenes,
                    (SELECT COUNT(*) FROM anecdote a JOIN point_interactif p ON p.id = a.point_id JOIN scene s ON s.id = p.scene_id WHERE s.univers_id = u.id) AS anecdotes,
                    (SELECT COUNT(*) FROM parcours_univers pu WHERE pu.univers_id = u.id) AS visites,
                    (SELECT ROUND(AVG(av.note), 2) FROM avis av WHERE av.univers_id = u.id AND av.statut <> 'refuse') AS note_moyenne
               FROM univers u"
        ) as $l) {
            $chiffres[(int) $l['id']] = ['scenes' => (int) $l['scenes'], 'anecdotes' => (int) $l['anecdotes'], 'visites' => (int) $l['visites'],
                'note_moyenne' => $l['note_moyenne'] === null ? null : (float) $l['note_moyenne']];
        }
        return array_map(fn (Univers $u) => $u->versTableau() + ($chiffres[$u->getId()] ?? []), Univers::tous([], 'ordre_portail, id'));
    }

    public function scenes(?int $univers): array
    {
        $lignes = $this->db->lireTout(
            'SELECT s.*, u.slug AS univers, (SELECT COUNT(*) FROM point_interactif p WHERE p.scene_id = s.id) AS points
               FROM scene s JOIN univers u ON u.id = s.univers_id
              WHERE (? IS NULL OR s.univers_id = ?) ORDER BY u.ordre_portail, s.id',
            [$univers, $univers],
        );
        return array_map(fn (array $l) => Scene::depuisLigne($l)->versTableau() + ['univers' => $l['univers'], 'points' => (int) $l['points']], $lignes);
    }

    public function points(?int $univers, ?int $scene): array
    {
        $lignes = $this->db->lireTout(
            'SELECT p.*, u.slug AS univers, s.titre AS scene, (SELECT COUNT(*) FROM anecdote a WHERE a.point_id = p.id) AS anecdotes
               FROM point_interactif p JOIN scene s ON s.id = p.scene_id JOIN univers u ON u.id = s.univers_id
              WHERE (? IS NULL OR s.univers_id = ?) AND (? IS NULL OR p.scene_id = ?) ORDER BY u.ordre_portail, p.scene_id, p.id',
            [$univers, $univers, $scene, $scene],
        );
        return array_map(fn (array $l) => PointInteractif::depuisLigne($l)->versTableau() + ['univers' => $l['univers'], 'scene' => $l['scene'], 'anecdotes' => (int) $l['anecdotes']], $lignes);
    }

    public function anecdotes(?int $univers): array
    {
        $lignes = $this->db->lireTout(
            "SELECT a.*, u.slug AS univers, p.code AS point_code, p.libelle AS point, e.slug AS entree,
                    (SELECT COUNT(*) FROM decouverte d WHERE d.anecdote_id = a.id AND d.reaction = 'nul') AS r_nul,
                    (SELECT COUNT(*) FROM decouverte d WHERE d.anecdote_id = a.id AND d.reaction = 'bien') AS r_bien,
                    (SELECT COUNT(*) FROM decouverte d WHERE d.anecdote_id = a.id AND d.reaction = 'incroyable') AS r_incroyable
               FROM anecdote a JOIN point_interactif p ON p.id = a.point_id JOIN scene s ON s.id = p.scene_id
               JOIN univers u ON u.id = s.univers_id LEFT JOIN univers e ON e.id = a.univers_entree_id
              WHERE (? IS NULL OR s.univers_id = ?) ORDER BY u.ordre_portail, a.priorite, a.id",
            [$univers, $univers],
        );
        return array_map(fn (array $l) => Anecdote::depuisLigne($l)->versTableau() + [
            'univers' => $l['univers'], 'point' => $l['point'], 'point_code' => $l['point_code'], 'entree' => $l['entree'],
            'reactions' => ['nul' => (int) $l['r_nul'], 'bien' => (int) $l['r_bien'], 'incroyable' => (int) $l['r_incroyable']],
        ], $lignes);
    }

    public function liens(): array
    {
        $flux = (new MoteurAiguillage())->getMatriceFlux();
        $lignes = $this->db->lireTout(
            'SELECT l.*, s.slug AS source, c.slug AS cible FROM lien_univers l
               JOIN univers s ON s.id = l.univers_source_id JOIN univers c ON c.id = l.univers_cible_id
              ORDER BY s.ordre_portail, l.poids_admin DESC'
        );
        return array_map(fn (array $l) => self::lien(LienUnivers::depuisLigne($l), $l['source'], $l['cible'], $flux), $lignes);
    }

    /** Un lien tel que le back-office l'affiche : slugs, colonnes, et nombre de passages réels (RG05). */
    public static function lien(LienUnivers $lien, ?string $source, ?string $cible, ?array $flux = null): array
    {
        $flux ??= (new MoteurAiguillage())->getMatriceFlux();
        return ['source' => $source, 'cible' => $cible] + $lien->versTableau() + ['passages' => $flux[$source][$cible] ?? 0];
    }

    public function avis(?string $statut, ?int $univers): array
    {
        $lignes = $this->db->lireTout(
            'SELECT a.*, u.slug AS univers, u.nom AS univers_nom, ad.identifiant AS moderateur
               FROM avis a JOIN univers u ON u.id = a.univers_id LEFT JOIN admin ad ON ad.id = a.admin_id
              WHERE (? IS NULL OR a.statut = ?) AND (? IS NULL OR a.univers_id = ?)
              ORDER BY a.date_creation DESC, a.id DESC LIMIT 200',
            [$statut, $statut, $univers, $univers],
        );
        $compteurs = array_fill_keys(Avis::STATUTS, 0);
        foreach ($this->db->lireTout('SELECT statut, COUNT(*) AS n FROM avis GROUP BY statut') as $l) {
            $compteurs[$l['statut']] = (int) $l['n'];
        }
        return ['compteurs' => $compteurs, 'avis' => array_map(fn (array $l) => Avis::depuisLigne($l)->versTableau()
            + ['univers' => $l['univers'], 'univers_nom' => $l['univers_nom'], 'moderateur' => $l['moderateur']], $lignes)];
    }
}
