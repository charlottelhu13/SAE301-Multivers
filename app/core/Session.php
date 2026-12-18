<?php
declare(strict_types=1);

namespace App\Core;

use App\Models\Admin;

/**
 * Session de l'administrateur (RG15) : cookie « multivers_admin » HttpOnly, SameSite=Strict, Secure en HTTPS,
 * valable pour tout le site (api/ et admin/). Elle se ferme après 1 h sans activité (session.duree_admin).
 * Elle porte aussi le jeton CSRF, exigé par l'API sur chaque modification (POST, PUT, PATCH, DELETE).
 * Les visiteurs n'ont pas de session PHP : seul leur jeton de parcours (cookie multivers_parcours, RG01).
 */
final class Session
{
    private const NOM = 'multivers_admin';

    private function __construct()
    {
    }

    /** Démarre la session (une fois par requête). En ligne de commande (tests), $_SESSION suffit. */
    public static function demarrer(): void
    {
        if (PHP_SAPI === 'cli') {
            $_SESSION ??= [];
            return;
        }
        if (session_status() === PHP_SESSION_ACTIVE) {
            return;
        }
        $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || strtolower($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
        session_name(self::NOM);
        session_set_cookie_params([
            'lifetime' => 0,
            'path'     => self::cheminSite(),
            'secure'   => $https,
            'httponly' => true,
            'samesite' => 'Strict',
        ]);
        ini_set('session.use_strict_mode', '1');
        ini_set('session.gc_maxlifetime', (string) Config::get('session.duree_admin', 3600));
        session_start();
    }

    /** Dossier du site dans l'adresse (ex. /sae301/) : api/ et admin/ sont un niveau en dessous. */
    public static function cheminSite(): string
    {
        $dossier = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/', 2)), '/');
        return $dossier . '/';
    }

    /** Connexion réussie : nouvel identifiant de session (contre la fixation de session), nouveau jeton CSRF. */
    public static function connecter(Admin $admin): void
    {
        self::demarrer();
        if (PHP_SAPI !== 'cli') {
            session_regenerate_id(true);
        }
        $_SESSION = [
            'admin_id'  => $admin->getId(),
            'csrf'      => bin2hex(random_bytes(32)),
            'connexion' => time(),
            'activite'  => time(),
        ];
    }

    public static function deconnecter(): void
    {
        if (!self::reprendre()) {
            return;
        }
        $_SESSION = [];
        if (PHP_SAPI !== 'cli' && session_status() === PHP_SESSION_ACTIVE) {
            $p = session_get_cookie_params();
            setcookie(self::NOM, '', ['expires' => time() - 3600, 'path' => $p['path'], 'secure' => $p['secure'], 'httponly' => true, 'samesite' => 'Strict']);
            session_destroy();
        }
    }

    /**
     * Reprend la session seulement si le navigateur en a déjà une (cookie multivers_admin) :
     * demander « qui est connecté ? » ne crée jamais de cookie chez un simple visiteur.
     */
    private static function reprendre(): bool
    {
        if (PHP_SAPI !== 'cli' && session_status() !== PHP_SESSION_ACTIVE && !isset($_COOKIE[self::NOM])) {
            return false;
        }
        self::demarrer();
        return true;
    }

    /** L'admin connecté, ou null. Après 1 h sans activité, la session est fermée (RG15). */
    public static function admin(): ?Admin
    {
        if (!self::reprendre()) {
            return null;
        }
        $id = $_SESSION['admin_id'] ?? null;
        if (!is_int($id)) {
            return null;
        }
        if (time() - (int) ($_SESSION['activite'] ?? 0) > (int) Config::get('session.duree_admin', 3600)) {
            self::deconnecter();
            return null;
        }
        $admin = Admin::trouver($id);
        if ($admin === null) {
            self::deconnecter();
            return null;
        }
        $_SESSION['activite'] = time();
        return $admin;
    }

    public static function jetonCsrf(): ?string
    {
        if (!self::reprendre()) {
            return null;
        }
        return $_SESSION['csrf'] ?? null;
    }

    /** Secondes avant la fin de la session sans nouvelle activité. */
    public static function resteSecondes(): int
    {
        return max(0, (int) Config::get('session.duree_admin', 3600) - (time() - (int) ($_SESSION['activite'] ?? 0)));
    }
}
