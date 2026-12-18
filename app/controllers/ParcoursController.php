<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\DonneeInvalide;
use App\Core\HttpException;
use App\Core\Response;
use App\Models\Objet;
use App\Models\Parcours;
use App\Models\ParcoursObjet;
use App\Models\Univers;
use App\Services\MoteurAiguillage;
use App\Services\ProfilMultivers;

/**
 * Routes du parcours anonyme (RG01 à RG07) :
 *   POST  /api/parcours                  créer le parcours au clic sur « Jouer », poser le jeton dans le cookie
 *   GET   /api/parcours/{id}             reprendre le parcours (F9)
 *   PATCH /api/parcours/{id}             changer le mode, la densité, les préférences ou la progression
 *   POST  /api/parcours/{id}/univers     entrer dans un univers (RG02 ; un retour depuis l'île ne compte pas)
 *   GET   /api/parcours/{id}/suivant     univers proposés par l'objet-portail (RG05 à RG07)
 *   POST  /api/parcours/{id}/objets      ramasser un objet à collectionner (F12)
 *   POST  /api/parcours/{id}/fin         terminer le parcours (bouton, RG03) et renvoyer la carte de fin (F8)
 *
 * Le visiteur n'a pas de compte : il prouve que le parcours est le sien avec le jeton du cookie (RG01).
 * Sans cookie : 401. Cookie d'un autre parcours : 403. Parcours terminé ou expiré qu'on veut modifier : 409.
 */
final class ParcoursController extends Controller
{
    use AvecParcours;

    /** Clés acceptées dans les préférences (réglages du jeu), avec leur type. */
    private const PREFERENCES = [
        'ambiance' => 'string', 'graphismes' => 'string', 'langue' => 'string', 'skin' => 'string',
        'sons' => 'bool', 'animations_reduites' => 'bool', 'camera_inversee' => 'bool', 'vue_epuree' => 'bool', 'contraste' => 'bool',
    ];

    /** POST /api/parcours : { "mode": "guide" | "exploration", "densite": "essentiel" | "riche", "preferences": { … } } */
    public function creer(array $parametres): Response
    {
        $donnees = $this->exiger(['mode', 'densite']);
        Parcours::expirerInactifs();

        // Un nouveau « Jouer » remplace le parcours en cours de ce navigateur : l'ancien est clos.
        $ancien = $this->parcoursDuCookie();
        if ($ancien !== null && !$ancien->estClos()) {
            $ancien->setStatut('expire')->setDateFin(date('Y-m-d H:i:s'))->enregistrer();
        }

        $parcours = (new Parcours())
            ->setSessionToken(Parcours::nouveauJeton())
            ->remplir($donnees, ['mode', 'densite'])
            ->setPreferences($this->preferences($this->corps()['preferences'] ?? []))
            ->enregistrer();

        return $this->avecJeton($this->json(['parcours' => $parcours], 201), $parcours)
            ->avecEntete('Location', rtrim($this->requete->getBase(), '/') . '/parcours/' . $parcours->getId());
    }

    /** GET /api/parcours/{id} : le parcours, son univers d'entrée, ses visites et ses objets (reprise, F9). */
    public function afficher(array $parametres): Response
    {
        $parcours = $this->parcoursAutorise((int) $parametres['id']);
        if (!$parcours->estClos()) {
            $parcours->toucher();
        }
        $reponse = $this->json([
            'parcours'       => $parcours,
            'univers_entree' => $parcours->universEntree()?->getSlug(),
            'visites'        => array_map(fn ($v) => ['slug' => $v->univers()?->getSlug(), 'ordre' => $v->getOrdre(), 'termine' => $v->estTermine()], $parcours->visites()),
            'objets'         => array_map(fn ($o) => $o->objet()?->getCode(), $parcours->objets()),
        ]);
        return $parcours->estClos() ? $reponse : $this->avecJeton($reponse, $parcours);
    }

    /** PATCH /api/parcours/{id} : { "mode", "densite", "progression", "preferences" } (tous facultatifs). */
    public function modifier(array $parametres): Response
    {
        $parcours = $this->parcoursOuvert($parametres);
        $corps = $this->corps();
        $parcours->remplir($corps, ['mode', 'densite', 'progression']);
        if (array_key_exists('preferences', $corps)) {
            $parcours->setPreferences(array_merge($parcours->getPreferences() ?? [], $this->preferences($corps['preferences'])));
        }
        $parcours->enregistrer();
        return $this->avecJeton($this->json(['parcours' => $parcours]), $parcours);
    }

    /** POST /api/parcours/{id}/univers : { "slug": "mario", "depuis": "minecraft" | null } */
    public function entrerUnivers(array $parametres): Response
    {
        $parcours = $this->parcoursOuvert($parametres);
        $slug = $this->exiger(['slug'])['slug'];
        if (!is_string($slug)) {
            throw new DonneeInvalide('slug', 'Le champ « slug » doit être le nom court d’un univers (ex. mario).');
        }
        $univers = $this->universActif($slug);
        $depuis = $this->corps()['depuis'] ?? null;
        $precedent = is_string($depuis) && $depuis !== '' ? Univers::trouverParSlug($depuis) : null;
        // L'univers précédent n'est retenu que s'il fait partie du parcours ; sinon le visiteur vient du hall.
        $precedentId = $precedent !== null && $parcours->aVisite((int) $precedent->getId()) ? $precedent->getId() : null;

        $compte = !$parcours->aVisite((int) $univers->getId());
        $visite = $parcours->entrerDans((int) $univers->getId(), $precedentId);
        $parcours->rafraichir();

        return $this->avecJeton($this->json([
            'compte'         => $compte,
            'message'        => $compte ? 'Univers ajouté au parcours.' : 'Univers déjà visité : le retour est permis mais ne compte pas.',
            'visite'         => ['slug' => $univers->getSlug(), 'ordre' => $visite->getOrdre(), 'depuis' => $visite->universPrecedent()?->getSlug()],
            'univers_entree' => $parcours->universEntree()?->getSlug(),
            'visites'        => array_map(fn ($v) => $v->univers()?->getSlug(), $parcours->visites()),
        ], $compte ? 201 : 200), $parcours);
    }

    /**
     * GET /api/parcours/{id}/suivant[?depuis=slug] : 1 univers en mode guidé (RG06), 2 en exploration (RG07),
     * classés par le score RG05. Liste vide : tout est visité, l'objet-portail ramène au hall.
     * Sans ?depuis, on part du dernier univers ajouté au parcours.
     */
    public function suivant(array $parametres): Response
    {
        $parcours = $this->parcoursOuvert($parametres);
        $slug = $this->requete->getQuery('depuis');
        if (is_string($slug) && $slug !== '') {
            $depuis = $this->ouErreur404(Univers::trouverParSlug($slug), "Univers inconnu : $slug.");
        } else {
            $depuis = $parcours->derniereVisite()?->univers();
            if ($depuis === null) {
                throw new HttpException(422, 'Le parcours n’est encore entré dans aucun univers : l’objet-portail se trouve dans un univers.');
            }
        }
        $parcours->toucher();
        return $this->avecJeton($this->json((new MoteurAiguillage())->proposerUnivers($parcours, $depuis)), $parcours)
            ->avecEntete('X-Mode', (string) $parcours->getMode());
    }

    /**
     * POST /api/parcours/{id}/objets : { "code": "gaufre" } (ou { "objet": "gaufre" }, ou l'identifiant de la base).
     * L'objet doit être caché dans un univers visité pendant ce parcours, ou dans le lac du hall.
     * 201 s'il est nouveau, 200 s'il était déjà ramassé (l'inventaire ne compte chaque objet qu'une fois).
     */
    public function ramasserObjet(array $parametres): Response
    {
        $parcours = $this->parcoursOuvert($parametres);
        $corps = $this->corps();
        $code = $corps['code'] ?? $corps['objet'] ?? null;
        if (!is_string($code) && !is_int($code)) {
            throw new HttpException(422, 'Champs manquants : code.', ['champs' => ['code']]);
        }
        $objet = is_int($code) || ctype_digit($code) ? Objet::trouver((int) $code) : Objet::trouverParCode($code);
        $objet = $this->ouErreur404($objet, "Objet inconnu : $code.");
        if (!$objet->estActif()) {
            throw new HttpException(422, 'Cet objet a été retiré du jeu.', ['champ' => 'code']);
        }
        $cachette = $objet->cache();
        if ($cachette !== null && !$parcours->aVisite((int) $cachette->getId())) {
            throw new HttpException(422, 'Cet objet est caché dans ' . $cachette->getNom() . ' : entre d’abord dans cet univers.', ['champ' => 'code']);
        }
        $nouveau = !ParcoursObjet::existe((int) $parcours->getId(), (int) $objet->getId());
        if ($nouveau) {
            (new ParcoursObjet())->setParcoursId((int) $parcours->getId())->setObjetId((int) $objet->getId())->enregistrer();
        }
        $parcours->toucher();
        $codes = array_map(fn (ParcoursObjet $po) => $po->objet()?->getCode(), $parcours->objets());
        return $this->avecJeton($this->json([
            'objet'   => $objet->getCode(),
            'nom'     => $objet->getNom(),
            'nouveau' => $nouveau,
            'objets'  => $codes,
            'trouves' => count($codes),
            'total'   => Objet::compter(['actif' => true]),
        ], $nouveau ? 201 : 200), $parcours);
    }

    /** POST /api/parcours/{id}/fin : { "stats": { … }, "progression": 42 } (facultatifs). Renvoie la carte de fin. */
    public function terminer(array $parametres): Response
    {
        $parcours = $this->parcoursAutorise((int) $parametres['id']);
        if (!$parcours->estClos()) {
            $profils = new ProfilMultivers();
            $corps = $this->corps();
            $stats = $profils->nettoyerStats(is_array($corps['stats'] ?? null) ? $corps['stats'] : []);
            $stats['visites'] = max($stats['visites'], count($parcours->visites()));
            $progression = $corps['progression'] ?? null;
            if ($progression !== null && (!is_numeric($progression) || (int) $progression != $progression)) {
                throw new DonneeInvalide('progression', 'Le champ « progression » doit être un entier de 0 à 100.');
            }
            $parcours->terminer($profils->calculer($stats)['id'], $stats, $progression === null ? null : (int) $progression);
        }
        // Parcours fini : le cookie n'a plus de raison d'être, on le supprime.
        return $this->json((new ProfilMultivers())->genererDonneesAffiche($parcours))
            ->avecCookie($this->nomCookie(), '', 0, $this->requete->getBase(), $this->requete->estHttps());
    }

    /* ------------------------------------------------------------------ outils */

    /** Le parcours de l'adresse, s'il appartient au visiteur et s'il est encore en cours. */
    private function parcoursOuvert(array $parametres): Parcours
    {
        return $this->exigerOuvert($this->parcoursAutorise((int) $parametres['id']));
    }

    /** Garde seulement les préférences connues, avec le bon type (rien de personnel, RG17). */
    private function preferences(mixed $preferences): array
    {
        if (!is_array($preferences)) {
            throw new DonneeInvalide('preferences', 'Le champ « preferences » doit être un objet JSON.');
        }
        $propres = [];
        foreach (self::PREFERENCES as $cle => $type) {
            if (!array_key_exists($cle, $preferences)) {
                continue;
            }
            $valeur = $preferences[$cle];
            if ($type === 'bool' && is_bool($valeur)) {
                $propres[$cle] = $valeur;
            } elseif ($type === 'string' && is_string($valeur) && mb_strlen($valeur) <= 40) {
                $propres[$cle] = $valeur;
            }
        }
        return $propres;
    }
}
