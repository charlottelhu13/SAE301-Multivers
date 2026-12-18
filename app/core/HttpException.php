<?php
declare(strict_types=1);

namespace App\Core;

use RuntimeException;
use Throwable;

/**
 * Erreur à renvoyer telle quelle au client de l'API, avec son code HTTP.
 * Exemple : throw new HttpException(404, 'Univers introuvable.');
 * Codes prévus par le cahier des charges : 400, 401, 403, 404, 422, 429.
 */
class HttpException extends RuntimeException
{
    public function __construct(private int $statut, string $message, private array $details = [], ?Throwable $precedente = null)
    {
        parent::__construct($message, $statut, $precedente);
    }

    public function getStatut(): int
    {
        return $this->statut;
    }

    public function getDetails(): array
    {
        return $this->details;
    }
}
