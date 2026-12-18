<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Core\Model;
use App\Core\Response;
use App\Models\Anecdote;
use App\Services\ListesAdmin;

/**
 * CRUD des anecdotes (A4). Filtre : ?univers=slug. univers_entree_id : null = commune, sinon réservée (RG09) ;
 * densite et priorite : choix des 3 ou 5 anecdotes (RG10) ; donnees_interaction : objet JSON (quiz, son, sources…).
 */
final class AnecdotesAdminController extends CrudController
{
    protected const MODELE = Anecdote::class;
    protected const CHAMPS = ['point_id', 'code', 'univers_entree_id', 'type', 'titre', 'contenu', 'media', 'donnees_interaction', 'densite', 'priorite', 'actif'];

    public function liste(array $parametres): Response
    {
        return $this->json((new ListesAdmin())->anecdotes($this->universDuFiltre()));
    }

    protected function versAdmin(Model $objet): array
    {
        return $objet->versTableau() + ['univers' => $objet->point()?->scene()?->univers()?->getSlug()];
    }
}
