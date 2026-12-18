<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\HttpException;
use App\Core\Response;
use App\Models\Anecdote;
use App\Models\Avis;
use App\Models\Lune;
use App\Models\Parcours;
use App\Models\Scene;
use App\Models\Univers;

/**
 * Routes d'un univers :
 *   GET  /api/univers                      portails actifs du hall
 *   GET  /api/univers/{slug}/scene         scène, points, anecdotes filtrées (RG09, RG10) et lunes (Mario)
 *   GET  /api/univers/{slug}/anecdotes     seulement les anecdotes filtrées pour le visiteur
 *   GET  /api/univers/{slug}/avis          avis validés (RG11)
 *   POST /api/univers/{slug}/avis          note de 1 à 5 et avis court, en attente de validation (F7, RG11 à RG13)
 *
 * Les anecdotes sont filtrées pour le parcours du visiteur (cookie, ou ?parcours=id avec ce cookie) :
 * son univers d'entrée (RG09) et sa densité (RG10). Sans parcours : ?densite=essentiel|riche et ?entree=slug.
 * Elles sont au format du jeu (data/<univers>.json) : le jeu les affiche telles quelles.
 */
final class UniversController extends Controller
{
    use AvecParcours;

    /** GET /api/univers */
    public function liste(array $parametres): Response
    {
        return $this->json(array_map(fn (Univers $u) => [
            'slug' => $u->getSlug(), 'nom' => $u->getNom(), 'description' => $u->getDescription(), 'categorie' => $u->getCategorie(),
            'couleur' => $u->getCouleur(), 'ordre_portail' => $u->getOrdrePortail(),
        ], Univers::actifs()));
    }

    /** GET /api/univers/{slug}/scene[?parcours=id] */
    public function scene(array $parametres): Response
    {
        $univers = $this->universActif((string) $parametres['slug']);
        [$parcours, $densite, $entree] = $this->filtre();
        $scenes = Scene::deLUnivers((int) $univers->getId());
        $points = [];
        $lunes = [];
        foreach ($scenes as $scene) {
            array_push($points, ...array_map(fn ($p) => $p->versJeu(), $scene->points()));
            array_push($lunes, ...array_map(fn (Lune $l) => $l->versJeu(), $scene->lunes()));
        }
        return $this->reponse([
            'univers'        => $this->resume($univers),
            'parcours'       => $parcours?->getId(),
            'densite'        => $densite,
            'univers_entree' => $entree?->getSlug(),
            'scenes'         => array_map(fn (Scene $s) => ['id' => $s->getId(), 'titre' => $s->getTitre(), 'description' => $s->getDescription()], $scenes),
            'points'         => $points,
            'anecdotes'      => $this->anecdotesPour($univers, $densite, $entree),
            'lunes'          => $lunes,
        ], $parcours);
    }

    /** GET /api/univers/{slug}/anecdotes[?parcours=id] */
    public function anecdotes(array $parametres): Response
    {
        $univers = $this->universActif((string) $parametres['slug']);
        [$parcours, $densite, $entree] = $this->filtre();
        return $this->reponse([
            'univers'        => $univers->getSlug(),
            'densite'        => $densite,
            'univers_entree' => $entree?->getSlug(),
            'anecdotes'      => $this->anecdotesPour($univers, $densite, $entree),
        ], $parcours);
    }

    /** GET /api/univers/{slug}/avis : les 20 derniers avis validés (RG11), au format attendu par le jeu. */
    public function listeAvis(array $parametres): Response
    {
        $univers = $this->ouErreur404(Univers::trouverParSlug((string) $parametres['slug']), 'Univers inconnu : ' . $parametres['slug'] . '.');
        $liste = Avis::tous(['univers_id' => $univers->getId(), 'statut' => 'valide'], 'date_creation DESC, id DESC', 20);
        return $this->json(array_map(fn (Avis $a) => [
            'id' => $a->getId(), 'pseudo' => $a->getPseudo(), 'note' => $a->getNote(), 'texte' => $a->getTexte(), 'date' => $a->getDateCreation(),
        ], $liste));
    }

    /**
     * POST /api/univers/{slug}/avis : { "note": 4, "texte": "…", "pseudo": "…" } (texte et pseudo facultatifs).
     * RG13 : seulement pour un univers visité pendant ce parcours, et une seule fois. RG11 : enregistré « en attente ».
     */
    public function envoyerAvis(array $parametres): Response
    {
        $parcours = $this->parcoursCourant();
        $univers = $this->universActif((string) $parametres['slug']);
        $this->exiger(['note']);
        if (!$parcours->aVisite((int) $univers->getId())) {
            throw new HttpException(422, 'Tu ne peux noter que les univers visités pendant ton parcours (RG13).', ['champ' => 'univers']);
        }
        if (Avis::trouverPar(['parcours_id' => $parcours->getId(), 'univers_id' => $univers->getId()]) !== null) {
            throw new HttpException(409, 'Tu as déjà noté cet univers pendant ce parcours (RG13).');
        }
        $avis = (new Avis())
            ->setParcoursId((int) $parcours->getId())
            ->setUniversId((int) $univers->getId())
            ->remplir($this->corps(), ['note', 'texte', 'pseudo'])
            ->setStatut('en_attente')
            ->enregistrer();
        $parcours->toucher();
        return $this->avecJeton($this->json([
            'statut'  => 'en_attente',
            'message' => 'Avis envoyé, visible après validation.',
            'avis'    => ['id' => $avis->getId(), 'univers' => $univers->getSlug(), 'note' => $avis->getNote(), 'texte' => $avis->getTexte(),
                          'pseudo' => $avis->getPseudo(), 'statut' => $avis->getStatut(), 'date' => $avis->getDateCreation()],
        ], 201), $parcours);
    }

    /* ------------------------------------------------------------------ outils */

    /**
     * Parcours, densité et univers d'entrée qui servent à filtrer les anecdotes.
     * ?parcours=id : ce parcours, s'il appartient au visiteur ; sinon le parcours du cookie ; sinon ?densite et ?entree.
     * @return array{0: ?Parcours, 1: string, 2: ?Univers}
     */
    private function filtre(): array
    {
        $id = $this->requete->getQuery('parcours');
        $parcours = null;
        if (is_string($id) && ctype_digit($id)) {
            $parcours = $this->parcoursAutorise((int) $id);
        } elseif ($this->jetonDuCookie() !== null) {
            $parcours = $this->parcoursDuCookie();
            $parcours?->expirerSiInactif();
        }
        if ($parcours !== null) {
            return [$parcours, (string) $parcours->getDensite(), $parcours->universEntree()];
        }
        $densite = $this->requete->getQuery('densite', 'essentiel');
        if (!in_array($densite, Anecdote::DENSITES, true)) {
            throw new HttpException(422, 'Le paramètre « densite » doit valoir essentiel ou riche.', ['champ' => 'densite']);
        }
        $slug = $this->requete->getQuery('entree');
        $entree = is_string($slug) && $slug !== '' ? $this->ouErreur404(Univers::trouverParSlug($slug), "Univers inconnu : $slug.") : null;
        return [null, $densite, $entree];
    }

    private function anecdotesPour(Univers $univers, string $densite, ?Univers $entree): array
    {
        return array_map(fn (Anecdote $a) => $a->versJeu(), Anecdote::pourVisiteur((int) $univers->getId(), $densite, $entree?->getId()));
    }

    private function resume(Univers $u): array
    {
        return ['slug' => $u->getSlug(), 'nom' => $u->getNom(), 'description' => $u->getDescription(), 'couleur' => $u->getCouleur()];
    }

    /** Lire une scène est une activité : le cookie d'un parcours en cours repart pour 30 minutes. */
    private function reponse(array $donnees, ?Parcours $parcours): Response
    {
        $reponse = $this->json($donnees);
        if ($parcours !== null && !$parcours->estClos()) {
            $parcours->toucher();
            $reponse = $this->avecJeton($reponse, $parcours);
        }
        return $reponse;
    }
}
