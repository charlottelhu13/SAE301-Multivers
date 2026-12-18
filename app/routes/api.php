<?php
/*
 * Routes de l'API REST : une ligne par route. Les chemins sont relatifs à /api.
 * {nom} = paramètre du chemin, {nom:\d+} = paramètre qui doit être un nombre.
 * L'action est [Contrôleur::class, 'méthode'] : la méthode reçoit le tableau des paramètres du chemin.
 */
declare(strict_types=1);

use App\Controllers\EtatController;
use App\Controllers\ParcoursController;
use App\Controllers\StatsController;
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
    $router->post('/parcours/{id:\d+}/fin', [ParcoursController::class, 'terminer']);              // « Terminer le parcours » (RG03)

    // Statistiques publiques et anonymes (RG17)
    $router->get('/stats/entrees', [StatsController::class, 'entrees']);                           // carte de fin (F8)

    // Routes métier à venir (cahier des charges) :
    // GET    /univers                          portails actifs
    // GET    /univers/{slug}/scene             scène, anecdotes filtrées (RG09, RG10) et lunes
    // POST   /anecdotes/{id:\d+}/reaction      réagir à une anecdote (F6)
    // GET    /univers/{slug}/avis              avis validés (RG11)
    // POST   /univers/{slug}/avis              envoyer un avis (RG12, RG13)
    // POST   /parcours/{id:\d+}/objets         ramasser un objet
    // Admin : POST /admin/connexion, POST /admin/deconnexion, CRUD /admin/univers, /admin/scenes, /admin/points,
    //         /admin/anecdotes, /admin/liens ; GET et PATCH /admin/avis ; GET /admin/stats
};
