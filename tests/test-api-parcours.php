<?php
/*
 * Tests des routes du parcours (RG01 à RG08) en appelant le routeur directement, comme le ferait le jeu.
 * À lancer en ligne de commande après l'import de sql/multivers-escape.sql :  php tests/test-api-parcours.php
 * Tout se passe dans une transaction annulée à la fin : la base n'est pas modifiée.
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('Tests à lancer en ligne de commande.');
}

require dirname(__DIR__) . '/app/bootstrap.php';

use App\Core\Database;
use App\Core\Request;
use App\Core\Response;
use App\Core\Router;
use App\Models\Parcours;
use App\Models\Univers;

$reussis = 0;
$echecs = 0;
function verifier(string $nom, bool $condition, string $detail = ''): void
{
    global $reussis, $echecs;
    $condition ? $reussis++ : $echecs++;
    echo ($condition ? '  ok    ' : '  ÉCHEC ') . $nom . ($condition || $detail === '' ? '' : " ($detail)") . "\n";
}

$router = new Router();
(require APP . '/routes/api.php')($router);
const COOKIE = 'multivers_parcours';

/** Appelle l'API comme le navigateur : méthode, chemin, corps JSON, jeton du cookie. */
function api(string $methode, string $chemin, ?array $corps = null, ?string $jeton = null, string $base = '/api', bool $https = false): Response
{
    global $router;
    $morceaux = parse_url($chemin);
    parse_str($morceaux['query'] ?? '', $query);
    return $router->traiter(new Request($methode, $morceaux['path'], $query, $corps === null ? [] : ['Content-Type' => 'application/json'],
        $corps === null ? '' : json_encode($corps), $jeton === null ? [] : [COOKIE => $jeton], '127.0.0.1', $base, $https));
}
function corps(Response $r): mixed
{
    return json_decode((string) $r->versJson(), true);
}
function jeton(Response $r): ?string
{
    return $r->getCookies()[COOKIE]['valeur'] ?? null;
}
$slugs = fn (Response $r) => array_column(corps($r), 'slug');

$db = Database::getInstance();
$db->getConnexion()->beginTransaction();
try {
    echo "Création du parcours au clic sur « Jouer » (RG01)\n";
    verifier('sans mode ni densité → 422 avec les champs manquants', ($r = api('POST', '/parcours', []))->getStatut() === 422 && corps($r)['erreur']['champs'] === ['mode', 'densite']);
    verifier('mode inconnu → 422 sur le champ mode', ($r = api('POST', '/parcours', ['mode' => 'destin', 'densite' => 'riche']))->getStatut() === 422 && corps($r)['erreur']['champ'] === 'mode');
    $r = api('POST', '/parcours', ['mode' => 'guide', 'densite' => 'essentiel', 'preferences' => ['contraste' => true, 'skin' => 'robot', 'sons' => 'oui', 'email' => 'a@b.fr']]);
    $p = corps($r)['parcours'];
    $jetonA = jeton($r);
    $cookie = $r->getCookies()[COOKIE];
    verifier('201 Created, parcours en cours, progression 0', $r->getStatut() === 201 && $p['statut'] === 'en_cours' && $p['mode'] === 'guide' && $p['progression'] === 0);
    verifier('jeton de 64 caractères dans le cookie, jamais dans le JSON', preg_match('/^[0-9a-f]{64}$/', (string) $jetonA) === 1 && !str_contains((string) $r->versJson(), (string) $jetonA));
    verifier('cookie de 30 min limité au dossier de l’API', $cookie['duree'] === 1800 && $cookie['chemin'] === '/api');
    verifier('en-tête Location vers le parcours', $r->getEntetes()['Location'] === '/api/parcours/' . $p['id']);
    verifier('préférences filtrées (clés et types connus seulement)', $p['preferences'] == ['skin' => 'robot', 'contraste' => true], json_encode($p['preferences']));
    $idA = $p['id'];
    $c = api('POST', '/parcours', ['mode' => 'guide', 'densite' => 'riche'], null, '/~login/sae301/api', true)->getCookies()[COOKIE];
    verifier('site en sous-dossier et HTTPS : chemin du cookie et option Secure', $c['chemin'] === '/~login/sae301/api' && $c['securise'] === true);

    echo "\nAccès au parcours avec le jeton\n";
    verifier('sans cookie → 401', api('GET', "/parcours/$idA")->getStatut() === 401);
    verifier('cookie d’un autre parcours → 403', api('GET', "/parcours/$idA", null, str_repeat('a', 64))->getStatut() === 403);
    verifier('parcours inconnu → 404', api('GET', '/parcours/999999', null, $jetonA)->getStatut() === 404);
    $r = api('GET', "/parcours/$idA", null, $jetonA);
    verifier('reprise (F9) → 200, cookie prolongé', $r->getStatut() === 200 && corps($r)['parcours']['id'] === $idA && jeton($r) === $jetonA);
    verifier('suivant avant d’entrer dans un univers → 422', api('GET', "/parcours/$idA/suivant", null, $jetonA)->getStatut() === 422);

    echo "\nEntrée dans les univers (RG02, retour depuis l’île)\n";
    $r = api('POST', "/parcours/$idA/univers", ['slug' => 'mario'], $jetonA);
    verifier('premier univers → 201, devient l’univers d’entrée (RG02)', $r->getStatut() === 201 && corps($r)['compte'] === true && corps($r)['univers_entree'] === 'mario');
    verifier('univers inconnu → 404', api('POST', "/parcours/$idA/univers", ['slug' => 'zelda'], $jetonA)->getStatut() === 404);
    verifier('slug qui n’est pas un texte → 422', api('POST', "/parcours/$idA/univers", ['slug' => ['mario']], $jetonA)->getStatut() === 422);
    $r = api('GET', "/parcours/$idA/suivant", null, $jetonA);
    verifier('mode guidé : 1 univers (RG06), au départ seul le poids admin compte', $r->getStatut() === 200 && $slugs($r) === ['minecraft'] && corps($r)[0]['calcul'] === 'poids_admin' && corps($r)[0]['score'] === 0.9);
    verifier('réponse au format attendu par le jeu (slug, nom, couleur, score) avec l’objet-portail', array_keys(corps($r)[0]) === ['slug', 'nom', 'couleur', 'objet', 'score', 'calcul', 'detail']);
    $r = api('POST', "/parcours/$idA/univers", ['slug' => 'minecraft', 'depuis' => 'mario'], $jetonA);
    verifier('deuxième univers par l’objet-portail → rang 2, venu de Mario', $r->getStatut() === 201 && corps($r)['visite'] === ['slug' => 'minecraft', 'ordre' => 2, 'depuis' => 'mario']);
    $r = api('POST', "/parcours/$idA/univers", ['slug' => 'mario', 'depuis' => 'minecraft'], $jetonA);
    verifier('retour dans Mario depuis l’île → 200, ne compte pas, ordre inchangé', $r->getStatut() === 200 && corps($r)['compte'] === false && corps($r)['visites'] === ['mario', 'minecraft']);
    verifier('suivant depuis Minecraft : les Backrooms (poids 0,9), univers visités exclus (RG04)', $slugs(api('GET', "/parcours/$idA/suivant?depuis=minecraft", null, $jetonA)) === ['backrooms']);

    echo "\nMode exploration et préférences\n";
    $r = api('PATCH', "/parcours/$idA", ['mode' => 'exploration', 'progression' => 30, 'preferences' => ['ambiance' => 'nuit']], $jetonA);
    verifier('PATCH : mode, progression et préférences fusionnées', $r->getStatut() === 200 && corps($r)['parcours']['mode'] === 'exploration' && corps($r)['parcours']['progression'] === 30 && corps($r)['parcours']['preferences'] == ['skin' => 'robot', 'contraste' => true, 'ambiance' => 'nuit']);
    verifier('progression 150 → 422', api('PATCH', "/parcours/$idA", ['progression' => 150], $jetonA)->getStatut() === 422);
    $r = api('GET', "/parcours/$idA/suivant?depuis=minecraft", null, $jetonA);
    verifier('mode exploration : les 2 meilleurs au choix (RG07)', $slugs($r) === ['backrooms', 'stranger-things'] && $r->getEntetes()['X-Mode'] === 'exploration');

    echo "\nScore RG05 avec les statistiques des visiteurs\n";
    // 45 anciens parcours partis de Minecraft : 24 vers Rick & Morty (note 5), 21 vers les Backrooms (note 1).
    $minecraft = Univers::trouverParSlug('minecraft')->getId();
    foreach (['rick-morty' => [24, 5], 'backrooms' => [21, 1]] as $slug => [$nombre, $note]) {
        $cible = Univers::trouverParSlug($slug)->getId();
        for ($i = 0; $i < $nombre; $i++) {
            $db->executer("INSERT INTO parcours (session_token, mode, densite, univers_entree_id) VALUES (?, 'guide', 'essentiel', ?)", [Parcours::nouveauJeton(), $minecraft]);
            $id = $db->dernierId();
            $db->executer('INSERT INTO parcours_univers (parcours_id, univers_id, ordre, univers_precedent_id) VALUES (?, ?, 1, NULL), (?, ?, 2, ?)', [$id, $minecraft, $id, $cible, $minecraft]);
            $db->executer("INSERT INTO avis (parcours_id, univers_id, note, statut) VALUES (?, ?, ?, 'valide')", [$id, $cible, $note]);
        }
    }
    $r = corps(api('GET', "/parcours/$idA/suivant?depuis=minecraft", null, $jetonA));
    $detail = array_map(fn ($u) => $u['slug'] . ' ' . $u['score'] . ' (' . $u['calcul'] . ')', $r);
    verifier('plus de 20 passages : Rick & Morty (0,6783) passe devant les Stranger Things (0,6, poids seul)', array_column($r, 'slug') === ['rick-morty', 'stranger-things'] && $r[0]['score'] === 0.6783, implode(', ', $detail));
    $classement = (new App\Services\MoteurAiguillage())->classer(Parcours::trouver($idA), Univers::trouverParSlug('minecraft'));
    $backrooms = array_values(array_filter($classement, fn ($u) => $u['slug'] === 'backrooms'))[0];
    verifier('les Backrooms, mal notées (1/5), tombent à 0,4567 malgré un poids admin de 0,9', $backrooms['score'] === 0.4567 && $backrooms['detail'] === ['poids_admin' => 0.9, 'passages' => 21, 'taux_transition' => 0.4667, 'note_moyenne' => 1.0]);
    $db->executer("UPDATE univers SET actif = 0 WHERE slug = 'rick-morty'");
    verifier('univers inactif jamais proposé (RG08)', !in_array('rick-morty', $slugs(api('GET', "/parcours/$idA/suivant?depuis=minecraft", null, $jetonA)), true));
    $db->executer("UPDATE univers SET actif = 1 WHERE slug = 'rick-morty'");
    verifier('entrer dans un univers inactif → 422', (function () use ($db, $idA, $jetonA) {
        $db->executer("UPDATE univers SET actif = 0 WHERE slug = 'totally-spies'");
        $statut = api('POST', "/parcours/$idA/univers", ['slug' => 'totally-spies'], $jetonA)->getStatut();
        $db->executer("UPDATE univers SET actif = 1 WHERE slug = 'totally-spies'");
        return $statut === 422;
    })());
    foreach (['backrooms', 'stranger-things', 'rick-morty', 'totally-spies'] as $slug) {
        api('POST', "/parcours/$idA/univers", ['slug' => $slug], $jetonA);
    }
    $r = api('GET', "/parcours/$idA/suivant?depuis=totally-spies", null, $jetonA);
    verifier('les 6 univers visités → liste vide : l’objet-portail ramène au hall', $r->getStatut() === 200 && corps($r) === []);

    echo "\nFin du parcours par le bouton (RG03) et carte de fin\n";
    $r = api('POST', "/parcours/$idA/fin", ['progression' => 42, 'stats' => ['anecdotes' => 9, 'reactions' => ['incroyable' => 3], 'distance' => 1200, 'nom' => 'Léa']], $jetonA);
    $carte = corps($r);
    verifier('200 : statut terminé, date de fin, progression 42 %', $r->getStatut() === 200 && $carte['statut'] === 'termine' && $carte['date_fin'] !== null && $carte['progression'] === 42);
    verifier('profil calculé comme sur la carte du jeu (curieux)', $carte['profil']['id'] === 'curieux' && $carte['profil']['titre'] === 'Curieux·se insatiable');
    verifier('comparaison « x % sont entrés comme toi par Mario »', $carte['comparaison']['univers'] === 'mario' && $carte['comparaison']['visiteurs'] >= 1 && is_int($carte['comparaison']['pourcentage']));
    verifier('univers dans l’ordre de visite', array_column($carte['visites'], 'slug') === ['mario', 'minecraft', 'backrooms', 'stranger-things', 'rick-morty', 'totally-spies']);
    verifier('statistiques nettoyées (le champ « nom » n’est pas gardé, RG17)', !array_key_exists('nom', Parcours::trouver($idA)->getStats()) && Parcours::trouver($idA)->getStats()['anecdotes'] === 9);
    verifier('le cookie est supprimé', $r->getCookies()[COOKIE]['duree'] === 0);
    verifier('modifier un parcours terminé → 409', ($m = api('PATCH', "/parcours/$idA", ['progression' => 50], $jetonA))->getStatut() === 409 && corps($m)['erreur']['statut'] === 'termine');
    verifier('terminer deux fois → même carte (200)', corps(api('POST', "/parcours/$idA/fin", [], $jetonA))['date_fin'] === $carte['date_fin']);

    echo "\nExpiration après 30 min sans activité (RG03)\n";
    $jetonC = jeton(api('POST', '/parcours', ['mode' => 'guide', 'densite' => 'essentiel']));
    $idC = Parcours::trouverParJeton($jetonC)->getId();
    $r = api('POST', '/parcours', ['mode' => 'exploration', 'densite' => 'riche'], $jetonC);
    $jetonB = jeton($r);
    $idB = corps($r)['parcours']['id'];
    verifier('nouveau « Jouer » dans le même navigateur : l’ancien parcours est clos', Parcours::trouver($idC)->getStatut() === 'expire');
    api('POST', "/parcours/$idB/univers", ['slug' => 'backrooms'], $jetonB);
    $db->executer('UPDATE parcours SET date_debut = NOW() - INTERVAL 40 MINUTE, date_maj = NOW() - INTERVAL 31 MINUTE WHERE id = ?', [$idB]);
    $r = api('GET', "/parcours/$idB", null, $jetonB);
    verifier('après 31 min : statut « expire », date de fin = dernière activité', $r->getStatut() === 200 && corps($r)['parcours']['statut'] === 'expire' && corps($r)['parcours']['date_fin'] !== null && !isset($r->getCookies()[COOKIE]));
    verifier('entrer dans un univers d’un parcours expiré → 409', ($e = api('POST', "/parcours/$idB/univers", ['slug' => 'mario'], $jetonB))->getStatut() === 409 && corps($e)['erreur']['statut'] === 'expire');
    verifier('la carte de fin reste disponible (statut expire)', corps(api('POST', "/parcours/$idB/fin", [], $jetonB))['statut'] === 'expire');
    $jetonD = jeton(api('POST', '/parcours', ['mode' => 'guide', 'densite' => 'essentiel']));
    $db->executer('UPDATE parcours SET date_maj = NOW() - INTERVAL 45 MINUTE WHERE session_token = ?', [$jetonD]);
    verifier('expirerInactifs() clôt d’un coup les parcours abandonnés', Parcours::expirerInactifs() >= 1 && Parcours::trouverParJeton($jetonD)->getStatut() === 'expire');

    echo "\nStatistiques et format des requêtes\n";
    $r = corps(api('GET', '/stats/entrees'));
    verifier('GET /api/stats/entrees : total et part de chaque univers', $r['total'] >= 46 && count($r['parUnivers']) === 6 && $r['parUnivers']['minecraft'] >= 45);
    $brut = $router->traiter(new Request('POST', '/parcours', [], ['Content-Type' => 'text/plain'], '{"mode":"guide","densite":"riche"}'));
    verifier('corps qui n’est pas déclaré en JSON → 400 (protection CSRF)', $brut->getStatut() === 400);
} finally {
    $db->getConnexion()->rollBack();
}
verifier('annulation : la base est revenue à l’état de départ', Parcours::compter() === 0);

echo "\n$reussis tests réussis, $echecs échecs\n";
exit($echecs === 0 ? 0 : 1);
