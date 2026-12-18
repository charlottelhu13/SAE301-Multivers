<?php
declare(strict_types=1);

namespace App\Core;

use JsonException;

/**
 * La requête HTTP reçue par l'API : méthode, chemin (relatif à /api), paramètres, en-têtes, corps JSON, cookies.
 */
final class Request
{
    private ?array $corps = null;

    public function __construct(
        private string $methode,
        private string $chemin,
        private array $query = [],
        private array $entetes = [],
        private string $corpsBrut = '',
        private array $cookies = [],
        private string $ip = '',
        private string $base = '/api',
        private bool $https = false,
    ) {
        $this->methode = strtoupper($methode);
        $this->chemin = '/' . trim($chemin, '/');
        $this->entetes = array_change_key_case($entetes, CASE_LOWER);
    }

    /**
     * Construit la requête à partir des variables de PHP ($_SERVER, $_GET…).
     * Le chemin est ce qui suit le dossier de l'API, que l'adresse soit :
     *   /api/univers                    (avec le .htaccess de api/, réécriture d'URL)
     *   /api/index.php/univers          (sans réécriture d'URL)
     *   /api/index.php?route=/univers   (dernier recours)
     * Le site peut être dans un sous-dossier (ex. /~login/sae301/api/univers).
     */
    public static function depuisGlobales(): self
    {
        // dossier de l'API (ex. /api ou /sae301/api), calculé dans tous les cas : il sert aussi au chemin du cookie
        $script = $_SERVER['SCRIPT_NAME'] ?? '';
        $dossier = rtrim(str_replace('\\', '/', dirname($script)), '/');
        $chemin = $_SERVER['PATH_INFO'] ?? '';
        if ($chemin === '' && isset($_GET['route']) && is_string($_GET['route'])) {
            $chemin = $_GET['route'];
        } elseif ($chemin === '') {
            $uri = rawurldecode((string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH));
            if ($script !== '' && str_starts_with($uri, $script)) {
                $chemin = substr($uri, strlen($script));
            } elseif ($dossier !== '' && str_starts_with($uri, $dossier . '/')) {
                $chemin = substr($uri, strlen($dossier));
            } else {
                $chemin = $uri;
            }
        }

        $entetes = [];
        foreach ($_SERVER as $cle => $valeur) {
            if (str_starts_with($cle, 'HTTP_')) {
                $entetes[str_replace('_', '-', strtolower(substr($cle, 5)))] = $valeur;
            }
        }
        if (isset($_SERVER['CONTENT_TYPE'])) {
            $entetes['content-type'] = $_SERVER['CONTENT_TYPE'];
        }

        $query = $_GET;
        unset($query['route']);
        $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || strtolower($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';

        return new self(
            $_SERVER['REQUEST_METHOD'] ?? 'GET',
            $chemin,
            $query,
            $entetes,
            (string) file_get_contents('php://input'),
            $_COOKIE,
            $_SERVER['REMOTE_ADDR'] ?? '',
            $dossier === '' ? '/' : $dossier,
            $https,
        );
    }

    public function getMethode(): string
    {
        return $this->methode;
    }

    public function getChemin(): string
    {
        return $this->chemin;
    }

    /** Un paramètre de l'adresse (?parcours=12), ou tous si $nom est null. */
    public function getQuery(?string $nom = null, mixed $defaut = null): mixed
    {
        return $nom === null ? $this->query : ($this->query[$nom] ?? $defaut);
    }

    public function getEntete(string $nom, ?string $defaut = null): ?string
    {
        return $this->entetes[strtolower($nom)] ?? $defaut;
    }

    public function getCookie(string $nom): ?string
    {
        return isset($this->cookies[$nom]) && is_string($this->cookies[$nom]) ? $this->cookies[$nom] : null;
    }

    public function getIp(): string
    {
        return $this->ip;
    }

    /** Dossier de l'API dans l'adresse (ex. /sae301/api) : chemin du cookie de session. */
    public function getBase(): string
    {
        return $this->base;
    }

    public function estHttps(): bool
    {
        return $this->https;
    }

    /** Le corps JSON décodé (tableau vide s'il n'y en a pas). Un JSON mal formé donne une erreur 400. */
    public function getCorps(): array
    {
        if ($this->corps === null) {
            if (trim($this->corpsBrut) === '') {
                $this->corps = [];
            } elseif (!str_contains(strtolower((string) $this->getEntete('Content-Type')), 'application/json')) {
                // Un formulaire d'un autre site ne peut pas envoyer de JSON : exiger ce type protège aussi contre le CSRF.
                throw new HttpException(400, 'Corps attendu en JSON (en-tête Content-Type: application/json).');
            } else {
                try {
                    $donnees = json_decode($this->corpsBrut, true, 64, JSON_THROW_ON_ERROR);
                } catch (JsonException $e) {
                    throw new HttpException(400, 'Le corps de la requête n’est pas un JSON valide.', [], $e);
                }
                if (!is_array($donnees)) {
                    throw new HttpException(400, 'Le corps de la requête doit être un objet JSON.');
                }
                $this->corps = $donnees;
            }
        }
        return $this->corps;
    }
}
