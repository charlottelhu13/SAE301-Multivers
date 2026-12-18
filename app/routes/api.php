<?php
/*
 * Routes de l'API REST : une ligne par route. Les chemins sont relatifs à /api.
 * {nom} = paramètre du chemin, {nom:\d+} = paramètre qui doit être un nombre.
 * L'action est [Contrôleur::class, 'méthode'] : la méthode reçoit le tableau des paramètres du chemin.
 */
declare(strict_types=1);

use App\Controllers\EtatController;
use App\Core\Router;

return function (Router $router): void {
    // Technique : l'API et la base répondent-elles ?
    $router->get('/etat', [EtatController::class, 'afficher']);

    // Routes métier du cahier des charges, à brancher aux étapes suivantes :
    // GET    /univers                          portails actifs
    // POST   /parcours                         créer un parcours, poser le jeton dans le cookie
    // GET    /parcours/{id:\d+}                reprendre un parcours (F9)
    // PATCH  /parcours/{id:\d+}                préférences et progression
    // POST   /parcours/{id:\d+}/univers        entrer dans un univers
    // GET    /univers/{slug}/scene             scène, anecdotes filtrées (RG09, RG10) et lunes
    // GET    /parcours/{id:\d+}/suivant        univers suivant (RG05 à RG07)
    // POST   /anecdotes/{id:\d+}/reaction      réagir à une anecdote (F6)
    // GET    /univers/{slug}/avis              avis validés (RG11)
    // POST   /univers/{slug}/avis              envoyer un avis (RG12, RG13)
    // POST   /parcours/{id:\d+}/objets         ramasser un objet
    // POST   /parcours/{id:\d+}/fin            clôturer le parcours, carte de fin (RG03, F8)
    // GET    /stats/entrees                    part des visiteurs par univers d'entrée
    // Admin : POST /admin/connexion, POST /admin/deconnexion, CRUD /admin/univers, /admin/scenes, /admin/points,
    //         /admin/anecdotes, /admin/liens ; GET et PATCH /admin/avis ; GET /admin/stats
};
