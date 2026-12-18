<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\Response;
use App\Models\Parcours;

/**
 * GET /api/stats/entrees : part des visiteurs par univers d'entrée, pour la carte de fin
 * (« 34 % sont entrés comme toi par Mario »). Statistiques anonymes (RG17).
 */
final class StatsController extends Controller
{
    public function entrees(array $parametres): Response
    {
        $repartition = Parcours::repartitionEntrees();
        return $this->json(['total' => array_sum($repartition), 'parUnivers' => $repartition]);
    }
}
