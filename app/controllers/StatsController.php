<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\Response;
use App\Models\Parcours;
use App\Models\Univers;

/**
 * GET /api/stats/entrees : part des visiteurs par univers d'entrée (RG02), pour la carte de fin
 * (« 34 % sont entrés comme toi par Mario ») et le tableau de bord. Statistiques anonymes (RG17).
 * { "total": 12, "parUnivers": { "mario": 4, … }, "univers": [ { "slug", "nom", "couleur", "visiteurs", "pourcentage" } ] }
 */
final class StatsController extends Controller
{
    public function entrees(array $parametres): Response
    {
        $repartition = Parcours::repartitionEntrees();
        $total = array_sum($repartition);
        $univers = [];
        foreach (Univers::tous([], 'ordre_portail') as $u) {
            $n = $repartition[$u->getSlug()] ?? 0;
            $univers[] = ['slug' => $u->getSlug(), 'nom' => $u->getNom(), 'couleur' => $u->getCouleur(), 'visiteurs' => $n,
                'pourcentage' => $total > 0 ? (int) round($n / $total * 100) : 0];
        }
        return $this->json(['total' => $total, 'parUnivers' => $repartition, 'univers' => $univers]);
    }
}
