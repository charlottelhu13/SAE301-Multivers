<?php
declare(strict_types=1);

namespace App\Core;

/**
 * Lecture de la configuration (app/config/config.php, complété par config.local.php s'il existe).
 * Les valeurs se lisent avec une clé pointée : Config::get('db.hote').
 */
final class Config
{
    private static array $valeurs = [];

    private function __construct()
    {
    }

    public static function charger(string $dossier): void
    {
        $valeurs = require $dossier . '/config.php';
        $local = $dossier . '/config.local.php';
        if (is_file($local)) {
            $valeurs = array_replace_recursive($valeurs, require $local);
        }
        self::$valeurs = $valeurs;
    }

    public static function get(string $cle, mixed $defaut = null): mixed
    {
        $valeur = self::$valeurs;
        foreach (explode('.', $cle) as $partie) {
            if (!is_array($valeur) || !array_key_exists($partie, $valeur)) {
                return $defaut;
            }
            $valeur = $valeur[$partie];
        }
        return $valeur;
    }

    /** Pour les tests : remplace une valeur sans toucher aux fichiers. */
    public static function definir(string $cle, mixed $valeur): void
    {
        $cible = &self::$valeurs;
        foreach (explode('.', $cle) as $partie) {
            if (!isset($cible[$partie]) || !is_array($cible[$partie])) {
                $cible[$partie] = [];
            }
            $cible = &$cible[$partie];
        }
        $cible = $valeur;
    }
}
