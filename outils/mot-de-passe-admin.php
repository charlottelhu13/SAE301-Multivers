<?php
/*
 * Changer le mot de passe d'un administrateur (ou créer le compte), en ligne de commande, depuis la racine du site :
 *   php outils/mot-de-passe-admin.php admin "UnNouveauMotDePasse2027"
 *   php outils/mot-de-passe-admin.php marie "UnAutreMotDePasse2027" marie@exemple.fr     (nouveau compte)
 * Le mot de passe est haché en bcrypt (RG15) : au moins 12 caractères, une majuscule et un chiffre.
 * Sur Mac avec MAMP : /Applications/MAMP/bin/php/php8.x.x/bin/php à la place de php si php n'est pas installé.
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('Script à lancer en ligne de commande.');
}
require dirname(__DIR__) . '/app/bootstrap.php';

use App\Core\DonneeInvalide;
use App\Models\Admin;

[, $identifiant, $motDePasse, $email] = $argv + [null, null, null, null];
if (!$identifiant || !$motDePasse) {
    fwrite(STDERR, "Usage : php outils/mot-de-passe-admin.php <identifiant> <mot de passe> [email pour un nouveau compte]\n");
    exit(1);
}
try {
    $admin = Admin::trouverParIdentifiant($identifiant);
    $nouveau = $admin === null;
    if ($nouveau) {
        if (!$email) {
            fwrite(STDERR, "Compte « $identifiant » inconnu : ajoute une adresse e-mail pour le créer.\n");
            exit(1);
        }
        $admin = (new Admin())->setIdentifiant($identifiant)->setEmail($email);
    }
    $admin->definirMotDePasse($motDePasse)->enregistrer();
    echo ($nouveau ? 'Compte créé' : 'Mot de passe changé') . " pour « $identifiant ».\n";
} catch (DonneeInvalide $e) {
    fwrite(STDERR, $e->getMessage() . "\n");
    exit(1);
}
