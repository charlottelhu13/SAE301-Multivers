<?php
/*
 * Espace administrateur (back-office, A1 à A7) : une seule page.
 * Sans session admin, elle affiche le formulaire de connexion ; avec, le back-office.
 * Les données passent ensuite par l'API (/api/admin/...), avec le jeton CSRF écrit dans la page.
 */
declare(strict_types=1);

use App\Core\Session;
use App\Core\Vue;

require dirname(__DIR__) . '/app/bootstrap.php';

header('Cache-Control: no-store');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");

$racine = Session::cheminSite();
$erreur = null;
try {
    $admin = Session::admin();
} catch (Throwable) {
    $admin = null;
    $erreur = 'La base de données ne répond pas : vérifie MySQL et app/config/config.local.php.';
}

$donnees = ['racine' => $racine, 'admin' => $admin, 'erreur' => $erreur];
echo Vue::afficher('admin/gabarit', [
    'racine'  => $racine,
    'titre'   => $admin ? 'Back-office' : 'Connexion',
    'csrf'    => $admin ? Session::jetonCsrf() : null,
    'script'  => $admin ? 'back-office' : 'connexion',
    'contenu' => Vue::afficher($admin ? 'admin/back-office' : 'admin/connexion', $donnees),
]);
