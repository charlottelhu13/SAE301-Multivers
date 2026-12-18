<?php
declare(strict_types=1);

namespace App\Core;

use JsonException;
use PDOException;
use Throwable;

/**
 * Routeur de l'API : associe une méthode HTTP et un chemin à l'action d'un contrôleur.
 *
 *   $router->get('/univers/{slug}', [UniversController::class, 'afficher']);
 *   $router->patch('/parcours/{id:\d+}', [ParcoursController::class, 'modifier']);
 *
 * Les chemins sont relatifs à /api. {nom} accepte tout sauf « / » ; {nom:regex} impose un format.
 * L'action reçoit la requête (dans le constructeur du contrôleur) et le tableau des paramètres du chemin.
 * Elle renvoie une Response, ou une donnée (tableau, modèle) envoyée en JSON avec le code 200.
 *
 * Réponses automatiques : 404 si aucun chemin ne correspond, 405 si le chemin existe pour une autre méthode,
 * 400 pour un JSON mal formé, 422 pour une donnée refusée, 500 pour une erreur inattendue.
 */
final class Router
{
    /** @var array<int, array{methode: string, motif: string, regex: string, action: callable|array}> */
    private array $routes = [];

    public function get(string $chemin, callable|array $action): self
    {
        return $this->ajouter('GET', $chemin, $action);
    }

    public function post(string $chemin, callable|array $action): self
    {
        return $this->ajouter('POST', $chemin, $action);
    }

    public function put(string $chemin, callable|array $action): self
    {
        return $this->ajouter('PUT', $chemin, $action);
    }

    public function patch(string $chemin, callable|array $action): self
    {
        return $this->ajouter('PATCH', $chemin, $action);
    }

    public function delete(string $chemin, callable|array $action): self
    {
        return $this->ajouter('DELETE', $chemin, $action);
    }

    public function ajouter(string $methode, string $chemin, callable|array $action): self
    {
        $chemin = '/' . trim($chemin, '/');
        $regex = preg_replace_callback(
            '#\{([a-zA-Z_][a-zA-Z0-9_]*)(?::([^{}]+))?\}#',
            fn (array $m) => '(?P<' . $m[1] . '>' . ($m[2] ?? '[^/]+') . ')',
            $chemin,
        );
        $this->routes[] = ['methode' => strtoupper($methode), 'motif' => $chemin, 'regex' => '#^' . $regex . '$#u', 'action' => $action];
        return $this;
    }

    /** Liste des routes (pour les tests et la documentation). */
    public function getRoutes(): array
    {
        return array_map(fn (array $r) => $r['methode'] . ' ' . $r['motif'], $this->routes);
    }

    /** Trouve la route, exécute l'action et renvoie toujours une Response (même en cas d'erreur). */
    public function traiter(Request $requete): Response
    {
        $cors = $this->entetesCors($requete);
        if ($requete->getMethode() === 'OPTIONS') {
            return $this->avecEntetes(Response::vide(204), $cors);
        }
        try {
            $reponse = $this->executer($requete);
        } catch (Throwable $e) {
            $reponse = $this->reponseErreur($e, $requete);
        }
        return $this->avecEntetes($reponse, $cors);
    }

    private function executer(Request $requete): Response
    {
        $methodesPermises = [];
        foreach ($this->routes as $route) {
            if (!preg_match($route['regex'], $requete->getChemin(), $trouve)) {
                continue;
            }
            if ($route['methode'] !== $requete->getMethode()) {
                $methodesPermises[] = $route['methode'];
                continue;
            }
            $parametres = array_filter($trouve, 'is_string', ARRAY_FILTER_USE_KEY);
            return $this->versReponse($this->appeler($route['action'], $requete, $parametres));
        }
        if ($methodesPermises) {
            $permises = implode(', ', array_unique($methodesPermises));
            return Response::erreur(405, 'Méthode ' . $requete->getMethode() . ' non permise sur ce chemin.')->avecEntete('Allow', $permises);
        }
        throw new HttpException(404, 'Route inconnue : ' . $requete->getMethode() . ' /api' . $requete->getChemin());
    }

    private function appeler(callable|array $action, Request $requete, array $parametres): mixed
    {
        if (is_array($action) && is_string($action[0] ?? null)) {
            [$classe, $methode] = $action;
            $controleur = new $classe($requete);
            return $controleur->$methode($parametres);
        }
        return $action($requete, $parametres);
    }

    private function versReponse(mixed $resultat): Response
    {
        return $resultat instanceof Response ? $resultat : Response::json($resultat);
    }

    private function reponseErreur(Throwable $e, Request $requete): Response
    {
        $debug = (bool) Config::get('app.debug');
        if ($e instanceof HttpException) {
            return Response::erreur($e->getStatut(), $e->getMessage(), $e->getDetails());
        }
        if ($e instanceof DonneeInvalide) {
            return Response::erreur(422, $e->getMessage(), ['champ' => $e->getChamp()]);
        }
        if ($e instanceof BaseInjoignable) {
            return Response::erreur(503, 'La base de données ne répond pas : vérifie les réglages de app/config/config.local.php (hôte, port, nom de la base, utilisateur, mot de passe).');
        }
        if ($e instanceof JsonException) {
            return Response::erreur(400, 'JSON invalide.');
        }
        if ($e instanceof PDOException && str_starts_with((string) $e->getCode(), '23')) {
            // Contrainte de la base (clé étrangère, valeur en double, CHECK) : la donnée est refusée.
            return Response::erreur(422, 'Donnée refusée par la base.', $debug ? ['detail' => $e->getMessage()] : []);
        }
        error_log(sprintf('Multivers Escape API, %s /api%s : %s dans %s:%d', $requete->getMethode(), $requete->getChemin(), $e->getMessage(), $e->getFile(), $e->getLine()));
        return Response::erreur(500, 'Erreur interne du serveur.', $debug
            ? ['detail' => $e->getMessage(), 'fichier' => basename($e->getFile()) . ':' . $e->getLine()]
            : []);
    }

    /** CORS : seulement pour les origines listées dans api.origines (le jeu ouvert avec Live Server, par exemple). */
    private function entetesCors(Request $requete): array
    {
        $origine = $requete->getEntete('Origin');
        if ($origine === null || !in_array($origine, (array) Config::get('api.origines', []), true)) {
            return [];
        }
        return [
            'Access-Control-Allow-Origin'      => $origine,
            'Access-Control-Allow-Credentials' => 'true',
            'Access-Control-Allow-Methods'     => 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
            'Access-Control-Allow-Headers'     => 'Content-Type, X-CSRF-Token',
            'Vary'                             => 'Origin',
        ];
    }

    private function avecEntetes(Response $reponse, array $entetes): Response
    {
        foreach ($entetes as $nom => $valeur) {
            $reponse->avecEntete($nom, $valeur);
        }
        return $reponse;
    }
}
