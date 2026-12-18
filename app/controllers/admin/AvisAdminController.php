<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Core\Response;
use App\Models\Avis;
use App\Services\ListesAdmin;

/**
 * Modération des avis (A6, RG11) :
 *   GET    /api/admin/avis?statut=en_attente|valide|refuse|tous[&univers=slug]
 *   PATCH  /api/admin/avis/{id}   { "statut": "valide" } ou { "statut": "refuse", "motif_refus": "hors sujet" },
 *                                 et/ou { "texte", "pseudo" } pour corriger un avis
 *   DELETE /api/admin/avis/{id}
 * Valider ou refuser note l'admin et la date de modération. Un refus demande un motif.
 */
final class AvisAdminController extends CrudController
{
    protected const MODELE = Avis::class;
    protected const CHAMPS = ['statut', 'motif_refus', 'texte', 'pseudo'];

    public function liste(array $parametres): Response
    {
        $statut = $this->requete->getQuery('statut', 'en_attente');
        return $this->json((new ListesAdmin())->avis(in_array($statut, Avis::STATUTS, true) ? $statut : null, $this->universDuFiltre()));
    }

    public function modifier(array $parametres): Response
    {
        /** @var Avis $avis */
        $avis = $this->trouver($parametres);
        $avant = $avis->getStatut();
        $corps = $this->corps();
        $avis->remplir($corps, self::CHAMPS);
        if ($avis->getStatut() !== 'refuse') {
            $avis->setMotifRefus(null);
        }
        if (array_key_exists('statut', $corps) && ($avis->getStatut() !== $avant || $avis->getAdminId() === null)) {
            $avis->setAdminId((int) $this->admin->getId())->setDateModeration(date('Y-m-d H:i:s'));
        }
        return $this->json($this->enregistrer($avis)->versTableau());
    }
}
