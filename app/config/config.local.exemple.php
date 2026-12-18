<?php
/*
 * Exemple de configuration locale. Copier ce fichier en config.local.php (dans ce dossier) et l'adapter.
 * config.local.php est ignoré par Git : les mots de passe ne partent jamais sur GitHub.
 * Il suffit d'y mettre les valeurs qui changent ; les autres viennent de config.php.
 */
declare(strict_types=1);

return [
    'app' => [
        'debug' => true,                 // en local seulement, jamais sur l'hébergement
    ],
    'db' => [
        'hote'         => 'localhost',   // WAMP, XAMPP : localhost ; MAMP (Mac) : 127.0.0.1 ; alwaysdata : mysql-<compte>.alwaysdata.net
        'port'         => 3306,          // MAMP : 8889
        'nom'          => 'multivers_escape',
        'utilisateur'  => 'root',
        'mot_de_passe' => '',            // MAMP : 'root'
    ],
    'api' => [
        'origines' => ['http://127.0.0.1:5500', 'http://localhost:5500'], // jeu ouvert avec Live Server
    ],
];
