<?php
/*
 * Multivers Escape · configuration du back-end (valeurs par défaut, versionnées sur GitHub).
 *
 * Les mots de passe ne vont JAMAIS ici : chacun crée app/config/config.local.php (ignoré par Git,
 * voir config.local.exemple.php) avec seulement les valeurs qui changent sur sa machine ou sur l'hébergement.
 * Les deux fichiers sont fusionnés : config.local.php l'emporte.
 */
declare(strict_types=1);

return [
    'app' => [
        'nom'    => 'Multivers Escape',
        'debug'  => false,              // true en local : message d'erreur détaillé dans les réponses de l'API
        'fuseau' => 'Europe/Paris',
    ],

    // Base MySQL / MariaDB (sql/multivers-escape.sql)
    'db' => [
        'hote'         => 'localhost',
        'port'         => 3306,
        'socket'       => null,         // chemin du socket Unix si l'hébergeur le demande (sinon hôte et port)
        'nom'          => 'multivers_escape',
        'utilisateur'  => 'root',
        'mot_de_passe' => '',
        'charset'      => 'utf8mb4',
    ],

    'api' => [
        // Origines autorisées à appeler l'API depuis un autre site (CORS), par ex. Live Server en local :
        // ['http://127.0.0.1:5500']. Vide = seulement le même site que l'API.
        'origines' => [],
    ],

    'session' => [
        'cookie_parcours' => 'multivers_parcours', // jeton anonyme du visiteur (RG01)
        'duree_parcours'  => 1800,                 // 30 min d'inactivité, puis le parcours expire (RG03)
        'duree_admin'     => 3600,                 // session admin de 1 h (RG15)
    ],

    'securite' => [
        'bcrypt_cout'        => 12,  // coût de password_hash (bcrypt)
        'mdp_longueur_min'   => 12,  // 12 caractères minimum, dont une majuscule et un chiffre
        'tentatives_max'     => 5,   // tentatives de connexion admin…
        'tentatives_fenetre' => 900, // …par quart d'heure
    ],
];
