<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Core\Model;
use App\Core\Response;
use App\Models\Scene;
use App\Services\ListesAdmin;

/** CRUD des scènes (A3). Filtre : ?univers=slug. Supprimer une scène supprime ses points, anecdotes et lunes. */
final class ScenesAdminController extends CrudController
{
    protected const MODELE = Scene::class;
    protected const CHAMPS = ['univers_id', 'titre', 'description', 'image_fond'];

    public function liste(array $parametres): Response
    {
        return $this->json((new ListesAdmin())->scenes($this->universDuFiltre()));
    }

    protected function versAdmin(Model $objet): array
    {
        return $objet->versTableau() + ['univers' => $objet->univers()?->getSlug()];
    }
}
