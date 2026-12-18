<?php
/*
 * Tests du socle du back-end : singleton Database, 13 modèles (comparés à la vraie base), routeur de l'API.
 * À lancer en ligne de commande, après avoir importé sql/multivers-escape.sql et réglé app/config/config.local.php :
 *     php tests/test-back-end.php
 * Les écritures se font dans une transaction annulée à la fin : la base n'est pas modifiée.
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('Tests à lancer en ligne de commande.');
}

require dirname(__DIR__) . '/app/bootstrap.php';

use App\Core\Config;
use App\Core\Database;
use App\Core\DonneeInvalide;
use App\Core\HttpException;
use App\Core\Model;
use App\Core\Request;
use App\Core\Response;
use App\Core\BaseInjoignable;
use App\Core\Router;
use App\Models\{Admin, Anecdote, Avis, Decouverte, LienUnivers, Lune, Objet, Parcours, ParcoursObjet, ParcoursUnivers, PointInteractif, Scene, Univers};

$reussis = 0;
$echecs = 0;
function verifier(string $nom, bool $condition, string $detail = ''): void
{
    global $reussis, $echecs;
    $condition ? $reussis++ : $echecs++;
    echo ($condition ? '  ok    ' : '  ÉCHEC ') . $nom . ($condition || $detail === '' ? '' : " ($detail)") . "\n";
}
function leve(string $classe, callable $code): bool
{
    try {
        $code();
    } catch (Throwable $e) {
        return $e instanceof $classe;
    }
    return false;
}

$db = Database::getInstance();
echo 'Base : ' . $db->lireValeur('SELECT VERSION()') . ' · PHP ' . PHP_VERSION . "\n";

echo "\nSingleton Database\n";
verifier('getInstance() renvoie toujours la même instance', Database::getInstance() === $db);
verifier('new Database() est interdit (constructeur privé)', leve(Error::class, fn () => new Database()));
verifier('clone est interdit', leve(Error::class, function () use ($db) { $copie = clone $db; }));
verifier('unserialize est interdit', leve(LogicException::class, fn () => unserialize('O:17:"App\\Core\\Database":0:{}')));
verifier('requête préparée (paramètre positionnel)', (int) $db->lireValeur('SELECT ? + 1', [41]) === 42);
verifier('requête préparée (paramètre nommé)', $db->lireValeur('SELECT :texte', ['texte' => "l'apostrophe"]) === "l'apostrophe");
verifier('injection neutralisée', (int) $db->lireValeur('SELECT COUNT(*) FROM univers WHERE slug = ?', ["x' OR '1'='1"]) === 0);

echo "\nModèles comparés à la base (colonnes et clé primaire)\n";
$modeles = [Admin::class, Univers::class, Scene::class, PointInteractif::class, Anecdote::class, LienUnivers::class, Parcours::class,
    ParcoursUnivers::class, Decouverte::class, Avis::class, Objet::class, ParcoursObjet::class, Lune::class];
verifier('13 modèles', count($modeles) === 13);
foreach ($modeles as $modele) {
    $table = $modele::getTable();
    $colonnes = $db->lireTout('SELECT COLUMN_NAME, COLUMN_KEY FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? ORDER BY ORDINAL_POSITION', [$table]);
    $noms = array_column($colonnes, 'COLUMN_NAME');
    $cle = array_column(array_filter($colonnes, fn ($c) => $c['COLUMN_KEY'] === 'PRI'), 'COLUMN_NAME');
    verifier(str_pad($table, 17) . ' ' . count($noms) . ' colonnes', $noms === $modele::getColonnes() && $cle === $modele::getCle(),
        'base : ' . implode(',', $noms) . ' / clé ' . implode(',', $cle));
}

echo "\nLecture des données de test\n";
$slugs = array_map(fn (Univers $u) => $u->getSlug(), Univers::actifs());
verifier('Univers::actifs() dans l’ordre des portails', $slugs === ['minecraft', 'mario', 'rick-morty', 'backrooms', 'stranger-things', 'totally-spies'], implode(',', $slugs));
$minecraft = Univers::trouverParSlug('minecraft');
verifier('trouverParSlug() et types (int, bool)', $minecraft !== null && is_int($minecraft->getId()) && $minecraft->estActif() === true);
verifier('Minecraft a deux scènes', count($minecraft->scenes()) === 2);
$liens = $minecraft->liensSortants();
verifier('liens sortants triés par poids (float)', count($liens) === 5 && $liens[0]->getPoidsAdmin() === 0.9 && $liens[0]->cible()?->getSlug() === 'backrooms');
$ghast = Anecdote::trouverPar(['titre' => 'Le cri des ghasts']);
verifier('JSON → tableau PHP (quiz : 4 choix)', is_array($ghast?->getDonneesInteraction()) && count($ghast->getDonneesInteraction()['choix']) === 4);
verifier('relations anecdote → point → scène → univers', $ghast->point()?->scene()?->univers()?->getSlug() === 'minecraft');
$lune = Lune::trouverParCode('m-tuyau');
verifier('lune : coordonnées en float, sources en tableau', $lune !== null && $lune->getPosY() === 5.9 && is_array($lune->getSources()));
verifier('objet à pêcher dans le hall', Objet::trouverParCode('poisson-cubique')?->estDansLeHall() === true);
verifier('compter() avec critère NULL', Anecdote::compter(['univers_entree_id' => null]) > 0);
verifier('tous() avec critère IN', count(Univers::tous(['slug' => ['mario', 'minecraft']])) === 2);
verifier('tri refusé sur une colonne inconnue', leve(LogicException::class, fn () => Univers::tous([], 'nom; DROP TABLE univers')));

echo "\nAdmin et mot de passe\n";
$admin = Admin::trouverParIdentifiant('admin');
verifier('admin de test trouvé', $admin !== null);
verifier('verifierMotDePasse() avec le bon mot de passe', $admin->verifierMotDePasse('MultiversAdmin2026'));
verifier('verifierMotDePasse() avec un mauvais', !$admin->verifierMotDePasse('multiversadmin2026'));
verifier('le hash n’apparaît jamais en JSON', !str_contains(json_encode($admin), '$2y$'));
verifier('mot de passe trop faible refusé', leve(DonneeInvalide::class, fn () => (new Admin())->definirMotDePasse('court1A')));
verifier('mot de passe en clair refusé dans setMotDePasseHash()', leve(DonneeInvalide::class, fn () => (new Admin())->setMotDePasseHash('MultiversAdmin2026')));

echo "\nÉcritures (transaction annulée à la fin)\n";
$db->getConnexion()->beginTransaction();
try {
    $mario = Univers::trouverParSlug('mario');
    $parcours = (new Parcours())->setSessionToken(Parcours::nouveauJeton())->setMode('guide')->setDensite('essentiel')
        ->setPreferences(['ambiance' => 'jour', 'contraste' => true])->enregistrer();
    verifier('INSERT : id, valeurs par défaut et dates relues', $parcours->getId() > 0 && $parcours->getStatut() === 'en_cours' && $parcours->getProgression() === 0 && $parcours->getDateDebut() !== null);
    verifier('JSON du parcours sans le jeton de session', !array_key_exists('session_token', $parcours->jsonSerialize()) && $parcours->getPreferences()['contraste'] === true);
    verifier('trouverParJeton()', Parcours::trouverParJeton($parcours->getSessionToken())?->getId() === $parcours->getId());
    $parcours->setUniversEntreeId($mario->getId())->setProgression(16)->enregistrer();
    verifier('UPDATE', Parcours::trouver($parcours->getId())->getProgression() === 16);
    verifier('estExpire() faux juste après une activité', !$parcours->toucher()->estExpire());

    $parcours2 = (new Parcours())->setSessionToken(Parcours::nouveauJeton())->setMode('exploration')->setDensite('riche')->enregistrer();
    $parcours2->entrerDans($mario->getId());
    verifier('entrerDans() : la première visite fixe l’univers d’entrée (RG02)', $parcours2->getUniversEntreeId() === $mario->getId() && $parcours2->visites()[0]->getOrdre() === 1);
    $parcours2->entrerDans($minecraft->getId(), $mario->getId());
    $retour = $parcours2->entrerDans($mario->getId(), $minecraft->getId());
    $ordre2 = array_map(fn ($v) => $v->getUniversId() . ':' . $v->getOrdre(), $parcours2->visites());
    verifier('retour dans Mario depuis l’île : permis, ne compte pas, ordre inchangé', $retour->getOrdre() === 1 && $ordre2 === [$mario->getId() . ':1', $minecraft->getId() . ':2'], implode(' ', $ordre2));
    verifier('aVisite()', $parcours2->aVisite($minecraft->getId()) && !$parcours2->aVisite(Univers::trouverParSlug('backrooms')->getId()));

    (new ParcoursUnivers())->setParcoursId($parcours->getId())->setUniversId($mario->getId())->setOrdre(1)->setTempsSecondes(0)->setTermine(false)->enregistrer();
    (new ParcoursUnivers())->setParcoursId($parcours->getId())->setUniversId($minecraft->getId())->setOrdre(2)->setUniversPrecedentId($mario->getId())->setTempsSecondes(0)->setTermine(false)->enregistrer();
    verifier('visites dans l’ordre (clé sur deux colonnes)', array_map(fn ($v) => $v->getUniversId(), $parcours->visites()) === [$mario->getId(), $minecraft->getId()]);
    verifier('la base garde une seule ligne par univers et par parcours', leve(PDOException::class, fn () => (new ParcoursUnivers())->setParcoursId($parcours->getId())->setUniversId($mario->getId())->setOrdre(3)->setTempsSecondes(0)->setTermine(false)->enregistrer()));
    $visite = ParcoursUnivers::trouver($parcours->getId(), $mario->getId());
    $visite->setTempsSecondes(95)->setTermine(true)->enregistrer();
    verifier('UPDATE sur clé à deux colonnes', ParcoursUnivers::trouver($parcours->getId(), $mario->getId())->getTempsSecondes() === 95);
    verifier('la clé d’une ligne enregistrée ne change pas', leve(LogicException::class, fn () => $visite->setUniversId($minecraft->getId())->enregistrer()));

    (new Decouverte())->setParcoursId($parcours->getId())->setAnecdoteId($ghast->getId())->setReaction('incroyable')->enregistrer();
    verifier('découverte avec réaction', $parcours->decouvertes()[0]->getReaction() === 'incroyable');
    verifier('réaction inconnue refusée', leve(DonneeInvalide::class, fn () => (new Decouverte())->setReaction('super')));
    (new ParcoursObjet())->setParcoursId($parcours->getId())->setObjetId(Objet::trouverParCode('gaufre')->getId())->enregistrer();
    verifier('objet ramassé', $parcours->objets()[0]->objet()?->getCode() === 'gaufre');

    $avis = (new Avis())->setParcoursId($parcours->getId())->setUniversId($minecraft->getId())->remplir(['note' => '5', 'texte' => '  Trop bien  ', 'pseudo' => ''], ['note', 'texte', 'pseudo'])->setStatut('en_attente')->enregistrer();
    verifier('remplir() : conversion "5" → 5, texte nettoyé, pseudo vide → NULL', $avis->getNote() === 5 && $avis->getTexte() === 'Trop bien' && $avis->getPseudo() === null && $avis->getDateCreation() !== null);
    verifier('remplir() ignore les champs non autorisés', (new Avis())->remplir(['statut' => 'valide', 'note' => 4], ['note'])->getStatut() === null);
    verifier('note 6 refusée', leve(DonneeInvalide::class, fn () => (new Avis())->setNote(6)));
    verifier('texte de 501 caractères refusé', leve(DonneeInvalide::class, fn () => (new Avis())->setTexte(str_repeat('a', 501))));
    verifier('refus sans motif refusé', leve(DonneeInvalide::class, fn () => $avis->setStatut('refuse')->enregistrer()));
    $avis->setStatut('refuse')->setMotifRefus('hors sujet')->setAdminId($admin->getId())->setDateModeration(date('Y-m-d H:i:s'))->enregistrer();
    verifier('modération avec motif et admin', $avis->admin()?->getIdentifiant() === 'admin' && !$avis->estPublie());
    verifier('avis sur un univers non visité refusé par la base (RG13)', leve(PDOException::class, fn () => (new Avis())->setParcoursId($parcours->getId())->setUniversId(Univers::trouverParSlug('backrooms')->getId())->setNote(4)->setStatut('en_attente')->enregistrer()));

    $lien = LienUnivers::trouver($mario->getId(), $minecraft->getId());
    $lien->setPoidsAdmin(0.25)->enregistrer();
    verifier('lien : UPDATE du poids (clé source + cible)', LienUnivers::trouver($mario->getId(), $minecraft->getId())->getPoidsAdmin() === 0.25);
    verifier('poids 1,5 refusé', leve(DonneeInvalide::class, fn () => $lien->setPoidsAdmin(1.5)));
    verifier('lien vers son propre univers refusé', leve(DonneeInvalide::class, fn () => (new LienUnivers())->setUniversSourceId(2)->setUniversCibleId(2)->setObjetNom('x')->setPoidsAdmin(0.5)->setActif(true)->enregistrer()));
    verifier('RG16 : la base refuse de supprimer un univers visé par des liens', leve(PDOException::class, fn () => $mario->supprimer()));

    $avis->supprimer();
    verifier('DELETE', Avis::trouver((int) $avis->getId()) === null && $avis->estNouveau());
} finally {
    $db->getConnexion()->rollBack();
}
verifier('annulation : la base est revenue à l’état de départ', Parcours::compter() === 0 && ParcoursUnivers::compter() === 0 && LienUnivers::trouver($mario->getId(), $minecraft->getId())->getPoidsAdmin() === 0.9);

echo "\nRouteur\n";
$router = new Router();
(require APP . '/routes/api.php')($router);
$router->get('/essai/{id:\d+}/{slug}', fn (Request $r, array $p) => ['id' => $p['id'], 'slug' => $p['slug']]);
$router->post('/essai', fn (Request $r) => Response::json($r->getCorps(), 201));
$router->get('/essai/donnee', fn () => (new Avis())->setNote(9));
$router->get('/essai/introuvable', fn () => throw new HttpException(404, 'Univers introuvable.'));
$router->get('/essai/bug', fn () => throw new RuntimeException('détail secret'));
$router->get('/essai/base', fn () => throw new BaseInjoignable('Connexion à la base de données impossible.'));
$appel = fn (string $methode, string $chemin, string $corps = '', array $entetes = []) => $router->traiter(new Request($methode, $chemin, [], $entetes, $corps));

$etat = $appel('GET', '/etat');
verifier('GET /api/etat → 200, base connectée, 13 tables', $etat->getStatut() === 200 && $etat->getCorps()['base'] === 'connectée' && $etat->getCorps()['tables'] === 13);
verifier('paramètres de chemin {id:\d+} et {slug}', $appel('GET', '/essai/12/mario')->getCorps() === ['id' => '12', 'slug' => 'mario']);
verifier('{id:\d+} refuse les lettres → 404', $appel('GET', '/essai/abc/mario')->getStatut() === 404);
verifier('chemin inconnu → 404 en JSON', $appel('GET', '/rien')->getCorps()['erreur']['code'] === 404);
$mauvaiseMethode = $appel('DELETE', '/etat');
verifier('mauvaise méthode → 405 avec l’en-tête Allow', $mauvaiseMethode->getStatut() === 405 && $mauvaiseMethode->getEntetes()['Allow'] === 'GET');
verifier('corps JSON lu → 201', $appel('POST', '/essai', '{"note": 5}', ['Content-Type' => 'application/json'])->getCorps() === ['note' => 5]);
verifier('JSON mal formé → 400', $appel('POST', '/essai', '{note: 5')->getStatut() === 400);
$invalide = $appel('GET', '/essai/donnee');
verifier('donnée refusée par un modèle → 422 avec le champ', $invalide->getStatut() === 422 && $invalide->getCorps()['erreur']['champ'] === 'note');
verifier('HttpException → son code et son message', $appel('GET', '/essai/introuvable')->getCorps()['erreur']['message'] === 'Univers introuvable.');
Config::definir('app.debug', false);
$bug = @$appel('GET', '/essai/bug');
verifier('erreur inattendue → 500 sans détail hors mode debug', $bug->getStatut() === 500 && !str_contains((string) $bug->versJson(), 'secret'));
Config::definir('api.origines', ['http://127.0.0.1:5500']);
verifier('CORS seulement pour une origine autorisée', ($appel('GET', '/etat', '', ['Origin' => 'http://127.0.0.1:5500'])->getEntetes()['Access-Control-Allow-Origin'] ?? '') === 'http://127.0.0.1:5500'
    && !isset($appel('GET', '/etat', '', ['Origin' => 'https://pirate.example'])->getEntetes()['Access-Control-Allow-Origin']));
verifier('OPTIONS (pré-vérification CORS) → 204', $appel('OPTIONS', '/etat', '', ['Origin' => 'http://127.0.0.1:5500'])->getStatut() === 204);

$base = $appel('GET', '/essai/base');
verifier('base injoignable → 503 avec un message qui dit quoi vérifier', $base->getStatut() === 503 && str_contains($base->getCorps()['erreur']['message'], 'config.local.php'));

echo "\nAdresses de l'API selon l'hébergeur\n";
$serveur = $_SERVER;
$_SERVER = ['REQUEST_METHOD' => 'GET', 'SCRIPT_NAME' => '/api/index.php', 'REQUEST_URI' => '/api/index.php/univers/mario/avis', 'PATH_INFO' => '/univers/mario/avis'];
$r = Request::depuisGlobales();
verifier('sans réécriture : /api/index.php/univers/mario/avis', $r->getChemin() === '/univers/mario/avis' && $r->getBase() === '/api');
$_SERVER = ['REQUEST_METHOD' => 'GET', 'SCRIPT_NAME' => '/sae301/api/index.php', 'REQUEST_URI' => '/sae301/api/index.php?route=/etat'];
$_GET = ['route' => '/etat'];
$r = Request::depuisGlobales();
verifier('dernier recours : /api/index.php?route=/etat (sous-dossier)', $r->getChemin() === '/etat' && $r->getBase() === '/sae301/api' && !isset($r->getQuery()['route']));
$_SERVER = ['REQUEST_METHOD' => 'GET', 'SCRIPT_NAME' => '/api/index.php', 'REQUEST_URI' => '/api/parcours/3/suivant?depuis=mario'];
$_GET = ['depuis' => 'mario'];
$r = Request::depuisGlobales();
verifier('avec réécriture, site à la racine du domaine : /api/parcours/3/suivant', $r->getChemin() === '/parcours/3/suivant' && $r->getBase() === '/api');
$_SERVER = $serveur;
$_GET = [];

echo "\n$reussis tests réussis, $echecs échecs\n";
exit($echecs === 0 ? 0 : 1);
