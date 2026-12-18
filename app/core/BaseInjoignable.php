<?php
declare(strict_types=1);

namespace App\Core;

use RuntimeException;

/**
 * La connexion à MySQL a échoué (mauvais réglages dans app/config/config.local.php, serveur MySQL arrêté…).
 * Le routeur la renvoie en 503 avec un message clair ; le détail (hôte, utilisateur) reste dans les journaux du serveur.
 */
final class BaseInjoignable extends RuntimeException
{
}
