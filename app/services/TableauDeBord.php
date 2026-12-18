<?php
declare(strict_types=1);

namespace App\Services;

use App\Core\Database;
use App\Models\Parcours;

/**
 * Statistiques du tableau de bord (A7). Uniquement des comptes anonymes (RG17) : aucun parcours n'est relié à une personne.
 * Les parcours abandonnés passent d'abord en « expire » (RG03) pour que les chiffres soient à jour.
 */
final class TableauDeBord
{
    public function statistiques(): array
    {
        Parcours::expirerInactifs();
        $db = Database::getInstance();
        $univers = $db->lireTout('SELECT id, slug, nom, couleur, actif FROM univers ORDER BY ordre_portail, id');
        $parId = [];
        foreach ($univers as $u) {
            $parId[(int) $u['id']] = ['slug' => $u['slug'], 'nom' => $u['nom'], 'couleur' => $u['couleur'], 'actif' => (bool) $u['actif'],
                'entrees' => 0, 'visites' => 0, 'notes' => 0, 'note_moyenne' => null, 'reactions' => ['nul' => 0, 'bien' => 0, 'incroyable' => 0]];
        }
        $compte = fn (string $sql, array $p = []) => (int) $db->lireValeur($sql, $p);
        $parCle = function (string $sql, array $p = []) use ($db): array {
            $r = [];
            foreach ($db->lireTout($sql, $p) as $l) {
                $r[(string) $l['cle']] = (int) $l['n'];
            }
            return $r;
        };

        // Parcours
        $statuts = $parCle('SELECT statut AS cle, COUNT(*) AS n FROM parcours GROUP BY statut') + ['en_cours' => 0, 'termine' => 0, 'expire' => 0];
        $total = array_sum($statuts);
        $clos = $statuts['termine'] + $statuts['expire'];
        $parJour = [];
        for ($i = 13; $i >= 0; $i--) {
            $parJour[date('Y-m-d', strtotime("-$i day"))] = 0;
        }
        foreach ($db->lireTout('SELECT DATE(date_debut) AS jour, COUNT(*) AS n FROM parcours WHERE date_debut >= CURDATE() - INTERVAL 13 DAY GROUP BY DATE(date_debut)') as $l) {
            $parJour[$l['jour']] = (int) $l['n'];
        }
        $duree = $db->lireValeur("SELECT AVG(TIMESTAMPDIFF(SECOND, date_debut, date_fin)) FROM parcours WHERE statut = 'termine'");
        $progression = $db->lireValeur("SELECT AVG(progression) FROM parcours WHERE statut = 'termine'");

        // Univers : entrées (RG02), visites, notes, réactions
        foreach ($db->lireTout('SELECT univers_entree_id AS id, COUNT(*) AS n FROM parcours WHERE univers_entree_id IS NOT NULL GROUP BY univers_entree_id') as $l) {
            $parId[(int) $l['id']]['entrees'] = (int) $l['n'];
        }
        foreach ($db->lireTout('SELECT univers_id AS id, COUNT(*) AS n FROM parcours_univers GROUP BY univers_id') as $l) {
            $parId[(int) $l['id']]['visites'] = (int) $l['n'];
        }
        foreach ($db->lireTout("SELECT univers_id AS id, COUNT(*) AS n, AVG(note) AS m FROM avis WHERE statut <> 'refuse' GROUP BY univers_id") as $l) {
            $parId[(int) $l['id']]['notes'] = (int) $l['n'];
            $parId[(int) $l['id']]['note_moyenne'] = round((float) $l['m'], 2);
        }
        foreach ($db->lireTout('SELECT s.univers_id AS id, d.reaction, COUNT(*) AS n FROM decouverte d JOIN anecdote a ON a.id = d.anecdote_id
                                  JOIN point_interactif p ON p.id = a.point_id JOIN scene s ON s.id = p.scene_id
                                 WHERE d.reaction IS NOT NULL GROUP BY s.univers_id, d.reaction') as $l) {
            $parId[(int) $l['id']]['reactions'][$l['reaction']] = (int) $l['n'];
        }
        $entreesTotal = array_sum(array_column($parId, 'entrees'));
        foreach ($parId as &$u) {
            $u['part_entrees'] = $entreesTotal > 0 ? (int) round($u['entrees'] / $entreesTotal * 100) : 0;
        }
        unset($u);

        // Réactions (F6) et anecdotes préférées
        $reactions = $parCle('SELECT reaction AS cle, COUNT(*) AS n FROM decouverte WHERE reaction IS NOT NULL GROUP BY reaction') + ['nul' => 0, 'bien' => 0, 'incroyable' => 0];
        $top = array_map(fn ($l) => ['code' => $l['code'], 'titre' => $l['titre'], 'univers' => $l['slug'], 'incroyable' => (int) $l['n']], $db->lireTout(
            "SELECT a.code, a.titre, u.slug, COUNT(*) AS n FROM decouverte d JOIN anecdote a ON a.id = d.anecdote_id
               JOIN point_interactif p ON p.id = a.point_id JOIN scene s ON s.id = p.scene_id JOIN univers u ON u.id = s.univers_id
              WHERE d.reaction = 'incroyable' GROUP BY a.id, a.code, a.titre, u.slug ORDER BY n DESC, a.id LIMIT 5"
        ));

        // Notes (F7) : moyenne générale et répartition de 1 à 5 (avis refusés exclus)
        $repartition = array_fill_keys(['1', '2', '3', '4', '5'], 0);
        foreach ($db->lireTout("SELECT note AS cle, COUNT(*) AS n FROM avis WHERE statut <> 'refuse' GROUP BY note") as $l) {
            $repartition[(string) $l['cle']] = (int) $l['n'];
        }
        $moyenne = $db->lireValeur("SELECT AVG(note) FROM avis WHERE statut <> 'refuse'");
        $avis = $parCle('SELECT statut AS cle, COUNT(*) AS n FROM avis GROUP BY statut') + ['en_attente' => 0, 'valide' => 0, 'refuse' => 0];

        // Flux entre univers (RG05) : les passages les plus suivis
        $flux = (new MoteurAiguillage())->getMatriceFlux();
        $passages = [];
        foreach ($flux as $source => $cibles) {
            foreach ($cibles as $cible => $n) {
                $passages[] = ['source' => $source, 'cible' => $cible, 'passages' => $n];
            }
        }
        usort($passages, fn ($a, $b) => $b['passages'] <=> $a['passages']);

        return [
            'parcours' => [
                'total' => $total, 'en_cours' => $statuts['en_cours'], 'termines' => $statuts['termine'], 'expires' => $statuts['expire'],
                'taux_fin' => $clos > 0 ? (int) round($statuts['termine'] / $clos * 100) : 0,
                'duree_moyenne_minutes' => $duree === null ? null : round((float) $duree / 60, 1),
                'progression_moyenne' => $progression === null ? null : (int) round((float) $progression),
                'modes' => $parCle('SELECT mode AS cle, COUNT(*) AS n FROM parcours GROUP BY mode') + ['guide' => 0, 'exploration' => 0],
                'densites' => $parCle('SELECT densite AS cle, COUNT(*) AS n FROM parcours GROUP BY densite') + ['essentiel' => 0, 'riche' => 0],
                'par_jour' => $parJour,
            ],
            'univers' => array_values($parId),
            'reactions' => ['total' => array_sum($reactions)] + $reactions,
            'anecdotes_preferees' => $top,
            'decouvertes' => $compte('SELECT COUNT(*) FROM decouverte'),
            'notes' => ['total' => array_sum($repartition), 'moyenne' => $moyenne === null ? null : round((float) $moyenne, 2), 'repartition' => $repartition],
            'avis' => $avis,
            'flux' => array_slice($passages, 0, 8),
            'objets' => ['ramasses' => $compte('SELECT COUNT(*) FROM parcours_objet'),
                'par_objet' => array_map(fn ($l) => ['code' => $l['code'], 'nom' => $l['nom'], 'ramasses' => (int) $l['n']], $db->lireTout(
                    'SELECT o.code, o.nom, COUNT(po.objet_id) AS n FROM objet o LEFT JOIN parcours_objet po ON po.objet_id = o.id
                      WHERE o.actif = 1 GROUP BY o.id, o.code, o.nom ORDER BY n DESC, o.id'))],
        ];
    }
}
