<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Core\HttpException;
use App\Core\Model;
use App\Core\Response;
use App\Models\LienUnivers;
use App\Models\Univers;
use App\Services\ListesAdmin;

/** CRUD des univers (A2). Suppression : RG16, voir avantSuppression(). Mieux vaut souvent désactiver (actif = 0, RG08). */
final class UniversAdminController extends CrudController
{
    protected const MODELE = Univers::class;
    protected const CHAMPS = ['slug', 'nom', 'description', 'categorie', 'couleur', 'image_portail', 'trait_profil', 'ordre_portail', 'actif'];

    /** Liste avec quelques chiffres : scènes, anecdotes, visites, note moyenne. */
    public function liste(array $parametres): Response
    {
        return $this->json((new ListesAdmin())->univers());
    }

    /**
     * RG16 : impossible tant qu'un lien actif mène à cet univers. Sinon, ses liens (inactifs vers lui, et tous ceux
     * qui partent de lui) sont supprimés avec lui, puis son contenu (scènes, points, anecdotes, objets) par la base.
     */
    protected function avantSuppression(Model $objet): void
    {
        $id = (int) $objet->getId();
        $actifs = LienUnivers::compter(['univers_cible_id' => $id, 'actif' => true]);
        if ($actifs > 0) {
            throw new HttpException(409, "$actifs lien(s) actif(s) mènent encore à cet univers : désactive-les d’abord (RG16), ou désactive l’univers.");
        }
        foreach ([...LienUnivers::tous(['univers_source_id' => $id]), ...LienUnivers::tous(['univers_cible_id' => $id])] as $lien) {
            $lien->supprimer();
        }
    }
}
