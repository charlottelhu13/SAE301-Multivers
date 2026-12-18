<?php
declare(strict_types=1);

namespace App\Services;

use App\Core\Database;
use App\Models\Parcours;
use App\Models\Univers;

/**
 * Moteur d'aiguillage : choisit l'univers suivant quand le visiteur trouve l'objet-portail (RG04 à RG08).
 *
 * Le lien A → B part de l'univers A où se trouve le visiteur (là où il a trouvé l'objet-portail), comme dans le jeu.
 * RG05 : score(A → B) = poids_admin × 0,3 + taux_transition × 0,4 + note moyenne de B chez les visiteurs venus de A × 0,3
 *   - poids_admin : réglé dans le back-office (lien_univers), de 0 à 1 ;
 *   - taux_transition : passages A → B ÷ tous les départs de A (table parcours_univers, colonne univers_precedent_id) ;
 *   - note : moyenne des notes de B (avis non refusés) laissées par les visiteurs arrivés dans B depuis A,
 *     ramenée de 1-5 à 0-1 ; sans note, on prend le milieu (0,5) ;
 *   - sous 20 passages A → B, seul le poids admin compte (démarrage à froid).
 * RG04 : un univers déjà visité n'est plus proposé. RG08 : ni univers inactif, ni lien inactif.
 * RG06 : mode guidé, le meilleur score. RG07 : mode exploration, les deux meilleurs.
 * Plus aucun univers à proposer : liste vide, l'objet-portail ramène au hall (RG03).
 */
final class MoteurAiguillage
{
    public const SEUIL_PASSAGES = 20;
    public const PART_POIDS = 0.3;
    public const PART_TRANSITION = 0.4;
    public const PART_NOTE = 0.3;
    public const NOTE_SANS_AVIS = 0.5;

    /** RG06 et RG07 : 1 univers en mode guidé, 2 en mode exploration. */
    public function proposerUnivers(Parcours $parcours, Univers $depuis): array
    {
        return array_slice($this->classer($parcours, $depuis), 0, $parcours->getMode() === 'exploration' ? 2 : 1);
    }

    /** RG06 : l'univers au meilleur score, ou null s'il n'y en a plus (retour au hall). */
    public function choisirUniversSuivant(Parcours $parcours, Univers $depuis): ?array
    {
        return $this->classer($parcours, $depuis)[0] ?? null;
    }

    /** RG05 : le score d'un lien. */
    public function calculerScore(float $poidsAdmin, float $tauxTransition, ?float $noteMoyenne, int $passages): float
    {
        if ($passages < self::SEUIL_PASSAGES) {
            return round($poidsAdmin, 4);
        }
        $note = $noteMoyenne === null ? self::NOTE_SANS_AVIS : ($noteMoyenne - 1) / 4;
        return round($poidsAdmin * self::PART_POIDS + $tauxTransition * self::PART_TRANSITION + $note * self::PART_NOTE, 4);
    }

    /** Tous les univers encore proposables depuis $depuis, du meilleur au moins bon score, avec le détail du calcul. */
    public function classer(Parcours $parcours, Univers $depuis): array
    {
        $db = Database::getInstance();
        $departs = (int) $db->lireValeur('SELECT COUNT(*) FROM parcours_univers WHERE univers_precedent_id = ?', [$depuis->getId()]);
        $lignes = $db->lireTout(
            "SELECT u.slug, u.nom, u.couleur, u.ordre_portail, l.objet_nom, l.poids_admin,
                    (SELECT COUNT(*) FROM parcours_univers pu
                      WHERE pu.univers_precedent_id = l.univers_source_id AND pu.univers_id = l.univers_cible_id) AS passages,
                    (SELECT AVG(a.note) FROM avis a
                       JOIN parcours_univers pu ON pu.parcours_id = a.parcours_id AND pu.univers_id = a.univers_id
                      WHERE a.univers_id = l.univers_cible_id AND pu.univers_precedent_id = l.univers_source_id AND a.statut <> 'refuse') AS note_moyenne
               FROM lien_univers l
               JOIN univers u ON u.id = l.univers_cible_id
              WHERE l.univers_source_id = ? AND l.actif = 1 AND u.actif = 1
                AND u.id NOT IN (SELECT pv.univers_id FROM parcours_univers pv WHERE pv.parcours_id = ?)",
            [$depuis->getId(), $parcours->getId()],
        );

        $propositions = [];
        foreach ($lignes as $l) {
            $passages = (int) $l['passages'];
            $taux = $departs > 0 ? $passages / $departs : 0.0;
            $note = $l['note_moyenne'] === null ? null : round((float) $l['note_moyenne'], 2);
            $propositions[] = [
                'slug'    => $l['slug'],
                'nom'     => $l['nom'],
                'couleur' => $l['couleur'],
                'objet'   => $l['objet_nom'],
                'score'   => $this->calculerScore((float) $l['poids_admin'], $taux, $note, $passages),
                'calcul'  => $passages < self::SEUIL_PASSAGES ? 'poids_admin' : 'statistiques',
                'detail'  => ['poids_admin' => (float) $l['poids_admin'], 'passages' => $passages, 'taux_transition' => round($taux, 4), 'note_moyenne' => $note],
                '_ordre'  => (int) $l['ordre_portail'],
            ];
        }
        usort($propositions, fn (array $a, array $b) => [$b['score'], $b['detail']['poids_admin'], $a['_ordre']] <=> [$a['score'], $a['detail']['poids_admin'], $b['_ordre']]);
        return array_map(function (array $p) {
            unset($p['_ordre']);
            return $p;
        }, $propositions);
    }

    /** Matrice des flux pour le tableau de bord : [univers de départ][univers d'arrivée] = nombre de passages. */
    public function getMatriceFlux(): array
    {
        $matrice = [];
        foreach (Database::getInstance()->lireTout(
            'SELECT s.slug AS source, c.slug AS cible, COUNT(*) AS n FROM parcours_univers pu
               JOIN univers s ON s.id = pu.univers_precedent_id JOIN univers c ON c.id = pu.univers_id
              GROUP BY s.slug, c.slug'
        ) as $l) {
            $matrice[$l['source']][$l['cible']] = (int) $l['n'];
        }
        return $matrice;
    }
}
