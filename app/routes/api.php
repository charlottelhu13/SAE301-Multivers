<?php
/*
 * Routes de l'API REST : une ligne par route. Les chemins sont relatifs à /api.
 * {nom} = paramètre du chemin, {nom:\d+} = paramètre qui doit être un nombre.
 * L'action est [Contrôleur::class, 'méthode'] : la méthode reçoit le tableau des paramètres du chemin.
 */
declare(strict_types=1);

use App\Controllers\Admin;
use App\Controllers\AnecdoteController;
use App\Controllers\EtatController;
use App\Controllers\ParcoursController;
use App\Controllers\StatsController;
use App\Controllers\UniversController;
use App\Core\Router;

return function (Router $router): void {
    // Technique : l'API et la base répondent-elles ?
    $router->get('/etat', [EtatController::class, 'afficher']);

    // Parcours anonyme (RG01 à RG07) : le jeton de session est dans un cookie HttpOnly
    $router->post('/parcours', [ParcoursController::class, 'creer']);                              // clic sur « Jouer »
    $router->get('/parcours/{id:\d+}', [ParcoursController::class, 'afficher']);                   // reprise (F9)
    $router->patch('/parcours/{id:\d+}', [ParcoursController::class, 'modifier']);                 // mode, densité, préférences, progression
    $router->post('/parcours/{id:\d+}/univers', [ParcoursController::class, 'entrerUnivers']);     // entrer dans un univers (RG02)
    $router->get('/parcours/{id:\d+}/suivant', [ParcoursController::class, 'suivant']);            // objet-portail (RG05 à RG07)
    $router->post('/parcours/{id:\d+}/objets', [ParcoursController::class, 'ramasserObjet']);      // objet à collectionner (F12)
    $router->post('/parcours/{id:\d+}/fin', [ParcoursController::class, 'terminer']);              // « Terminer le parcours » (RG03)

    // Univers, anecdotes et avis
    $router->get('/univers', [UniversController::class, 'liste']);                                 // portails actifs
    $router->get('/univers/{slug:[a-z0-9-]+}/scene', [UniversController::class, 'scene']);         // scène, anecdotes (RG09, RG10), lunes
    $router->get('/univers/{slug:[a-z0-9-]+}/anecdotes', [UniversController::class, 'anecdotes']);  // anecdotes du visiteur
    $router->get('/univers/{slug:[a-z0-9-]+}/avis', [UniversController::class, 'listeAvis']);       // avis validés (RG11)
    $router->post('/univers/{slug:[a-z0-9-]+}/avis', [UniversController::class, 'envoyerAvis']);   // note et avis en attente (F7, RG12, RG13)
    $router->post('/anecdotes/{id:[a-z0-9-]+}/reaction', [AnecdoteController::class, 'reagir']);   // nul, bien, incroyable (F6)

    // Statistiques publiques et anonymes (RG17)
    $router->get('/stats/entrees', [StatsController::class, 'entrees']);                           // carte de fin (F8)

    // Back-office (A1 à A7) : session admin d'1 h ; jeton CSRF (en-tête X-CSRF-Token) sur chaque modification
    $router->post('/admin/connexion', [Admin\ConnexionController::class, 'connecter']);
    $router->post('/admin/deconnexion', [Admin\ConnexionController::class, 'deconnecter']);
    $router->get('/admin/moi', [Admin\ConnexionController::class, 'moi']);
    $router->get('/admin/stats', [Admin\TableauDeBordController::class, 'afficher']);
    foreach (['univers' => Admin\UniversAdminController::class, 'scenes' => Admin\ScenesAdminController::class,
              'points' => Admin\PointsAdminController::class, 'anecdotes' => Admin\AnecdotesAdminController::class] as $ressource => $controleur) {
        $router->get("/admin/$ressource", [$controleur, 'liste']);
        $router->post("/admin/$ressource", [$controleur, 'creer']);
        $router->patch("/admin/$ressource/{id:\\d+}", [$controleur, 'modifier']);
        $router->delete("/admin/$ressource/{id:\\d+}", [$controleur, 'supprimer']);
    }
    $router->get('/admin/liens', [Admin\LiensAdminController::class, 'liste']);
    $router->post('/admin/liens', [Admin\LiensAdminController::class, 'creer']);
    $router->patch('/admin/liens/{source:[a-z0-9-]+}/{cible:[a-z0-9-]+}', [Admin\LiensAdminController::class, 'modifier']);
    $router->delete('/admin/liens/{source:[a-z0-9-]+}/{cible:[a-z0-9-]+}', [Admin\LiensAdminController::class, 'supprimer']);
    $router->get('/admin/avis', [Admin\AvisAdminController::class, 'liste']);
    $router->patch('/admin/avis/{id:\\d+}', [Admin\AvisAdminController::class, 'modifier']);
    $router->delete('/admin/avis/{id:\\d+}', [Admin\AvisAdminController::class, 'supprimer']);
};
