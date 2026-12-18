<?php
/*
 * Tests des routes des univers, anecdotes, réactions, avis et objets (F6, F7, F12, RG09 à RG13).
 * À lancer en ligne de commande après l'import de sql/multivers-escape.sql :  php tests/test-api-univers.php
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
use App\Models\Avis;
use App\Models\Parcours;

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
function api(string $methode, string $chemin, ?array $corps = null, ?string $jeton = null): Response
{
    global $router;
    $m = parse_url($chemin);
    parse_str($m['query'] ?? '', $query);
    return $router->traiter(new Request($methode, $m['path'], $query, $corps === null ? [] : ['Content-Type' => 'application/json'],
        $corps === null ? '' : json_encode($corps), $jeton === null ? [] : [COOKIE => $jeton]));
}
function corps(Response $r): mixed
{
    return json_decode((string) $r->versJson(), true);
}
/** Tableau comparable : clés triées dans les objets, ordre gardé dans les listes. */
function normaliser(mixed $v): mixed
{
    if (!is_array($v)) {
        return $v;
    }
    $v = array_map('normaliser', $v);
    if (!array_is_list($v)) {
        ksort($v);
    }
    return $v;
}
/** Le filtre du jeu (filtrerAnecdotes dans js/<univers>/main.js), recopié tel quel. */
function filtreDuJeu(array $liste, string $densite, ?string $entree): array
{
    $ok = array_values(array_filter($liste, fn ($a) => $a['actif'] && (!$a['univers_entree'] || $a['univers_entree'] === $entree) && ($densite === 'riche' || $a['densite'] === 'essentiel')));
    $rang = array_flip(array_column($ok, 'id'));
    usort($ok, fn ($a, $b) => [$a['priorite'], $rang[$a['id']]] <=> [$b['priorite'], $rang[$b['id']]]);
    return array_slice($ok, 0, $densite === 'riche' ? 5 : 3);
}

$db = Database::getInstance();
$db->getConnexion()->beginTransaction();
try {
    echo "Anecdotes d’un univers : mêmes anecdotes que le jeu (RG09, RG10)\n";
    $slugs = ['minecraft', 'mario', 'rick-morty', 'backrooms', 'stranger-things', 'totally-spies'];
    $cas = 0;
    $differences = [];
    foreach ($slugs as $slug) {
        $data = json_decode(file_get_contents(RACINE . "/data/$slug.json"), true);
        foreach (['essentiel', 'riche'] as $densite) {
            foreach ([null, ...$slugs] as $entree) {
                $attendu = filtreDuJeu($data['anecdotes'], $densite, $entree);
                $recu = corps(api('GET', "/univers/$slug/anecdotes?densite=$densite" . ($entree ? "&entree=$entree" : '')))['anecdotes'];
                $recu = array_map(function ($a) { unset($a['id_base']); return $a; }, $recu);
                $cas++;
                if (normaliser($recu) !== normaliser($attendu)) {
                    $differences[] = "$slug/$densite/" . ($entree ?? 'commune') . ' : ' . implode(',', array_column($recu, 'id')) . ' ≠ ' . implode(',', array_column($attendu, 'id'));
                }
            }
        }
    }
    verifier("$cas cas (6 univers × 2 densités × 7 univers d’entrée) : contenu identique au champ près", $differences === [], implode(' | ', array_slice($differences, 0, 3)));
    $r = corps(api('GET', '/univers/minecraft/anecdotes?densite=essentiel&entree=mario'));
    verifier('peu d’anecdotes : 3, dont celle réservée aux visiteurs entrés par Mario', count($r['anecdotes']) === 3 && in_array('mario', array_column($r['anecdotes'], 'univers_entree'), true));
    verifier('beaucoup d’anecdotes : 5 avec l’entrée Mario (4 communes + 1 réservée), 4 sans entrée', count(corps(api('GET', '/univers/minecraft/anecdotes?densite=riche&entree=mario'))['anecdotes']) === 5 && count(corps(api('GET', '/univers/minecraft/anecdotes?densite=riche'))['anecdotes']) === 4);
    verifier('densité inconnue → 422', api('GET', '/univers/minecraft/anecdotes?densite=tout')->getStatut() === 422);
    verifier('univers inconnu → 404', api('GET', '/univers/zelda/anecdotes')->getStatut() === 404);

    echo "\nScène complète (points et lunes au format du jeu)\n";
    $data = json_decode(file_get_contents(RACINE . '/data/mario.json'), true);
    $scene = corps(api('GET', '/univers/mario/scene'));
    $pointsJeu = array_map(fn ($p) => [$p['id'], $p['type'], $p['libelle'], $p['texte_alt'], (float) $p['x'], (float) $p['z']], $data['points']);
    $pointsApi = array_map(fn ($p) => [$p['id'], $p['type'], $p['libelle'], $p['texte_alt'], $p['x'], $p['z']], $scene['points']);
    verifier('points : mêmes codes, textes et positions que data/mario.json', $pointsApi === $pointsJeu);
    $lunesJeu = array_map(fn ($l) => normaliser(['id' => $l['id'], 'nom' => $l['nom'], 'indice' => $l['indice'], 'condition' => $l['condition'], 'x' => (float) $l['x'], 'y' => (float) $l['y'], 'z' => (float) $l['z'], 'fait' => $l['fait']]), $data['lunes']);
    verifier('les 14 lunes de Mario, identiques au jeu', count($scene['lunes']) === 14 && array_map('normaliser', $scene['lunes']) === $lunesJeu);
    verifier('Minecraft : deux scènes (monde en blocs et Nether), 10 points', count(($m = corps(api('GET', '/univers/minecraft/scene')))['scenes']) === 2 && count($m['points']) === 10 && $m['lunes'] === []);
    verifier('GET /api/univers : 6 portails dans l’ordre', array_column(corps(api('GET', '/univers')), 'slug') === $slugs);

    echo "\nAvec un parcours : filtre de son entrée et de sa densité\n";
    $r = api('POST', '/parcours', ['mode' => 'guide', 'densite' => 'riche']);
    $jeton = $r->getCookies()[COOKIE]['valeur'];
    $id = corps($r)['parcours']['id'];
    api('POST', "/parcours/$id/univers", ['slug' => 'mario'], $jeton);
    api('POST', "/parcours/$id/univers", ['slug' => 'minecraft', 'depuis' => 'mario'], $jeton);
    $scene = corps(api('GET', "/univers/minecraft/scene?parcours=$id", null, $jeton));
    verifier('?parcours=id : densité riche et entrée Mario du parcours', $scene['densite'] === 'riche' && $scene['univers_entree'] === 'mario' && count($scene['anecdotes']) === 5);
    verifier('?parcours d’un autre visiteur → 403', api('GET', "/univers/minecraft/scene?parcours=$id", null, str_repeat('b', 64))->getStatut() === 403);
    verifier('le cookie seul suffit (sans ?parcours)', corps(api('GET', '/univers/minecraft/anecdotes', null, $jeton))['univers_entree'] === 'mario');

    echo "\nRéactions nul / bien / incroyable (F6)\n";
    verifier('sans cookie → 401', api('POST', '/anecdotes/mc-ghast/reaction', ['reaction' => 'bien'])->getStatut() === 401);
    $r = api('POST', '/anecdotes/mc-ghast/reaction', ['reaction' => 'incroyable'], $jeton);
    verifier('première réaction (par code du jeu) → 201', $r->getStatut() === 201 && corps($r)['reaction'] === 'incroyable' && corps($r)['totaux']['incroyable'] === 1);
    $r = api('POST', '/anecdotes/mc-ghast/reaction', ['reaction' => 'bien'], $jeton);
    verifier('nouveau clic : la réaction est remplacée → 200', $r->getStatut() === 200 && corps($r)['reaction'] === 'bien' && corps($r)['totaux'] === ['nul' => 0, 'bien' => 1, 'incroyable' => 0]);
    $idBase = (int) $db->lireValeur("SELECT id FROM anecdote WHERE code = 'mc-diamant'");
    verifier('par identifiant de la base, lecture sans réaction (null) → 201', ($r = api('POST', "/anecdotes/$idBase/reaction", ['reaction' => null], $jeton))->getStatut() === 201 && corps($r)['reaction'] === null && corps($r)['decouvertes'] === 2);
    verifier('réaction inconnue → 422', ($r = api('POST', '/anecdotes/mc-ghast/reaction', ['reaction' => 'super'], $jeton))->getStatut() === 422 && corps($r)['erreur']['champ'] === 'reaction');
    verifier('champ reaction absent → 422', api('POST', '/anecdotes/mc-ghast/reaction', [], $jeton)->getStatut() === 422);
    verifier('anecdote inconnue → 404', api('POST', '/anecdotes/xx-rien/reaction', ['reaction' => 'bien'], $jeton)->getStatut() === 404);
    $reserveeAutre = (string) $db->lireValeur("SELECT a.code FROM anecdote a JOIN univers u ON u.id = a.univers_entree_id WHERE u.slug = 'backrooms' LIMIT 1");
    verifier('anecdote réservée à une autre entrée (RG09) → 422', api('POST', "/anecdotes/$reserveeAutre/reaction", ['reaction' => 'bien'], $jeton)->getStatut() === 422);
    $communeBackrooms = (string) $db->lireValeur("SELECT a.code FROM anecdote a JOIN point_interactif p ON p.id = a.point_id JOIN scene s ON s.id = p.scene_id JOIN univers u ON u.id = s.univers_id WHERE u.slug = 'backrooms' AND a.univers_entree_id IS NULL LIMIT 1");
    verifier("anecdote d’un univers pas encore visité ($communeBackrooms) → 422", api('POST', "/anecdotes/$communeBackrooms/reaction", ['reaction' => 'bien'], $jeton)->getStatut() === 422);

    echo "\nNotes et avis (F7, RG11 à RG13)\n";
    verifier('avis sans cookie → 401', api('POST', '/univers/minecraft/avis', ['note' => 5])->getStatut() === 401);
    $r = api('POST', '/univers/minecraft/avis', ['note' => 4, 'texte' => '  Le Nether fait peur !  ', 'pseudo' => 'Léa'], $jeton);
    verifier('201, enregistré « en attente » (RG11), message du jeu', $r->getStatut() === 201 && corps($r)['statut'] === 'en_attente' && corps($r)['message'] === 'Avis envoyé, visible après validation.' && corps($r)['avis']['texte'] === 'Le Nether fait peur !');
    verifier('deuxième avis sur le même univers → 409 (RG13)', api('POST', '/univers/minecraft/avis', ['note' => 5], $jeton)->getStatut() === 409);
    verifier('univers pas visité → 422 (RG13)', api('POST', '/univers/backrooms/avis', ['note' => 5], $jeton)->getStatut() === 422);
    verifier('note 0 ou 6 → 422 sur le champ note', corps(api('POST', '/univers/mario/avis', ['note' => 6], $jeton))['erreur']['champ'] === 'note');
    verifier('texte de 501 caractères → 422 (RG12)', corps(api('POST', '/univers/mario/avis', ['note' => 3, 'texte' => str_repeat('é', 501)], $jeton))['erreur']['champ'] === 'texte');
    verifier('note seule, sans texte ni pseudo → 201', ($r = api('POST', '/univers/mario/avis', ['note' => 3], $jeton))->getStatut() === 201 && corps($r)['avis']['pseudo'] === null);
    verifier('GET avis : l’avis en attente n’est pas affiché (RG11)', corps(api('GET', '/univers/minecraft/avis')) === []);
    $avis = Avis::trouverPar(['parcours_id' => $id, 'univers_id' => (int) $db->lireValeur("SELECT id FROM univers WHERE slug = 'minecraft'")]);
    $avis->setStatut('valide')->enregistrer();
    $liste = corps(api('GET', '/univers/minecraft/avis'));
    verifier('après validation : visible, au format du jeu (pseudo, note, texte)', count($liste) === 1 && $liste[0]['pseudo'] === 'Léa' && $liste[0]['note'] === 4 && $liste[0]['texte'] === 'Le Nether fait peur !');

    echo "\nObjets à collectionner (POST /api/parcours/{id}/objets)\n";
    $r = api('POST', "/parcours/$id/objets", ['code' => 'gaufre'], $jeton);
    verifier('gaufre cachée chez Mario (visité) → 201', $r->getStatut() === 201 && corps($r)['nouveau'] === true && corps($r)['trouves'] === 1 && corps($r)['total'] === 6);
    verifier('la même une deuxième fois → 200, comptée une seule fois', ($r = api('POST', "/parcours/$id/objets", ['objet' => 'gaufre'], $jeton))->getStatut() === 200 && corps($r)['trouves'] === 1);
    verifier('poisson pêché dans le hall → 201', api('POST', "/parcours/$id/objets", ['code' => 'poisson-cubique'], $jeton)->getStatut() === 201);
    verifier('objet caché dans un univers pas visité → 422', ($r = api('POST', "/parcours/$id/objets", ['code' => 'poudrier'], $jeton))->getStatut() === 422 && str_contains(corps($r)['erreur']['message'], 'Backrooms'));
    verifier('objet inconnu → 404 ; code absent → 422', api('POST', "/parcours/$id/objets", ['code' => 'epee'], $jeton)->getStatut() === 404 && api('POST', "/parcours/$id/objets", [], $jeton)->getStatut() === 422);
    verifier('sans cookie → 401', api('POST', "/parcours/$id/objets", ['code' => 'gaufre'])->getStatut() === 401);
    verifier('les objets apparaissent dans la reprise du parcours', corps(api('GET', "/parcours/$id", null, $jeton))['objets'] === ['poisson-cubique', 'gaufre']);

    echo "\nStatistiques d’entrée et parcours clos\n";
    $stats = corps(api('GET', '/stats/entrees'));
    verifier('GET /api/stats/entrees : total, parUnivers et détail par univers', $stats['total'] === 1 && $stats['parUnivers']['mario'] === 1 && $stats['univers'][1] === ['slug' => 'mario', 'nom' => 'Mario', 'couleur' => '#E52521', 'visiteurs' => 1, 'pourcentage' => 100]);
    api('POST', "/parcours/$id/fin", [], $jeton);
    verifier('après la fin : réaction, avis et objet → 409', api('POST', '/anecdotes/mc-ghast/reaction', ['reaction' => 'nul'], $jeton)->getStatut() === 409
        && api('POST', '/univers/mario/avis', ['note' => 2], $jeton)->getStatut() === 409 && api('POST', "/parcours/$id/objets", ['code' => 'gaufre'], $jeton)->getStatut() === 409);
} finally {
    $db->getConnexion()->rollBack();
}
verifier('annulation : la base est revenue à l’état de départ', Parcours::compter() === 0 && Avis::compter() === 0);

echo "\n$reussis tests réussis, $echecs échecs\n";
exit($echecs === 0 ? 0 : 1);
