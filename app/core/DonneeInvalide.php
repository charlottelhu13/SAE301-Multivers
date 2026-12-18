<?php
declare(strict_types=1);

namespace App\Core;

use InvalidArgumentException;

/**
 * Valeur refusée par un modèle (note hors de 1 à 5, texte trop long…). Le routeur la renvoie en 422
 * avec le nom du champ, pour que le jeu ou le back-office puisse l'afficher à côté du bon champ.
 */
class DonneeInvalide extends InvalidArgumentException
{
    public function __construct(private string $champ, string $message)
    {
        parent::__construct($message);
    }

    public function getChamp(): string
    {
        return $this->champ;
    }
}
