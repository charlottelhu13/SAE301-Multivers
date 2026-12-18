<?php
declare(strict_types=1);

namespace App\Services;

use App\Core\Database;
use App\Models\Parcours;

/**
 * Profil multivers de la carte de fin (F8) : même calcul que profil() dans js/commun/recap.js,
 * pour que le serveur et la carte affichée donnent le même résultat.
 */
final class ProfilMultivers
{
    public const PROFILS = [
        'aventurier'     => ['titre' => 'Aventurier·ère du multivers', 'texte' => 'Tu passes d’un monde à l’autre sans t’arrêter : pour toi, le voyage compte plus que la destination.'],
        'curieux'        => ['titre' => 'Curieux·se insatiable', 'texte' => 'Aucune anecdote ne t’échappe : tu fouilles chaque recoin pour tout savoir.'],
        'collectionneur' => ['titre' => 'Collectionneur·se d’objets perdus', 'texte' => 'Tu as l’œil pour les détails : les objets égarés entre les mondes finissent dans ton sac.'],
        'critique'       => ['titre' => 'Critique des mondes', 'texte' => 'Tu donnes ton avis sur tout : grâce à toi, le multivers s’améliore pour les prochains visiteurs.'],
        'pecheur'        => ['titre' => 'Pêcheur·se des nuages', 'texte' => 'Tu prends le temps de profiter : une canne, un lac qui flotte, et le multivers peut bien attendre.'],
        'promeneur'      => ['titre' => 'Promeneur·se tranquille', 'texte' => 'Tu explores à ton rythme : ton aventure dans le multivers ne fait que commencer.'],
    ];

    /** Compteurs gardés dans parcours.stats : seulement des nombres connus (rien de personnel, RG17). */
    private const COMPTEURS = ['distance', 'sauts', 'peche', 'minerais', 'portails', 'lunes', 'pieces', 'gaufres', 'frayeurs', 'nether', 'anecdotes', 'objets', 'avis', 'duree'];

    /** Nettoie les statistiques envoyées par le jeu : nombres positifs, réactions, nombre de notes. */
    public function nettoyerStats(array $stats): array
    {
        $propres = [];
        foreach (self::COMPTEURS as $cle) {
            $valeur = isset($stats[$cle]) && is_numeric($stats[$cle]) ? max(0, min(1e9, round((float) $stats[$cle], 2))) : 0;
            $propres[$cle] = $valeur == (int) $valeur ? (int) $valeur : $valeur;
        }
        $reactions = is_array($stats['reactions'] ?? null) ? $stats['reactions'] : [];
        foreach (['nul', 'bien', 'incroyable'] as $r) {
            $propres['reactions'][$r] = isset($reactions[$r]) && is_numeric($reactions[$r]) ? max(0, (int) $reactions[$r]) : 0;
        }
        $notes = $stats['notes'] ?? 0;
        $propres['notes'] = is_array($notes) ? count($notes) : (is_numeric($notes) ? max(0, (int) $notes) : 0);
        $propres['visites'] = is_array($stats['visites'] ?? null) ? count($stats['visites']) : (is_numeric($stats['visites'] ?? null) ? max(0, (int) $stats['visites']) : 0);
        return $propres;
    }

    /** Le trait dominant du parcours : [id, titre, texte]. Sous un score de 4, le parcours est trop court : promeneur. */
    public function calculer(array $stats): array
    {
        $s = $this->nettoyerStats($stats);
        $r = $s['reactions'];
        $scores = [
            'aventurier'     => max(0, $s['visites'] - 1) * 3 + $s['distance'] / 300 + max(0, $s['portails'] - 1),
            'curieux'        => $s['anecdotes'] * 2 + $r['incroyable'],
            'collectionneur' => $s['objets'] * 3.5 + $s['lunes'] * 0.8,
            'critique'       => $s['notes'] * 3 + $s['avis'] * 2 + ($r['nul'] + $r['bien'] + $r['incroyable']) * 0.6,
            'pecheur'        => min($s['peche'], 4) * 2.2,
        ];
        $id = 'promeneur';
        $meilleur = 4;
        foreach ($scores as $cle => $score) {
            if ($score > $meilleur) {
                $meilleur = $score;
                $id = $cle;
            }
        }
        return ['id' => $id] + self::PROFILS[$id];
    }

    /** Trait de l'univers où le visiteur est resté le plus longtemps (colonne univers.trait_profil), sinon de son univers d'entrée. */
    public function getTraitDominant(Parcours $parcours): ?string
    {
        $trait = Database::getInstance()->lireValeur(
            'SELECT u.trait_profil FROM parcours_univers pu JOIN univers u ON u.id = pu.univers_id
              WHERE pu.parcours_id = ? ORDER BY pu.temps_secondes DESC, pu.ordre LIMIT 1',
            [$parcours->getId()],
        );
        return $trait === null ? $parcours->universEntree()?->getTraitProfil() : (string) $trait;
    }

    /** « x % des visiteurs sont entrés comme toi par … » (F8). */
    public function comparaison(Parcours $parcours): ?array
    {
        $entree = $parcours->universEntree();
        if ($entree === null) {
            return null;
        }
        $repartition = Parcours::repartitionEntrees();
        $total = array_sum($repartition);
        $meme = $repartition[$entree->getSlug()] ?? 0;
        return [
            'univers'      => $entree->getSlug(),
            'nom'          => $entree->getNom(),
            'visiteurs'    => $meme,
            'total'        => $total,
            'pourcentage'  => $total > 0 ? (int) round($meme / $total * 100) : 0,
        ];
    }

    /** Toutes les données de la carte de fin. */
    public function genererDonneesAffiche(Parcours $parcours): array
    {
        $profil = $parcours->getProfilResultat() !== null && isset(self::PROFILS[$parcours->getProfilResultat()])
            ? ['id' => $parcours->getProfilResultat()] + self::PROFILS[$parcours->getProfilResultat()]
            : $this->calculer($parcours->getStats() ?? []);
        $entree = $parcours->universEntree();
        return [
            'parcours'       => $parcours->getId(),
            'statut'         => $parcours->getStatut(),
            'mode'           => $parcours->getMode(),
            'densite'        => $parcours->getDensite(),
            'date_debut'     => $parcours->getDateDebut(),
            'date_fin'       => $parcours->getDateFin(),
            'progression'    => $parcours->getProgression(),
            'univers_entree' => $entree ? ['slug' => $entree->getSlug(), 'nom' => $entree->getNom()] : null,
            'visites'        => array_map(fn ($v) => ['slug' => $v->univers()?->getSlug(), 'ordre' => $v->getOrdre()], $parcours->visites()),
            'profil'         => $profil,
            'trait_dominant' => $this->getTraitDominant($parcours),
            'comparaison'    => $this->comparaison($parcours),
        ];
    }
}
