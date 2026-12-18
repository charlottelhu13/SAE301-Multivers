<?php
declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Core\Database;
use App\Core\HttpException;
use App\Core\Model;
use App\Core\Response;
use App\Models\Univers;
use PDOException;

/**
 * CRUD commun du back-office (A2 à A5) pour une table à identifiant simple :
 *   GET    /api/admin/<ressource>            liste (filtres en paramètres d'adresse)
 *   POST   /api/admin/<ressource>            création       → 201
 *   PATCH  /api/admin/<ressource>/{id}       modification   → 200
 *   DELETE /api/admin/<ressource>/{id}       suppression    → 204
 * Chaque ressource indique son modèle et les champs modifiables ; les setters du modèle vérifient les valeurs (422).
 */
abstract class CrudController extends AdminController
{
    /** @var class-string<Model> */
    protected const MODELE = '';
    /** Colonnes que l'admin peut écrire. */
    protected const CHAMPS = [];

    public function liste(array $parametres): Response
    {
        return $this->json(array_map(fn (Model $m) => $this->versAdmin($m), (static::MODELE)::tous([], 'id')));
    }

    public function creer(array $parametres): Response
    {
        $objet = new (static::MODELE)();
        $objet->remplir($this->corps(), static::CHAMPS);
        return $this->json($this->versAdmin($this->enregistrer($objet)), 201);
    }

    public function modifier(array $parametres): Response
    {
        $objet = $this->trouver($parametres);
        $objet->remplir($this->corps(), static::CHAMPS);
        return $this->json($this->versAdmin($this->enregistrer($objet)));
    }

    public function supprimer(array $parametres): Response
    {
        $objet = $this->trouver($parametres);
        try {
            Database::getInstance()->transaction(function () use ($objet) {
                $this->avantSuppression($objet);
                $objet->supprimer();
            });
        } catch (PDOException $e) {
            throw $this->erreurBase($e);
        }
        return Response::vide(204);
    }

    /* ------------------------------------------------------------------ à adapter par ressource */

    /** La ligne telle que le back-office l'affiche (par défaut : toutes les colonnes). */
    protected function versAdmin(Model $objet): array
    {
        return $objet->versTableau();
    }

    /** Vérifications ou nettoyage avant une suppression (ex. RG16 pour un univers). */
    protected function avantSuppression(Model $objet): void
    {
    }

    /* ------------------------------------------------------------------ outils */

    protected function trouver(array $parametres): Model
    {
        return $this->ouErreur404((static::MODELE)::trouver((int) $parametres['id']), 'Élément introuvable.');
    }

    protected function enregistrer(Model $objet): Model
    {
        try {
            return $objet->enregistrer();
        } catch (PDOException $e) {
            throw $this->erreurBase($e);
        }
    }

    /** Identifiant d'univers à partir d'un paramètre d'adresse : slug (mario) ou id (2). */
    protected function universDuFiltre(string $parametre = 'univers'): ?int
    {
        $valeur = $this->requete->getQuery($parametre);
        if (!is_string($valeur) || $valeur === '') {
            return null;
        }
        $univers = ctype_digit($valeur) ? Univers::trouver((int) $valeur) : Univers::trouverParSlug($valeur);
        if ($univers === null) {
            throw new HttpException(404, "Univers inconnu : $valeur.");
        }
        return (int) $univers->getId();
    }
}
