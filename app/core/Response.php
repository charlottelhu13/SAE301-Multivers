<?php
declare(strict_types=1);

namespace App\Core;

/**
 * Réponse HTTP de l'API : un code, des en-têtes et un corps JSON.
 * Succès : la donnée elle-même. Erreur : { "erreur": { "code": 404, "message": "…" } }.
 */
final class Response
{
    private array $entetes = [
        'Content-Type'           => 'application/json; charset=utf-8',
        'Cache-Control'          => 'no-store',
        'X-Content-Type-Options' => 'nosniff',
    ];

    /** Cookies à poser : nom => [valeur, durée en secondes (0 = supprimer), chemin, sécurisé]. */
    private array $cookies = [];

    public function __construct(private int $statut = 200, private mixed $corps = null, array $entetes = [])
    {
        $this->entetes = array_merge($this->entetes, $entetes);
    }

    public static function json(mixed $donnees, int $statut = 200): self
    {
        return new self($statut, $donnees);
    }

    public static function erreur(int $statut, string $message, array $details = []): self
    {
        return new self($statut, ['erreur' => array_merge(['code' => $statut, 'message' => $message], $details)]);
    }

    /** Réponse sans corps (204 après une suppression, par exemple). */
    public static function vide(int $statut = 204): self
    {
        return new self($statut);
    }

    public function avecEntete(string $nom, string $valeur): self
    {
        $this->entetes[$nom] = $valeur;
        return $this;
    }

    /**
     * Pose un cookie HttpOnly (illisible par JavaScript) et SameSite=Lax (pas envoyé par les autres sites).
     * Durée 0 : supprime le cookie.
     */
    public function avecCookie(string $nom, string $valeur, int $duree, string $chemin = '/', bool $securise = false): self
    {
        $this->cookies[$nom] = ['valeur' => $valeur, 'duree' => $duree, 'chemin' => $chemin, 'securise' => $securise];
        return $this;
    }

    public function getCookies(): array
    {
        return $this->cookies;
    }

    public function getStatut(): int
    {
        return $this->statut;
    }

    public function getCorps(): mixed
    {
        return $this->corps;
    }

    public function getEntetes(): array
    {
        return $this->entetes;
    }

    /** Le corps en texte JSON (null pour une réponse vide). */
    public function versJson(): ?string
    {
        if ($this->corps === null) {
            return null;
        }
        $options = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR | JSON_PRESERVE_ZERO_FRACTION;
        return json_encode($this->corps, Config::get('app.debug') ? $options | JSON_PRETTY_PRINT : $options);
    }

    public function envoyer(): void
    {
        $json = $this->versJson();
        http_response_code($this->statut);
        foreach ($this->cookies as $nom => $c) {
            setcookie($nom, $c['duree'] > 0 ? $c['valeur'] : '', [
                'expires'  => $c['duree'] > 0 ? time() + $c['duree'] : time() - 3600,
                'path'     => $c['chemin'],
                'secure'   => $c['securise'],
                'httponly' => true,
                'samesite' => 'Lax',
            ]);
        }
        foreach ($this->entetes as $nom => $valeur) {
            header($nom . ': ' . $valeur);
        }
        if ($json !== null) {
            echo $json;
        }
    }
}
