<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\Config;
use App\Core\Database;
use App\Core\Response;
use Throwable;

/**
 * Route technique GET /api/etat : vérifie que l'API répond et que la base est joignable.
 * Ce n'est pas une route métier : elle sert à tester l'installation (en local et sur l'hébergement).
 */
final class EtatController extends Controller
{
    public function afficher(array $parametres): Response
    {
        $etat = ['api' => Config::get('app.nom') . ' API', 'statut' => 'ok', 'heure' => date('c')];
        try {
            $db = Database::getInstance();
            $etat['base'] = 'connectée';
            $etat['tables'] = (int) $db->lireValeur('SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE()');
            return $this->json($etat);
        } catch (Throwable $e) {
            $etat['statut'] = 'erreur';
            $etat['base'] = 'injoignable';
            if (Config::get('app.debug')) {
                $etat['detail'] = $e->getPrevious()?->getMessage() ?? $e->getMessage();
            }
            return $this->json($etat, 503);
        }
    }
}
