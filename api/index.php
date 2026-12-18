<?php
/*
 * Point d'entrée unique de l'API REST (contrôleur frontal) : toutes les adresses /api/... arrivent ici
 * grâce au fichier .htaccess de ce dossier. Le routeur choisit le contrôleur, qui renvoie du JSON.
 * Sans réécriture d'URL, les adresses /api/index.php/etat et /api/index.php?route=/etat marchent aussi.
 */
declare(strict_types=1);

// Hébergement avec un PHP trop ancien : un message clair plutôt qu'une page blanche (le reste du code demande PHP 8.1).
if (PHP_VERSION_ID < 80100) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    exit(json_encode(['erreur' => ['statut' => 500, 'message' => 'Multivers Escape demande PHP 8.1 ou plus ; cet hébergement a PHP ' . PHP_VERSION . '. Change la version de PHP dans le panneau de l’hébergeur.']], JSON_UNESCAPED_UNICODE));
}

use App\Core\Request;
use App\Core\Router;

require dirname(__DIR__) . '/app/bootstrap.php';

$router = new Router();
(require APP . '/routes/api.php')($router);
$router->traiter(Request::depuisGlobales())->envoyer();
