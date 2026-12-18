import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { CONFIG } from './config.js';
import { DATA } from './donnees.js';
import { Sons } from '../commun/sons.js';
import { rendreInventaire, ajouterObjet, possede, compte } from '../commun/inventaire.js';
import { creerManette, BTN, piloterMenu, G } from '../commun/manette.js';
import { creerPerso, changerPerso } from '../commun/perso.js';
import { creerApercu } from '../commun/apercu.js';
import { terminerParcours, rendreRecap, recommencer } from '../commun/recap.js';
import { ajouterStat, nouveauParcours } from '../commun/stats.js';
import { lireSkin, rendreSkins, iconeSkin } from '../commun/skins.js';
import { creerVueEpuree } from '../commun/epure.js';
import { creerAnimaux } from './animaux.js';
import { installerExtras } from '../commun/extras.js';

/* =====================================================================
   Multivers Escape · univers Minecraft (Emrys)
   Scène en voxels : textures pixel générées par le code, aucune image externe.
   Configuration : config.js · données : donnees.js (data/minecraft.json) · styles : css/minecraft.css
   ===================================================================== */
const SLUG = 'minecraft';
const $ = s => document.querySelector(s);
const V3 = THREE.Vector3;

/* ---------- préférences et parcours (partagés avec le hall : même origine) ---------- */
let store = {}; try { store = JSON.parse(localStorage.getItem('multivers-hall') || '{}') || {}; } catch (e) { store = {}; }
const saveStore = () => { try { localStorage.setItem('multivers-hall', JSON.stringify(store)); } catch (e) {} };
const PKEY = 'multivers-parcours';
const qs = new URLSearchParams(location.search);
const normMode = m => (m === 'exploration' || m === 'explorateur') ? 'exploration' : (m === 'guide' || m === 'destin') ? 'guide' : null;
let parcours = null; try { parcours = JSON.parse(localStorage.getItem(PKEY) || 'null'); } catch (e) { parcours = null; }
const SLUGS = DATA.univers_liste.map(u => u.slug);
if (!parcours || parcours.statut === 'termine') {
  if (parcours) nouveauParcours(); // le parcours précédent est terminé : objets et statistiques repartent de zéro
  // RG01/RG02 : parcours anonyme, l'univers par lequel on entre devient l'univers d'entrée
  const e = qs.get('entree');
  parcours = { id: 'local-' + Math.random().toString(36).slice(2, 10), mode: normMode(qs.get('mode')) || normMode(store.mode) || 'guide', densite: qs.get('densite') === 'riche' ? 'riche' : qs.get('densite') === 'essentiel' ? 'essentiel' : (store.densite === 'riche' ? 'riche' : 'essentiel'),
    entree: SLUGS.includes(e) ? e : SLUG, visites: [], reactions: {}, decouvertes: [], avis: {}, statut: 'en_cours', debut: Date.now() };
}
if (normMode(qs.get('mode'))) parcours.mode = normMode(qs.get('mode'));
if (qs.get('densite') === 'riche' || qs.get('densite') === 'essentiel') parcours.densite = qs.get('densite');
if (!parcours.visites.includes(SLUG)) parcours.visites.push(SLUG);
parcours.courant = SLUG;
const saveParcours = () => { parcours.maj = Date.now(); try { localStorage.setItem(PKEY, JSON.stringify(parcours)); } catch (e) {} };
saveParcours();
let reduceMotion = store.reduce ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
Sons.init(CONFIG.sons, store.sons !== false);
let invertY = !!store.invert;
// qualité partagée avec le hall : « qualite », « equilibre » (ancien mode économe), « performance » (petites configs)
const QNOM = { qualite: 'Qualité', equilibre: 'Équilibré', performance: 'Performance' };
const faible = (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2;
// lancement du jeu (nouvel onglet ou nouvelle visite) : qualité Équilibré ; ensuite, le choix du joueur est gardé d'une page à l'autre
try { if (!sessionStorage.getItem('multivers-qualite')) { sessionStorage.setItem('multivers-qualite', '1'); store.quality = 'equilibre'; delete store.qualiteDefaut; localStorage.setItem('multivers-hall', JSON.stringify({ ...JSON.parse(localStorage.getItem('multivers-hall') || '{}'), quality: 'equilibre' })); } } catch (e) {}
let quality = QNOM[store.quality] ? store.quality : store.quality === 'haute' ? 'qualite' : store.quality === 'basse' ? 'equilibre' : faible ? 'performance' : 'equilibre';
const PERF = quality === 'performance'; // fixé au chargement : textures réduites, sans anticrénelage
const TQ = PERF ? 0.5 : 1;
const pixelRatio = () => quality === 'qualite' ? Math.min(devicePixelRatio, 2) : quality === 'equilibre' ? 1 : Math.min(devicePixelRatio, 1) * 0.7;
let ambKey = ['jour', 'aurore', 'nuit'].includes(store.amb) ? store.amb : 'jour';
const uni = s => DATA.univers_liste.find(u => u.slug === s) || { nom: s, couleur: '#fff' };
const MODES = { guide: 'Mode guidé', exploration: 'Mode exploration' };

/* ---------- API (cahier des charges, partie 6) : appels AJAX si CONFIG.api, sinon local ---------- */
const Api = {
  async call(method, path, body){
    const r = await fetch(CONFIG.api + path, { method, headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': document.querySelector('meta[name=csrf]')?.content || '' }, credentials: 'include', body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) throw new Error('API ' + r.status); return r.status === 204 ? null : r.json();
  },
  async scene(){ // GET /api/univers/{slug}/scene?parcours={id}
    if (CONFIG.api) try { const sc = await Api.call('GET', `/univers/${SLUG}/scene?parcours=${encodeURIComponent(parcours.id)}`); return { points: DATA.points, anecdotes: sc.anecdotes }; } catch (e) { console.warn(e); }
    return { points: DATA.points, anecdotes: filtrerAnecdotes(DATA.anecdotes) };
  },
  async entrer(){ if (CONFIG.api) try { await Api.call('POST', `/parcours/${parcours.id}/univers`, { slug: SLUG, depuis: new URLSearchParams(location.search).get('retour') }); } catch (e) { console.warn(e); } },
  async reaction(id, r){ if (CONFIG.api) try { await Api.call('POST', `/anecdotes/${id}/reaction`, { reaction: r }); } catch (e) { console.warn(e); } },
  async avis(note, texte, pseudo){ if (CONFIG.api) return Api.call('POST', `/univers/${SLUG}/avis`, { note, texte, pseudo }); return { statut: 'en_attente' }; },
  async listeAvis(){ if (CONFIG.api) try { return await Api.call('GET', `/univers/${SLUG}/avis`); } catch (e) { console.warn(e); } return []; },
  async suivant(){ // GET /api/parcours/{id}/suivant : 1 univers en mode Destin, 2 en mode Explorateur
    if (CONFIG.api) try { return await Api.call('GET', `/parcours/${parcours.id}/suivant?depuis=${SLUG}`); } catch (e) { console.warn(e); }
    return calculerSuivants(parcours.mode === 'exploration' ? 2 : 1);
  }
};
// RG09 + RG10 : anecdotes communes et conditionnelles (univers d'entrée), filtrées par densité, 3 à 5 au maximum
function filtrerAnecdotes(list){
  const ok = list.filter(a => a.actif && (!a.univers_entree || a.univers_entree === parcours.entree) && (parcours.densite === 'riche' || a.densite === 'essentiel'));
  ok.sort((a, b) => a.priorite - b.priorite);
  return ok.slice(0, parcours.densite === 'riche' ? 5 : 3);
}
// RG04 à RG08 en local : démarrage à froid (liens suivis moins de 20 fois), seul le poids admin compte
function calculerSuivants(n){
  const liens = DATA.liens[parcours.entree] || DATA.liens[SLUG];
  return Object.entries(liens).filter(([s]) => !parcours.visites.includes(s) && s !== parcours.entree).sort((a, b) => b[1] - a[1]).slice(0, n).map(([s, w]) => ({ slug: s, nom: uni(s).nom, couleur: uni(s).couleur, score: w }));
}

/* ---------- utilitaires ---------- */
function mulberry32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rand = mulberry32(1311);
const rr = (a, b) => a + rand() * (b - a);
const smooth = (a, b, x) => { let t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hashStr = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const tick = () => new Promise(r => setTimeout(r, 0));
function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let toastT = 0;
function toast(msg, ms = 4200){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
function announce(msg){ const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 50); }

/* ---------- rendu ---------- */
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: !PERF, powerPreference: PERF ? 'default' : 'high-performance' }); } catch (e) { renderer = null; }
if (!renderer || !renderer.capabilities.isWebGL2) { showNoGL(); throw new Error('WebGL2 indisponible'); }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.setSize(innerWidth, innerHeight);
document.body.prepend(renderer.domElement);
renderer.domElement.setAttribute('aria-label', 'Monde Minecraft en 3D. Flèches ou ZQSD pour marcher, E pour interagir avec ce qui est proche.');
renderer.domElement.tabIndex = -1;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.08, 1400);
scene.fog = new THREE.Fog('#b9d4ff', 60, 190);
const clock = new THREE.Clock();

/* ---------- textures pixel 16×16 (dessinées par le code) ---------- */
const TILES = [], TL = {};
const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
function tile(name, draw){
  const d = new Uint8Array(16 * 16 * 4), r = mulberry32(hashStr(name));
  const set = (x, y, c, a = 255) => { if (x < 0 || y < 0 || x > 15 || y > 15) return; const i = (y * 16 + x) * 4, k = typeof c === 'string' ? hex(c) : c; d[i] = k[0]; d[i + 1] = k[1]; d[i + 2] = k[2]; d[i + 3] = a; };
  const get = (x, y) => { const i = (y * 16 + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
  const pick = (pal, w) => { if (!w) return pal[Math.floor(r() * pal.length)]; let t = r() * w.reduce((s, v) => s + v, 0); for (let i = 0; i < pal.length; i++) { t -= w[i]; if (t <= 0) return pal[i]; } return pal[pal.length - 1]; };
  const fill = (pal, w) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) set(x, y, pick(pal, w)); };
  draw({ set, get, pick, fill, r });
  TL[name] = TILES.length; TILES.push(d);
}
const P_STONE = ['#7f7f7f', '#878787', '#747474', '#8f8f8f', '#6c6c6c'], W_STONE = [4, 3, 3, 1, 1];
const P_DIRT = ['#86603f', '#79553a', '#946b49', '#6c4b32', '#9c7752'];
const P_GRASS = ['#5d9b34', '#6aa83c', '#78b446', '#538c2e', '#87c053'];
const P_DEEP = ['#4f4f57', '#46464d', '#58585f', '#3e3e45'];
const P_PLANK = ['#a6844e', '#9a7945', '#b08d55', '#94743f'];
function stoneBase(t){ t.fill(P_STONE, W_STONE); for (let k = 0; k < 7; k++) { const x = (t.r() * 15) | 0, y = (t.r() * 16) | 0; t.set(x, y, '#626262'); t.set(x + 1, y, '#666666'); } }
function deepBase(t){ for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, t.pick(P_DEEP, [3, 3, 2, 1]) ); for (let y = 2; y < 16; y += 4) for (let x = 0; x < 16; x++) if (t.r() < 0.6) t.set(x, y, '#3a3a40'); }
function ore(base, cols, n){ return t => { base(t); for (let k = 0; k < n; k++) { const cx = 2 + ((t.r() * 12) | 0), cy = 2 + ((t.r() * 12) | 0); const pts = [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]].slice(0, 3 + ((t.r() * 3) | 0)); pts.forEach(([dx, dy], i) => t.set(cx + dx, cy + dy, i === 0 ? cols[2] : t.pick([cols[0], cols[1]]))); } }; }
function planks(t, pal = P_PLANK, seam = '#6e5530'){ for (let b = 0; b < 4; b++) { const base = pal[b % pal.length], j = (t.r() * 14 + 1) | 0; for (let y = b * 4; y < b * 4 + 4; y++) for (let x = 0; x < 16; x++) { const k = hex(base), v = (t.r() - 0.5) * 14; t.set(x, y, [k[0] + v, k[1] + v, k[2] + v]); } for (let x = 0; x < 16; x++) t.set(x, b * 4 + 3, seam); t.set(j, b * 4, seam); t.set(j, b * 4 + 1, seam); t.set(j, b * 4 + 2, seam); } }
function buildTiles(){
  tile('stone', stoneBase);
  tile('deepslate', deepBase);
  tile('dirt', t => { t.fill(P_DIRT, [3, 3, 2, 1, 1]); for (let k = 0; k < 10; k++) t.set((t.r() * 16) | 0, (t.r() * 16) | 0, '#5c3f28'); });
  tile('grass_top', t => { t.fill(P_GRASS, [3, 3, 2, 2, 1]); for (let k = 0; k < 12; k++) t.set((t.r() * 16) | 0, (t.r() * 16) | 0, '#4a7f28'); });
  tile('grass_side', t => { t.fill(P_DIRT, [3, 3, 2, 1, 1]); for (let x = 0; x < 16; x++) { const d = 3 + (t.r() < 0.5 ? 1 : 0) + (t.r() < 0.25 ? 1 : 0); for (let y = 0; y < d; y++) t.set(x, y, t.pick(P_GRASS, [3, 3, 2, 2, 1])); if (t.r() < 0.35) t.set(x, d, '#538c2e'); } });
  tile('sand', t => t.fill(['#dcd3a1', '#e2daaf', '#d3c992', '#e7e0b9', '#cfc48a'], [3, 3, 2, 1, 1]));
  tile('gravel', t => { t.fill(['#857f7c', '#6f6966', '#9b9592', '#5d5755']); for (let k = 0; k < 18; k++) { const x = (t.r() * 15) | 0, y = (t.r() * 15) | 0, c = t.pick(['#a39a8e', '#5d5755', '#7b6f63', '#b2aba5']); t.set(x, y, c); t.set(x + 1, y, c); t.set(x, y + 1, c); } });
  tile('cobble', t => { t.fill(['#5a5a5a', '#555555']); for (let k = 0; k < 11; k++) { const cx = (t.r() * 16) | 0, cy = (t.r() * 16) | 0, rd = 2 + ((t.r() * 2) | 0), base = t.pick(['#8d8d8d', '#7a7a7a', '#9a9a9a', '#6e6e6e']); for (let y = -rd; y <= rd; y++) for (let x = -rd; x <= rd; x++) { if (x * x + y * y > rd * rd + 1) continue; const px = (cx + x + 16) % 16, py = (cy + y + 16) % 16; t.set(px, py, (x < 0 && y < 0) ? '#a9a9a9' : (x * x + y * y >= rd * rd - 1 ? '#4a4a4a' : base)); } } });
  tile('log_side', t => { for (let x = 0; x < 16; x++) { const c = t.pick(['#6b5132', '#5c442a', '#765a38', '#4f3a24']); for (let y = 0; y < 16; y++) { const k = hex(c), v = (t.r() - 0.5) * 12; t.set(x, y, [k[0] + v, k[1] + v, k[2] + v]); } } for (let k = 0; k < 5; k++) { const x = (t.r() * 16) | 0, y0 = (t.r() * 12) | 0; for (let y = y0; y < y0 + 4; y++) t.set(x, y, '#3d2c1a'); } });
  tile('log_top', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); t.set(x, y, d >= 6.5 ? t.pick(['#5c442a', '#4f3a24']) : (Math.floor(d) % 2 ? '#a07d4b' : '#b4915c')); } });
  tile('leaves', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { if (t.r() < 0.2) t.set(x, y, '#000', 0); else t.set(x, y, t.pick(['#3e7d2a', '#4a8d32', '#326b21', '#5aa03c', '#2b5e1c'], [3, 3, 2, 1, 1])); } });
  tile('planks', t => planks(t));
  tile('planks_dark', t => planks(t, ['#6b4e2e', '#5f4428', '#755634', '#58402a'], '#3a2a18'));
  tile('water', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, t.pick(['#3a6fe0', '#3567d6', '#4479ea', '#2f5fcc']), 255); for (let k = 0; k < 10; k++) { const x = (t.r() * 13) | 0, y = (t.r() * 16) | 0; for (let i = 0; i < 3; i++) t.set(x + i, y, '#6f9cf5'); } });
  tile('bedrock', t => { t.fill(['#555555', '#3a3a3a', '#6e6e6e', '#232323', '#4a4a4a']); });
  tile('coal', ore(stoneBase, ['#2c2c2c', '#3f3f3f', '#1e1e1e'], 5));
  tile('iron', ore(stoneBase, ['#d6ad8f', '#b88866', '#ecd3c0'], 5));
  tile('gold', ore(stoneBase, ['#fbe74a', '#d6b322', '#fff59c'], 5));
  tile('diamond', ore(deepBase, ['#4fd9e3', '#2ab7c6', '#d2fcff'], 6));
  tile('glass', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const e = x === 0 || y === 0 || x === 15 || y === 15; t.set(x, y, e ? (x === 0 || y === 0 ? '#e3f4f7' : '#a9c7cc') : '#000', e ? 255 : 0); } for (let i = 0; i < 4; i++) { t.set(3 + i, 6 - i, '#ffffff', 210); t.set(9 + i, 12 - i, '#ffffff', 190); } });
  tile('bookshelf', t => { planks(t); const C = ['#8e2a2a', '#2a4d8e', '#3b7a2c', '#a07a2a', '#5a2a6e', '#7a4a2a', '#2a6e6a']; for (const y0 of [2, 9]) { let x = 1; while (x < 15) { const w = 1 + (t.r() < 0.4 ? 1 : 0), c = t.pick(C), h = 5 - ((t.r() * 2) | 0); for (let xx = x; xx < Math.min(15, x + w); xx++) for (let y = y0 + (5 - h); y < y0 + 5; y++) t.set(xx, y, y === y0 + (5 - h) ? '#d9c9a0' : c); x += w; } for (let x2 = 0; x2 < 16; x2++) t.set(x2, y0 + 5, '#6e5530'); } });
  tile('craft_top', t => { planks(t, ['#b8915a', '#a9834e', '#c29b62', '#9f7b47']); for (let i = 0; i < 16; i++) { t.set(i, 0, '#5b4428'); t.set(i, 15, '#5b4428'); t.set(0, i, '#5b4428'); t.set(15, i, '#5b4428'); } for (let i = 2; i < 14; i++) { t.set(i, 5, '#7a5d37'); t.set(i, 10, '#7a5d37'); t.set(5, i, '#7a5d37'); t.set(10, i, '#7a5d37'); } });
  tile('craft_side', t => { planks(t); for (let y = 3; y < 11; y++) t.set(4, y, '#8a8a8a'); for (let x = 2; x < 7; x++) t.set(x, 3, '#b5b5b5'); for (let y = 4; y < 12; y++) t.set(11, y, '#5b4428'); for (let x = 9; x < 14; x++) { t.set(x, 3, '#9a9a9a'); t.set(x, 4, '#7a7a7a'); } });
  tile('note', t => { t.fill(['#5b3a24', '#4f321f', '#6a4429']); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, y - 7.5); if (d < 5.2) t.set(x, y, (x + y) % 2 ? '#2e1d12' : '#3a2617'); if (d >= 5.2 && d < 6.2) t.set(x, y, '#7a5235'); } });
  tile('wool', t => { t.fill(['#eeeeee', '#e4e4e4', '#f6f6f6', '#dadada']); for (let y = 0; y < 16; y += 2) for (let x = (y / 2) % 2; x < 16; x += 4) t.set(x, y, '#d0d0d0'); });
  tile('lava', t => { t.fill(['#d8530e', '#f07a12', '#e2620f']); for (let k = 0; k < 14; k++) { const x = (t.r() * 14) | 0, y = (t.r() * 14) | 0, c = t.pick(['#ffb33a', '#ffd25a', '#b8400a']); t.set(x, y, c); t.set(x + 1, y, c); t.set(x, y + 1, c); } });
  tile('glow', t => { t.fill(['#c88a32', '#e8b048']); for (let k = 0; k < 16; k++) { const x = (t.r() * 14) | 0, y = (t.r() * 14) | 0; t.set(x, y, '#fff1a8'); t.set(x + 1, y, '#f9d46b'); t.set(x, y + 1, '#f9d46b'); } });
  tile('torch', t => { t.fill(['#6b5132', '#7c603c']); });
  tile('flame', t => { t.fill(['#ffd84a', '#ff9f2a', '#fff3b0'], [3, 2, 2]); });
  tile('tallgrass', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, '#000', 0); for (let b = 0; b < 9; b++) { let x = 1 + ((t.r() * 14) | 0); const h = 6 + ((t.r() * 9) | 0); for (let y = 15; y > 15 - h; y--) { t.set(x, y, t.pick(['#4f8a2c', '#5d9b34', '#6aa83c'])); if (t.r() < 0.22) x += t.r() < 0.5 ? -1 : 1; x = clamp(x, 0, 15); } } });
  const flower = (petal, petal2) => t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, '#000', 0); for (let y = 7; y < 16; y++) t.set(7, y, '#3f7a26'); t.set(6, 11, '#4f8a2c'); t.set(5, 10, '#4f8a2c'); t.set(8, 12, '#4f8a2c'); t.set(9, 11, '#4f8a2c'); for (let y = 2; y < 7; y++) for (let x = 5; x < 10; x++) if (!((x === 5 || x === 9) && (y === 2 || y === 6))) t.set(x, y, (x + y) % 3 ? petal : petal2); t.set(7, 4, '#3a2a10'); };
  tile('poppy', flower('#d92a2a', '#a81818'));
  tile('dandelion', flower('#f5d62a', '#e0a91a'));
  tile('bricks', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, t.pick(['#7b7b7b', '#868686', '#717171'])); for (let y = 0; y < 16; y += 4) { for (let x = 0; x < 16; x++) t.set(x, y + 3, '#4f4f4f'); const off = (y / 4) % 2 ? 4 : 12; for (let k = 0; k < 3; k++) t.set(off, y + k, '#4f4f4f'); } });
  tile('chest_side', t => { planks(t, ['#9c6b30', '#8c5f29', '#a87536', '#93652d'], '#4e3416'); for (let i = 0; i < 16; i++) { t.set(i, 0, '#3b2810'); t.set(i, 15, '#3b2810'); t.set(0, i, '#3b2810'); t.set(15, i, '#3b2810'); t.set(i, 6, '#3b2810'); } });
  tile('chest_front', t => { planks(t, ['#9c6b30', '#8c5f29', '#a87536', '#93652d'], '#4e3416'); for (let i = 0; i < 16; i++) { t.set(i, 0, '#3b2810'); t.set(i, 15, '#3b2810'); t.set(0, i, '#3b2810'); t.set(15, i, '#3b2810'); t.set(i, 6, '#3b2810'); } for (let y = 4; y < 9; y++) for (let x = 7; x < 9; x++) t.set(x, y, y === 4 ? '#e8e8e8' : '#b5b5b5'); });
  tile('book', t => { t.fill(['#7a2a1e', '#8a3222']); for (let x = 0; x < 16; x++) { t.set(x, 0, '#f2e6c8'); t.set(x, 1, '#e5d6b0'); } for (let y = 4; y < 12; y++) t.set(8, y, '#5a1e14'); });
  tile('sign', t => { planks(t, ['#b08d55', '#a6844e', '#b8935a', '#a07e48']); for (const y of [4, 7, 10]) for (let x = 3; x < 13; x++) if (t.r() < 0.8) t.set(x, y, '#3b2a14'); });
  tile('wallpaper', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, t.pick(['#c9b24f', '#d1ba57', '#c3ab48'], [3, 2, 2])); for (let y = 1; y < 16; y += 4) for (let x = 1; x < 16; x += 4) { t.set(x, y, '#b39b3c'); t.set(x + 1, y + 1, '#dcc56a'); } });
  tile('neon', t => t.fill(['#ffffff', '#f6f8ff']));
  tile('gold_block', t => { t.fill(['#f5d142', '#e8c22f', '#fbe06a']); for (let i = 0; i < 16; i++) { t.set(i, 0, '#fff3a8'); t.set(0, i, '#fff3a8'); t.set(i, 15, '#b38a1a'); t.set(15, i, '#b38a1a'); } });
  tile('obsidian', t => { t.fill(['#0f0b17', '#140e1f', '#0b0812', '#1a1228'], [3, 3, 2, 2]); for (let k = 0; k < 9; k++) { const x = (t.r() * 14) | 0, y = (t.r() * 14) | 0, c = t.pick(['#3b2a5e', '#2c1f47', '#4a3672']); t.set(x, y, c); t.set(x + 1, y, c); if (t.r() < 0.5) t.set(x, y + 1, c); } for (let k = 0; k < 4; k++) t.set((t.r() * 16) | 0, (t.r() * 16) | 0, '#5b4690'); });
  tile('netherrack', t => { t.fill(['#6e2b2b', '#612424', '#7a3232', '#562020', '#833a3a'], [3, 3, 2, 2, 1]); for (let k = 0; k < 14; k++) { const x = (t.r() * 15) | 0, y = (t.r() * 16) | 0, c = t.pick(['#431818', '#4c1b1b', '#9a4646']); t.set(x, y, c); if (t.r() < 0.6) t.set(x + 1, y, c); } });
  // Nether : briques de forteresse, sable et terre des âmes, basalte, os, nylium et champignons carmin, minerais, magma, flammes
  const nrack = t => { t.fill(['#6e2b2b', '#612424', '#7a3232', '#562020', '#833a3a'], [3, 3, 2, 2, 1]); for (let k = 0; k < 14; k++) { const x = (t.r() * 15) | 0, y = (t.r() * 16) | 0, c = t.pick(['#431818', '#4c1b1b', '#9a4646']); t.set(x, y, c); if (t.r() < 0.6) t.set(x + 1, y, c); } };
  tile('nether_bricks', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, t.pick(['#2c1418', '#341a1e', '#3a1c20', '#281214'], [3, 3, 2, 2])); for (let y = 0; y < 16; y += 4) { for (let x = 0; x < 16; x++) { t.set(x, y + 3, '#160a0c'); t.set(x, y, t.pick(['#4a2428', '#3e1e22'])); } const off = (y / 4) % 2 ? 0 : 8; for (let k = 0; k < 4; k++) { t.set(off, y + k, '#160a0c'); t.set((off + 7) % 16, y + k, k < 3 ? '#200e10' : '#160a0c'); } } });
  tile('soul_sand', t => { t.fill(['#4f3b2f', '#5a4434', '#463428', '#614b3a'], [3, 3, 2, 1]); for (let k = 0; k < 5; k++) { const x = 1 + ((t.r() * 12) | 0), y = 1 + ((t.r() * 12) | 0); t.set(x, y, '#2e221a'); t.set(x + 2, y, '#2e221a'); t.set(x + 1, y + 2, '#2a1e16'); } });
  tile('soul_soil', t => { t.fill(['#4a3a2e', '#3f3127', '#54423a', '#3a2c22'], [3, 3, 2, 2]); for (let k = 0; k < 10; k++) t.set((t.r() * 16) | 0, (t.r() * 16) | 0, '#2a2018'); });
  tile('basalt_side', t => { for (let x = 0; x < 16; x++) { const c = t.pick(['#4f4f55', '#5a5a60', '#45454b', '#626268']); for (let y = 0; y < 16; y++) { const k = hex(c), v = (t.r() - 0.5) * 10; t.set(x, y, [k[0] + v, k[1] + v, k[2] + v]); } if (t.r() < 0.3) for (let y = 0; y < 16; y++) t.set(x, y, '#3a3a40'); } });
  tile('basalt_top', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); t.set(x, y, Math.floor(d) % 3 === 0 ? '#3e3e44' : t.pick(['#55555b', '#5e5e64', '#4c4c52'])); } });
  tile('bone_side', t => { t.fill(['#e6e0c8', '#ddd7bc', '#ece6d0']); for (const x of [3, 8, 12]) for (let y = 0; y < 16; y++) if (t.r() < 0.85) t.set(x, y, '#c9c2a4'); });
  tile('bone_top', t => { t.fill(['#e6e0c8', '#ddd7bc']); for (let i = 3; i < 13; i++) { t.set(i, 3, '#c2bb9c'); t.set(i, 12, '#c2bb9c'); t.set(3, i, '#c2bb9c'); t.set(12, i, '#c2bb9c'); } for (let i = 6; i < 10; i++) for (let j = 6; j < 10; j++) t.set(i, j, '#d0c9ac'); });
  tile('nylium_top', t => { t.fill(['#8a1c1c', '#9e2424', '#7a1616', '#a83030'], [3, 3, 2, 1]); for (let k = 0; k < 10; k++) t.set((t.r() * 16) | 0, (t.r() * 16) | 0, t.pick(['#6a1010', '#c04040'])); });
  tile('nylium_side', t => { nrack(t); for (let x = 0; x < 16; x++) { const d = 2 + (t.r() < 0.5 ? 1 : 0) + (t.r() < 0.3 ? 1 : 0); for (let y = 0; y < d; y++) t.set(x, y, t.pick(['#8a1c1c', '#9e2424', '#7a1616'])); } });
  tile('stem_side', t => { for (let x = 0; x < 16; x++) { const c = t.pick(['#7a2a44', '#6a2238', '#8a3450', '#5c1c30']); for (let y = 0; y < 16; y++) { const k = hex(c), v = (t.r() - 0.5) * 12; t.set(x, y, [k[0] + v, k[1] + v, k[2] + v]); } } for (let k = 0; k < 6; k++) t.set((t.r() * 16) | 0, (t.r() * 16) | 0, '#d0506e'); });
  tile('stem_top', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); t.set(x, y, d >= 6.5 ? '#5c1c30' : (Math.floor(d) % 2 ? '#8a3a54' : '#a04864')); } });
  tile('wart', t => { t.fill(['#8c1414', '#7a1010', '#a01c1c', '#6a0c0c'], [3, 3, 2, 2]); for (let k = 0; k < 8; k++) { const x = (t.r() * 15) | 0, y = (t.r() * 15) | 0; t.set(x, y, '#b82a2a'); t.set(x + 1, y + 1, '#5a0808'); } });
  tile('shroomlight', t => { t.fill(['#f0a040', '#ffb850', '#e08a30']); for (let k = 0; k < 10; k++) { const x = (t.r() * 14) | 0, y = (t.r() * 14) | 0; t.set(x, y, '#ffe0a0'); t.set(x + 1, y, '#ffd080'); t.set(x, y + 1, '#ffd080'); } for (let i = 0; i < 16; i++) { t.set(i, 0, '#c86a20'); t.set(0, i, '#c86a20'); } });
  tile('quartz_ore', t => { nrack(t); for (let k = 0; k < 6; k++) { const x = 1 + ((t.r() * 13) | 0), y = 1 + ((t.r() * 13) | 0); t.set(x, y, '#ece6dc'); t.set(x + 1, y, '#d4ccc0'); t.set(x, y + 1, '#fffaf0'); } });
  tile('ngold_ore', t => { nrack(t); for (let k = 0; k < 9; k++) { const x = (t.r() * 15) | 0, y = (t.r() * 15) | 0; t.set(x, y, '#f2c43a'); if (t.r() < 0.5) t.set(x + 1, y, '#d8a420'); } });
  tile('magma', t => { t.fill(['#3a1608', '#4a1c0a', '#301206']); for (let y = 0; y < 16; y += 4) for (let x = 0; x < 16; x++) if (t.r() < 0.7) t.set(x, y + ((x >> 2) % 2 ? 1 : 2), t.pick(['#ff7a1a', '#ffae3a', '#e05a10'])); for (let x = 0; x < 16; x += 5) for (let y = 0; y < 16; y++) if (t.r() < 0.5) t.set(x + ((y >> 2) % 2), y, '#ff8a20'); });
  const brins = (cols, bas) => t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, '#000', 0); for (let b = 0; b < 6; b++) { let x = 1 + ((t.r() * 14) | 0); const h = 6 + ((t.r() * 10) | 0); for (let k = 0; k < h; k++) { const y = bas ? 15 - k : k; t.set(x, y, t.pick(cols)); if (t.r() < 0.25) x = clamp(x + (t.r() < 0.5 ? -1 : 1), 0, 15); } } };
  tile('roots', brins(['#a01c2c', '#c0283a', '#7a1020'], true));
  tile('vines', brins(['#b01c1c', '#d0302a', '#8a1414'], false));
  const flamme = cols => t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, '#000', 0); for (let b = 0; b < 5; b++) { const cx = 2 + b * 3 + ((t.r() * 2) | 0), h = 7 + ((t.r() * 8) | 0); for (let k = 0; k < h; k++) { const w = Math.max(0, Math.round((1 - k / h) * 1.6)); for (let dx = -w; dx <= w; dx++) t.set(cx + dx + (k > h / 2 && t.r() < 0.3 ? 1 : 0), 15 - k, k < h * 0.3 ? cols[2] : k < h * 0.7 ? cols[1] : cols[0]); } } };
  tile('fire', flamme(['#ffe27a', '#ffa22a', '#e8521a']));
  tile('soul_fire', flamme(['#c8fbff', '#5ee6f0', '#1a9cc8']));
  tile('bulb_r', t => t.fill(['#ff3b3b', '#ff6a6a'])); tile('bulb_g', t => t.fill(['#3bff6a', '#7aff9a'])); tile('bulb_b', t => t.fill(['#3b8bff', '#7ab0ff'])); tile('bulb_y', t => t.fill(['#ffd83b', '#ffe67a']));
}
let atlas;
function buildAtlas(){
  buildTiles();
  const data = new Uint8Array(TILES.length * 1024); TILES.forEach((d, i) => data.set(d, i * 1024));
  atlas = new THREE.DataArrayTexture(data, 16, 16, TILES.length);
  atlas.format = THREE.RGBAFormat; atlas.type = THREE.UnsignedByteType; atlas.colorSpace = THREE.SRGBColorSpace;
  atlas.magFilter = THREE.NearestFilter; atlas.minFilter = THREE.NearestMipmapLinearFilter; atlas.generateMipmaps = true;
  atlas.wrapS = atlas.wrapT = THREE.RepeatWrapping; atlas.anisotropy = PERF ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy()); atlas.needsUpdate = true;
  if (PERF) { atlas.minFilter = THREE.NearestMipmapNearestFilter; } // filtrage le plus léger
}

/* ---------- blocs ---------- */
const B = { AIR: 0, GRASS: 1, DIRT: 2, STONE: 3, COBBLE: 4, LOG: 5, LEAVES: 6, PLANKS: 7, SAND: 8, WATER: 9, BEDROCK: 10, COAL: 11, IRON: 12, GOLD: 13, DIAMOND: 14, DEEP: 15, GRAVEL: 16, GLASS: 17, BOOKS: 18, CRAFT: 19, TORCH: 20, LAVA: 21, NOTE: 22, WOOL: 23, GLOW: 24, TALLGRASS: 25, POPPY: 26, DANDELION: 27, BRICKS: 28, CHEST: 29, DPLANKS: 30, GOLDB: 31, OBSIDIAN: 32, NETHERRACK: 33,
  NBRICK: 34, SOULSAND: 35, SOULSOIL: 36, BASALT: 37, BONE: 38, NYLIUM: 39, STEM: 40, WART: 41, SHROOM: 42, QUARTZ: 43, NGOLD: 44, MAGMA: 45, ROOTS: 46, VINES: 47, FIRE: 48, SOULFIRE: 49 };
const NB = 64;
const SOLID = new Uint8Array(NB), OPAQUE = new Uint8Array(NB), KIND = new Array(NB).fill('cube'), EMIT = new Uint8Array(NB), SKYCOST = new Uint8Array(NB).fill(1);
for (let b = 1; b < NB; b++) { SOLID[b] = 1; OPAQUE[b] = 1; }
for (const b of [B.LEAVES, B.GLASS]) OPAQUE[b] = 0;
for (const b of [B.WATER, B.LAVA]) { SOLID[b] = 0; OPAQUE[b] = 0; KIND[b] = 'liquid'; }
for (const b of [B.TALLGRASS, B.POPPY, B.DANDELION, B.ROOTS, B.VINES, B.FIRE, B.SOULFIRE]) { SOLID[b] = 0; OPAQUE[b] = 0; KIND[b] = 'cross'; }
SOLID[B.TORCH] = 0; OPAQUE[B.TORCH] = 0; KIND[B.TORCH] = 'torch';
SKYCOST[B.LEAVES] = 2; SKYCOST[B.WATER] = 3;
EMIT[B.TORCH] = 14; EMIT[B.LAVA] = 15; EMIT[B.GLOW] = 15; EMIT[B.SHROOM] = 15; EMIT[B.FIRE] = 15; EMIT[B.SOULFIRE] = 10; EMIT[B.MAGMA] = 3;
let TEXOF = null;
function texFor(b, f){ // f : 0 +x, 1 -x, 2 +y, 3 -y, 4 +z, 5 -z
  const T = TEXOF[b]; if (typeof T === 'number') return T;
  if (f === 2) return T.top; if (f === 3) return T.bottom ?? T.top; if (f === 4 && T.front !== undefined) return T.front; return T.side;
}
function initTexOf(){
  TEXOF = [];
  TEXOF[B.GRASS] = { top: TL.grass_top, bottom: TL.dirt, side: TL.grass_side };
  TEXOF[B.DIRT] = TL.dirt; TEXOF[B.STONE] = TL.stone; TEXOF[B.COBBLE] = TL.cobble; TEXOF[B.LOG] = { top: TL.log_top, side: TL.log_side };
  TEXOF[B.LEAVES] = TL.leaves; TEXOF[B.PLANKS] = TL.planks; TEXOF[B.SAND] = TL.sand; TEXOF[B.WATER] = TL.water; TEXOF[B.BEDROCK] = TL.bedrock;
  TEXOF[B.COAL] = TL.coal; TEXOF[B.IRON] = TL.iron; TEXOF[B.GOLD] = TL.gold; TEXOF[B.DIAMOND] = TL.diamond; TEXOF[B.DEEP] = TL.deepslate; TEXOF[B.GRAVEL] = TL.gravel;
  TEXOF[B.GLASS] = TL.glass; TEXOF[B.BOOKS] = { top: TL.planks, side: TL.bookshelf }; TEXOF[B.CRAFT] = { top: TL.craft_top, bottom: TL.planks, side: TL.craft_side };
  TEXOF[B.TORCH] = TL.torch; TEXOF[B.LAVA] = TL.lava; TEXOF[B.NOTE] = TL.note; TEXOF[B.WOOL] = TL.wool; TEXOF[B.GLOW] = TL.glow;
  TEXOF[B.TALLGRASS] = TL.tallgrass; TEXOF[B.POPPY] = TL.poppy; TEXOF[B.DANDELION] = TL.dandelion; TEXOF[B.BRICKS] = TL.bricks;
  TEXOF[B.CHEST] = { top: TL.chest_side, side: TL.chest_side, front: TL.chest_front }; TEXOF[B.DPLANKS] = TL.planks_dark; TEXOF[B.GOLDB] = TL.gold_block; TEXOF[B.OBSIDIAN] = TL.obsidian; TEXOF[B.NETHERRACK] = TL.netherrack;
  TEXOF[B.NBRICK] = TL.nether_bricks; TEXOF[B.SOULSAND] = TL.soul_sand; TEXOF[B.SOULSOIL] = TL.soul_soil; TEXOF[B.BASALT] = { top: TL.basalt_top, side: TL.basalt_side }; TEXOF[B.BONE] = { top: TL.bone_top, side: TL.bone_side };
  TEXOF[B.NYLIUM] = { top: TL.nylium_top, bottom: TL.netherrack, side: TL.nylium_side }; TEXOF[B.STEM] = { top: TL.stem_top, side: TL.stem_side }; TEXOF[B.WART] = TL.wart; TEXOF[B.SHROOM] = TL.shroomlight;
  TEXOF[B.QUARTZ] = TL.quartz_ore; TEXOF[B.NGOLD] = TL.ngold_ore; TEXOF[B.MAGMA] = TL.magma; TEXOF[B.ROOTS] = TL.roots; TEXOF[B.VINES] = TL.vines; TEXOF[B.FIRE] = TL.fire; TEXOF[B.SOULFIRE] = TL.soul_fire;
}

/* ---------- monde : un morceau de 64×64 blocs qui flotte au-dessus des nuages ---------- */
const WX = 64, WZ = 64, WY = 56;
// deux dimensions de même taille : le monde en blocs et le Nether. useDim() choisit celle que lisent get(), la lumière, la physique et la caméra
const creerDim = nom => ({ nom, W: new Uint8Array(WX * WY * WZ), SKY: new Uint8Array(WX * WY * WZ), BLK: new Uint8Array(WX * WY * WZ), HM: new Int16Array(WX * WZ), extra: [], groupe: new THREE.Group(), props: new THREE.Group(), carte: null, portail: null });
const DIMS = { overworld: creerDim('overworld'), nether: creerDim('nether') };
let dim = 'overworld', D = DIMS.overworld, W = D.W, SKY = D.SKY, BLK = D.BLK, HM = D.HM, EXTRA_LIGHT = D.extra, props = D.props;
function useDim(n){ dim = n; D = DIMS[n]; W = D.W; SKY = D.SKY; BLK = D.BLK; HM = D.HM; EXTRA_LIGHT = D.extra; props = D.props; }
const idx = (x, y, z) => (y * WZ + z) * WX + x;
const inside = (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < WX && y < WY && z < WZ;
const get = (x, y, z) => inside(x, y, z) ? W[idx(x, y, z)] : 0;
const set = (x, y, z, b) => { if (inside(x, y, z)) W[idx(x, y, z)] = b; };
const perlin = new ImprovedNoise();
const n2 = (x, z) => perlin.noise(x, z, 1.7);
const fbm2 = (x, z) => n2(x, z) * 0.6 + n2(x * 2.1, z * 2.1) * 0.3 + n2(x * 4.3, z * 4.3) * 0.1;
// portail du Nether : coin gauche quand on arrive, cadre d'obsidienne 4×5 tourné vers le point d'arrivée
const NETHER = { x: 6, z0: 55, z1: 58, y: 27 };
const LAKE = { x: 49, z: 35, level: 24 }, CABIN = { x0: 34, x1: 40, z0: 14, z1: 20, y: 27 }, SPAWN = { x: 32.5, z: 57.5 };
function heightAt(x, z){
  let h = 26 + fbm2(x * 0.06, z * 0.06) * 5;
  const dm = Math.hypot(x - 15, z - 15); if (dm < 22) h += Math.pow(1 - dm / 22, 1.5) * 19 + fbm2(x * 0.17, z * 0.17) * 3 * (1 - dm / 22);
  const dl = Math.hypot((x - LAKE.x) / 1.15, z - LAKE.z); if (dl < 12) h += (20.5 - h) * smooth(12, 6.5, dl);
  const cx = clamp(x, 32, 42), cz = clamp(z, 11, 24); h += (27 - h) * smooth(4.5, 0, Math.hypot(x - cx, z - cz));
  h += (26 - h) * smooth(6, 2, Math.hypot(x - SPAWN.x, z - SPAWN.z));
  return Math.round(h);
}
const MINE = [[29.5, 0, 24.5], [22.5, 25, 26.5], [15.5, 20, 25.5], [8.5, 15, 21.5], [9.5, 11, 15.5], [12.5, 9, 11.5]];
const CAVE = { x: 12.5, y: 10.5, z: 10.5, rx: 6.5, ry: 3.4, rz: 5.5, floor: 9 };
const TORCHES = [];
function generate(){
  const r = mulberry32(77);
  for (let z = 0; z < WZ; z++) for (let x = 0; x < WX; x++) {
    const h = heightAt(x, z); HM[z * WX + x] = h;
    const dl = Math.hypot((x - LAKE.x) / 1.15, z - LAKE.z), shore = dl < 10.5 && h <= 25, rocky = h > 40 && n2(x * 0.3, z * 0.3) > -0.1;
    const deep = 9 + Math.round(n2(x * 0.2, z * 0.2) * 1.5);
    for (let y = 0; y <= h; y++) {
      let b;
      if (y === 0 || (y <= 2 && r() < 0.55 - y * 0.15)) b = B.BEDROCK;
      else if (y < h - 3) b = y < deep ? B.DEEP : B.STONE;
      else if (y < h) b = shore ? B.SAND : rocky ? B.STONE : B.DIRT;
      else b = shore ? (h < 22 ? B.GRAVEL : B.SAND) : rocky ? B.STONE : B.GRASS;
      set(x, y, z, b);
    }
    if (dl < 12) for (let y = h + 1; y <= LAKE.level; y++) set(x, y, z, B.WATER);
  }
  // minerais (visibles sur les parois de la mine et les flancs du monde)
  const vein = (x, y, z, b, n) => { for (let k = 0; k < n; k++) { const c = get(x, y, z); if (c === B.STONE || c === B.DEEP) set(x, y, z, b); x += (r() * 3 | 0) - 1; y += (r() * 3 | 0) - 1; z += (r() * 3 | 0) - 1; } };
  for (let k = 0; k < 520; k++) { const x = r() * WX | 0, z = r() * WZ | 0, y = 3 + (r() * 40 | 0), u = r(); if (u < 0.5) vein(x, y, z, B.COAL, 6); else if (u < 0.8 && y < 34) vein(x, y, z, B.IRON, 4); else if (u < 0.93 && y < 16) vein(x, y, z, B.GOLD, 3); }
  for (let k = 0; k < 14; k++) { const x = r() < 0.5 ? (r() < 0.5 ? 0 : WX - 1) : r() * WX | 0, z = x === 0 || x === WX - 1 ? r() * WZ | 0 : (r() < 0.5 ? 0 : WZ - 1), y = 3 + (r() * 5 | 0); vein(x, y, z, B.DIAMOND, 2); }
  // mine : tunnel en pente, torches, grotte, bassin de lave, alcôve de l'objet-portail
  MINE[0][1] = HM[24 * WX + 29] + 1;
  let tc = 0;
  for (let s = 0; s < MINE.length - 1; s++) {
    const a = MINE[s], b = MINE[s + 1], L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.ceil(L / 0.25);
    for (let i = 0; i <= n; i++) {
      const t = i / n, px = a[0] + (b[0] - a[0]) * t, py = a[1] + (b[1] - a[1]) * t, pz = a[2] + (b[2] - a[2]) * t, fy = Math.floor(py);
      for (let z = Math.floor(pz - 2); z <= Math.ceil(pz + 2); z++) for (let x = Math.floor(px - 2); x <= Math.ceil(px + 2); x++) {
        if (Math.hypot(x + 0.5 - px, z + 0.5 - pz) > 1.55) continue;
        for (let y = fy; y <= fy + 3; y++) if (get(x, y, z) !== B.BEDROCK) set(x, y, z, B.AIR);
        if (get(x, fy - 1, z) === B.AIR || get(x, fy - 1, z) === B.WATER) set(x, fy - 1, z, B.COBBLE);
      }
      if (++tc % 22 === 0) { const dx = b[2] - a[2], dz = -(b[0] - a[0]), dl = Math.hypot(dx, dz) || 1; TORCHES.push([Math.floor(px + dx / dl * 1.1), fy, Math.floor(pz + dz / dl * 1.1)]); }
    }
  }
  for (let y = CAVE.floor; y < CAVE.floor + 6; y++) for (let z = 3; z < 18; z++) for (let x = 4; x < 21; x++) {
    const v = ((x + 0.5 - CAVE.x) / CAVE.rx) ** 2 + ((y + 0.5 - CAVE.y) / CAVE.ry) ** 2 + ((z + 0.5 - CAVE.z) / CAVE.rz) ** 2;
    if (v < 1) set(x, y, z, B.AIR);
  }
  for (let z = 3; z < 18; z++) for (let x = 4; x < 21; x++) if (((x + 0.5 - CAVE.x) / CAVE.rx) ** 2 + ((z + 0.5 - CAVE.z) / CAVE.rz) ** 2 < 1.05) set(x, CAVE.floor - 1, z, B.DEEP);
  for (const [x, z] of [[16, 13], [17, 13], [16, 14], [17, 14]]) set(x, CAVE.floor - 1, z, B.LAVA);
  for (const [x, z] of [[15, 12], [16, 12], [17, 12], [18, 12], [15, 13], [18, 13], [15, 14], [18, 14], [15, 15], [16, 15], [17, 15], [18, 15]]) if (get(x, CAVE.floor - 1, z) === B.DEEP) set(x, CAVE.floor - 1, z, B.COBBLE);
  for (let z = 4; z <= 5; z++) for (let y = CAVE.floor; y <= CAVE.floor + 1; y++) set(12, y, z, B.AIR);
  for (let z = 2; z <= 3; z++) for (let x = 10; x <= 14; x++) for (let y = CAVE.floor; y <= CAVE.floor + 2; y++) set(x, y, z, B.AIR);
  for (let z = 2; z <= 5; z++) for (let x = 10; x <= 14; x++) if (!SOLID[get(x, CAVE.floor - 1, z)]) set(x, CAVE.floor - 1, z, B.DEEP);
  TORCHES.push([9, CAVE.floor, 7], [18, CAVE.floor, 8], [8, CAVE.floor, 14], [14, CAVE.floor, 16]);
  // cabane
  const C = CABIN;
  for (let z = C.z0; z <= C.z1; z++) for (let x = C.x0; x <= C.x1; x++) {
    const edge = x === C.x0 || x === C.x1 || z === C.z0 || z === C.z1, corner = (x === C.x0 || x === C.x1) && (z === C.z0 || z === C.z1);
    set(x, C.y, z, edge ? B.COBBLE : B.PLANKS);
    for (let y = C.y + 1; y <= C.y + 4; y++) set(x, y, z, !edge ? B.AIR : corner ? B.LOG : (y === C.y + 4 ? B.LOG : B.PLANKS));
  }
  for (let k = 0; k < 5; k++) for (let z = C.z0 - 1 + k; z <= C.z1 + 1 - k; z++) for (let x = C.x0 - 1 + k; x <= C.x1 + 1 - k; x++) {
    const shell = k === 4 || x === C.x0 - 1 + k || x === C.x1 + 1 - k || z === C.z0 - 1 + k || z === C.z1 + 1 - k;
    if (shell) set(x, C.y + 5 + k, z, B.DPLANKS);
  }
  for (const [x, y, z] of [[C.x0, 29, 17], [C.x0, 30, 17], [C.x1, 29, 17], [C.x1, 30, 17], [36, 29, C.z0], [36, 30, C.z0], [39, 29, C.z0], [39, 30, C.z0], [35, 29, C.z1], [35, 30, C.z1], [39, 29, C.z1], [39, 30, C.z1]]) set(x, y, z, B.GLASS);
  set(37, 28, C.z1, B.AIR); set(37, 29, C.z1, B.AIR);
  set(35, 28, 15, B.CRAFT); set(36, 28, 15, B.BOOKS); set(36, 29, 15, B.BOOKS); set(35, 28, 19, B.CHEST); set(39, 28, 19, B.BOOKS);
  TORCHES.push([39, 28, 17], [36, 28, 21], [38, 28, 21]);
  // bloc musical posé sur de la laine
  set(41, 27, 23, B.WOOL); set(41, 28, 23, B.NOTE);
  // Far Lands : colonnes déformées au bord nord
  for (let z = 0; z <= 2; z++) for (let x = 26; x <= 44; x++) {
    const top = 31 + Math.round(Math.abs(Math.sin(x * 1.7 + z * 0.6)) * 9 + (x % 3) * 1.5);
    for (let y = HM[z * WX + x] + 1; y <= Math.min(WY - 2, top); y++) { if ((x * 7 + y * 3 + z * 5) % 11 === 0) continue; set(x, y, z, y === top ? B.GRASS : ((y >> 1) + x) % 4 === 0 ? B.DIRT : B.STONE); }
  }
  // chemin de gravier
  const path = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) * 2); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), z = Math.round(z0 + (z1 - z0) * i / n); for (const [dx, dz] of [[0, 0], [1, 0]]) { const h = HM[(z + dz) * WX + x + dx]; if (get(x + dx, h, z + dz) === B.GRASS) set(x + dx, h, z + dz, B.GRAVEL); } } };
  path(32, 61, 32, 26); path(32, 26, 29, 24); path(32, 22, 37, 22);
  set(37, 27, 21, B.GRAVEL);
  // arbres et plantes
  const reserved = (x, z) => (x >= 30 && x <= 44 && z >= 10 && z <= 26) || Math.hypot((x - LAKE.x) / 1.15, z - LAKE.z) < 12.5 || Math.hypot(x - SPAWN.x, z - SPAWN.z) < 7 || (Math.abs(x - 32.5) < 3 && z > 22) || Math.hypot(x - 29, z - 24.5) < 5 || (z < 10 && x > 23 && x < 47) || x < 2 || z < 2 || x > 61 || z > 61 || DATA.points.some(p => p.scene !== 'nether' && Math.hypot(p.x - x, p.z - z) < 3.5) || Math.hypot(x - 15, z - 15) < 3.5;
  let placed = 0;
  for (let k = 0; k < 900 && placed < 26; k++) {
    const x = 2 + (r() * 60 | 0), z = 2 + (r() * 60 | 0), h = HM[z * WX + x];
    if (reserved(x, z) || get(x, h, z) !== B.GRASS) continue;
    const th = 4 + (r() * 3 | 0);
    set(x, h, z, B.DIRT);
    for (let y = h + 1; y <= h + th; y++) set(x, y, z, B.LOG);
    for (let y = h + th - 2; y <= h + th + 1; y++) { const rad = y >= h + th ? 1 : 2; for (let dz = -rad; dz <= rad; dz++) for (let dx = -rad; dx <= rad; dx++) { if (Math.abs(dx) === rad && Math.abs(dz) === rad && (rad === 1 ? y === h + th + 1 : r() < 0.6)) continue; if (get(x + dx, y, z + dz) === B.AIR) set(x + dx, y, z + dz, B.LEAVES); } }
    placed++;
  }
  for (let z = 1; z < WZ - 1; z++) for (let x = 1; x < WX - 1; x++) {
    const h = HM[z * WX + x]; if (get(x, h, z) !== B.GRASS || get(x, h + 1, z) !== B.AIR) continue;
    const u = r(); if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 4) continue;
    if (u < 0.09) set(x, h + 1, z, B.TALLGRASS); else if (u < 0.105) set(x, h + 1, z, B.POPPY); else if (u < 0.12) set(x, h + 1, z, B.DANDELION);
  }
  // portail du Nether : terrain aplani, un peu de netherrack au pied, cadre d'obsidienne
  { const N = NETHER, cz = (N.z0 + N.z1) / 2;
    for (let z = N.z0 - 4; z <= N.z1 + 4; z++) for (let x = N.x - 4; x <= N.x + 4; x++) {
      const e = ((x + 0.5 - (N.x + 0.5)) / 3.6) ** 2 + ((z + 0.5 - (cz + 0.5)) / 4.6) ** 2; if (e > 1) continue;
      for (let y = N.y - 4; y < N.y - 1; y++) if (!SOLID[get(x, y, z)]) set(x, y, z, B.DIRT);
      const hh = (Math.imul(x, 374761393) ^ Math.imul(z, 668265263) ^ Math.imul(x * z, 1274126177)) >>> 0, nr = Math.hypot(x - N.x, z - cz) < 2.7 - (hh % 13) / 13 && (hh >>> 8) % 100 < 55;
      set(x, N.y - 1, z, nr ? B.NETHERRACK : B.GRASS);
      for (let y = N.y; y < N.y + 9; y++) set(x, y, z, B.AIR);
      HM[z * WX + x] = N.y - 1;
    }
    for (let z = N.z0; z <= N.z1; z++) for (let y = N.y; y <= N.y + 4; y++) {
      const cadre = z === N.z0 || z === N.z1 || y === N.y || y === N.y + 4;
      set(N.x, y, z, cadre ? B.OBSIDIAN : B.AIR);
      if (!cadre) EXTRA_LIGHT.push([N.x, y, z, 11]); // le portail éclaire autour de lui (niveau 11, comme dans le jeu)
    }
  }
  for (const [x, y, z] of TORCHES) if (get(x, y, z) === B.AIR && SOLID[get(x, y - 1, z)]) set(x, y, z, B.TORCH);
  // cellules des points : air (le modèle est un objet à part)
  set(12, CAVE.floor, 2, B.TORCH); // l'alcôve du fond de la mine est vide : l'objet-portail est passé dans le Nether
  for (const p of DATA.points) if (p.scene !== 'nether' && p.y !== undefined && p.modele !== 'blocmusical') { set(p.x, p.y, p.z, B.AIR); if (p.modele === 'minerai' && !SOLID[get(p.x, p.y - 1, p.z)]) set(p.x, p.y - 1, p.z, B.DEEP); }
}

/* ---------- le Nether : même taille, organisé autrement ----------
   Une caverne fermée de netherrack : le portail de retour au même endroit que dans le monde en blocs (coin sud-ouest),
   une mer de lave au centre traversée par le pont d'une forteresse (l'objet-portail est sous son abri, au nord),
   une vallée de sable des âmes au nord-ouest (basalte, fossiles, feu des âmes) et une forêt carmin au sud-est. */
const NPORT = { x: 6, z0: 55, z1: 58, y: 21 }, NLAVE = 14;
const NPONT = { x0: 30, x1: 32, z0: 13, z1: 40, y: 20 }, NFORT = { x0: 25, x1: 37, z0: 5, z1: 12, y: 20 };
const NSOL = 20, NMER = { x: 33, z: 25 };
const distSeg = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
const nCouloir = (x, z) => Math.min(distSeg(x, z, NPORT.x + 2, 56.5, 31, 43), distSeg(x, z, 31, 43, 31, 40));
const nAme = (x, z) => smooth(27, 15, x) * smooth(38, 26, z) + n2(x * 0.21 + 3, z * 0.21) * 0.25 > 0.5;
const nCarmin = (x, z) => smooth(37, 46, x) * smooth(40, 47, z) + n2(x * 0.19, z * 0.19 + 9) * 0.25 > 0.5;
function nSol(x, z){
  let h = NSOL + fbm2(x * 0.06 + 40, z * 0.06 + 40) * 4.5;
  const dl = Math.hypot((x - NMER.x) / 1.3, z - NMER.z); h += (9 - h) * smooth(15, 9.5, dl); // mer de lave
  h += (NSOL - h) * smooth(5, 2, nCouloir(x, z)); // chemin du portail à la tête du pont
  h += (NSOL - h) * smooth(6.5, 3, Math.hypot(x - NPORT.x, z - 56.5)); // terre-plein du portail
  const df = Math.hypot(Math.max(NFORT.x0 - x, 0, x - NFORT.x1), Math.max(NFORT.z0 - z, 0, z - NFORT.z1)); h += (NSOL - 1 - h) * smooth(4, 0, df);
  const d = Math.min(x, z, WX - 1 - x, WZ - 1 - z); if (d < 5) h += (5 - d) ** 2 * 1.7 + n2(x * 0.4, z * 0.4) * 2; // les bords remontent en falaises
  return Math.round(h);
}
function nPlafond(x, z){ const dl = Math.hypot((x - NMER.x) / 1.3, z - NMER.z); return Math.min(WY - 3, Math.round(45 + fbm2(x * 0.09 + 7, z * 0.09 + 3) * 4 + 4 * smooth(18, 6, dl))); }
function generateNether(){
  const r = mulberry32(666), PL = new Int16Array(WX * WZ);
  for (let z = 0; z < WZ; z++) for (let x = 0; x < WX; x++) {
    const h = nSol(x, z), c = nPlafond(x, z), ame = nAme(x, z), carmin = nCarmin(x, z); HM[z * WX + x] = h; PL[z * WX + x] = c;
    for (let y = 0; y < WY; y++) {
      let b;
      if (y === 0 || y === WY - 1 || (y <= 2 && r() < 0.5 - y * 0.15) || (y >= WY - 3 && r() < 0.5 - (WY - 1 - y) * 0.15)) b = B.BEDROCK;
      else if (h >= c - 2 || y >= c) b = B.NETHERRACK;
      else if (y <= h) b = y === h && carmin ? B.NYLIUM : ame && y > h - 3 ? (y === h && r() < 0.55 ? B.SOULSAND : B.SOULSOIL) : B.NETHERRACK;
      else b = y <= NLAVE ? B.LAVA : B.AIR;
      set(x, y, z, b);
    }
  }
  // minerais de quartz et d'or dans le netherrack (parois, plafond)
  const veine = (x, y, z, b, n) => { for (let k = 0; k < n; k++) { if (get(x, y, z) === B.NETHERRACK) set(x, y, z, b); x += (r() * 3 | 0) - 1; y += (r() * 3 | 0) - 1; z += (r() * 3 | 0) - 1; } };
  for (let k = 0; k < 420; k++) veine(r() * WX | 0, 3 + (r() * 50 | 0), r() * WZ | 0, r() < 0.7 ? B.QUARTZ : B.NGOLD, 4);
  // magma sur les rives de la mer de lave
  for (let z = 1; z < WZ - 1; z++) for (let x = 1; x < WX - 1; x++) { const h = HM[z * WX + x]; if (h >= NLAVE - 2 && h <= NLAVE + 2 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dz]) => get(x + dx, NLAVE, z + dz) === B.LAVA) && r() < 0.55) set(x, h, z, B.MAGMA); }
  const zoneFort = (x, z) => x >= NFORT.x0 - 3 && x <= NFORT.x1 + 3 && z <= NFORT.z1 + 3, zonePont = (x, z) => x >= NPONT.x0 - 3 && x <= NPONT.x1 + 3 && z >= NPONT.z0 - 1 && z <= NPONT.z1 + 4;
  const libre = (x, z, m = 3) => nCouloir(x, z) > m && Math.hypot(x - NPORT.x, z - 56.5) > 7 && !zoneFort(x, z) && !zonePont(x, z) && DATA.points.every(p => p.scene !== 'nether' || Math.hypot(p.x - x, p.z - z) > 3);
  // stalactites qui pendent du plafond
  for (let k = 0; k < 34; k++) { const x = 3 + (r() * 58 | 0), z = 3 + (r() * 58 | 0), c = PL[z * WX + x], L = 3 + (r() * 8 | 0), R = 1 + r() * 1.6;
    for (let i = 0; i < L; i++) { const rad = R * (1 - i / L) + 0.3; for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) if (dx * dx + dz * dz <= rad * rad) { const y = c - 1 - i; if (get(x + dx, y, z + dz) === B.AIR) set(x + dx, y, z + dz, B.NETHERRACK); } } }
  // grappes de pierre lumineuse accrochées au plafond
  for (let k = 0; k < 16; k++) { const x = 4 + (r() * 56 | 0), z = 4 + (r() * 56 | 0), c = PL[z * WX + x], R = 1.2 + r() * 1.3;
    for (let dy = 0; dy < 4; dy++) for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) { if (dx * dx + dz * dz + dy * dy * 1.6 > R * R + r() * 1.5) continue; for (let y = c - 1; y > c - 7; y--) if (get(x + dx, y, z + dz) === B.AIR) { if (get(x + dx, y + 1, z + dz) !== B.AIR) set(x + dx, y - dy, z + dz, B.GLOW); break; } } }
  // cascades de lave qui tombent du plafond dans la mer
  for (const [x, z] of [[19, 27], [46, 22]]) { const c = PL[z * WX + x]; for (let y = c + 1; y > NLAVE; y--) if (get(x, y, z) !== B.BEDROCK) set(x, y, z, B.LAVA); }
  // vallée des âmes : piliers de basalte, fossiles, feu des âmes
  for (let k = 0, n = 0; k < 300 && n < 9; k++) { const x = 3 + (r() * 22 | 0), z = 3 + (r() * 32 | 0); if (!nAme(x, z) || !libre(x, z, 4)) continue; const w = r() < 0.4 ? 2 : 1;
    for (let dz = 0; dz < w; dz++) for (let dx = 0; dx < w; dx++) { const h = HM[(z + dz) * WX + x + dx], c = PL[(z + dz) * WX + x + dx]; for (let y = h + 1; y < c + 1; y++) set(x + dx, y, z + dz, B.BASALT); } n++; }
  for (const [x0, z0, L] of [[6, 14, 9], [12, 28, 7]]) { const y0 = HM[z0 * WX + x0] + 4;
    for (let i = 0; i < L; i++) { set(x0 + i, y0, z0, B.BONE); if (i % 2 === 0) for (const s of [-1, 1]) { set(x0 + i, y0, z0 + s, B.BONE); set(x0 + i, y0 - 1, z0 + s * 2, B.BONE); for (let y = y0 - 2; y > HM[(z0 + s * 2) * WX + x0 + i]; y--) set(x0 + i, y, z0 + s * 2, B.BONE); } } }
  for (let z = 2; z < WZ - 2; z++) for (let x = 2; x < WX - 2; x++) { const h = HM[z * WX + x], b = get(x, h, z), a = get(x, h + 1, z) === B.AIR; if (!a || !libre(x, z, 2)) continue;
    if ((b === B.SOULSOIL || b === B.SOULSAND) && r() < 0.035) set(x, h + 1, z, B.SOULFIRE);
    else if (b === B.NYLIUM && r() < 0.22) set(x, h + 1, z, B.ROOTS);
    else if (b === B.NETHERRACK && h > NLAVE + 1 && r() < 0.012) set(x, h + 1, z, B.FIRE); }
  // forêt carmin : champignons géants (pied, chapeau de verrues, lumichampignons, lianes qui pendent)
  for (let k = 0, n = 0; k < 400 && n < 9; k++) { const x = 40 + (r() * 20 | 0), z = 42 + (r() * 18 | 0), h = HM[z * WX + x]; if (!nCarmin(x, z) || !libre(x, z, 3) || get(x, h, z) !== B.NYLIUM || get(x, h + 1, z) === B.STEM) continue;
    const th = 5 + (r() * 4 | 0), R = 2 + (r() < 0.5 ? 1 : 0);
    for (let y = h + 1; y <= h + th; y++) set(x, y, z, B.STEM);
    for (let dy = 0; dy < 3; dy++) { const rad = R - dy * 0.7; for (let dz = -R; dz <= R; dz++) for (let dx = -R; dx <= R; dx++) { const dd = Math.hypot(dx, dz); if (dd > rad + 0.4) continue; const y = h + th - 1 + dy; if (get(x + dx, y, z + dz) !== B.AIR) continue; if (dy === 0 && dd < rad - 0.9) continue; set(x + dx, y, z + dz, r() < 0.1 ? B.SHROOM : B.WART); if (dy === 0 && dd > rad - 0.9 && r() < 0.45) for (let v = 1; v <= 1 + (r() * 3 | 0); v++) if (get(x + dx, y - v, z + dz) === B.AIR) set(x + dx, y - v, z + dz, B.VINES); } } n++; }
  // forteresse : pont de briques au-dessus de la lave, plateforme avec un abri où repose l'objet-portail
  const P0 = NPONT, F = NFORT;
  for (let z = P0.z0; z <= P0.z1 + 1; z++) {
    for (let x = P0.x0; x <= P0.x1; x++) { set(x, P0.y, z, B.NBRICK); for (let y = P0.y + 1; y < P0.y + 5; y++) set(x, y, z, B.AIR); }
    if (z > P0.z0 && z < P0.z1) for (const x of [P0.x0 - 1, P0.x1 + 1]) { set(x, P0.y, z, B.NBRICK); set(x, P0.y + 1, z, B.NBRICK); } // parapets
    const m = (z - P0.z0) % 6; // une pile jusqu'au fond de la lave tous les 6 blocs, une arche de chaque côté
    if (m >= 1 && m <= 3) for (let x = P0.x0 - 1; x <= P0.x1 + 1; x++) for (let y = P0.y - 1; y > 0; y--) { const b = get(x, y, z); if (b !== B.AIR && b !== B.LAVA) break; set(x, y, z, B.NBRICK); if (m !== 2 && y <= P0.y - 2) break; }
  }
  for (let z = F.z0; z <= F.z1; z++) for (let x = F.x0; x <= F.x1; x++) {
    set(x, F.y, z, B.NBRICK); for (let y = F.y + 1; y < F.y + 8; y++) set(x, y, z, B.AIR);
    const bord = x === F.x0 || x === F.x1 || z === F.z0 || z === F.z1, porte = z === F.z1 && x >= P0.x0 && x <= P0.x1;
    if (bord && !porte) set(x, F.y + 1, z, B.NBRICK);
    if ((x === F.x0 || x === F.x1 || x === 31) && (z === F.z0 || z === F.z1)) for (let y = F.y - 1; y > 0 && !SOLID[get(x, y, z)]; y--) set(x, y, z, B.NBRICK);
  }
  for (let z = F.z0 + 1; z < F.z1; z++) for (let x = F.x0 + 1; x < F.x1; x++) for (let y = F.y - 1; y > F.y - 4 && !SOLID[get(x, y, z)]; y--) set(x, y, z, B.NBRICK);
  for (const [x, z] of [[28, 6], [34, 6], [28, 10], [34, 10]]) for (let y = F.y + 1; y <= F.y + 5; y++) set(x, y, z, B.NBRICK);
  for (let z = 5; z <= 11; z++) for (let x = 27; x <= 35; x++) set(x, F.y + 6, z, B.NBRICK);
  for (const [x, z] of [[F.x0, F.z0], [F.x1, F.z0], [F.x0, F.z1], [F.x1, F.z1]]) set(x, F.y + 2, z, B.FIRE); // braseros aux quatre coins
  // portail de retour : terre-plein dégagé, cadre d'obsidienne au même endroit que dans le monde en blocs
  { const N = NPORT, cz = (N.z0 + N.z1) / 2;
    for (let z = N.z0 - 4; z <= N.z1 + 4; z++) for (let x = N.x - 4; x <= N.x + 4; x++) { if (((x - N.x) / 4.6) ** 2 + ((z + 0.5 - cz - 0.5) / 5.6) ** 2 > 1) continue; set(x, N.y - 1, z, B.NETHERRACK); for (let y = N.y; y < N.y + 9; y++) set(x, y, z, B.AIR); HM[z * WX + x] = N.y - 1; }
    for (let z = N.z0; z <= N.z1; z++) for (let y = N.y; y <= N.y + 4; y++) { const cadre = z === N.z0 || z === N.z1 || y === N.y || y === N.y + 4; set(N.x, y, z, cadre ? B.OBSIDIAN : B.AIR); if (!cadre) EXTRA_LIGHT.push([N.x, y, z, 11]); } }
  // cellules des points : air
  for (const p of DATA.points) if (p.scene === 'nether') { const y = p.y ?? groundY(p.x, p.z); for (let k = 0; k < 2; k++) if (!SOLID[get(p.x, y + k, p.z)] || KIND[get(p.x, y + k, p.z)] === 'cross') set(p.x, y + k, p.z, B.AIR); }
}
// pierre précise des points de la cabane et des grottes, hauteur du sol ailleurs
const groundY = (x, z) => { let y = WY - 1; if (dim === 'nether') while (y > 0 && SOLID[get(x, y, z)]) y--; for (; y >= 0; y--) { const b = get(x, y, z); if (SOLID[b] && b !== B.LEAVES) return y + 1; } return 0; };

/* ---------- lumière par blocs : ciel (15 en plein air) et sources (torches, lave) ---------- */
function computeLight(ciel = true){
  SKY.fill(0); BLK.fill(0);
  const q = new Int32Array(W.length * 2); let qh = 0, qt = 0;
  if (ciel) for (let z = 0; z < WZ; z++) for (let x = 0; x < WX; x++) {
    let lv = 15;
    for (let y = WY - 1; y >= 0; y--) { const b = W[idx(x, y, z)]; if (OPAQUE[b]) break; if (b === B.LEAVES || b === B.WATER) lv = Math.max(0, lv - SKYCOST[b]); SKY[idx(x, y, z)] = lv; q[qt++] = idx(x, y, z); }
  }
  // les flancs du monde reçoivent la lumière du ciel
  if (ciel) for (let y = 0; y < WY; y++) for (let i = 0; i < WX; i++) for (const [x, z] of [[i, 0], [i, WZ - 1], [0, i], [WX - 1, i]]) { const k = idx(x, y, z); if (!OPAQUE[W[k]] && SKY[k] < 14) { SKY[k] = 14; q[qt++] = k; } }
  const spread = (L) => {
    while (qh < qt) {
      const k = q[qh++], lv = L[k]; if (lv <= 1) continue;
      const x = k % WX, z = Math.floor(k / WX) % WZ, y = Math.floor(k / (WX * WZ));
      for (const [dx, dy, dz] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
        const nx = x + dx, ny = y + dy, nz = z + dz; if (!inside(nx, ny, nz)) continue;
        const nk = idx(nx, ny, nz), b = W[nk]; if (OPAQUE[b]) continue;
        const nl = lv - SKYCOST[b]; if (nl > L[nk]) { L[nk] = nl; q[qt++] = nk; }
      }
    }
  };
  spread(SKY);
  qh = qt = 0;
  for (let k = 0; k < W.length; k++) { const e = EMIT[W[k]]; if (e) { BLK[k] = e; q[qt++] = k; } }
  for (const [x, y, z, lv] of EXTRA_LIGHT) { const k = idx(x, y, z); if (BLK[k] < lv) { BLK[k] = lv; q[qt++] = k; } }
  spread(BLK);
}
const skyAt = (x, y, z) => inside(x, y, z) ? SKY[idx(x, y, z)] : 15;
const blkAt = (x, y, z) => inside(x, y, z) ? BLK[idx(x, y, z)] : 0;

/* ---------- maillage : faces visibles, ombrage par face, occlusion ambiante, lumière lissée ---------- */
const FACES = [
  { n: [1, 0, 0], c: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], s: 0.6 },
  { n: [-1, 0, 0], c: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], s: 0.6 },
  { n: [0, 1, 0], c: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], s: 1.0 },
  { n: [0, -1, 0], c: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], s: 0.5 },
  { n: [0, 0, 1], c: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], s: 0.8 },
  { n: [0, 0, -1], c: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], s: 0.8 },
];
const UVS = [[0, 1], [1, 1], [1, 0], [0, 0]];
const AOV = [0.5, 0.68, 0.84, 1];
function newBuf(){ return { p: [], t: [], l: [], i: [] }; }
function finish(buf){
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(buf.p, 3));
  g.setAttribute('aTex', new THREE.Float32BufferAttribute(buf.t, 4));
  g.setAttribute('aLight', new THREE.Float32BufferAttribute(buf.l, 4));
  g.setIndex(buf.i); g.computeBoundingSphere(); return g;
}
function quad(buf, pts, uvs, layer, em, lights, flip){
  const base = buf.p.length / 3;
  for (let c = 0; c < 4; c++) { buf.p.push(pts[c][0], pts[c][1], pts[c][2]); buf.t.push(uvs[c][0], uvs[c][1], layer, em); buf.l.push(lights[c][0], lights[c][1], lights[c][2], lights[c][3]); }
  if (flip) buf.i.push(base + 1, base + 2, base + 3, base + 1, base + 3, base); else buf.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
}
const OPq = (x, y, z) => OPAQUE[get(x, y, z)];
function vertLight(x, y, z, F, cc){
  const n = F.n, ox = x + n[0], oy = y + n[1], oz = z + n[2];
  const ax = n[0] ? [1, 2] : n[1] ? [0, 2] : [0, 1];
  const d1 = [0, 0, 0], d2 = [0, 0, 0]; d1[ax[0]] = cc[ax[0]] ? 1 : -1; d2[ax[1]] = cc[ax[1]] ? 1 : -1;
  const s1 = OPq(ox + d1[0], oy + d1[1], oz + d1[2]), s2 = OPq(ox + d2[0], oy + d2[1], oz + d2[2]), cr = OPq(ox + d1[0] + d2[0], oy + d1[1] + d2[1], oz + d1[2] + d2[2]);
  const ao = s1 && s2 ? 0 : 3 - (s1 + s2 + cr);
  let sk = skyAt(ox, oy, oz), bl = blkAt(ox, oy, oz), cnt = 1;
  if (!s1) { sk += skyAt(ox + d1[0], oy + d1[1], oz + d1[2]); bl += blkAt(ox + d1[0], oy + d1[1], oz + d1[2]); cnt++; }
  if (!s2) { sk += skyAt(ox + d2[0], oy + d2[1], oz + d2[2]); bl += blkAt(ox + d2[0], oy + d2[1], oz + d2[2]); cnt++; }
  if (!cr && !(s1 && s2)) { sk += skyAt(ox + d1[0] + d2[0], oy + d1[1] + d2[1], oz + d1[2] + d2[2]); bl += blkAt(ox + d1[0] + d2[0], oy + d1[1] + d2[1], oz + d1[2] + d2[2]); cnt++; }
  return [ao, sk / cnt / 15, bl / cnt / 15];
}
function faceVisible(b, nb){ if (OPAQUE[nb]) return false; if (nb === b && (b === B.LEAVES || b === B.GLASS || b === B.WATER || b === B.LAVA)) return false; return true; }
function buildTerrain(){
  const main = newBuf(), water = newBuf(), ferme = dim === 'nether' ? B.NETHERRACK : B.AIR; // le Nether est une caverne close : ses faces extérieures ne se voient jamais
  for (let y = 0; y < WY; y++) for (let z = 0; z < WZ; z++) for (let x = 0; x < WX; x++) {
    const b = W[idx(x, y, z)]; if (!b) continue;
    const kind = KIND[b];
    if (kind === 'cross') {
      const r = mulberry32(idx(x, y, z)), ox = (r() - 0.5) * 0.3, oz = (r() - 0.5) * 0.3, L = [skyAt(x, y, z) / 15, blkAt(x, y, z) / 15, 1, 0.9], lay = texFor(b, 0);
      const A = [[x + 0.15 + ox, y, z + 0.15 + oz], [x + 0.85 + ox, y, z + 0.85 + oz], [x + 0.85 + ox, y + 0.95, z + 0.85 + oz], [x + 0.15 + ox, y + 0.95, z + 0.15 + oz]];
      const Bq = [[x + 0.85 + ox, y, z + 0.15 + oz], [x + 0.15 + ox, y, z + 0.85 + oz], [x + 0.15 + ox, y + 0.95, z + 0.85 + oz], [x + 0.85 + ox, y + 0.95, z + 0.15 + oz]];
      const em = EMIT[b] ? 1 : 0;
      for (const Q of [A, Bq]) { quad(main, Q, UVS, lay, em, [L, L, L, L]); quad(main, [Q[1], Q[0], Q[3], Q[2]], UVS, lay, em, [L, L, L, L]); }
      continue;
    }
    if (kind === 'torch') { boxInto(main, [x + 7 / 16, y, z + 7 / 16], [x + 9 / 16, y + 10 / 16, z + 9 / 16], TL.torch, 0, [skyAt(x, y, z) / 15, 1]); boxInto(main, [x + 6.5 / 16, y + 10 / 16, z + 6.5 / 16], [x + 9.5 / 16, y + 13 / 16, z + 9.5 / 16], TL.flame, 1, [1, 1]); continue; }
    const liquid = kind === 'liquid', buf = b === B.WATER ? water : main, topH = liquid && get(x, y + 1, z) !== b ? 0.88 : 1;
    for (let f = 0; f < 6; f++) {
      const F = FACES[f], ix = x + F.n[0], iy = y + F.n[1], iz = z + F.n[2], nb = inside(ix, iy, iz) ? W[idx(ix, iy, iz)] : ferme;
      if (!faceVisible(b, nb)) continue;
      if (b === B.WATER && nb !== B.AIR && KIND[nb] !== 'cross' && nb !== B.TORCH) continue;
      const lay = texFor(b, f), em = EMIT[b] && b !== B.TORCH ? 1 : 0;
      const pts = [], lights = [], ao = [];
      for (let c = 0; c < 4; c++) {
        const cc = F.c[c]; pts.push([x + cc[0], y + (cc[1] ? topH : 0), z + cc[2]]);
        const [a, sk, bl] = vertLight(x, y, z, F, cc); ao.push(a); lights.push([sk, bl, liquid ? 1 : AOV[a], F.s]);
      }
      quad(buf, pts, UVS, lay, em, lights, ao[1] + ao[3] > ao[0] + ao[2]);
    }
  }
  return { main: finish(main), water: finish(water) };
}
// boîte texturée (torches, accessoires) : lumière constante, ombrage par face
function boxInto(buf, mn, mx, lay, em, light, layers){
  for (let f = 0; f < 6; f++) {
    const F = FACES[f], pts = F.c.map(c => [c[0] ? mx[0] : mn[0], c[1] ? mx[1] : mn[1], c[2] ? mx[2] : mn[2]]);
    const ax = F.n[0] ? [2, 1] : F.n[1] ? [0, 2] : [0, 1], du = (mx[ax[0]] - mn[ax[0]]), dv = (mx[ax[1]] - mn[ax[1]]);
    const uvs = [[0, dv], [du, dv], [du, 0], [0, 0]], L = [light[0], light[1], 1, F.s];
    quad(buf, pts, uvs, layers ? (layers[f] ?? layers.side ?? lay) : lay, em, [L, L, L, L]);
  }
}

/* ---------- matériau des blocs (texture en tableau : aucun débordement entre tuiles) ---------- */
const terrainU = { uLave: { value: -9 }, uAtlas: { value: null }, uSky: { value: new THREE.Color(1, 1, 1) }, uAmb: { value: new THREE.Color(0.05, 0.05, 0.07) }, uFogC: { value: new THREE.Color() }, uFogN: { value: 60 }, uFogF: { value: 190 }, uTime: { value: 0 } };
function terrainMaterial(water = false){
  return new THREE.ShaderMaterial({
    uniforms: { ...terrainU, uWater: { value: water ? 1 : 0 } }, transparent: water, depthWrite: !water, side: water ? THREE.DoubleSide : THREE.FrontSide,
    vertexShader: `attribute vec4 aTex; attribute vec4 aLight; varying vec4 vTex; varying vec4 vL; varying float vFog;
      void main(){ vTex = aTex; vL = aLight; vec4 mv = modelViewMatrix * vec4(position, 1.0); vFog = -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `precision highp sampler2DArray;
      uniform sampler2DArray uAtlas; uniform vec3 uSky, uAmb, uFogC; uniform float uFogN, uFogF, uTime, uWater, uLave;
      varying vec4 vTex; varying vec4 vL; varying float vFog;
      void main(){
        vec2 uv = vTex.xy; if (uWater > 0.5) uv += vec2(uTime * 0.04, uTime * 0.07);
        if (abs(vTex.z - uLave) < 0.5) uv += vec2(sin(uTime * 0.3) * 0.08, uTime * 0.035);
        vec4 t = texture(uAtlas, vec3(uv, vTex.z));
        if (uWater < 0.5 && t.a < 0.5) discard;
        vec3 sky = uSky * pow(vL.x, 1.5), blk = vec3(1.0, 0.8, 0.55) * pow(vL.y, 1.6) * 1.15;
        vec3 lc = (max(sky, blk) + uAmb) * vL.z * vL.w;
        vec3 col = t.rgb * mix(lc, vec3(1.0), vTex.w);
        col = mix(col, uFogC, smoothstep(uFogN, uFogF, vFog));
        gl_FragColor = vec4(col, uWater > 0.5 ? 0.78 : 1.0);
        #include <colorspace_fragment>
      }`
  });
}
let terrainMat, waterMat;

/* ---------- ciel, soleil, lune, étoiles, nuages en blocs ---------- */
const AMB = {
  jour: { nom: 'Jour', top: '#5d93ff', hor: '#b9d4ff', fog: '#b9d4ff', sky: [1, 1, 1], amb: [0.05, 0.05, 0.07], sun: 1, stars: 0, hemi: 1.15, dir: 1.6, cloud: '#ffffff', sunC: '#fff8c8' },
  aurore: { nom: 'Coucher de soleil', top: '#5a6fc4', hor: '#f4a46a', fog: '#e8a37a', sky: [0.95, 0.72, 0.55], amb: [0.05, 0.04, 0.06], sun: 0.25, stars: 0.15, hemi: 0.9, dir: 1.2, cloud: '#ffd2b8', sunC: '#ffb060' },
  nuit: { nom: 'Nuit', top: '#03050f', hor: '#121a33', fog: '#0d1428', sky: [0.34, 0.38, 0.58], amb: [0.04, 0.04, 0.06], sun: -1, stars: 1, hemi: 0.25, dir: 0.18, cloud: '#3d4766', sunC: '#e6ecff' },
};
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } };
let sunMesh, moonMesh, stars, cloudsUp, cloudsDown, hemi, sunL, warmL, objLight = null;
function buildSky(){
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `uniform vec3 top, hor; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(hor, top, pow(min(h * 1.6, 1.0), 0.8)) : mix(hor, hor * 0.85, min(-h * 3.0, 1.0)); gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }` }));
  sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
  const sq = (c, s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: c, fog: false, transparent: true, depthWrite: false })); m.renderOrder = -9; scene.add(m); return m; };
  sunMesh = sq('#fff8c8', 70); moonMesh = sq('#e6ecff', 46);
  const sp = new Float32Array(1500 * 3), r = mulberry32(5);
  for (let i = 0; i < 1500; i++) { const u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u); sp.set([Math.cos(a) * s * 800, Math.abs(u) * 800, Math.sin(a) * s * 800], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  stars.renderOrder = -9; stars.frustumCulled = false; scene.add(stars);
  // nuages plats et rectangulaires, en deux couches (au-dessus et sous le monde flottant)
  const box = new THREE.BoxGeometry(12, 4, 12), cols = [];
  for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) { const k = f === 2 ? 1 : f === 3 ? 0.78 : 0.9; cols.push(k, k, k); }
  box.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const mk = (y, seed, op) => {
    const r2 = mulberry32(seed), pos = [];
    for (let gz = -20; gz < 20; gz++) for (let gx = -20; gx < 20; gx++) if (perlin.noise(gx * 0.22 + seed, gz * 0.22, 3.3) > 0.12 + r2() * 0.05) pos.push([gx * 12, y, gz * 12]);
    const im = new THREE.InstancedMesh(box, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: op, depthWrite: false }), pos.length), d = new THREE.Object3D();
    pos.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
    im.frustumCulled = false; im.userData.n = pos.length; scene.add(im); return im;
  };
  cloudsUp = mk(96, 11, 0.82); cloudsDown = mk(-22, 47, 0.9);
  hemi = new THREE.HemisphereLight('#dbe8ff', '#6a5a40', 1.1); scene.add(hemi);
  sunL = new THREE.DirectionalLight('#fff4dc', 1.6); sunL.position.set(40, 80, 30); scene.add(sunL);
  warmL = new THREE.AmbientLight('#ffd2a6', 0); scene.add(warmL);
}
const sunDir = new V3(0.45, 0.78, 0.35).normalize();
function applyAmb(){
  document.querySelectorAll('[data-amb]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.amb === ambKey)));
  if (dim === 'nether') return applyNether(); // pas de jour ni de nuit dans le Nether : le choix servira au retour
  const a = AMB[ambKey];
  skyU.top.value.set(a.top); skyU.hor.value.set(a.hor); scene.fog.color.set(a.fog); terrainU.uFogC.value.set(a.fog);
  terrainU.uSky.value.setRGB(...a.sky, THREE.SRGBColorSpace); terrainU.uAmb.value.setRGB(...a.amb);
  const sd = ambKey === 'aurore' ? new V3(0.9, 0.12, 0.3).normalize() : sunDir;
  sunMesh.visible = a.sun > -1; moonMesh.visible = ambKey === 'nuit';
  sunMesh.material.color.set(a.sunC);
  stars.material.opacity = a.stars;
  for (const c of [cloudsUp, cloudsDown]) c.material.color.set(a.cloud);
  hemi.intensity = a.hemi; sunL.intensity = a.dir; sunL.position.copy(sd).multiplyScalar(80);
  rimU.c.value.set(ambKey === 'nuit' ? '#7f9cff' : ambKey === 'aurore' ? '#ffcfa8' : '#d8ebff'); rimU.k.value = ambKey === 'nuit' ? 0.5 : 0.32;
  sunMesh.userData.dir = sd.clone(); moonMesh.userData.dir = sd.clone().multiplyScalar(-1).setY(0.7).normalize();
  stars.visible = cloudsUp.visible = cloudsDown.visible = true; hemi.color.set('#dbe8ff'); hemi.groundColor.set('#6a5a40');
  terrainU.uFogN.value = scene.fog.near = 60; brouillard();
}
// Nether : brouillard rouge épais, aucun ciel (caverne fermée), lumière d'ambiance chaude
const NAMB = { fog: '#3a0c08', top: '#1c0404', hor: '#3a0c08', amb: [0.3, 0.16, 0.13] };
function applyNether(){
  skyU.top.value.set(NAMB.top); skyU.hor.value.set(NAMB.hor); scene.fog.color.set(NAMB.fog); terrainU.uFogC.value.set(NAMB.fog);
  terrainU.uSky.value.setRGB(0, 0, 0); terrainU.uAmb.value.setRGB(...NAMB.amb);
  sunMesh.visible = moonMesh.visible = stars.visible = cloudsUp.visible = cloudsDown.visible = false;
  hemi.color.set('#ffb08a'); hemi.groundColor.set('#4a1408'); rimU.c.value.set('#ff8a5a'); rimU.k.value = 0.4;
  brouillard();
}
function brouillard(){
  const hi = quality === 'qualite';
  if (dim === 'nether') { scene.fog.near = 4; scene.fog.far = hi ? 66 : quality === 'equilibre' ? 56 : 46; }
  else { scene.fog.near = 60; scene.fog.far = hi ? 190 : quality === 'equilibre' ? 140 : 110; }
  terrainU.uFogN.value = scene.fog.near; terrainU.uFogF.value = scene.fog.far;
}

/* ---------- personnage : le Voyageur du hall, identique ---------- */
const TEX = {};
function mesh(geo, m, { x = 0, y = 0, z = 0, cast = true, recv = false } = {}){ const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.castShadow = cast; me.receiveShadow = recv; return me; }
const maxAniso = PERF ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
// mode Performance : les grandes textures dessinées (ciel, personnage, nuages) sont divisées par 2
function reduire(cv){ if (TQ === 1 || cv.width < 128) return cv; const c = document.createElement('canvas'); c.width = Math.round(cv.width * TQ); c.height = Math.round(cv.height * TQ); c.getContext('2d').drawImage(cv, 0, 0, c.width, c.height); return c; }
function makeVNoise(seed){
  const r = mulberry32(seed), N = 256, tb = new Float32Array(N * N); for (let i = 0; i < tb.length; i++) tb[i] = r();
  return (x, y, px, py) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, wx = a => ((a % px) + px) % px, wy = a => ((a % py) + py) % py;
    const g = (i, j) => tb[wx(i) * N + wy(j)], u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

const VN = makeVNoise(77);

const fbm = (u, v, fx, fy, oct) => { let s = 0, a = 0.5, n = 0; for (let o = 0; o < oct; o++) { s += a * VN(u * fx, v * fy, fx, fy); n += a; a *= 0.5; fx *= 2; fy *= 2; } return s / n; };

const hashN = (x, y) => { const q = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return q - Math.floor(q); };

function texFrom(size, fn){
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const c = fn(x / size, y / size, x, y), i = (y * size + x) * 4; d[i] = c[0] * 255; d[i + 1] = c[1] * 255; d[i + 2] = c[2] * 255; d[i + 3] = 255; }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(reduire(cv)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = maxAniso;
  return t;
}

const gray = k => [k, k, k];

function canvasTex(S, draw, srgb = true, H = S){
  const cv = document.createElement('canvas'); cv.width = S; cv.height = H; const x = cv.getContext('2d'); draw(x, S, H);
  const t = new THREE.CanvasTexture(reduire(cv)); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = maxAniso; return t;
}

const rimU = { c: { value: new THREE.Color('#cfe6ff') }, k: { value: 0.35 } };
function addRim(m, k = 1, pw = 2.5){
  m.onBeforeCompile = sh => {
    sh.uniforms.uRimC = rimU.c; sh.uniforms.uRimK = rimU.k;
    sh.fragmentShader = 'uniform vec3 uRimC; uniform float uRimK;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${pw.toFixed(2)}); totalEmissiveRadiance += uRimC * fr * uRimK * ${k.toFixed(2)}; }`);
  };
  m.customProgramCacheKey = () => 'rim' + k + pw;
  return m;
}

function texClone(key, rx = 1, ry = 1){ const t = TEX[key].clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; }

// personnage commun à tout le multivers (js/commun/perso.js), habillé selon le skin choisi
const persoD = () => ({ THREE, mesh, texClone, addRim, RoundedBoxGeometry, TEX });
function makePlayer(){ return creerPerso(persoD(), lireSkin()); }

function buildPlayerTextures(){
  TEX.fuzz = texFrom(256, (u, v, x, y) => gray(clamp(0.8 + 0.12 * fbm(u, v, 32, 32, 3) + (hashN(x, y) - 0.5) * 0.16, 0, 1)));
  TEX.knit = texFrom(256, (u, v) => {
    const cx = u * 8, cy = v * 16, fx = cx - Math.floor(cx) - 0.5, fy = cy - Math.floor(cy), sd = fx < 0 ? -1 : 1;
    const lx = fx - sd * 0.24, ly = fy - 0.5, ca = Math.cos(sd * 0.55), sa = Math.sin(sd * 0.55), ex = (lx * ca - ly * sa) / 0.2, ey = (lx * sa + ly * ca) / 0.62;
    return gray(clamp(0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - ex * ex - ey * ey)), 0, 1));
  });
  TEX.weave = texFrom(256, (u, v, x, y) => {
    const a = u * 40, b = v * 40, ia = Math.floor(a), ib = Math.floor(b), fa = a - ia, fb = b - ib;
    const h = (ia + ib) & 1 ? Math.sin(fb * Math.PI) * (0.75 + 0.25 * Math.sin(fa * Math.PI)) : Math.sin(fa * Math.PI) * (0.75 + 0.25 * Math.sin(fb * Math.PI));
    return gray(clamp(0.62 + 0.3 * h + (hashN(x, y) - 0.5) * 0.08, 0, 1));
  });
  TEX.leaf1 = canvasTex(256, (x, S) => {
    const g = x.createLinearGradient(0, 0, S, 0); g.addColorStop(0, '#3f9a32'); g.addColorStop(1, '#93df5c'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.strokeStyle = 'rgba(225,255,195,.6)'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, S / 2); x.lineTo(S, S / 2); x.stroke();
    x.lineWidth = 3; for (let k = 1; k < 7; k++) { const px = k / 7 * S * 0.92; for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(px, S / 2); x.quadraticCurveTo(px + S * 0.08, S / 2 + sd * S * 0.18, px + S * 0.17, S / 2 + sd * S * 0.42); x.stroke(); } }
  });
}

let player;
const P = { pos: new V3(), vy: 0, vel: new V3(), onGround: false, facing: Math.PI, walk: 0, squash: 0, inWater: false };
const PW = 0.3, PH = 1.85;

/* ---------- points interactifs, accessoires et objet-portail ---------- */
let points = [], anecs = [], visibles = [], objet = null, suivants = [];
function lightOf(x, y, z){ return [skyAt(x, y, z) / 15, blkAt(x, y, z) / 15]; }
function propMesh(build, x, y, z){ const buf = newBuf(); build(buf, lightOf(x, y, z)); const m = new THREE.Mesh(finish(buf), terrainMat); return m; }
function makeSign(p){
  const y = p.y ?? groundY(p.x, p.z), g = new THREE.Group();
  g.add(propMesh((b, L) => { boxInto(b, [-1 / 16, 0, -1 / 16], [1 / 16, 0.95, 1 / 16], TL.log_side, 0, L); boxInto(b, [-0.5, 0.75, -1 / 32], [0.5, 1.28, 1 / 32], TL.planks, 0, L, { 4: TL.sign, side: TL.planks }); }, p.x, y, p.z));
  g.position.set(p.x + 0.5, y, p.z + 0.5); g.rotation.y = p.face || 0; return { g, y, top: 1.6 };
}
function makeLectern(p){
  const y = p.y, g = new THREE.Group();
  g.add(propMesh((b, L) => { boxInto(b, [-0.45, 0, -0.45], [0.45, 0.12, 0.45], TL.planks, 0, L); boxInto(b, [-0.18, 0.12, -0.18], [0.18, 0.85, 0.18], TL.planks, 0, L); }, p.x, y, p.z));
  const top = propMesh((b, L) => { boxInto(b, [-0.5, -0.06, -0.4], [0.5, 0.06, 0.4], TL.planks, 0, L); boxInto(b, [-0.4, 0.06, -0.3], [0.4, 0.12, 0.3], TL.book, 0, L, { 2: TL.book, side: TL.book }); }, p.x, y, p.z);
  top.position.y = 0.95; top.rotation.x = 0.35; g.add(top);
  g.position.set(p.x + 0.5, y, p.z + 0.5); g.rotation.y = 0; return { g, y, top: 1.6 };
}
function makeOre(p){
  const g = new THREE.Group(), m = propMesh((b, L) => boxInto(b, [-0.5, -0.5, -0.5], [0.5, 0.5, 0.5], TL.diamond, 0, [Math.max(L[0], 0.2), Math.max(L[1], 0.45)]), p.x, p.y, p.z);
  g.add(m); g.position.set(p.x + 0.5, p.y + 0.5, p.z + 0.5);
  const crack = new THREE.Mesh(new THREE.BoxGeometry(1.01, 1.01, 1.01), new THREE.MeshBasicMaterial({ map: crackTex(0), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }));
  crack.visible = false; g.add(crack); g.userData.crack = crack; return { g, y: p.y, top: 1.2, off: -0.5 };
}
function makeGarland(p){
  const y = groundY(p.x, p.z), g = new THREE.Group(), bulbs = [];
  g.add(propMesh((b, L) => { for (const dx of [-1.5, 0, 1.5]) boxInto(b, [dx - 0.12, 0, -0.12], [dx + 0.12, 1.5, 0.12], TL.planks, 0, L); boxInto(b, [-1.62, 1.18, -0.07], [1.62, 1.3, 0.07], TL.planks, 0, L); boxInto(b, [-1.62, 0.6, -0.07], [1.62, 0.72, 0.07], TL.planks, 0, L); }, p.x, y, p.z));
  const cols = ['#ff3b3b', '#3bff6a', '#3b8bff', '#ffd83b'];
  for (let i = 0; i < 13; i++) { const t = i / 12, x = -1.5 + t * 3, sag = Math.sin(((t * 2) % 1) * Math.PI) * 0.18; const m = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, 0.11), new THREE.MeshBasicMaterial({ color: cols[i % 4] })); m.position.set(x, 1.42 - sag, 0.1); g.add(m); bulbs.push(m); }
  g.position.set(p.x + 0.5, y, p.z + 0.5); g.rotation.y = p.face || 0; g.userData.bulbs = bulbs; return { g, y, top: 2.0 };
}
function makeNoteBlock(p){ return { g: new THREE.Group(), y: p.y, top: 1.25, off: 0 }; }
// objet-portail : un objet venu de l'univers calculé (lien_univers.objet_nom)
function makeObjet(p, cible){
  const g = new THREE.Group(), y = p.y, light = new THREE.PointLight('#fff6d0', 3, 9, 1.6);
  const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o));
  const pixTex = name => { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'), im = x.createImageData(16, 16); im.data.set(TILES[TL[name]]); x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t; };
  let spin = null;
  if (cible === 'backrooms') {
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.4, 0.9), std('#ffffff', { map: pixTex('wallpaper'), roughness: 0.9 })));
    g.children[0].position.y = 0.7;
    const neon = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.07, 0.2), new THREE.MeshBasicMaterial({ color: '#ffffff' })); neon.position.y = 1.62; g.add(neon); light.color.set('#fffbe0');
  } else if (cible === 'stranger-things') {
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), std('#3a2a1c', { roughness: 0.9 }))); g.children[0].position.y = 0.45;
    const cols = ['#ff3b3b', '#3bff6a', '#3b8bff', '#ffd83b'];
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.1), new THREE.MeshBasicMaterial({ color: cols[i % 4] })); m.position.set(Math.cos(a) * 0.52, 0.95 + Math.sin(a * 3) * 0.05, Math.sin(a) * 0.52); g.add(m); }
    light.color.set('#ff9a7a');
  } else if (cible === 'rick-morty') {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    for (let r = 32; r > 0; r -= 2) { x.fillStyle = r % 4 ? '#7ee04b' : '#c8ff9a'; x.beginPath(); x.arc(32 + Math.sin(r) * 2, 32 + Math.cos(r) * 2, r, 0, 6.283); x.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    spin = new THREE.Mesh(new THREE.CircleGeometry(0.62, 32), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, transparent: true })); spin.position.y = 1.0; g.add(spin); light.color.set('#9bff6a');
  } else if (cible === 'mario') {
    spin = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.09, 24), std('#ffd23a', { metalness: 0.8, roughness: 0.25, emissive: '#7a5a00', emissiveIntensity: 0.6 })); spin.rotation.x = Math.PI / 2; spin.position.y = 1.0; g.add(spin); light.color.set('#ffe08a');
  } else {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.12, 24), std('#ff5fb3', { metalness: 0.3, roughness: 0.35 })); base.position.y = 0.9; g.add(base);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.06, 24), std('#ff7fc4', { metalness: 0.3, roughness: 0.35 })); lid.position.set(0, 1.12, -0.28); lid.rotation.x = -1.2; g.add(lid);
    const mir = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), std('#cfeaff', { metalness: 1, roughness: 0.05 })); mir.position.set(0, 1.13, -0.25); mir.rotation.x = -1.2 + Math.PI / 2; g.add(mir); light.color.set('#ff9ad0');
  }
  light.position.y = 1.4; g.add(light); objLight = light;
  const sp = new Float32Array(30 * 3); for (let i = 0; i < 30; i++) sp.set([rr(-0.8, 0.8), rr(0, 2), rr(-0.8, 0.8)], i * 3);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#ffffff', size: 0.07, transparent: true, opacity: 0.8, depthWrite: false })); g.add(pts);
  g.position.set(p.x + 0.5, y, p.z + 0.5); g.userData.spin = spin; g.userData.pts = pts;
  if (!EXTRA_LIGHT.some(e => e[0] === p.x && e[1] === p.y + 1 && e[2] === p.z)) EXTRA_LIGHT.push([p.x, p.y + 1, p.z, 12]);
  return { g, y, top: 2.0 };
}
function crackTex(stage){
  const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'), r = mulberry32(9);
  const n = [0, 10, 22, 38, 60][stage] || 0; x.fillStyle = 'rgba(0,0,0,.75)';
  for (let i = 0; i < n; i++) { const px = r() * 16 | 0, py = r() * 16 | 0; x.fillRect(px, py, 1, 1); }
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; return t;
}
function markerTex(done){
  const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d');
  const px = (a, b, col) => { x.fillStyle = col; x.fillRect(a, b, 1, 1); };
  if (!done) { for (let y = 2; y < 14; y++) for (let a = 6; a < 10; a++) { const on = (y < 10 || y > 11) && !(y === 2 && (a === 6 || a === 9)); if (on) px(a, y, (a === 6 || a === 9 || y === 2 || y === 9 || y === 12 || y === 13) ? '#5a3a00' : '#ffd23a'); } }
  else { const P2 = [[3, 8], [4, 9], [5, 10], [6, 11], [7, 10], [8, 9], [9, 8], [10, 7], [11, 6], [12, 5], [13, 4]]; for (const [a, b] of P2) { px(a, b, '#5cff5c'); px(a, b + 1, '#5cff5c'); px(a, b + 2, '#1f5a1f'); } }
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
const MK_TODO = () => markerTex(false), MK_DONE = () => markerTex(true);
let texTodo, texDone;
async function buildPoints(){
  const sc = await Api.scene();
  anecs = sc.anecdotes; const actifs = new Set(anecs.map(a => a.point));
  suivants = await Api.suivant();
  const cible = suivants[0]?.slug || 'backrooms';
  texTodo = MK_TODO(); texDone = MK_DONE();
  points = []; const avant = dim;
  for (const p of sc.points) {
    const portal = p.type === 'portail';
    if (!portal && !actifs.has(p.id)) continue;
    const pd = p.scene === 'nether' ? 'nether' : 'overworld'; useDim(pd); // chaque point est construit dans sa dimension (sol, lumière)
    const m = p.modele === 'panneau' ? makeSign(p) : p.modele === 'pupitre' ? makeLectern(p) : p.modele === 'minerai' ? makeOre(p) : p.modele === 'guirlande' ? makeGarland(p) : p.modele === 'objet' ? makeObjet(p, cible) : makeNoteBlock(p);
    props.add(m.g);
    const y = m.y ?? groundY(p.x, p.z), at = new V3(p.x + 0.5, y + (m.off ?? 0) + 0.9, p.z + 0.5);
    let mOff = [0, 0];
    if (p.modele === 'minerai') for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!SOLID[get(p.x + dx, p.y, p.z + dz)]) { mOff = [dx * 0.75, dz * 0.75]; break; }
    let marker = null;
    if (!portal) { marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: texTodo, transparent: true, depthWrite: false })); marker.scale.setScalar(0.62); marker.position.set(p.x + 0.5 + mOff[0], y + (m.off ?? 0) + m.top + 0.35, p.z + 0.5 + mOff[1]); props.add(marker); }
    const pt = { ...p, dim: pd, y, at, mOff, model: m.g, marker, portal, anec: portal ? null : anecs.find(a => a.point === p.id), done: false, mined: false };
    if (pt.anec && parcours.decouvertes.includes(pt.anec.id)) { pt.done = true; if (marker) marker.material.map = texDone; }
    points.push(pt);
    if (portal) objet = pt;
  }
  useDim(avant);
  if (objet) objet.cible = cible;
}

/* ---------- interface ---------- */
function updateChips(){
  $('#chipEntree').textContent = 'Entrée : ' + uni(parcours.entree).nom;
  $('#chipMode').textContent = MODES[parcours.mode];
  $('#chipDens').textContent = parcours.densite === 'riche' ? 'Beaucoup d’anecdotes (5)' : 'Peu d’anecdotes (3)';
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === parcours.mode)));
  document.querySelectorAll('[data-dens]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dens === parcours.densite)));
  document.querySelectorAll('[data-q]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.q === quality)));
  document.querySelectorAll('[data-snd]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.snd === 'on') === Sons.actif)));
  $('#optReduce').checked = reduceMotion; $('#optInvert').checked = invertY;
}
function updateProgress(){
  const list = points.filter(p => !p.portal), n = list.filter(p => p.done).length;
  $('#progTxt').textContent = `Anecdotes ${n}/${list.length}` + (objet && objet.found ? ' · objet trouvé' : '');
  $('#gems').innerHTML = list.map(p => `<i class="gem${p.done ? ' on' : ''}"></i>`).join('');
  if (n === list.length && list.length && !hintGiven) giveHint();
}
let hintGiven = false;
function giveHint(){ hintGiven = true; toast('Toutes les anecdotes sont trouvées ! L’objet étrange bourdonne dans le Nether, sous l’abri de la forteresse, au bout du pont.', 6500); announce('Toutes les anecdotes sont trouvées. L’objet étrange est dans le Nether, sous l’abri de la forteresse.'); }
// fenêtres
let openWin = null, lastFocus = null;
function openW(id){ closeW(true); lastFocus = document.activeElement; openWin = $(id); openWin.hidden = false; $('#prompt').classList.remove('on'); promptCle = ''; state = state === 'warp' ? 'warp' : 'dialog'; keys.clear(); const h = openWin.querySelector('h2'); h && h.focus(); }
function closeW(silent){ if (!openWin) return; openWin.hidden = true; openWin = null; stopNotes(); if (state === 'dialog') state = 'play'; if (!silent && lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus(); else renderer.domElement.focus(); }
document.querySelectorAll('.win').forEach(w => {
  w.addEventListener('click', e => { if (w.id === 'wRecap') return; if (e.target === w || e.target.closest('[data-close]')) closeW(); });
  w.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = [...w.querySelectorAll('button:not([disabled]),a,input,textarea,[tabindex="0"]')].filter(x => x.offsetParent !== null); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); } });
});
const TYPES = { texte: 'Anecdote', quiz: 'Quiz', son: 'Son', avant_apres: 'Avant / après', objet: 'Objet à trouver' };
let curAnec = null;
function openAnecdote(p){
  const a = p.anec; curAnec = a;
  $('#anTags').innerHTML = `<span class="tag">${TYPES[a.type]}</span>` + (a.univers_entree ? `<span class="tag cond">Parce que tu es entré par ${esc(uni(a.univers_entree).nom)}</span>` : '');
  $('#anT').textContent = a.titre;
  const body = $('#anBody'), d = a.donnees_interaction || {};
  if (a.type === 'quiz') {
    body.innerHTML = `<p>${esc(d.question)}</p><div class="quiz" role="group" aria-label="Choix de réponse">${d.choix.map((c, i) => `<button class="mcb" data-i="${i}">${esc(c)}</button>`).join('')}</div><p class="verdict" id="qzV" role="status"></p><div id="qzE" hidden><p>${esc(a.contenu)}</p></div>`;
    body.querySelectorAll('.quiz .mcb').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i, good = i === d.bonne;
      body.querySelectorAll('.quiz .mcb').forEach(x => { x.disabled = true; if (+x.dataset.i === d.bonne) { x.classList.add('good'); x.textContent = '✓ ' + x.textContent; } });
      if (!good) { b.classList.add('bad'); b.textContent = '✗ ' + b.textContent; }
      $('#qzV').textContent = good ? 'Bonne réponse !' : 'Pas tout à fait…'; $('#qzE').hidden = false; markDone(p);
    }));
  } else if (a.type === 'son') {
    const names = ['F♯', 'G', 'G♯', 'A', 'A♯', 'B', 'C', 'C♯', 'D', 'D♯', 'E', 'F'];
    body.innerHTML = `<p>${esc(a.contenu)}</p><p><strong>Joue le bloc musical :</strong> choisis le bloc posé dessous, puis appuie sur les 25 notes.</p>
      <div class="inst" role="radiogroup" aria-label="Bloc posé sous le bloc musical">${d.instruments.map((s, i) => `<button class="mcb" role="radio" aria-checked="${i === 1}" data-inst="${s.id}" data-oct="${s.octave}">${esc(s.nom)}</button>`).join('')}</div>
      <div class="keys25" aria-label="Les 25 notes du bloc musical">${Array.from({ length: 25 }, (_, n) => { const nm = names[n % 12], oc = 3 + Math.floor((n + 6) / 12); return `<button class="${nm.includes('♯') ? 'sh' : ''}" data-n="${n}" aria-label="Note ${n + 1} : ${nm}${oc}">${nm}<br>${oc}</button>`; }).join('')}</div>
      <p class="trans"><strong>Transcription :</strong> ${esc(d.transcription)}</p>`;
    let inst = 'guitare', oct = -1;
    body.querySelectorAll('[data-inst]').forEach(b => b.addEventListener('click', () => { body.querySelectorAll('[data-inst]').forEach(x => x.setAttribute('aria-checked', 'false')); b.setAttribute('aria-checked', 'true'); inst = b.dataset.inst; oct = +b.dataset.oct; }));
    body.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { playNote(+b.dataset.n, inst, oct); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 160); markDone(p); }));
  } else if (a.type === 'avant_apres') {
    body.innerHTML = `<p>${esc(a.contenu)}</p><div class="ba"><div class="gauge" aria-hidden="true"><div class="cut" id="cutT"></div><div class="cut" id="cutB"></div><div class="lim" id="limT"><span class="lab" id="labT"></span></div><div class="lim" id="limB"><span class="lab" id="labB"></span></div></div>
      <div><label class="lb" for="baR">Glisse de l’avant à l’après</label><input type="range" id="baR" min="0" max="100" value="0"><p class="vals" id="baV" aria-live="polite"></p><p class="small">Échelle de la jauge : de Y -64 à Y 320.</p></div></div>`;
    const R = $('#baR'), upd = () => { const k = R.value / 100, mn = Math.round(d.avant.min + (d.apres.min - d.avant.min) * k), mx = Math.round(d.avant.max + (d.apres.max - d.avant.max) * k), toPct = v => (1 - (v + 64) / 384) * 100;
      $('#limT').style.top = toPct(mx) + '%'; $('#limB').style.top = toPct(mn) + '%'; $('#cutT').style.cssText = `top:0;height:${toPct(mx)}%`; $('#cutB').style.cssText = `top:${toPct(mn)}%;bottom:0`;
      $('#labT').textContent = 'Y ' + mx; $('#labB').textContent = 'Y ' + mn; const lab = k < 0.5 ? d.avant.label : d.apres.label; $('#baV').textContent = `${lab} : de Y ${mn} à Y ${mx}, soit ${mx - mn} couches`; R.setAttribute('aria-valuetext', $('#baV').textContent); };
    R.addEventListener('input', () => { upd(); if (R.value > 90) markDone(p); }); upd();
  } else {
    body.innerHTML = (a.type === 'objet' && a.consigne ? `<p class="small">${esc(a.consigne)}</p>` : '') + `<p>${esc(a.contenu)}</p>`;
    markDone(p);
  }
  $('#anSrc').innerHTML = `<h3>Sources</h3><ul>${a.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul>`;
  const cur = parcours.reactions[a.id];
  document.querySelectorAll('#wAnec [data-r]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.r === cur)));
  openW('#wAnec');
}
document.querySelectorAll('#wAnec [data-r]').forEach(b => b.addEventListener('click', () => {
  if (!curAnec) return; parcours.reactions[curAnec.id] = b.dataset.r; saveParcours(); Api.reaction(curAnec.id, b.dataset.r);
  document.querySelectorAll('#wAnec [data-r]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
}));
function markDone(p){
  if (p.done) return; p.done = true; if (p.marker) p.marker.material.map = texDone;
  if (!parcours.decouvertes.includes(p.anec.id)) parcours.decouvertes.push(p.anec.id); saveParcours(); updateProgress();
}
// son : bloc musical en synthèse (aucun fichier audio)
let actx = null, voices = [];
function playNote(n, inst, oct){
  actx = Sons.ensure(); if (!actx) return;
  const f = 185 * Math.pow(2, n / 12 + oct), t0 = actx.currentTime, g = actx.createGain(); g.connect(Sons.sortie());
  const add = (type, mul, vol, dec) => { const o = actx.createOscillator(), og = actx.createGain(); o.type = type; o.frequency.value = f * mul; og.gain.setValueAtTime(vol, t0); og.gain.exponentialRampToValueAtTime(0.0001, t0 + dec); o.connect(og).connect(g); o.start(t0); o.stop(t0 + dec + 0.05); voices.push(o); };
  if (inst === 'cloches') { add('sine', 1, 0.28, 1.6); add('sine', 2.76, 0.08, 0.9); add('sine', 5.4, 0.04, 0.5); }
  else if (inst === 'guitare') { const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800; g.disconnect(); g.connect(lp).connect(Sons.sortie()); add('sawtooth', 1, 0.16, 0.7); add('triangle', 2, 0.06, 0.4); }
  else { add('triangle', 1, 0.25, 0.9); add('sine', 2, 0.07, 0.5); }
}
function stopNotes(){ voices.forEach(o => { try { o.stop(); } catch (e) {} }); voices = []; }
// objet-portail : Destin (1 univers) ou Explorateur (2 au choix) ; ne téléporte qu'à l'interaction
function openPortal(){
  objet.found = true; updateProgress();
  const body = $('#poBody'), ex = parcours.mode === 'exploration', noted = !!parcours.avis[SLUG];
  const obj = DATA.objets[objet.cible] || 'Un objet venu d’ailleurs';
  if (!suivants.length) { body.innerHTML = `<p>Tu as déjà visité tous les univers de ce parcours.</p><button class="mcb big" data-go="hall">Retourner au hall</button>`; }
  else if (ex) {
    body.innerHTML = `<p><strong>${esc(obj)}.</strong> Deux mondes t’appellent à travers lui. Choisis ta destination :</p>
      <div class="dest">${suivants.map(s => `<button class="mcb" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span>${esc(s.nom)}</button>`).join('')}</div>`;
  } else {
    const s = suivants[0];
    body.innerHTML = `<p><strong>${esc(obj)}.</strong> Il vient de l’univers <strong>${esc(s.nom)}</strong> : le multivers l’a choisi pour toi d’après les visiteurs entrés comme toi par ${esc(uni(parcours.entree).nom)}.</p>
      <div class="dest"><button class="mcb big" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span>${esc(s.nom)}</button></div>`;
  }
  body.insertAdjacentHTML('beforeend', `<p class="small">${CONFIG.pages[suivants[0]?.slug] ? '' : 'Les autres univers sont encore en construction : la traversée te ramène au hall des portails.'}</p>` + (noted ? '' : `<p class="small">Avant de partir : <button class="mcb" id="poAvis">Noter Minecraft</button></p>`));
  body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => partir(b.dataset.go)));
  $('#poAvis')?.addEventListener('click', () => { closeW(true); openAvis(); });
  openW('#wPortal');
  announce('Objet-portail trouvé.');
}
let warp = null;
function partir(slug){
  closeW(true); state = 'warp';
  const c = slug === 'hall' ? '#ffffff' : uni(slug).couleur; $('#warp').style.setProperty('--c', c);
  warp = { t: 0, slug, from: P.pos.clone() };
  if (slug !== 'hall') { parcours.dernierChoix = slug; saveParcours(); }
  announce(slug === 'hall' ? 'Retour au hall des portails.' : `Téléportation vers ${uni(slug).nom}…`);
  window.dispatchEvent(new CustomEvent('multivers:portail', { detail: { depuis: SLUG, slug, mode: parcours.mode, densite: parcours.densite } }));
}
function updateWarp(dt){
  warp.t += dt; const k = Math.min(1, warp.t / 1.2);
  player.g.rotation.y += dt * 12 * k; player.g.scale.setScalar(Math.max(0.05, 0.9 * (1 - k * 0.95))); player.g.position.y = warp.from.y + k * 0.8;
  if (warp.t > 0.45) $('#warp').classList.add('on');
  if (warp.t > 1.4 && !warp.done) {
    warp.done = true;
    const page = CONFIG.pages[warp.slug] || CONFIG.hall, sep = page.includes('?') ? '&' : '?';
    location.href = `${page}${sep}retour=${SLUG}&suivant=${encodeURIComponent(warp.slug)}&mode=${parcours.mode}&densite=${parcours.densite}`;
  }
}
// note et avis (RG11 à RG13)
let note = 0;
function openAvis(){
  const done = parcours.avis[SLUG];
  $('#stars').innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" class="mcb" role="radio" aria-checked="false" aria-label="${n} sur 5" data-n="${n}">★</button>`).join('');
  $('#stars').querySelectorAll('button').forEach(b => b.addEventListener('click', () => setNote(+b.dataset.n)));
  $('#stars').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setNote(Math.min(5, note + 1)); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setNote(Math.max(1, note - 1)); e.preventDefault(); } });
  setNote(done ? done.note : 0);
  const f = $('#avForm'); f.querySelectorAll('textarea,input,button').forEach(x => { x.disabled = !!done; });
  $('#avTxt').value = done ? done.texte : ''; $('#avPseudo').value = done ? done.pseudo : ''; countAvis();
  $('#avMsg').innerHTML = done ? `<p class="msg">Tu as noté Minecraft ${done.note}/5. Avis envoyé, visible après validation.</p>` : '';
  Api.listeAvis().then(list => { if (list && list.length) $('#avListTxt').outerHTML = '<ul>' + list.map(a => `<li><strong>${esc(a.pseudo || 'Anonyme')}</strong> · ${'★'.repeat(a.note)} — ${esc(a.texte || '')}</li>`).join('') + '</ul>'; });
  openW('#wAvis');
}
function setNote(n){ note = n; $('#stars').querySelectorAll('button').forEach(b => { const on = +b.dataset.n <= n; b.setAttribute('aria-checked', String(+b.dataset.n === n)); b.style.color = on ? '#ffd23a' : '#fff'; b.tabIndex = (+b.dataset.n === (n || 1)) ? 0 : -1; }); }
const countAvis = () => { $('#avCount').textContent = `${$('#avTxt').value.length} / 500 caractères`; };
$('#avTxt').addEventListener('input', countAvis);
$('#avForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!note) { $('#avMsg').innerHTML = '<p class="msg warn">Choisis une note de 1 à 5 étoiles.</p>'; $('#stars button').focus(); return; }
  const texte = $('#avTxt').value.trim().slice(0, 500), pseudo = $('#avPseudo').value.trim().slice(0, 30);
  try { await Api.avis(note, texte, pseudo); } catch (err) { $('#avMsg').innerHTML = '<p class="msg warn">Envoi impossible pour le moment, réessaie plus tard.</p>'; return; }
  parcours.avis[SLUG] = { note, texte, pseudo, statut: 'en_attente', date: Date.now() }; saveParcours();
  $('#avForm').querySelectorAll('textarea,input,button').forEach(x => { x.disabled = true; });
  $('#avMsg').innerHTML = '<p class="msg">Avis envoyé, visible après validation.</p>';
});
$('#btnAvis').addEventListener('click', openAvis);
$('#btnSet').addEventListener('click', () => { updateChips(); openW('#wSet'); });
$('#btnInv').addEventListener('click', ouvrirInventaire);
// fin du parcours (RG03) : confirmation, puis carte avec toutes les statistiques et nouveau parcours
function ouvrirFin(){ openW('#wFin'); $('#finNon').focus(); }
function imagePerso(w, h){ // le skin du joueur, rendu à part pour la carte
  const ap = creerApercu(persoD(), document.createElement('canvas')); ap.maj(lireSkin());
  const img = ap.image(w, h), copie = document.createElement('canvas'); copie.width = w; copie.height = h;
  if (img) copie.getContext('2d').drawImage(img, 0, 0); ap.liberer(); return copie;
}
async function confirmerFin(){
  closeW(true); saveParcours(); const p = terminerParcours(CONFIG.api);
  Object.assign(parcours, { statut: p.statut, fin: p.fin, profil: p.profil }); // la page ne réécrit plus « en cours »
  $('#recapBody').innerHTML = ''; openW('#wRecap');
  await rendreRecap($('#recapBody'), { api: CONFIG.api, perso: imagePerso, recommencer: () => recommencer(CONFIG.hall) });
  if (controle !== 'manette') $('#recapT').focus();
}
$('#btnFin').addEventListener('click', ouvrirFin);
$('#setFin').addEventListener('click', ouvrirFin);
$('#setAvis').addEventListener('click', () => $('#btnAvis').click()); // raccourcis accessibles à la manette (Options)
$('#setInv').addEventListener('click', ouvrirInventaire);
$('#finNon').addEventListener('click', () => closeW());
$('#finOui').addEventListener('click', confirmerFin);
// personnage : fenêtre sur le côté, la caméra se place face à lui
let apercu = null; // aperçu 3D du perso dans la fenêtre (créé à la première ouverture)
function ouvrirSkins(){ rendreSkins($('#skinBody')); openW('#wSkin'); if (!apercu) apercu = creerApercu(persoD(), $('#skinApercu'), () => reduceMotion); apercu.maj(lireSkin()); }
$('#btnSkin').innerHTML = iconeSkin(38);
$('#btnSkin').addEventListener('click', ouvrirSkins);
addEventListener('multivers:skin', () => { if (player) changerPerso(persoD(), player, lireSkin()); if (apercu) apercu.maj(lireSkin()); });
document.querySelectorAll('[data-ctl]').forEach(b => b.addEventListener('click', () => setControle(b.dataset.ctl)));
// encadré des touches : réductible, le choix est gardé (commun à toutes les pages)
function reduireTouches(on){
  const r = on ?? !$('#keys').classList.contains('reduit');
  $('#keys').classList.toggle('reduit', r); $('#keysList').hidden = r;
  const b = $('#keysTog'); b.setAttribute('aria-expanded', String(!r)); b.querySelector('.kt-txt').textContent = r ? 'Touches' : 'Réduire';
  if (on === undefined) { store.touches = r ? 'reduit' : 'ouvert'; saveStore(); }
}
$('#keysTog').addEventListener('click', () => { reduireTouches(); renderer.domElement.focus(); });
reduireTouches(store.touches === 'reduit');
// vue épurée (bouton œil, V, R3) : il ne reste que la carte et le compteur d'anecdotes
const epure = creerVueEpuree({ bouton: $('#btnVue'), option: $('#optEpure'), prefs: store, sauver: saveStore, toast, apres: () => renderer.domElement.focus() });
addEventListener('multivers:inventaire', () => { majBadgeInv(); const b = $('#btnInv'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); });
majBadgeInv();
document.querySelectorAll('[data-amb]').forEach(b => b.addEventListener('click', () => { ambKey = b.dataset.amb; store.amb = ambKey; saveStore(); applyAmb(); }));
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', async () => { parcours.mode = b.dataset.mode; store.mode = parcours.mode; saveStore(); saveParcours(); suivants = await Api.suivant(); updateChips(); toast(MODES[parcours.mode] + ' activé.'); }));
document.querySelectorAll('[data-dens]').forEach(b => b.addEventListener('click', async () => { if (parcours.densite === b.dataset.dens) return; parcours.densite = b.dataset.dens; store.densite = parcours.densite; saveStore(); saveParcours(); await rebuildPoints(); updateChips(); toast(parcours.densite === 'riche' ? 'Beaucoup d’anecdotes : 5 dans cette scène.' : 'Peu d’anecdotes : 3 dans cette scène.'); }));
document.querySelectorAll('[data-snd]').forEach(b => b.addEventListener('click', () => { Sons.setActif(b.dataset.snd === 'on'); store.sons = Sons.actif; saveStore(); updateChips(); if (Sons.actif) Sons.joue('mouton', { vol: 0.5 }); }));
document.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
  const q = b.dataset.q; if (q === quality || !QNOM[q]) return;
  quality = q; store.quality = q; updateChips();
  if (q === 'performance' || PERF) { // textures et anticrénelage se règlent au chargement : on recharge en gardant sa position
    store.repriseMc = { t: Date.now(), dim, x: P.pos.x, y: P.pos.y, z: P.pos.z, f: P.facing, yaw: camYaw }; saveStore();
    toast('Rechargement pour passer en mode ' + QNOM[q] + '…'); setTimeout(() => location.reload(), 700); return; }
  saveStore(); applyQuality(); toast('Mode ' + QNOM[q] + ' activé.');
}));
$('#optReduce').addEventListener('change', e => { reduceMotion = e.target.checked; store.reduce = reduceMotion; saveStore(); });
$('#optInvert').addEventListener('change', e => { invertY = e.target.checked; store.invert = invertY; saveStore(); });
async function rebuildPoints(){
  for (const d of Object.values(DIMS)) d.props.clear(); // modèles et repères des deux dimensions
  objet = null;
  await buildPoints(); updateProgress();
}
function applyQuality(){
  const hi = quality === 'qualite', k = hi ? 1 : quality === 'equilibre' ? 0.45 : 0.2;
  renderer.setPixelRatio(pixelRatio());
  cloudsUp.count = Math.floor(cloudsUp.userData.n * k);
  cloudsDown.count = Math.floor(cloudsDown.userData.n * Math.min(1, k * 1.1));
  brouillard();
  if (objLight) objLight.visible = !PERF;
}
// carte vue de dessus
// une carte par dimension (dans le Nether, on regarde sous le plafond)
function buildMap(){
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), im = x.createImageData(64, 64);
  const COL = { [B.GRASS]: '#6aa83c', [B.SAND]: '#dcd3a1', [B.WATER]: '#3a6fe0', [B.STONE]: '#8a8a8a', [B.LEAVES]: '#2f6b23', [B.DPLANKS]: '#6b4e2e', [B.GRAVEL]: '#8a8480', [B.COBBLE]: '#777', [B.DIRT]: '#86603f', [B.LOG]: '#6b5132', [B.OBSIDIAN]: '#1a1228', [B.NETHERRACK]: '#6e2b2b', [B.LAVA]: '#f07a12', [B.NBRICK]: '#2c1418', [B.SOULSAND]: '#5a4434', [B.SOULSOIL]: '#4a3a2e', [B.BASALT]: '#55555b', [B.BONE]: '#e6e0c8', [B.NYLIUM]: '#9e2424', [B.WART]: '#8c1414', [B.SHROOM]: '#f0a040', [B.STEM]: '#7a2a44', [B.GLOW]: '#e8b048', [B.MAGMA]: '#5a2410', [B.QUARTZ]: '#7a3a3a', [B.NGOLD]: '#7a3a2a' };
  for (let z = 0; z < 64; z++) for (let xx = 0; xx < 64; xx++) {
    let y = WY - 1, b = 0;
    if (dim === 'nether') { while (y > 0 && SOLID[get(xx, y, z)]) y--; if (y <= 0) { y = 40; b = -1; } }
    if (b === 0) for (; y >= 0; y--) { b = get(xx, y, z); if (b && KIND[b] !== 'cross' && b !== B.TORCH) break; }
    const k = hex(b === -1 ? '#2a0e0c' : COL[b] || '#7a7a7a'), sh = b === B.LAVA ? 1 : 0.75 + (y - 20) / 60, i = (z * 64 + xx) * 4; im.data[i] = k[0] * sh; im.data[i + 1] = k[1] * sh; im.data[i + 2] = k[2] * sh; im.data[i + 3] = 255;
  }
  x.putImageData(im, 0, 0); D.carte = c;
}
function drawMap(){
  const c = $('#map'), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(D.carte, 0, 0, 128, 128);
  const dot = (px, pz, col, s = 6) => { x.fillStyle = '#000'; x.fillRect(px * 2 - s / 2 - 1, pz * 2 - s / 2 - 1, s + 2, s + 2); x.fillStyle = col; x.fillRect(px * 2 - s / 2, pz * 2 - s / 2, s, s); };
  const N = dim === 'nether' ? NPORT : NETHER;
  if (dim === 'overworld') { dot(MINE[0][0], MINE[0][2], '#2b2b2b', 8); x.fillStyle = '#ddd'; x.fillRect(MINE[0][0] * 2 - 1, MINE[0][2] * 2 - 3, 2, 6); x.fillRect(MINE[0][0] * 2 - 3, MINE[0][2] * 2 - 3, 6, 2); }
  x.fillStyle = '#000'; x.fillRect(N.x * 2 - 1, N.z0 * 2 - 1, 4, (N.z1 - N.z0 + 1) * 2 + 2); x.fillStyle = '#9b3dff'; x.fillRect(N.x * 2, N.z0 * 2, 2, (N.z1 - N.z0 + 1) * 2);
  if (animaux && dim === 'overworld') for (const a of animaux.list) dot(a.x, a.z, a.type === 'vache' ? '#5a3d2b' : a.type === 'cochon' ? '#f19c9a' : '#f4f4f4', 5);
  for (const p of points) { if (p.dim !== dim) continue; if (p.portal) { if (hintGiven || p.found) dot(p.x + 0.5, p.z + 0.5, '#c66bff', 7); continue; } dot(p.x + 0.5, p.z + 0.5, p.done ? '#5cff5c' : '#ffd23a'); }
  x.save(); x.translate(P.pos.x * 2, P.pos.z * 2); x.rotate(-P.facing + Math.PI); x.fillStyle = '#fff'; x.strokeStyle = '#000'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, -6); x.lineTo(4.5, 5); x.lineTo(-4.5, 5); x.closePath(); x.fill(); x.stroke(); x.restore();
}

/* ---------- contrôles ---------- */
const keys = new Set();
let state = 'load', camYaw = 0, camPitch = 0.38, camDist = 6.5, camDistCur = 6.5, jumpQ = false, near = null, mining = null, dragging = false, dragMoved = 0, lastX = 0, lastY = 0;
const joy = { x: 0, y: 0, id: null };
addEventListener('keydown', e => {
  if (openWin) { if (openWin.id === 'wRecap') return; if (e.key === 'Escape' || (e.code === 'KeyI' && openWin.id === 'wInv' && !e.repeat)) { closeW(); e.preventDefault(); } return; }
  if (state !== 'play') return;
  const tag = document.activeElement?.tagName; if (tag === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.key === 'Escape') { updateChips(); openW('#wSet'); return; }
  if ((e.code === 'KeyE' || e.key === 'Enter') && !e.repeat) { if (near) interact(near); return; }
  if (e.code === 'KeyI' && !e.repeat) { ouvrirInventaire(); return; }
  if (e.code === 'KeyH' && !e.repeat) { reduireTouches(); return; }
  if (e.code === 'KeyV' && !e.repeat) { epure.basculer(); return; }
  if (e.code === 'Space' && !e.repeat) jumpQ = true;
  keys.add(e.code);
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
const cv = () => renderer.domElement;
renderer.domElement.addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.4) return;
  dragging = true; dragMoved = 0; lastX = e.clientX; lastY = e.clientY; cv().setPointerCapture(e.pointerId);
});
renderer.domElement.addEventListener('pointermove', e => {
  if (!dragging) return; const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; dragMoved += Math.abs(dx) + Math.abs(dy);
  camYaw -= dx * 0.006; camPitch = clamp(camPitch + dy * 0.005 * (invertY ? -1 : 1), -0.2, 1.25);
});
renderer.domElement.addEventListener('pointerup', e => { if (dragging && dragMoved < 6 && state === 'play') clickPick(e); dragging = false; });
renderer.domElement.addEventListener('wheel', e => { camDist = clamp(camDist + e.deltaY * 0.004, 2.5, 12); e.preventDefault(); }, { passive: false });
const ray = new THREE.Raycaster(), mv2 = new THREE.Vector2();
function clickPick(e){
  mv2.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mv2, camera);
  if (dim === 'overworld' && animaux && animaux.toucher(ray)) return;
  let best = null;
  for (const p of [...points.filter(q => q.dim === dim), ...(dim === 'overworld' && collect && !collect.pris ? [collect] : [])]) { const d = ray.ray.distanceToPoint(p.at); const dp = p.at.distanceTo(P.pos); if (d < 0.9 && dp < 9 && (!best || d < best.d)) best = { p, d }; }
  if (best) interact(best.p);
}
function interact(p, fromNav){
  if (state !== 'play' && !fromNav) return;
  if (p.collect) { ramasser(); return; }
  if (p.portal) { openPortal(); return; }
  if (p.modele === 'minerai' && !p.mined) { if (fromNav) { mineDone(p); return; } mining = { p, t: 0 }; $('#mine').classList.add('on'); return; }
  openAnecdote(p);
}
function mineDone(p){
  p.mined = true; ajouterStat('minerais'); mining = null; $('#mine').classList.remove('on'); p.model.visible = false; burst(p.at);
  openAnecdote(p);
}
let parts = null;
function burst(at){
  const n = 26, g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), vel = [];
  for (let i = 0; i < n; i++) { pos.set([at.x, at.y - 0.4, at.z], i * 3); vel.push(new V3(rr(-2, 2), rr(1, 4), rr(-2, 2))); }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: '#5ee9f2', size: 0.12 })); scene.add(pts); parts = { pts, vel, t: 0 };
}
// tactile : joystick à gauche, caméra en glissant à droite
const joyEl = $('#joy'), joyK = $('#joyK');
if (matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) document.body.classList.add('touch');
joyEl.addEventListener('pointerdown', e => { joy.id = e.pointerId; joyEl.setPointerCapture(e.pointerId); joyMove(e); });
joyEl.addEventListener('pointermove', e => { if (e.pointerId === joy.id) joyMove(e); });
joyEl.addEventListener('pointerup', () => { joy.id = null; joy.x = joy.y = 0; joyK.style.transform = ''; });
function joyMove(e){ const r = joyEl.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), l = Math.min(1, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); joy.x = Math.cos(a) * l; joy.y = Math.sin(a) * l; joyK.style.transform = `translate(${joy.x * 37}px,${joy.y * 37}px)`; }
$('#tJump').addEventListener('click', () => { jumpQ = true; });
$('#tAct').addEventListener('click', () => { if (near) interact(near); else toast('Approche-toi d’un panneau ou d’un objet pour interagir.'); });
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

/* ---------- physique voxel ---------- */
function collides(x, y, z){
  for (let by = Math.floor(y); by <= Math.floor(y + PH - 0.001); by++) for (let bz = Math.floor(z - PW); bz <= Math.floor(z + PW); bz++) for (let bx = Math.floor(x - PW); bx <= Math.floor(x + PW); bx++) if (SOLID[get(bx, by, bz)]) return true;
  return false;
}
function spawn(){ if (dim === 'nether') return devantPortail(); const y = groundY(Math.floor(SPAWN.x), Math.floor(SPAWN.z)); P.pos.set(SPAWN.x, y, SPAWN.z); P.vy = 0; P.vel.set(0, 0, 0); P.facing = Math.PI; camYaw = 0; }
// sortie du portail de la dimension courante : deux blocs devant le cadre, tourné vers l'intérieur du monde
function devantPortail(){ const N = dim === 'nether' ? NPORT : NETHER, x = N.x + 3.5, z = (N.z0 + N.z1 + 1) / 2; P.pos.set(x, groundY(Math.floor(x), Math.floor(z)), z); P.vy = 0; P.vel.set(0, 0, 0); P.facing = Math.PI / 2; camYaw = -Math.PI / 2; camPitch = 0.3; }
// manette (js/commun/manette.js) et choix clavier / manette pour l'affichage des touches
let controle = store.controle === 'manette' ? 'manette' : 'clavier';
const manette = creerManette(() => { if (controle !== 'manette') setControle('manette', true); });
function setControle(c, auto){
  controle = c; store.controle = c; saveStore();
  document.querySelectorAll('[data-ctl]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ctl === c)));
  document.querySelectorAll('[data-liste]').forEach(l => { l.hidden = l.dataset.liste !== c; });
  promptCle = '';
  if (auto) toast('Manette détectée : les touches affichées sont celles de la manette.');
}
const AMB_ORDRE = ['jour', 'aurore', 'nuit'];
function changerAmbiance(){ ambKey = AMB_ORDRE[(AMB_ORDRE.indexOf(ambKey) + 1) % 3]; store.amb = ambKey; saveStore(); applyAmb(); toast('Ambiance : ' + AMB[ambKey].nom); }
function gererManette(dt){
  const recapOuvert = openWin && openWin.id === 'wRecap';
  const menu = openWin ? { el: openWin.querySelector('.panel') || openWin, fermer: recapOuvert ? null : () => closeW(), premier: openWin.id === 'wFin' ? '#finNon' : recapOuvert ? '.rc-dl' : null } : null;
  piloterMenu(manette, menu, dt, controle === 'manette');
  if ((state === 'play' || state === 'dialog') && !recapOuvert) {
    if (manette.appui(BTN.TRIANGLE)) { if (openWin && openWin.id === 'wInv') closeW(); else ouvrirInventaire(); }
    if (manette.appui(BTN.OPTIONS)) { if (openWin && openWin.id === 'wSet') closeW(); else { updateChips(); openW('#wSet'); } }
  }
  if (menu) return true;
  if (state !== 'play') return false;
  if (manette.appui(BTN.GAUCHE)) changerAmbiance();
  if (manette.appui(BTN.DROITE)) ouvrirSkins();
  if (manette.appui(BTN.R3)) epure.basculer();
  if (manette.tenu(BTN.HAUT)) camDist = clamp(camDist - dt * 5, 2.5, 12);
  if (manette.tenu(BTN.BAS)) camDist = clamp(camDist + dt * 5, 2.5, 12);
  return false;
}
function updatePlayer(dt, t, menuPad){
  let ix = joy.x, iy = -joy.y, run = keys.has('ShiftLeft') || keys.has('ShiftRight');
  if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1; if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1; if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
  if (manette.pad && !menuPad) { // stick gauche : marcher · stick droit : caméra · ✕ : agir ou sauter · □ : agir
    ix += manette.axe(0); iy -= manette.axe(1); camYaw -= manette.axe(2) * 2.6 * dt; camPitch = clamp(camPitch + manette.axe(3) * 1.8 * dt * (invertY ? -1 : 1), -0.2, 1.25);
    if (manette.tenu(BTN.L3) || manette.tenu(BTN.R2) || manette.tenu(BTN.R1)) run = true;
    if (manette.appui(BTN.CROIX)) { if (near) interact(near); else jumpQ = true; }
    if (manette.appui(BTN.CARRE) && near) interact(near);
  }
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
  let mx = fx * iy + rx * ix, mz = fz * iy + rz * ix; const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
  P.inWater = get(Math.floor(P.pos.x), Math.floor(P.pos.y + 0.6), Math.floor(P.pos.z)) === B.WATER;
  const spd = (run ? 7.2 : 4.6) * (P.inWater ? 0.55 : 1), k = 1 - Math.exp(-(P.onGround ? 14 : 4) * dt);
  P.vel.x += (mx * spd - P.vel.x) * k; P.vel.z += (mz * spd - P.vel.z) * k;
  let blocked = false;
  const nx = P.pos.x + P.vel.x * dt; if (!collides(nx, P.pos.y, P.pos.z)) P.pos.x = nx; else { blocked = true; P.vel.x = 0; }
  const nz = P.pos.z + P.vel.z * dt; if (!collides(P.pos.x, P.pos.y, nz)) P.pos.z = nz; else { blocked = true; P.vel.z = 0; }
  // saut automatique d'un bloc (comme l'option du jeu)
  if (blocked && P.onGround && len > 0.1 && !collides(P.pos.x + mx * 0.4, P.pos.y + 1.05, P.pos.z + mz * 0.4)) P.vy = 7.9;
  if (jumpQ && (P.onGround || P.inWater)) { P.vy = P.inWater ? 4.2 : 7.9; P.onGround = false; ajouterStat('sauts'); }
  jumpQ = false;
  if (P.inWater) { P.vy -= 10 * dt; P.vy *= 1 - 2.5 * dt; if (keys.has('Space')) P.vy = Math.max(P.vy, 3); } else P.vy -= 27 * dt;
  P.vy = Math.max(P.vy, -22);
  const ny = P.pos.y + P.vy * dt;
  if (!collides(P.pos.x, ny, P.pos.z)) { P.pos.y = ny; P.onGround = false; }
  else { if (P.vy < 0) { if (P.vy < -14) P.squash = 1; P.pos.y = Math.floor(ny) + 1; P.onGround = true; } else P.pos.y = Math.floor(ny + PH) - PH - 0.001; P.vy = 0; }
  if (!P.onGround && P.vy <= 0 && collides(P.pos.x, P.pos.y - 0.05, P.pos.z)) P.onGround = true;
  if (animaux && dim === 'overworld') animaux.repousser(collides);
  if (get(Math.floor(P.pos.x), Math.floor(P.pos.y + 0.2), Math.floor(P.pos.z)) === B.LAVA) { if (dim === 'nether') { spawn(); toast('Aïe, la lave ! Tu reprends pied devant le portail.'); } else { P.pos.set(CAVE.x - 3, CAVE.floor, CAVE.z + 2); P.vy = 0; toast('Aïe, la lave ! Tu reprends pied au bord de la grotte.'); } }
  if (P.pos.y < -30) { spawn(); toast('Tu es tombé du monde ! Retour au point d’arrivée.'); }
  if (len > 0.05) { let d = Math.atan2(mx, mz) - P.facing; d = Math.atan2(Math.sin(d), Math.cos(d)); P.facing += d * (1 - Math.exp(-14 * dt)); }
  // animation (identique au hall)
  const sp = Math.hypot(P.vel.x, P.vel.z); P.walk += dt * sp * 2.6; P.squash = Math.max(0, P.squash - dt * 4);
  const bob = P.onGround && !reduceMotion ? Math.abs(Math.sin(P.walk)) * Math.min(1, sp / 5) * 0.1 : 0;
  player.g.position.copy(P.pos); player.g.rotation.y = P.facing; player.model.position.y = bob;
  player.model.scale.set(1 + P.squash * 0.18, 1 - P.squash * 0.22 + (P.onGround ? 0 : 0.05), 1 + P.squash * 0.18);
  player.fl.position.z = 0.04 + Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4); player.fr.position.z = 0.04 - Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4);
  player.tail.rotation.x = -0.25 - Math.min(1.1, sp * 0.12) + Math.sin(t * 9) * 0.08 * Math.min(1, sp / 3);
  player.headG.rotation.z = Math.sin(P.walk * 0.5) * 0.05 * Math.min(1, sp / 4); player.sprout.rotation.z = 0.5 + Math.sin(t * 3 + P.walk) * 0.25;
  // point le plus proche
  near = null; let bd = 2.7;
  for (const p of points) { if (p.dim !== dim) continue; const d = Math.hypot(P.pos.x - p.at.x, (P.pos.y + 0.9) - p.at.y, P.pos.z - p.at.z); if (d < bd) { bd = d; near = p; } }
  if (dim === 'overworld' && collect && !collect.pris) { const d = Math.hypot(P.pos.x - collect.at.x, (P.pos.y + 0.9) - collect.at.y, P.pos.z - collect.at.z); if (d < bd) { bd = d; near = collect; } }
  if (mining && (mining.p !== near)) { mining = null; $('#mine').classList.remove('on'); }
  showPrompt();
}
let promptCle = '';
function showPrompt(){
  const el = $('#prompt');
  if (!near || state !== 'play' || mining) { el.classList.remove('on'); promptCle = ''; return; }
  const verb = near.collect ? 'ramasser la bouteille (objet à collectionner)' : near.portal ? 'toucher l’objet étrange' : near.modele === 'minerai' && !near.mined ? 'miner le minerai' : near.done ? 'relire l’anecdote' : 'lire l’anecdote';
  const cle = verb + controle; if (cle === promptCle) return; promptCle = cle;
  el.innerHTML = controle === 'manette' ? `${G.croix} ${verb}` : `<span class="k">E</span> ou <span class="k">Entrée</span> ${verb}`; el.classList.add('on');
}
const camT = new V3(), camW = new V3();
function updateCamera(dt){
  if (apercu && openWin && openWin.id === 'wSkin') apercu.rendre(dt);
  camT.set(P.pos.x, P.pos.y + 1.55, P.pos.z);
  const cp = Math.cos(camPitch), dir = new V3(Math.sin(camYaw) * cp, Math.sin(camPitch), Math.cos(camYaw) * cp);
  // la caméra s'approche si un bloc la gêne (mine, cabane)
  let d = camDist;
  const PN = dim === 'nether' ? NPORT : NETHER; // la caméra ne traverse pas la nappe du portail (elle se retrouverait de l'autre côté du cadre)
  for (let s = 0.3; s <= camDist; s += 0.15) { const x = camT.x + dir.x * s, y = camT.y + dir.y * s, z = camT.z + dir.z * s, bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z), b = get(bx, by, bz); if (OPAQUE[b] || (SOLID[b] && b !== B.LEAVES) || (bx === PN.x && bz > PN.z0 && bz < PN.z1 && by > PN.y && by < PN.y + 4)) { d = Math.max(0.9, s - 0.35); break; } }
  camDistCur += (d - camDistCur) * (d < camDistCur ? 1 : 1 - Math.exp(-4 * dt));
  camW.copy(camT).addScaledVector(dir, camDistCur);
  camera.position.copy(camW); camera.lookAt(camT);
  if (player && state !== 'warp') player.g.visible = camDistCur > 1.35;
  // lumière du personnage selon la lumière des blocs autour de lui
  const hx = Math.floor(P.pos.x), hy = Math.floor(P.pos.y + 1.2), hz = Math.floor(P.pos.z), s = skyAt(hx, hy, hz) / 15, bl = blkAt(hx, hy, hz) / 15, a = AMB[ambKey];
  if (dim === 'nether') { hemi.intensity = 0.55 + bl * 0.35; sunL.intensity = 0; warmL.intensity = Math.pow(bl, 1.6) * 0.9; }
  else { hemi.intensity = a.hemi * (0.12 + Math.pow(s, 1.5) * 0.88); sunL.intensity = a.dir * Math.pow(s, 2); warmL.intensity = Math.pow(bl, 1.6) * 0.75 * (1 - Math.pow(s, 2) * 0.6); }
}
function updateWorld(dt, t){
  terrainU.uTime.value = t;
  const m = reduceMotion ? 0.25 : 1;
  cloudsUp.position.x = (cloudsUp.position.x + dt * 1.2 * m) % 24; cloudsDown.position.x = (cloudsDown.position.x + dt * 0.8 * m) % 24;
  sunMesh.position.copy(camera.position).addScaledVector(sunMesh.userData.dir, 600); sunMesh.lookAt(camera.position);
  moonMesh.position.copy(camera.position).addScaledVector(moonMesh.userData.dir, 600); moonMesh.lookAt(camera.position);
  stars.position.copy(camera.position);
  for (const p of points) if (p.marker) p.marker.position.y = p.y + (p.modele === 'minerai' ? 0.55 : (p.modele === 'guirlande' ? 2.35 : p.modele === 'blocmusical' ? 1.6 : 1.95)) + (reduceMotion ? 0 : Math.sin(t * 2.2 + p.x) * 0.08);
  for (const c of props.children) {
    if (c.userData.bulbs) c.userData.bulbs.forEach((b, i) => { b.visible = reduceMotion || Math.sin(t * 3 + i * 1.7) > -0.6; });
    if (c.userData.spin) c.userData.spin.rotation[c.userData.spin.geometry.type === 'CircleGeometry' ? 'z' : 'y'] += dt * 2.5 * m;
    if (c.userData.pts) { const a = c.userData.pts.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * 0.5 * m; if (y > 2.2) y = 0; a.setY(i, y); } a.needsUpdate = true; }
  }
  if (objLight) objLight.intensity = 2.6 + (reduceMotion ? 0 : (Math.sin(t * 23) > 0.92 ? -1.8 : Math.sin(t * 3) * 0.3));
  if (mining) {
    mining.t += dt; const k = mining.t / ((mining.p.anec.donnees_interaction || {}).duree || 1.2);
    $('#mineBar').style.width = Math.min(100, k * 100) + '%';
    const cr = mining.p.model.userData.crack; cr.visible = true; const st = Math.min(4, 1 + Math.floor(k * 4)); if (cr.userData.st !== st) { cr.material.map = crackTex(st); cr.material.needsUpdate = true; cr.userData.st = st; }
    mining.p.model.position.x = mining.p.x + 0.5 + (reduceMotion ? 0 : Math.sin(t * 60) * 0.015);
    if (k >= 1) mineDone(mining.p);
  }
  if (parts) { parts.t += dt; const a = parts.pts.geometry.attributes.position; parts.vel.forEach((v, i) => { v.y -= 12 * dt; a.setXYZ(i, a.getX(i) + v.x * dt, a.getY(i) + v.y * dt, a.getZ(i) + v.z * dt); }); a.needsUpdate = true; if (parts.t > 1.2) { scene.remove(parts.pts); parts = null; } }
  // ombre ronde sous le personnage
  const gy = (() => { for (let y = Math.floor(P.pos.y + 0.1); y > Math.floor(P.pos.y) - 6; y--) if (SOLID[get(Math.floor(P.pos.x), y - 1, Math.floor(P.pos.z))]) return y; return -99; })();
  blob.position.set(P.pos.x, gy + 0.02, P.pos.z); blob.material.opacity = gy > -99 ? clamp(0.42 - (P.pos.y - gy) * 0.1, 0, 0.42) : 0;
}
let blob, tm = 0;
function showNoGL(){
  document.body.classList.add('ready'); $('#nogl').hidden = false;
  const list = filtrerAnecdotes(DATA.anecdotes);
  $('#noglList').innerHTML = list.map(a => `<div class="srcs"><h3>${esc(a.titre)}</h3>${a.type === 'quiz' ? `<p>${esc(a.donnees_interaction.question)}</p>` : ''}<p>${esc(a.contenu)}</p><ul>${a.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul></div>`).join('');
}

/* ---------- portails du Nether : surface animée, particules ; rester dedans fait passer dans l'autre dimension ---------- */
const PASSAGE = 2.2; // secondes à rester dans le portail (4 s dans le jeu, raccourci pour la visite)
function buildNether(N, parent){
  const w = N.z1 - N.z0 - 1, h = 3;
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: terrainU.uTime, uFogC: terrainU.uFogC, uFogN: terrainU.uFogN, uFogF: terrainU.uFogF },
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uTime, uFogN, uFogF; uniform vec3 uFogC; varying vec2 vUv; varying float vD;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        vec2 px = floor(vUv * vec2(${w * 16}.0, ${h * 16}.0)), b = px / 16.0, c = fract(b) - 0.5;
        float t = uTime, r = length(c), a = atan(c.y, c.x);
        float sw = sin(a * 2.0 + r * 20.0 - t * 2.6) * 0.5 + 0.5;
        float wv = sin(b.x * 2.7 + b.y * 1.9 + t * 1.3) * 0.5 + 0.5;
        float v = mix(sw, wv, 0.4) + (h(px + floor(t * 6.0)) - 0.5) * 0.18;
        vec3 col = mix(vec3(0.26, 0.05, 0.56), vec3(0.55, 0.2, 0.95), smoothstep(0.25, 0.75, v));
        col = mix(col, vec3(0.86, 0.66, 1.0), smoothstep(0.86, 1.02, v));
        col = mix(col, uFogC, smoothstep(uFogN, uFogF, vD) * 0.6);
        gl_FragColor = vec4(col, 0.8);
      }` });
  const g = new THREE.Group();
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); plane.rotation.y = Math.PI / 2; plane.position.set(N.x + 0.5, N.y + 1 + h / 2, N.z0 + 1 + w / 2); plane.renderOrder = 3; g.add(plane);
  const n = 42, pos = new Float32Array(n * 3), vel = [];
  const respawn = i => { pos[i * 3] = N.x + 0.5 + (Math.random() < 0.5 ? -1 : 1) * rr(0.4, 1.6); pos[i * 3 + 1] = N.y + rr(0.2, 4.2); pos[i * 3 + 2] = rr(N.z0 + 0.3, N.z1 + 0.7); vel[i] = rr(0.25, 0.6); };
  for (let i = 0; i < n; i++) respawn(i);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#b36bff', size: 0.09, transparent: true, opacity: 0.9, depthWrite: false })); g.add(pts);
  parent.add(g);
  return { N, g, pts, pos, vel, respawn, t: 0, in: false, c: new V3(N.x + 0.5, N.y + 2.5, (N.z0 + N.z1 + 1) / 2) };
}
const ecoute = () => ({ x: P.pos.x, z: P.pos.z, rx: Math.cos(camYaw), rz: -Math.sin(camYaw) });
function updateNether(dt, t){
  const nether = D.portail; if (!nether) return;
  const N = nether.N, a = nether.pts.geometry.attributes.position, cx = N.x + 0.5, m = reduceMotion ? 0.3 : 1;
  for (let i = 0; i < nether.vel.length; i++) {
    let x = a.getX(i), y = a.getY(i); const dx = cx - x;
    x += Math.sign(dx) * nether.vel[i] * dt * m; y += dt * 0.25 * m;
    if (Math.abs(cx - x) < 0.08 || y > N.y + 4.6) nether.respawn(i); else { a.setX(i, x); a.setY(i, y); }
  }
  a.needsUpdate = true;
  // bourdonnement selon la distance
  const L = ecoute(), dx = nether.c.x - L.x, dz = nether.c.z - L.z, d = Math.hypot(dx, dz);
  Sons.portail(state === 'play' || state === 'passage' ? 0.42 * Math.pow(Math.max(0, 1 - d / 13), 2) : 0, d > 0.01 ? (dx * L.rx + dz * L.rz) / d : 0);
  // se tenir dans le portail : écran violet qui ondule, puis passage dans l'autre dimension
  const inside = state === 'play' && Math.abs(P.pos.x - cx) < 0.55 && P.pos.z > N.z0 + 1 && P.pos.z < N.z1 && P.pos.y >= N.y + 0.9 && P.pos.y < N.y + 3;
  if (inside && !nether.in) { Sons.joue('portail_entree', { vol: 0.8 }); if (!store.netherVu) toast(dim === 'nether' ? 'Reste dans le portail pour rentrer dans le monde en blocs…' : 'Reste dans le portail pour passer dans le Nether…', 2500); }
  nether.in = inside;
  if (state !== 'passage') nether.t = clamp(nether.t + (inside ? dt : -dt * 1.5), 0, PASSAGE + 0.2);
  const k = Math.min(1, nether.t / PASSAGE);
  $('#nether').style.opacity = k.toFixed(3);
  renderer.domElement.style.transform = k > 0.01 && !reduceMotion ? `scale(${1 + 0.03 * k}) skewX(${(Math.sin(t * 2.1) * 2.2 * k).toFixed(2)}deg)` : '';
  if (inside && nether.t >= PASSAGE) { state = 'passage'; keys.clear(); jumpQ = false; passage = { t: 0, vers: dim === 'nether' ? 'overworld' : 'nether', fait: false }; }
}
// passage : l'écran reste violet le temps de changer de dimension, puis le voile se dissipe de l'autre côté
let passage = null;
function updatePassage(dt){
  passage.t += dt; D.portail.t = PASSAGE + 0.2;
  if (passage.t > 0.3 && !passage.fait) { passage.fait = true; basculer(passage.vers); D.portail.t = PASSAGE + 0.2; }
  if (passage.t > 0.55) { state = 'play'; passage = null; renderer.domElement.focus(); }
}
function basculer(vers, silencieux = false){
  DIMS[dim].groupe.visible = false; useDim(vers); D.groupe.visible = true;
  near = null; mining = null; $('#mine').classList.remove('on'); devantPortail(); applyAmb();
  const N = vers === 'nether';
  $('#brandSous').textContent = N ? 'Le Nether · le portail derrière toi ramène au monde en blocs.' : 'Monde en blocs · trouve les anecdotes, puis l’objet-portail caché.';
  $('#map').setAttribute('aria-label', N ? 'Carte du Nether vue de dessus : ta position, le portail de retour et ce qu’il reste à trouver' : 'Carte du monde vue de dessus : ta position, les anecdotes, l’entrée de la mine et le portail du Nether');
  renderer.domElement.setAttribute('aria-label', N ? 'Le Nether en 3D : caverne de netherrack, mer de lave et pont de forteresse. Flèches ou ZQSD pour marcher, E pour interagir.' : 'Monde Minecraft en 3D. Flèches ou ZQSD pour marcher, E pour interagir avec ce qui est proche.');
  if (silencieux) return;
  if (N) { ajouterStat('nether'); const reste = points.filter(p => p.dim === 'nether' && !p.portal && !p.done).length;
    toast(store.netherVu ? 'Retour dans le Nether.' : `Bienvenue dans le Nether ! ${reste ? 'Une anecdote et l’objet-portail t’attendent' : 'L’objet-portail t’attend'} de l’autre côté de la mer de lave. Le portail derrière toi ramène au monde en blocs.`, 7000);
    announce('Passage dans le Nether. Le portail de retour est juste derrière toi.'); store.netherVu = 1; saveStore(); }
  else { toast('De retour dans le monde en blocs.', 3500); announce('Retour dans le monde en blocs.'); }
}

/* ---------- Nether : cendres qui flottent autour de la caméra, grondement sourd ---------- */
let cendres = null;
function buildCendres(){
  const n = PERF ? 140 : quality === 'qualite' ? 420 : 260, pos = new Float32Array(n * 3), r = mulberry32(31);
  for (let i = 0; i < n; i++) pos.set([rr(-18, 18), rr(-10, 10), rr(-18, 18)], i * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: '#e8b8a0', size: 0.07, transparent: true, opacity: 0.75, depthWrite: false }));
  pts.frustumCulled = false; DIMS.nether.groupe.add(pts); cendres = { pts, ph: Array.from({ length: n }, () => r() * 6.28) };
}
function updateCendres(dt, t){
  if (dim !== 'nether' || !cendres) return;
  const a = cendres.pts.geometry.attributes.position, c = camera.position, m = reduceMotion ? 0.3 : 1, w = (v, o, L) => ((v - o + L) % (2 * L) + 2 * L) % (2 * L) - L + o;
  for (let i = 0; i < a.count; i++) { const ph = cendres.ph[i]; a.setXYZ(i, w(a.getX(i) + Math.sin(t * 0.4 + ph) * dt * 0.3 * m, c.x, 18), w(a.getY(i) + (0.15 + Math.sin(ph) * 0.1) * dt * m, c.y, 10), w(a.getZ(i) + Math.cos(t * 0.3 + ph) * dt * 0.3 * m, c.z, 18)); }
  a.needsUpdate = true;
}

/* ---------- objet à collectionner : une bouteille d'eau d'amande tombée des Backrooms ---------- */
// cachée derrière la cabane, sur un bout de moquette jaune qui bourdonne (l'objet de chaque univers est perdu dans un autre)
const COLLECT = { id: 'eau-amande', x: 37, z: 11 };
let collect = null;
function moquetteTex(){
  const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'), r = mulberry32(77), im = x.createImageData(16, 16);
  for (let i = 0; i < 256; i++) { const v = r(), col = v < 0.55 ? [196, 170, 84] : v < 0.85 ? [182, 156, 72] : [214, 190, 104]; if (r() < 0.05) col[0] -= 40, col[1] -= 40, col[2] -= 30; im.data.set([...col, 255], i * 4); }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function etiquetteTex(){
  const c = document.createElement('canvas'); c.width = 16; c.height = 16; const x = c.getContext('2d');
  x.fillStyle = '#f4f1e6'; x.fillRect(0, 0, 16, 16); x.fillStyle = '#3d7bd9'; x.fillRect(0, 3, 16, 7); x.fillStyle = '#ffffff'; x.fillRect(2, 5, 3, 3); x.fillRect(7, 5, 2, 3); x.fillRect(11, 5, 3, 3);
  x.fillStyle = '#c99a4b'; x.fillRect(5, 11, 6, 3);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function buildCollect(){
  const y = groundY(COLLECT.x, COLLECT.z), g = new THREE.Group(), bottle = new THREE.Group(), cx = COLLECT.x + 0.5, cz = COLLECT.z + 0.5;
  const tapis = new THREE.MeshLambertMaterial({ map: moquetteTex() });
  for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { // moquette en 3 × 3 « dalles », coins grignotés
    if (Math.abs(dx) + Math.abs(dz) === 2 && (dx + dz) % 4 === 0) continue;
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 1), tapis); m.position.set(cx + dx, y + 0.03, cz + dz); g.add(m);
  }
  const verre = new THREE.MeshStandardMaterial({ color: '#dff3ff', roughness: 0.15, metalness: 0, transparent: true, opacity: 0.55, depthWrite: false });
  const eau = new THREE.MeshStandardMaterial({ color: '#e9f6ff', roughness: 0.3, emissive: '#bfe6ff', emissiveIntensity: 0.25 });
  const corps = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.62, 0.34), verre); corps.position.y = 0.31; corps.renderOrder = 3;
  const liquide = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.46, 0.28), eau); liquide.position.y = 0.25;
  const label = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.22, 0.35), new THREE.MeshLambertMaterial({ map: etiquetteTex() })); label.position.y = 0.3;
  const col = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.16), verre); col.position.y = 0.68;
  const bouchon = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.18), new THREE.MeshLambertMaterial({ color: '#3d7bd9' })); bouchon.position.y = 0.78;
  bottle.add(liquide, label, corps, col, bouchon); bottle.scale.setScalar(1.35); bottle.position.set(cx, y + 0.45, cz); g.add(bottle);
  const light = new THREE.PointLight('#ffe9a3', 2.2, 6, 1.6); light.position.set(cx, y + 1.6, cz); g.add(light);
  // néon qui grésille au-dessus, comme au plafond des Backrooms
  const neon = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.22), new THREE.MeshBasicMaterial({ color: '#fffbe0' })); neon.position.set(cx, y + 2.3, cz); g.add(neon);
  const sp = new Float32Array(24 * 3); for (let i = 0; i < 24; i++) sp.set([cx + rr(-0.7, 0.7), y + rr(0.2, 1.8), cz + rr(-0.7, 0.7)], i * 3);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#fff3b0', size: 0.07, transparent: true, opacity: 0.85, depthWrite: false })); g.add(pts);
  DIMS.overworld.groupe.add(g);
  collect = { g, bottle, light, neon, pts, y, at: new V3(cx, y + 0.9, cz), collect: true, pris: possede(COLLECT.id), libelle: 'Objet mystérieux à collectionner' };
  if (collect.pris) { bottle.visible = false; light.visible = false; pts.visible = false; neon.visible = false; }
  if (PERF) light.visible = false;
}
function updateCollect(dt, t){
  if (!collect || collect.pris) return;
  collect.bottle.position.y = collect.y + 0.45 + Math.sin(t * 2.2) * 0.08; collect.bottle.rotation.y = t * 0.9;
  const fl = Math.sin(t * 37) > 0.93 || Math.sin(t * 3.1) > 0.985; // grésillement du néon
  collect.neon.material.color.set(fl ? '#8a8670' : '#fffbe0'); if (!PERF) collect.light.intensity = fl ? 0.7 : 2.2;
  collect.pts.rotation.y = t * 0.15;
}
function ramasser(){
  if (!collect || collect.pris) return;
  collect.pris = true; collect.bottle.visible = false; collect.light.visible = false; collect.pts.visible = false; collect.neon.visible = false;
  burst(collect.at); Sons.joue('prise');
  ajouterObjet(COLLECT.id); const c = compte();
  toast(`Objet à collectionner trouvé : une bouteille d’eau d’amande, venue des Backrooms ! (${c.n} / ${c.total}) · Touche I pour l’inventaire`, 6500);
  announce(`Objet à collectionner trouvé : bouteille d’eau d’amande, venue des Backrooms. ${c.n} sur ${c.total}.`);
  near = null;
}
function ouvrirInventaire(){ rendreInventaire($('#invBody')); openW('#wInv'); }
function majBadgeInv(){ const c = compte(); $('#invBadge').textContent = c.n + '/' + c.total; }

/* ---------- animaux ---------- */
let animaux = null;
const interditAnimaux = (x, z) =>
  (x >= NETHER.x - 2 && x <= NETHER.x + 2 && z >= NETHER.z0 - 2 && z <= NETHER.z1 + 2) ||
  (x >= CABIN.x0 - 1 && x <= CABIN.x1 + 1 && z >= CABIN.z0 - 1 && z <= CABIN.z1 + 1) ||
  Math.hypot(x + 0.5 - MINE[0][0], z + 0.5 - MINE[0][2]) < 4 || z < 4 ||
  (Math.abs(x - COLLECT.x) <= 2 && Math.abs(z - COLLECT.z) <= 2) ||
  points.some(p => p.dim === 'overworld' && Math.abs(p.x - x) <= 1 && Math.abs(p.z - z) <= 1);

/* ---------- construction ---------- */
async function build(){
  setLoad('Peinture des blocs…', 8); await tick();
  buildAtlas(); initTexOf(); terrainU.uAtlas.value = atlas; terrainU.uLave.value = TL.lava;
  terrainMat = terrainMaterial(false); waterMat = terrainMaterial(true);
  setLoad('Génération du terrain…', 22); await tick();
  for (const d of Object.values(DIMS)) { d.groupe.add(d.props); scene.add(d.groupe); }
  generate(); useDim('nether'); generateNether(); useDim('overworld');
  setLoad('Placement des points…', 40); await tick();
  buildSky(); applyAmb();
  buildPlayerTextures(); player = makePlayer(); player.g.scale.setScalar(0.9); scene.add(player.g);
  blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.4, depthWrite: false })); scene.add(blob);
  await buildPoints();
  setLoad('Calcul de la lumière…', 60); await tick();
  for (const n of ['overworld', 'nether']) { useDim(n); computeLight(n === 'overworld'); }
  setLoad('Assemblage des blocs…', 75); await tick();
  for (const n of ['overworld', 'nether']) {
    useDim(n); const g = buildTerrain();
    D.groupe.add(new THREE.Mesh(g.main, terrainMat));
    if (g.water.index.count) { const wm = new THREE.Mesh(g.water, waterMat); wm.renderOrder = 2; D.groupe.add(wm); }
  }
  useDim('overworld');
  // les accessoires sont reconstruits avec la lumière finale
  await rebuildPoints();
  DIMS.overworld.portail = buildNether(NETHER, DIMS.overworld.groupe); DIMS.nether.portail = buildNether(NPORT, DIMS.nether.groupe);
  buildCollect(); buildCendres();
  animaux = creerAnimaux({ scene: DIMS.overworld.groupe, get, groundY, SOLID, B, P, interdit: interditAnimaux, ecoute, reduceMotion: () => reduceMotion },
    [{ type: 'mouton', x: 20.5, z: 50.5 }, { type: 'vache', x: 15.5, z: 44.5, vitesse: 0.9 }, { type: 'cochon', x: 40.5, z: 55.5, vitesse: 1.1 }]);
  setLoad('Dernières finitions…', 92); await tick();
  useDim('nether'); buildMap(); useDim('overworld'); buildMap(); DIMS.nether.groupe.visible = false;
  spawn(); updateChips(); applyQuality(); updateProgress(); setControle(controle);
  Api.entrer();
}
try {
  await build();
  document.body.classList.add('ready'); state = 'play'; renderer.domElement.focus();
  const rep = store.repriseMc; if (rep) { delete store.repriseMc; saveStore(); }
  if (rep && Date.now() - rep.t < 60000) { if (rep.dim === 'nether') basculer('nether', true); P.pos.set(rep.x, rep.y, rep.z); P.vy = 0; P.facing = rep.f; camYaw = rep.yaw; toast('Mode ' + QNOM[quality] + ' activé.'); frame(); }
  else {
  const n = points.filter(p => !p.portal).length;
  toast(`Bienvenue dans Minecraft ! ${n} anecdotes t’attendent, puis un objet-portail caché de l’autre côté du portail du Nether.`, 6500);
  announce(`Arrivée dans Minecraft, le monde en blocs. ${n} anecdotes à découvrir, puis l’objet-portail, de l’autre côté du portail du Nether.`);
  frame();
  }
} catch (err) { console.error(err); showNoGL(); }
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, clock.getDelta()); tm += dt;
  const menuPad = manette.lire() ? gererManette(dt) : false;
  if (state === 'play') { const ax = P.pos.x, az = P.pos.z; updatePlayer(dt, tm, menuPad); const d = Math.hypot(P.pos.x - ax, P.pos.z - az); if (d < 2) ajouterStat('distance', d); } else if (state === 'warp') updateWarp(dt); else if (state === 'passage') updatePassage(dt);
  updateCamera(dt); updateWorld(dt, tm); if (animaux && dim === 'overworld') animaux.update(dt, tm, state === 'play'); updateNether(dt, tm); updateCollect(dt, tm); updateCendres(dt, tm); drawMap();
  Sons.nether(dim === 'nether' && state !== 'warp' ? 0.32 : 0);
  renderer.render(scene, camera);
}

// outils communs : bouton de retour à l'île, barre de progression, pages Progression et Anecdotes des réglages, langue
installerExtras({ slug: SLUG, hall: CONFIG.hall, store, saveStore, parcours: () => parcours, saveParcours, ouvrir: s => openW(s), fermer: silencieux => closeW(silencieux), partir: () => partir('hall') });
