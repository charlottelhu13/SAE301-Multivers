<?php
declare(strict_types=1);

namespace App\Core;

/**
 * Le « V » du MVC pour les pages HTML (back-office) : affiche un gabarit de app/views/ avec ses données.
 * Dans un gabarit, toute valeur venue de la base ou de l'utilisateur passe par e() (échappement HTML, contre le XSS).
 */
final class Vue
{
    public static function afficher(string $gabarit, array $donnees = []): string
    {
        $fichier = APP . '/views/' . $gabarit . '.php';
        if (!is_file($fichier)) {
            throw new \RuntimeException("Vue introuvable : $gabarit");
        }
        extract($donnees, EXTR_SKIP);
        ob_start();
        try {
            require $fichier;
        } finally {
            $html = (string) ob_get_clean();
        }
        return $html;
    }

    /** Échappe une valeur pour l'écrire dans du HTML. */
    public static function e(mixed $valeur): string
    {
        return htmlspecialchars((string) $valeur, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }
}
