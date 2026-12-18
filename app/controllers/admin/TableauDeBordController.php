<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Core\Response;
use App\Services\TableauDeBord;

/** GET /api/admin/stats : tableau de bord (A7), calculé par le service TableauDeBord. */
final class TableauDeBordController extends AdminController
{
    public function afficher(array $parametres): Response
    {
        return $this->json((new TableauDeBord())->statistiques());
    }
}
