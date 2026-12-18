<?php
/*
 * Démarrage du back-end, inclus par chaque point d'entrée (api/index.php, admin/index.php, les tests et outils/mot-de-passe-admin.php) :
 * chargement automatique des classes, configuration, fuseau horaire et gestion des erreurs.
 */
declare(strict_types=1);

use App\Core\Config;

define('RACINE', dirname(__DIR__));
define('APP', __DIR__);

// Chargement automatique : App\Core\Database → app/core/Database.php, App\Models\Avis → app/models/Avis.php…
spl_autoload_register(function (string $classe): void {
    if (!str_starts_with($classe, 'App\\')) {
        return;
    }
    $parties = explode('\\', substr($classe, 4));
    $nom = array_pop($parties);
    $fichier = APP . '/' . implode('/', array_map('strtolower', $parties)) . '/' . $nom . '.php';
    if (is_file($fichier)) {
        require $fichier;
    }
});

Config::charger(APP . '/config');
date_default_timezone_set((string) Config::get('app.fuseau', 'Europe/Paris'));

// Les avertissements PHP deviennent des exceptions : rien ne passe inaperçu, et le routeur répond en JSON (500).
error_reporting(E_ALL);
ini_set('display_errors', Config::get('app.debug') && PHP_SAPI === 'cli' ? '1' : '0');
set_error_handler(function (int $niveau, string $message, string $fichier, int $ligne): bool {
    if (!(error_reporting() & $niveau)) {
        return false;
    }
    throw new ErrorException($message, 0, $niveau, $fichier, $ligne);
});
