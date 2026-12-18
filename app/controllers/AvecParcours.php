<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\Config;
use App\Core\HttpException;
use App\Core\Response;
use App\Models\Parcours;
use App\Models\Univers;

/**
 * Outils communs aux contrôleurs qui servent le visiteur : il n'a pas de compte, il est reconnu grâce au jeton
 * de son cookie (RG01). Sans cookie : 401 ; cookie d'un autre parcours : 403 ; parcours clos qu'on veut modifier : 409.
 * Chaque contrôle passe aussi par l'expiration après 30 minutes sans activité (RG03).
 */
trait AvecParcours
{
    protected function nomCookie(): string
    {
        return (string) Config::get('session.cookie_parcours', 'multivers_parcours');
    }

    protected function jetonDuCookie(): ?string
    {
        $jeton = $this->requete->getCookie($this->nomCookie());
        return $jeton === null || $jeton === '' ? null : $jeton;
    }

    /** Le parcours du cookie, ou null (pas de cookie, jeton inconnu). */
    protected function parcoursDuCookie(): ?Parcours
    {
        $jeton = $this->jetonDuCookie();
        return $jeton === null ? null : Parcours::trouverParJeton($jeton);
    }

    /** Le parcours d'identifiant $id, s'il appartient au visiteur. */
    protected function parcoursAutorise(int $id): Parcours
    {
        $parcours = $this->ouErreur404(Parcours::trouver($id), 'Parcours introuvable.');
        $jeton = $this->jetonDuCookie();
        if ($jeton === null) {
            throw new HttpException(401, 'Jeton de session manquant : le cookie du parcours est absent ou a expiré.');
        }
        if (!hash_equals((string) $parcours->getSessionToken(), $jeton)) {
            throw new HttpException(403, 'Ce parcours ne correspond pas au jeton de session.');
        }
        $parcours->expirerSiInactif();
        return $parcours;
    }

    /** Le parcours du visiteur pour les routes sans identifiant dans l'adresse (réaction, avis…). */
    protected function parcoursCourant(): Parcours
    {
        if ($this->jetonDuCookie() === null) {
            throw new HttpException(401, 'Jeton de session manquant : clique sur « Jouer » pour commencer un parcours.');
        }
        $parcours = $this->parcoursDuCookie();
        if ($parcours === null) {
            throw new HttpException(401, 'Jeton de session inconnu : recommence un parcours.');
        }
        $parcours->expirerSiInactif();
        return $this->exigerOuvert($parcours);
    }

    /** Erreur 409 si le parcours est terminé ou expiré. */
    protected function exigerOuvert(Parcours $parcours): Parcours
    {
        if ($parcours->estClos()) {
            $message = $parcours->getStatut() === 'expire'
                ? 'Parcours expiré après 30 minutes sans activité (RG03) : recommence un parcours.'
                : 'Parcours terminé : recommence un parcours.';
            throw new HttpException(409, $message, ['statut' => $parcours->getStatut()]);
        }
        return $parcours;
    }

    protected function universActif(string $slug): Univers
    {
        $univers = $this->ouErreur404(Univers::trouverParSlug($slug), "Univers inconnu : $slug.");
        if (!$univers->estActif()) {
            throw new HttpException(422, 'Cet univers est fermé pour le moment (RG08).', ['champ' => 'slug']);
        }
        return $univers;
    }

    /** RG01 : (re)pose le jeton dans le cookie ; sa durée repart à 30 min à chaque action, comme le parcours (RG03). */
    protected function avecJeton(Response $reponse, Parcours $parcours): Response
    {
        return $reponse->avecCookie($this->nomCookie(), (string) $parcours->getSessionToken(),
            (int) Config::get('session.duree_parcours', 1800), $this->requete->getBase(), $this->requete->estHttps());
    }
}
