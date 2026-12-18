<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\HttpException;
use App\Core\Request;
use App\Core\Response;

/**
 * Classe mère des contrôleurs. Un contrôleur reçoit la requête, appelle les modèles et les services,
 * puis renvoie une réponse JSON. Il ne contient pas de SQL : le SQL est dans les modèles et les services.
 */
abstract class Controller
{
    public function __construct(protected Request $requete)
    {
    }

    protected function json(mixed $donnees, int $statut = 200): Response
    {
        return Response::json($donnees, $statut);
    }

    /** Le corps JSON de la requête. */
    protected function corps(): array
    {
        return $this->requete->getCorps();
    }

    /** Vérifie que le corps JSON contient ces champs ; sinon erreur 422 avec la liste des champs manquants. */
    protected function exiger(array $champs): array
    {
        $corps = $this->corps();
        $manquants = array_values(array_filter($champs, fn (string $champ) => !array_key_exists($champ, $corps) || $corps[$champ] === null || $corps[$champ] === ''));
        if ($manquants) {
            throw new HttpException(422, 'Champs manquants : ' . implode(', ', $manquants) . '.', ['champs' => $manquants]);
        }
        return array_intersect_key($corps, array_flip($champs));
    }

    /** Erreur 404 si la ressource n'existe pas, sinon la renvoie. */
    protected function ouErreur404(mixed $ressource, string $message = 'Ressource introuvable.'): mixed
    {
        if ($ressource === null) {
            throw new HttpException(404, $message);
        }
        return $ressource;
    }
}
