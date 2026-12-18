<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Core\HttpException;
use App\Core\Response;
use App\Models\LienUnivers;
use App\Models\Univers;
use App\Services\ListesAdmin;
use PDOException;

/**
 * Liens entre univers (A5, RG05 à RG07, RG16) : la clé est le couple (source, cible), donné par leurs slugs.
 *   GET    /api/admin/liens                          tous les liens, avec leurs passages
 *   POST   /api/admin/liens                          { "source": "mario", "cible": "minecraft", "objet_nom": "…", "poids_admin": 0.8, "actif": true }
 *   PATCH  /api/admin/liens/{source}/{cible}         { "objet_nom", "objet_image", "poids_admin", "actif" }
 *   DELETE /api/admin/liens/{source}/{cible}
 */
final class LiensAdminController extends AdminController
{
    private const CHAMPS = ['objet_nom', 'objet_image', 'poids_admin', 'actif'];

    public function liste(array $parametres): Response
    {
        return $this->json((new ListesAdmin())->liens());
    }

    public function creer(array $parametres): Response
    {
        $corps = $this->exiger(['source', 'cible', 'objet_nom', 'poids_admin']);
        $source = $this->univers($corps['source']);
        $cible = $this->univers($corps['cible']);
        $lien = (new LienUnivers())->setUniversSourceId((int) $source->getId())->setUniversCibleId((int) $cible->getId())->setActif(true)
            ->remplir($this->corps(), self::CHAMPS);
        if (LienUnivers::existe((int) $source->getId(), (int) $cible->getId())) {
            throw new HttpException(409, 'Ce lien existe déjà : modifie-le plutôt.');
        }
        return $this->json($this->versAdmin($this->sauver($lien), $source->getSlug(), $cible->getSlug()), 201);
    }

    public function modifier(array $parametres): Response
    {
        [$lien, $source, $cible] = $this->trouver($parametres);
        $lien->remplir($this->corps(), self::CHAMPS);
        return $this->json($this->versAdmin($this->sauver($lien), $source->getSlug(), $cible->getSlug()));
    }

    public function supprimer(array $parametres): Response
    {
        [$lien] = $this->trouver($parametres);
        $lien->supprimer();
        return Response::vide(204);
    }

    private function trouver(array $parametres): array
    {
        $source = $this->univers($parametres['source']);
        $cible = $this->univers($parametres['cible']);
        $lien = $this->ouErreur404(LienUnivers::trouver((int) $source->getId(), (int) $cible->getId()), 'Lien introuvable.');
        return [$lien, $source, $cible];
    }

    private function univers(mixed $slug): Univers
    {
        return $this->ouErreur404(is_string($slug) ? Univers::trouverParSlug($slug) : null, 'Univers inconnu : ' . (is_string($slug) ? $slug : '?') . '.');
    }

    private function sauver(LienUnivers $lien): LienUnivers
    {
        try {
            return $lien->enregistrer();
        } catch (PDOException $e) {
            throw $this->erreurBase($e);
        }
    }

    private function versAdmin(LienUnivers $lien, ?string $source, ?string $cible): array
    {
        return ListesAdmin::lien($lien, $source, $cible);
    }
}
