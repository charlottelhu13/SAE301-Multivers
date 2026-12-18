<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Controllers\Controller;
use App\Core\HttpException;
use App\Core\Request;
use App\Core\Session;
use App\Models\Admin;
use PDOException;

/**
 * Classe mère des routes /api/admin/… (sauf la connexion) :
 * - il faut être connecté (session admin, RG15), sinon 401 ;
 * - toute modification (POST, PUT, PATCH, DELETE) doit porter le jeton CSRF de la session
 *   dans l'en-tête X-CSRF-Token, sinon 403.
 */
abstract class AdminController extends Controller
{
    /** Clés uniques de la base (sql/01-structure.sql) → champ du formulaire concerné. */
    private const UNIQUES = ['uq_univers_slug' => 'slug', 'uq_point_code' => 'code', 'uq_anecdote_code' => 'code',
        'uq_objet_code' => 'code', 'uq_lune_code' => 'code', 'uq_admin_identifiant' => 'identifiant', 'uq_admin_email' => 'email'];

    protected Admin $admin;

    public function __construct(Request $requete)
    {
        parent::__construct($requete);
        $admin = Session::admin();
        if ($admin === null) {
            throw new HttpException(401, 'Connexion administrateur requise.');
        }
        $this->admin = $admin;
        if ($requete->getMethode() !== 'GET') {
            $jeton = Session::jetonCsrf();
            $recu = (string) $requete->getEntete('X-CSRF-Token', '');
            if ($jeton === null || $recu === '' || !hash_equals($jeton, $recu)) {
                throw new HttpException(403, 'Jeton CSRF manquant ou invalide : recharge la page.');
            }
        }
    }

    /** Erreur de la base (valeur en double, lien qui en dépend…) traduite en message lisible pour l'admin. */
    protected function erreurBase(PDOException $e): HttpException
    {
        $code = (int) ($e->errorInfo[1] ?? 0);
        if ($code === 1062) {
            // « Duplicate entry 'mario' for key 'univers.uq_univers_slug' » : on retrouve le champ pour l'afficher sous la bonne case.
            preg_match("/for key '(?:\\w+\\.)?(\\w+)'/", (string) ($e->errorInfo[2] ?? ''), $m);
            $champ = self::UNIQUES[$m[1] ?? ''] ?? null;
            return $champ === null
                ? new HttpException(409, 'Cette valeur existe déjà : le code, le slug ou le couple choisi doit être unique.')
                : new HttpException(409, "Ce $champ existe déjà : choisis-en un autre.", ['champ' => $champ]);
        }
        return match ($code) {
            1451 => new HttpException(409, 'Suppression impossible : d’autres données en dépendent.'),
            1452 => new HttpException(422, 'Référence inconnue : l’élément lié (univers, scène, point…) n’existe pas.'),
            3819, 4025 => new HttpException(422, 'Valeur refusée par les règles de la base (contrainte CHECK).'),
            default => new HttpException(422, 'Donnée refusée par la base.'),
        };
    }
}
