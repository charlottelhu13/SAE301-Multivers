<?php
/*
 * Point d'entrée unique de l'API REST (contrôleur frontal) : toutes les adresses /api/... arrivent ici
 * grâce au fichier .htaccess de ce dossier. Le routeur choisit le contrôleur, qui renvoie du JSON.
 * Sans réécriture d'URL, les adresses /api/index.php/etat et /api/index.php?route=/etat marchent aussi.
 */
declare(strict_types=1);

use App\Core\Request;
use App\Core\Router;

require dirname(__DIR__) . '/app/bootstrap.php';

$router = new Router();
(require APP . '/routes/api.php')($router);
$router->traiter(Request::depuisGlobales())->envoyer();
