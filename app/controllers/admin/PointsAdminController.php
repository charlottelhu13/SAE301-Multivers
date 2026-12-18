<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Core\Model;
use App\Core\Response;
use App\Models\PointInteractif;
use App\Services\ListesAdmin;

/** CRUD des points interactifs (A3) : il faut un point pour accrocher une anecdote. Filtres : ?univers=slug, ?scene=id. */
final class PointsAdminController extends CrudController
{
    protected const MODELE = PointInteractif::class;
    protected const CHAMPS = ['scene_id', 'code', 'type', 'libelle', 'texte_alt', 'pos_x', 'pos_y'];

    public function liste(array $parametres): Response
    {
        $scene = $this->requete->getQuery('scene');
        return $this->json((new ListesAdmin())->points($this->universDuFiltre(), is_string($scene) && ctype_digit($scene) ? (int) $scene : null));
    }

    protected function versAdmin(Model $objet): array
    {
        return $objet->versTableau() + ['univers' => $objet->scene()?->univers()?->getSlug()];
    }
}
