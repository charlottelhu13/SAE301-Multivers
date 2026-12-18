<?php
/*
 * Tests du back-office (A1 à A7, RG15 à RG17) : connexion, jeton CSRF, tableau de bord, CRUD, modération.
 * À lancer en ligne de commande après l'import de sql/multivers-escape.sql :  php tests/test-admin.php
 * Tout se passe dans une transaction annulée à la fin : la base n'est pas modifiée.
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('Tests à lancer en ligne de commande.');
}

require dirname(__DIR__) . '/app/bootstrap.php';

use App\Core\Database;
use App\Core\Limiteur;
use App\Core\Request;
use App\Core\Response;
use App\Core\Router;
use App\Core\Session;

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
$ip = 'test-admin-' . bin2hex(random_bytes(4));
$csrf = null;
/** Appel de l'API comme le ferait le navigateur de l'admin : le jeton CSRF part sur chaque modification. */
function api(string $methode, string $chemin, ?array $corps = null, bool $avecCsrf = true, ?string $jeton = null): Response
{
    global $router, $ip, $csrf;
    $m = parse_url($chemin);
    parse_str($m['query'] ?? '', $query);
    $entetes = $corps === null ? [] : ['Content-Type' => 'application/json'];
    if ($avecCsrf && $csrf !== null && $methode !== 'GET') {
        $entetes['X-CSRF-Token'] = $csrf;
    }
    return $router->traiter(new Request($methode, $m['path'], $query, $entetes, $corps === null ? '' : json_encode($corps),
        $jeton === null ? [] : [COOKIE => $jeton], $ip));
}
function corps(Response $r): mixed
{
    return json_decode((string) $r->versJson(), true);
}
function statut(Response $r): int
{
    return $r->getStatut();
}

$db = Database::getInstance();
$db->getConnexion()->beginTransaction();
try {
    echo "Connexion (A1, RG15)\n";
    Session::deconnecter();
    verifier('GET /admin/moi sans session → 401', statut(api('GET', '/admin/moi')) === 401);
    verifier('GET /admin/stats sans session → 401', statut(api('GET', '/admin/stats')) === 401);
    verifier('POST /admin/univers sans session → 401', statut(api('POST', '/admin/univers', ['nom' => 'x'])) === 401);
    verifier('champs manquants → 422', statut(api('POST', '/admin/connexion', ['identifiant' => 'admin'])) === 422);
    $r = api('POST', '/admin/connexion', ['identifiant' => 'admin', 'mot_de_passe' => 'mauvais']);
    verifier('mauvais mot de passe → 401, message neutre', statut($r) === 401 && corps($r)['erreur']['message'] === 'Identifiant ou mot de passe incorrect.');
    verifier('identifiant inconnu → même message', corps(api('POST', '/admin/connexion', ['identifiant' => 'personne', 'mot_de_passe' => 'x']))['erreur']['message'] === 'Identifiant ou mot de passe incorrect.');
    $r = api('POST', '/admin/connexion', ['identifiant' => 'admin', 'mot_de_passe' => 'MultiversAdmin2026']);
    verifier('bon mot de passe → 200, admin et jeton CSRF', statut($r) === 200 && corps($r)['admin']['identifiant'] === 'admin' && strlen((string) corps($r)['csrf']) === 64, (string) $r->versJson());
    verifier('mot de passe jamais renvoyé', !str_contains((string) $r->versJson(), 'mot_de_passe'));
    verifier('dernière connexion notée', $db->lireValeur("SELECT derniere_connexion FROM admin WHERE identifiant = 'admin'") !== null);
    $csrf = corps($r)['csrf'];
    verifier('GET /admin/moi → 200, 1 h de session', statut($r = api('GET', '/admin/moi')) === 200 && corps($r)['expire_dans'] > 3500);
    verifier('modification sans jeton CSRF → 403', statut(api('POST', '/admin/univers', ['nom' => 'x'], false)) === 403);
    $vrai = $csrf;
    $csrf = str_repeat('0', 64);
    verifier('mauvais jeton CSRF → 403', statut(api('POST', '/admin/univers', ['nom' => 'x'])) === 403);
    $csrf = $vrai;
    $_SESSION['activite'] = time() - 3601;
    verifier('1 h sans activité → session fermée, 401', statut(api('GET', '/admin/moi')) === 401 && !isset($_SESSION['admin_id']));
    $csrf = corps(api('POST', '/admin/connexion', ['identifiant' => 'admin', 'mot_de_passe' => 'MultiversAdmin2026']))['csrf'];

    echo "\nTableau de bord (A7, RG17)\n";
    $r = api('POST', '/parcours', ['mode' => 'exploration', 'densite' => 'essentiel']);
    $jeton = $r->getCookies()[COOKIE]['valeur'];
    $idParcours = corps($r)['parcours']['id'];
    api('POST', "/parcours/$idParcours/univers", ['slug' => 'mario'], true, $jeton);
    api('POST', "/parcours/$idParcours/univers", ['slug' => 'minecraft', 'depuis' => 'mario'], true, $jeton);
    api('POST', '/anecdotes/mc-ghast/reaction', ['reaction' => 'incroyable'], true, $jeton);
    $r = api('POST', '/univers/minecraft/avis', ['note' => 2, 'texte' => 'Avis de test du back-office', 'pseudo' => 'Testeur'], true, $jeton);
    $idAvis = corps($r)['avis']['id'];
    $s = corps($r = api('GET', '/admin/stats'));
    verifier('GET /admin/stats → 200', statut($r) === 200);
    verifier('parcours : total, en cours, taux de fin, modes, densités, 14 jours', $s['parcours']['total'] >= 1 && $s['parcours']['en_cours'] >= 1
        && isset($s['parcours']['taux_fin'], $s['parcours']['modes']['exploration'], $s['parcours']['densites']['essentiel']) && count($s['parcours']['par_jour']) === 14);
    $parSlug = array_column($s['univers'], null, 'slug');
    verifier('6 univers, avec entrées et part en %', count($s['univers']) === 6 && $parSlug['mario']['entrees'] >= 1 && array_sum(array_column($s['univers'], 'part_entrees')) >= 98);
    verifier('visites, réactions et note de Minecraft', $parSlug['minecraft']['visites'] >= 1 && $parSlug['minecraft']['reactions']['incroyable'] >= 1 && $parSlug['minecraft']['notes'] >= 1);
    verifier('réactions totales et anecdotes préférées', $s['reactions']['incroyable'] >= 1 && in_array('mc-ghast', array_column($s['anecdotes_preferees'], 'code'), true));
    verifier('notes : moyenne générale et répartition 1 à 5', $s['notes']['total'] >= 1 && is_float($s['notes']['moyenne']) && count($s['notes']['repartition']) === 5 && $s['notes']['repartition']['2'] >= 1);
    verifier('avis par statut et flux mario → minecraft', $s['avis']['en_attente'] >= 1 && in_array(['source' => 'mario', 'cible' => 'minecraft'], array_map(fn ($f) => ['source' => $f['source'], 'cible' => $f['cible']], $s['flux']), true));
    verifier('aucune donnée personnelle (RG17)', !preg_match('/jeton|ip|email|pseudo/i', implode(',', array_keys($s))) && !str_contains((string) $r->versJson(), 'Testeur'));

    echo "\nCRUD des univers (A2, RG16)\n";
    verifier('liste : 6 univers avec scènes, anecdotes, visites, note', count($u = corps(api('GET', '/admin/univers'))) === 6 && isset($u[0]['scenes'], $u[0]['anecdotes']) && array_key_exists('note_moyenne', $u[0]));
    $nouveau = ['slug' => 'zelda-test', 'nom' => 'Zelda (test)', 'description' => 'Univers de test', 'categorie' => 'Jeu vidéo', 'couleur' => '#33AA55',
        'trait_profil' => 'Aventurier', 'ordre_portail' => 7, 'actif' => false];
    $r = api('POST', '/admin/univers', $nouveau);
    verifier('création → 201', statut($r) === 201 && corps($r)['slug'] === 'zelda-test' && corps($r)['actif'] === false, (string) $r->versJson());
    $idUnivers = corps($r)['id'];
    $r = api('POST', '/admin/univers', ['slug' => 'mario'] + $nouveau);
    verifier('slug déjà pris → 409, sur le champ slug', statut($r) === 409 && corps($r)['erreur']['champ'] === 'slug', (string) $r->versJson());
    verifier('couleur invalide → 422 sur le champ', corps(api('POST', '/admin/univers', ['slug' => 'autre', 'couleur' => 'vert'] + $nouveau))['erreur']['champ'] === 'couleur');
    verifier('champs manquants → 422', statut(api('POST', '/admin/univers', ['slug' => 'vide'])) === 422);
    $r = api('PATCH', "/admin/univers/$idUnivers", ['nom' => 'Zelda', 'actif' => true]);
    verifier('modification → 200', statut($r) === 200 && corps($r)['nom'] === 'Zelda' && corps($r)['actif'] === true);
    verifier('le jeu voit le nouvel univers actif', in_array('zelda-test', array_column(corps(api('GET', '/univers')), 'slug'), true));
    verifier('univers inconnu → 404', statut(api('PATCH', '/admin/univers/999999', ['nom' => 'x'])) === 404);

    echo "\nCRUD des scènes et des points (A3)\n";
    $r = api('POST', '/admin/scenes', ['univers_id' => $idUnivers, 'titre' => 'Plaine d’Hyrule', 'description' => 'Une grande plaine.']);
    verifier('création de scène → 201', statut($r) === 201 && corps($r)['univers'] === 'zelda-test', (string) $r->versJson());
    $idScene = corps($r)['id'];
    verifier('scène d’un univers inconnu → 422', statut(api('POST', '/admin/scenes', ['univers_id' => 999999, 'titre' => 'x', 'description' => 'x'])) === 422);
    verifier('liste filtrée ?univers=zelda-test', array_column(corps(api('GET', '/admin/scenes?univers=zelda-test')), 'id') === [$idScene]);
    verifier('liste ?univers=mario : 1 scène', count(corps(api('GET', '/admin/scenes?univers=mario'))) === 1);
    verifier('filtre sur un univers inconnu → 404', statut(api('GET', '/admin/scenes?univers=rien')) === 404);
    verifier('modification de scène → 200', corps(api('PATCH', "/admin/scenes/$idScene", ['titre' => 'Hyrule']))['titre'] === 'Hyrule');
    $r = api('POST', '/admin/points', ['scene_id' => $idScene, 'code' => 'triforce', 'type' => 'anecdote', 'libelle' => 'Triforce', 'texte_alt' => 'Un triangle doré', 'pos_x' => 3.5, 'pos_y' => -2]);
    verifier('création de point → 201', statut($r) === 201, (string) $r->versJson());
    $idPoint = corps($r)['id'];
    verifier('type de point inconnu → 422', corps(api('POST', '/admin/points', ['scene_id' => $idScene, 'code' => 'x', 'type' => 'porte', 'libelle' => 'x', 'texte_alt' => 'x', 'pos_x' => 0, 'pos_y' => 0]))['erreur']['champ'] === 'type');
    verifier('points ?scene=id', array_column(corps(api('GET', "/admin/points?scene=$idScene")), 'code') === ['triforce']);

    echo "\nCRUD des anecdotes (A4, RG09, RG10)\n";
    $r = api('POST', '/admin/anecdotes', ['point_id' => $idPoint, 'code' => 'zt-triforce', 'type' => 'quiz', 'titre' => 'La Triforce', 'contenu' => 'Trois triangles.',
        'donnees_interaction' => ['question' => 'Combien de triangles ?', 'reponses' => ['2', '3'], 'bonne' => 1], 'densite' => 'essentiel', 'priorite' => 1, 'actif' => true]);
    verifier('création → 201, JSON gardé', statut($r) === 201 && corps($r)['donnees_interaction']['bonne'] === 1, (string) $r->versJson());
    $idAnecdote = corps($r)['id'];
    verifier('code déjà pris → 409', statut(api('POST', '/admin/anecdotes', ['point_id' => $idPoint, 'code' => 'mc-ghast', 'type' => 'texte', 'titre' => 'x', 'contenu' => 'x', 'densite' => 'riche', 'priorite' => 1])) === 409);
    verifier('densité inconnue → 422', corps(api('POST', '/admin/anecdotes', ['point_id' => $idPoint, 'code' => 'zt-x', 'type' => 'texte', 'titre' => 'x', 'contenu' => 'x', 'densite' => 'moyen', 'priorite' => 1]))['erreur']['champ'] === 'densite');
    $liste = corps(api('GET', '/admin/anecdotes?univers=minecraft'));
    $ghast = array_column($liste, null, 'code')['mc-ghast'] ?? null;
    verifier('liste Minecraft avec point et réactions', $ghast !== null && $ghast['reactions']['incroyable'] >= 1 && $ghast['point'] !== null);
    verifier('le jeu lit l’anecdote ajoutée', in_array('zt-triforce', array_column(corps(api('GET', '/univers/zelda-test/anecdotes'))['anecdotes'], 'id'), true));
    api('PATCH', "/admin/anecdotes/$idAnecdote", ['actif' => false, 'univers_entree_id' => $idUnivers]);
    verifier('désactivée : le jeu ne la montre plus', corps(api('GET', '/univers/zelda-test/anecdotes'))['anecdotes'] === []);

    echo "\nLiens entre univers (A5, RG16)\n";
    $r = api('POST', '/admin/liens', ['source' => 'mario', 'cible' => 'zelda-test', 'objet_nom' => 'Ocarina', 'poids_admin' => 0.4]);
    verifier('création → 201, actif par défaut', statut($r) === 201 && corps($r)['actif'] === true && corps($r)['source'] === 'mario', (string) $r->versJson());
    verifier('déjà existant → 409', statut(api('POST', '/admin/liens', ['source' => 'mario', 'cible' => 'zelda-test', 'objet_nom' => 'x', 'poids_admin' => 0.1])) === 409);
    verifier('source = cible → 422', statut(api('POST', '/admin/liens', ['source' => 'mario', 'cible' => 'mario', 'objet_nom' => 'x', 'poids_admin' => 0.1])) === 422);
    verifier('poids hors de 0 à 1 → 422', corps(api('POST', '/admin/liens', ['source' => 'zelda-test', 'cible' => 'mario', 'objet_nom' => 'x', 'poids_admin' => 3]))['erreur']['champ'] === 'poids_admin');
    $liens = corps(api('GET', '/admin/liens'));
    verifier('liste avec les passages réels', ($l = array_values(array_filter($liens, fn ($l) => $l['source'] === 'mario' && $l['cible'] === 'minecraft'))[0] ?? null) !== null && $l['passages'] >= 1);
    verifier('suppression d’un univers visé par un lien actif → 409 (RG16)', statut(api('DELETE', "/admin/univers/$idUnivers")) === 409);
    verifier('modification du lien → 200', corps(api('PATCH', '/admin/liens/mario/zelda-test', ['actif' => false, 'poids_admin' => 0.9]))['poids_admin'] === 0.9);
    api('POST', '/admin/liens', ['source' => 'zelda-test', 'cible' => 'backrooms', 'objet_nom' => 'Masque', 'poids_admin' => 0.5]);
    verifier('lien inconnu → 404', statut(api('PATCH', '/admin/liens/mario/backrooms-x', ['actif' => true])) === 404);

    echo "\nSuppressions\n";
    verifier('univers dont les liens vers lui sont inactifs → 204', statut(api('DELETE', "/admin/univers/$idUnivers")) === 204);
    verifier('ses liens, scènes, points et anecdotes sont partis', (int) $db->lireValeur('SELECT COUNT(*) FROM lien_univers WHERE univers_source_id = ? OR univers_cible_id = ?', [$idUnivers, $idUnivers]) === 0
        && (int) $db->lireValeur('SELECT COUNT(*) FROM anecdote WHERE id = ?', [$idAnecdote]) === 0 && (int) $db->lireValeur('SELECT COUNT(*) FROM scene WHERE id = ?', [$idScene]) === 0);
    verifier('suppression d’une scène du jeu (avec ses points) → 204', statut(api('DELETE', '/admin/scenes/' . $db->lireValeur("SELECT s.id FROM scene s JOIN univers u ON u.id = s.univers_id WHERE u.slug = 'backrooms' LIMIT 1"))) === 204);
    verifier('suppression d’un lien → 204', statut(api('DELETE', '/admin/liens/mario/minecraft')) === 204 && !in_array('minecraft', array_column(array_filter(corps(api('GET', '/admin/liens')), fn ($l) => $l['source'] === 'mario'), 'cible'), true));

    echo "\nModération des avis (A6, RG11)\n";
    $r = api('GET', '/admin/avis');
    verifier('par défaut : avis en attente, avec compteurs', statut($r) === 200 && in_array($idAvis, array_column(corps($r)['avis'], 'id'), true) && corps($r)['compteurs']['en_attente'] >= 1);
    verifier('?statut=tous&univers=minecraft', in_array($idAvis, array_column(corps(api('GET', '/admin/avis?statut=tous&univers=minecraft'))['avis'], 'id'), true));
    verifier('pas encore visible dans le jeu', !in_array($idAvis, array_column(corps(api('GET', '/univers/minecraft/avis')), 'id'), true));
    verifier('refus sans motif → 422', statut(api('PATCH', "/admin/avis/$idAvis", ['statut' => 'refuse'])) === 422);
    $r = api('PATCH', "/admin/avis/$idAvis", ['statut' => 'refuse', 'motif_refus' => 'Hors sujet']);
    verifier('refus avec motif → 200, admin et date notés', statut($r) === 200 && corps($r)['statut'] === 'refuse' && corps($r)['admin_id'] !== null && corps($r)['date_moderation'] !== null);
    $r = api('PATCH', "/admin/avis/$idAvis", ['statut' => 'valide', 'texte' => 'Avis corrigé par l’admin']);
    verifier('validation (et correction) → motif effacé', statut($r) === 200 && corps($r)['statut'] === 'valide' && corps($r)['motif_refus'] === null && corps($r)['texte'] === 'Avis corrigé par l’admin');
    $public = array_column(corps(api('GET', '/univers/minecraft/avis')), null, 'id');
    verifier('visible dans le jeu après validation', isset($public[$idAvis]) || in_array('Avis corrigé par l’admin', array_column($public, 'texte'), true));
    verifier('statut inconnu → 422', statut(api('PATCH', "/admin/avis/$idAvis", ['statut' => 'publie'])) === 422);
    verifier('suppression → 204', statut(api('DELETE', "/admin/avis/$idAvis")) === 204 && statut(api('DELETE', "/admin/avis/$idAvis")) === 404);

    echo "\nDéconnexion et trop de tentatives\n";
    verifier('déconnexion sans jeton CSRF → 403', statut(api('POST', '/admin/deconnexion', null, false)) === 403);
    verifier('déconnexion → 204, puis 401', statut(api('POST', '/admin/deconnexion')) === 204 && statut(api('GET', '/admin/moi')) === 401);
    $csrf = null;
    for ($i = 0; $i < 5; $i++) {
        api('POST', '/admin/connexion', ['identifiant' => 'admin', 'mot_de_passe' => "essai-$i"]);
    }
    $r = api('POST', '/admin/connexion', ['identifiant' => 'admin', 'mot_de_passe' => 'MultiversAdmin2026']);
    verifier('5 échecs en 15 min → 429 avec Retry-After, même avec le bon mot de passe', statut($r) === 429 && (int) ($r->getEntetes()['Retry-After'] ?? 0) > 0);
    $ipAvant = $ip;
    $ip = 'autre-' . $ip;
    verifier('une autre adresse peut se connecter', statut(api('POST', '/admin/connexion', ['identifiant' => 'admin', 'mot_de_passe' => 'MultiversAdmin2026'])) === 200);
    (new Limiteur('connexion|' . $ipAvant))->effacer();
    (new Limiteur('connexion|' . $ip))->effacer();
} finally {
    $db->getConnexion()->rollBack();
    Session::deconnecter();
}

echo "\n$reussis vérifications réussies, $echecs échec(s).\n";
exit($echecs > 0 ? 1 : 0);
