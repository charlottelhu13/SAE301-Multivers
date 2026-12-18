// Génère les données de test SQL à partir des fichiers du jeu, pour que la base contienne exactement le contenu du site :
//   sql/02-donnees-communes.sql      univers (js/hall/config.js), objets (js/commun/inventaire.js), admin de test
//   sql/<univers>-donnees-test.sql   scènes, points, anecdotes, liens et lunes (data/<univers>.json)
//   sql/multivers-escape.sql         tout en un : 01-structure.sql + données communes + les 6 univers
// usage : npm run sql   (ou node outils/generer-sql.mjs), à relancer après chaque modification d'un fichier data/*.json
import fs from 'node:fs';
import { UNIVERS } from '../js/hall/config.js';
import { OBJETS } from '../js/commun/inventaire.js';
import { fileURLToPath } from 'node:url';

// Toujours depuis la racine du projet, d'où que la commande soit lancée (npm run …, node outils/…).
process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const SQL = 'sql';
const ORDRE = ['minecraft', 'mario', 'stranger-things', 'backrooms', 'totally-spies', 'rick-morty'];

// Valeurs propres à la base (absentes du jeu) : à ajuster dans le back-office si besoin.
const CATEGORIE = { minecraft: 'Jeu vidéo', mario: 'Jeu vidéo', 'rick-morty': 'Série animée', backrooms: 'Légende Internet', 'stranger-things': 'Série TV', 'totally-spies': 'Série animée' };
const TRAIT = { minecraft: 'Créatif·ve', mario: 'Joueur·se', 'rick-morty': 'Déjanté·e', backrooms: 'Intrépide', 'stranger-things': 'Nostalgique', 'totally-spies': 'Pétillant·e' };

// Admin de test. Mot de passe : MultiversAdmin2026 (12 caractères minimum, une majuscule, un chiffre).
// Hash obtenu avec : php -r 'echo password_hash("MultiversAdmin2026", PASSWORD_BCRYPT, ["cost" => 12]);'
const ADMIN = { identifiant: 'admin', email: 'admin@multivers-escape.test', hash: '$2y$12$gzK9BmJj7ZyUQU/qFQfHz.Jjzltekr1SJyXKNt1qeILTMpL1qjmKe' };

// Chaîne SQL : apostrophes doublées, barres obliques inverses échappées (mode par défaut de MySQL).
const q = s => s === null || s === undefined ? 'NULL' : `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "''")}'`;
// JSON écrit comme dans les fichiers existants : virgule et deux-points suivis d'une espace.
const json = v => v === null || v === undefined ? 'null'
  : Array.isArray(v) ? '[' + v.map(json).join(', ') + ']'
  : typeof v === 'object' ? '{' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + json(x)).join(', ') + '}'
  : JSON.stringify(v);
const variable = id => '@' + id.replace(/-/g, '_');
const universEntree = slug => slug ? `(SELECT id FROM univers WHERE slug = ${q(slug)})` : 'NULL';

// En-tête : les deux premières lignes sont fixes, les remarques propres à chaque univers (lignes suivantes) sont gardées.
function entete(slug, nom) {
  const tete = [`-- Données de test : univers ${nom} (SAÉ 301 Multivers Escape)`,
    `-- Généré par outils/generer-sql.mjs à partir de data/${slug}.json. À importer après 01-structure.sql et 02-donnees-communes.sql.`];
  const f = `${SQL}/${slug}-donnees-test.sql`;
  if (fs.existsSync(f)) {
    const lignes = fs.readFileSync(f, 'utf8').split('\n');
    for (const l of lignes.slice(2)) { if (!l.startsWith('--')) break; tete.push(l); }
  }
  return tete.join('\n');
}

function univers(slug) {
  const d = JSON.parse(fs.readFileSync(`data/${slug}.json`, 'utf8'));
  const nom = d.univers.nom, out = [entete(slug, nom), '', 'SET NAMES utf8mb4;', ''];
  for (const cle of Object.keys(d).filter(k => /^scene(_|$)/.test(k))) {
    out.push(`INSERT INTO scene (univers_id, titre, description, image_fond) SELECT id, ${q(d[cle].titre)}, ${q(d[cle].description)}, NULL FROM univers WHERE slug = ${q(slug)};`);
    out.push(`SET ${variable(cle)} := LAST_INSERT_ID();`);
  }
  out.push('');
  for (const p of d.points) {
    out.push(`INSERT INTO point_interactif (scene_id, code, type, libelle, texte_alt, pos_x, pos_y) VALUES (${p.scene ? variable('scene_' + p.scene) : '@scene'}, ${q(p.id)}, ${q(p.type)}, ${q(p.libelle)}, ${q(p.texte_alt)}, ${p.x}, ${p.z});`);
    out.push(`SET ${variable(p.id)} := LAST_INSERT_ID();`);
  }
  out.push('');
  for (const a of d.anecdotes) {
    const sources = a.sources || [];
    const contenu = a.contenu + (sources.length ? '\n\nSources :\n' + sources.map(s => `- ${s.titre} : ${s.url}`).join('\n') : '');
    const donnees = { ...(a.donnees_interaction || {}), sources };
    if (a.consigne) donnees.consigne = a.consigne;
    out.push(`INSERT INTO anecdote (point_id, code, univers_entree_id, type, titre, contenu, media, donnees_interaction, densite, priorite, actif) VALUES (${variable(a.point)}, ${q(a.id)}, ${universEntree(a.univers_entree)}, ${q(a.type)}, ${q(a.titre)}, ${q(contenu)}, NULL, ${q(json(donnees))}, ${q(a.densite)}, ${a.priorite ?? 1}, ${a.actif === false ? 0 : 1});`);
  }
  out.push('', `-- Liens sortants de ${nom} (poids admin de départ, RG05 : seuls comptent tant que le lien a été suivi moins de 20 fois)`);
  for (const [cible, poids] of Object.entries(d.liens[slug] || {})) {
    out.push(`INSERT INTO lien_univers (univers_source_id, univers_cible_id, objet_nom, objet_image, poids_admin, actif) SELECT s.id, c.id, ${q(d.objets[cible])}, NULL, ${poids}, 1 FROM univers s, univers c WHERE s.slug = ${q(slug)} AND c.slug = ${q(cible)};`);
  }
  if (d.lunes && d.lunes.length) {
    out.push('', `-- Lunes de l'univers ${nom} (table lune, propre à cet univers : le jeu les lit aussi dans data/${slug}.json).`,
      '-- Elles ne passent pas par le filtrage RG09/RG10 : ce sont des objets à collecter, chacun avec un fait sourcé.', '');
    for (const l of d.lunes) {
      out.push(`INSERT INTO lune (scene_id, code, nom, indice, condition_apparition, pos_x, pos_y, pos_z, fait_titre, fait_texte, sources) VALUES (@scene, ${q(l.id)}, ${q(l.nom)}, ${q(l.indice)}, ${q(l.condition)}, ${l.x}, ${l.y}, ${l.z}, ${q(l.fait.titre)}, ${q(l.fait.texte)}, ${q(json(l.fait.sources || []))});`);
    }
  }
  return out.join('\n') + '\n';
}

function communes() {
  const out = ['-- Données de test communes (SAÉ 301 Multivers Escape) : univers, objets à collectionner, admin de test',
    '-- Généré par outils/generer-sql.mjs à partir de js/hall/config.js et js/commun/inventaire.js. À importer après 01-structure.sql.',
    '', 'SET NAMES utf8mb4;', '', '-- Les 6 univers, dans l\'ordre des portails du hall (nom, sous-titre et couleur affichés par le jeu)',
    'INSERT INTO univers (slug, nom, description, categorie, couleur, image_portail, trait_profil, ordre_portail, actif) VALUES'];
  out.push(UNIVERS.map((u, i) => `  (${q(u.slug)}, ${q(u.nom)}, ${q(u.sous)}, ${q(CATEGORIE[u.slug])}, ${q(u.couleur)}, NULL, ${q(TRAIT[u.slug])}, ${i + 1}, 1)`).join(',\n') + ';');
  out.push('', '-- Objets à collectionner (F12) : chacun vient d\'un univers et se cache dans un autre ; le poisson en blocs se pêche dans le hall');
  for (const o of OBJETS) {
    out.push(o.lieu === 'hall'
      ? `INSERT INTO objet (code, nom, univers_origine_id, univers_cache_id, actif) SELECT ${q(o.id)}, ${q(o.nom)}, o.id, NULL, 1 FROM univers o WHERE o.slug = ${q(o.origine)};`
      : `INSERT INTO objet (code, nom, univers_origine_id, univers_cache_id, actif) SELECT ${q(o.id)}, ${q(o.nom)}, o.id, c.id, 1 FROM univers o, univers c WHERE o.slug = ${q(o.origine)} AND c.slug = ${q(o.lieu)};`);
  }
  out.push('', '-- Admin de test : identifiant admin, mot de passe MultiversAdmin2026 (haché en bcrypt).',
    '-- À supprimer ou à changer avant la mise en ligne.',
    `INSERT INTO admin (identifiant, email, mot_de_passe_hash, derniere_connexion) VALUES (${q(ADMIN.identifiant)}, ${q(ADMIN.email)}, ${q(ADMIN.hash)}, NULL);`);
  return out.join('\n') + '\n';
}

const fichiers = { '02-donnees-communes.sql': communes() };
for (const slug of ORDRE) fichiers[`${slug}-donnees-test.sql`] = univers(slug);
for (const [f, txt] of Object.entries(fichiers)) fs.writeFileSync(`${SQL}/${f}`, txt);
const structure = fs.readFileSync(`${SQL}/01-structure.sql`, 'utf8');
fs.writeFileSync(`${SQL}/multivers-escape.sql`, ['-- Multivers Escape (SAÉ 301) : base complète en un seul fichier (structure + données de test)',
  '-- Généré par outils/generer-sql.mjs : ne pas modifier à la main, modifier les fichiers sources puis relancer npm run sql.', '',
  structure, ...Object.values(fichiers)].join('\n'));
console.log('ok', Object.keys(fichiers).length + 1, 'fichiers écrits dans sql/');
