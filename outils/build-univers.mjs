// Construit les versions tout-en-un des univers découpés en modules (Mario, Stranger Things, Backrooms, Totally Spies, Rick & Morty) :
//  1) js/bundles/<slug>.bundle.js : script classique (Three.js inclus), chargé quand univers/<slug>.html est ouvert par double-clic (file://)
//  2) avec --html=<fichier> : une copie autonome de univers/<slug>.html (CSS + JS + données intégrés, Three.js via l'importmap)
// Avant la première fois : npm install (à la racine du projet, installe esbuild et Three.js)
// Usage : npm run bundles                     (les cinq univers)
//         node outils/build-univers.mjs mario  (un seul)
//         node outils/build-univers.mjs mario --html=apercu-mario.html
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Toujours depuis la racine du projet, d'où que la commande soit lancée (npm run …, node outils/…).
process.chdir(fileURLToPath(new URL('..', import.meta.url)));

// slug : [nom affiché, dossier js/, fichier qui charge data/<slug>.json]
const UNIVERS = {
  'mario':           ['Mario', 'mario', 'data.js'],
  'stranger-things': ['Stranger Things', 'stranger-things', 'donnees.js'],
  'backrooms':       ['Backrooms', 'backrooms', 'donnees.js'],
  'totally-spies':   ['Totally Spies', 'totally-spies', 'donnees.js'],
  'rick-morty':      ['Rick & Morty', 'rick-morty', 'donnees.js'],
};
const args = process.argv.slice(2);
const OUT_HTML = (args.find(a => a.startsWith('--html=')) || '').slice(7) || null;
const demandes = args.filter(a => !a.startsWith('--'));
const slugs = demandes.length && demandes[0] !== 'tous' ? demandes : Object.keys(UNIVERS);
const THREE = process.env.THREE || path.resolve('node_modules/three');
if (!fs.existsSync(THREE)) { console.error('Three.js introuvable : lancer « npm install » à la racine du projet.'); process.exit(1); }
fs.mkdirSync('js/bundles', { recursive: true });

const threeLocal = { name: 'three-local', setup(b){
  b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(THREE, 'build/three.module.js') }));
  b.onResolve({ filter: /^three\/addons\// }, a => ({ path: path.join(THREE, 'examples/jsm', a.path.slice('three/addons/'.length)) }));
} };

for (const SLUG of slugs) {
  if (!UNIVERS[SLUG]) { console.error(`Univers inconnu : ${SLUG} (${Object.keys(UNIVERS).join(', ')})`); process.exit(1); }
  const [nom, DOSSIER, DONNEES] = UNIVERS[SLUG];
  const data = fs.readFileSync(`data/${SLUG}.json`, 'utf8');
  const re = new RegExp(`js[\\\\/]${DOSSIER}[\\\\/]${DONNEES.replace('.', '\\.')}$`);
  const donneesIntegrees = { name: 'donnees-integrees', setup(b){ b.onLoad({ filter: re }, () => ({ contents: `export const DATA = ${data};`, loader: 'js' })); } };
  const entree = `js/${DOSSIER}/main.js`;
  // import.meta n'existe pas dans un script classique : sans effet ici, car l'API (js/commun/api.js) n'est jamais appelée en file://
  const r1 = await esbuild.build({ entryPoints: [entree], bundle: true, format: 'iife', minify: true, target: 'es2020', write: false, plugins: [donneesIntegrees, threeLocal], legalComments: 'none', logOverride: { 'empty-import-meta': 'silent' } });
  fs.writeFileSync(`js/bundles/${SLUG}.bundle.js`,
    `/* Multivers Escape · univers ${nom} — FICHIER GÉNÉRÉ, ne pas modifier à la main.\n   Version tout-en-un de js/${DOSSIER}/ + js/commun/ + data/${SLUG}.json + Three.js 0.170 (licence MIT), utilisée quand univers/${SLUG}.html est ouvert par double-clic.\n   Le code source lisible est dans js/${DOSSIER}/ et js/commun/. Pour la regénérer : npm run bundles */\n` + r1.outputFiles[0].text);
  if (OUT_HTML) {
    const r2 = await esbuild.build({ entryPoints: [entree], bundle: true, format: 'esm', minify: true, target: 'es2022', write: false, plugins: [donneesIntegrees], external: ['three', 'three/addons/*'], legalComments: 'none' });
    let html = fs.readFileSync(`univers/${SLUG}.html`, 'utf8');
    const css = fs.readFileSync(`css/${SLUG}.css`, 'utf8');
    html = html.replace(`<link rel="stylesheet" href="../css/${SLUG}.css">`, () => `<style>\n${css}</style>`);
    const js = r2.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
    html = html.replace(/<script>\s*if \(location\.protocol === 'file:'\)[\s\S]*?<\/script>\s*<script type="module">[\s\S]*?<\/script>/, () => `<script type="module">\n${js}</script>`);
    if (!html.includes('<style>') || html.includes(`import('../js/${DOSSIER}/main.js')`)) throw new Error('remplacement raté');
    fs.writeFileSync(OUT_HTML, html);
  }
  console.log('ok', `js/bundles/${SLUG}.bundle.js`, r1.outputFiles[0].text.length, OUT_HTML || '');
}
