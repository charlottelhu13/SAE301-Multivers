<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Controllers\Controller;
use App\Core\DonneeInvalide;
use App\Core\HttpException;
use App\Core\Limiteur;
use App\Core\Response;
use App\Core\Session;
use App\Models\Admin;

/**
 * Connexion et déconnexion de l'administrateur (A1, RG15) :
 *   POST /api/admin/connexion    { "identifiant": "admin", "mot_de_passe": "…" }
 *   POST /api/admin/deconnexion  (avec l'en-tête X-CSRF-Token)
 *   GET  /api/admin/moi          l'admin connecté, son jeton CSRF et le temps restant
 * 5 échecs en 15 minutes depuis la même adresse : 429 jusqu'à la fin du quart d'heure.
 */
final class ConnexionController extends Controller
{
    public function connecter(array $parametres): Response
    {
        $limiteur = new Limiteur('connexion|' . $this->requete->getIp());
        $attente = $limiteur->attente();
        if ($attente > 0) {
            return Response::erreur(429, 'Trop de tentatives : réessaie dans ' . (int) ceil($attente / 60) . ' minute(s).')
                ->avecEntete('Retry-After', (string) $attente);
        }
        $donnees = $this->exiger(['identifiant', 'mot_de_passe']);
        $admin = is_string($donnees['identifiant']) ? Admin::trouverParIdentifiant(trim($donnees['identifiant'])) : null;
        // Même message que l'identifiant existe ou non : on ne révèle pas les comptes.
        if ($admin === null || !is_string($donnees['mot_de_passe']) || !$admin->verifierMotDePasse($donnees['mot_de_passe'])) {
            $limiteur->noterEchec();
            throw new HttpException(401, 'Identifiant ou mot de passe incorrect.');
        }
        $limiteur->effacer();
        if ($admin->doitRehacher()) {
            try {
                $admin->definirMotDePasse($donnees['mot_de_passe']); // nouveau hash au coût de la configuration
            } catch (DonneeInvalide) {
                // ancien mot de passe qui ne suit plus les règles actuelles : on garde son hash, la connexion continue
            }
        }
        $admin->noterConnexion();
        Session::connecter($admin);
        return $this->json($this->etat($admin));
    }

    public function deconnecter(array $parametres): Response
    {
        $jeton = Session::jetonCsrf();
        $recu = (string) $this->requete->getEntete('X-CSRF-Token', '');
        if ($jeton !== null && ($recu === '' || !hash_equals($jeton, $recu))) {
            throw new HttpException(403, 'Jeton CSRF manquant ou invalide : recharge la page.');
        }
        Session::deconnecter();
        return Response::vide(204);
    }

    public function moi(array $parametres): Response
    {
        $admin = Session::admin();
        if ($admin === null) {
            throw new HttpException(401, 'Pas de session administrateur.');
        }
        return $this->json($this->etat($admin));
    }

    private function etat(Admin $admin): array
    {
        return ['admin' => ['id' => $admin->getId(), 'identifiant' => $admin->getIdentifiant(), 'email' => $admin->getEmail(), 'derniere_connexion' => $admin->getDerniereConnexion()],
            'csrf' => Session::jetonCsrf(), 'expire_dans' => Session::resteSecondes()];
    }
}
