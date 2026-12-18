// Construit les versions tout-en-un d'un univers découpé en modules (Mario, Stranger Things…) :
//  1) js/<slug>.bundle.js : script classique (Three.js inclus), utilisé quand univers/<slug>.html est ouvert par double-clic (file://)
//  2) une copie autonome de univers/<slug>.html (CSS + JS + données intégrés, Three.js via l'importmap) pour l'aperçu en ligne
// Avant la première fois : npm install esbuild three@0.170.0 (dans ce dossier)
// usage : node build-univers.mjs . stranger-things stranger-things donnees.js   (ou : node build-univers.mjs . mario mario data.js · node build-univers.mjs . backrooms backrooms donnees.js)
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const [SITE, SLUG, DOSSIER, DONNEES, OUT_HTML] = process.argv.slice(2);
const THREE = process.env.THREE || path.resolve('node_modules/three');
const data = fs.readFileSync(path.join(SITE, `data/${SLUG}.json`), 'utf8');
const re = new RegExp(`js[\\\\/]${DOSSIER}[\\\\/]${DONNEES.replace('.', '\\.')}$`);
const donneesIntegrees = { name: 'donnees-integrees', setup(b){ b.onLoad({ filter: re }, () => ({ contents: `export const DATA = ${data};`, loader: 'js' })); } };
const threeLocal = { name: 'three-local', setup(b){
  b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(THREE, 'build/three.module.js') }));
  b.onResolve({ filter: /^three\/addons\// }, a => ({ path: path.join(THREE, 'examples/jsm', a.path.slice('three/addons/'.length)) }));
} };
const entree = path.join(SITE, `js/${DOSSIER}/main.js`);
const nom = { 'mario': 'Mario', 'stranger-things': 'Stranger Things', 'backrooms': 'Backrooms', 'totally-spies': 'Totally Spies', 'rick-morty': 'Rick & Morty' }[SLUG] || SLUG;
// import.meta n'existe pas dans un script classique : sans effet ici, car l'API (js/commun/api.js) n'est jamais appelée en file://
const r1 = await esbuild.build({ entryPoints: [entree], bundle: true, format: 'iife', minify: true, target: 'es2020', write: false, plugins: [donneesIntegrees, threeLocal], legalComments: 'none', logOverride: { 'empty-import-meta': 'silent' } });
fs.writeFileSync(path.join(SITE, `js/${SLUG}.bundle.js`),
  `/* Multivers Escape · univers ${nom} — FICHIER GÉNÉRÉ, ne pas modifier à la main.\n   Version tout-en-un de js/${DOSSIER}/ + js/commun/ + data/${SLUG}.json + Three.js 0.170 (licence MIT), utilisée quand univers/${SLUG}.html est ouvert par double-clic.\n   Le code source lisible est dans js/${DOSSIER}/ et js/commun/. */\n` + r1.outputFiles[0].text);
if (OUT_HTML) {
  const r2 = await esbuild.build({ entryPoints: [entree], bundle: true, format: 'esm', minify: true, target: 'es2022', write: false, plugins: [donneesIntegrees], external: ['three', 'three/addons/*'], legalComments: 'none' });
  let html = fs.readFileSync(path.join(SITE, 'univers', `${SLUG}.html`), 'utf8');
  const css = fs.readFileSync(path.join(SITE, `css/${SLUG}.css`), 'utf8');
  html = html.replace(`<link rel="stylesheet" href="../css/${SLUG}.css">`, () => `<style>\n${css}</style>`);
  const js = r2.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
  html = html.replace(/<script>\s*if \(location\.protocol === 'file:'\)[\s\S]*?<\/script>\s*<script type="module">[\s\S]*?<\/script>/, () => `<script type="module">\n${js}</script>`);
  if (!html.includes('<style>') || html.includes(`import('../js/${DOSSIER}/main.js')`)) throw new Error('remplacement raté');
  fs.writeFileSync(OUT_HTML, html);
}
console.log('ok', SLUG, r1.outputFiles[0].text.length, OUT_HTML || '');
