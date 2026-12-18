import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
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
import { creerNiveau, C, N, W, H, SPAWN, ZONE_NOIRE, mod, wrapD, proche, mulberry32 } from './niveau.js';
import { creerTextures } from './textures.js';
import { creerMonde } from './monde.js';
import { creerSonsBackrooms } from './sons.js';
import { VHSShader } from './vhs.js';
import { creerClone } from './clone.js';
import { creerEntite } from './entite.js';
import { installerExtras } from '../commun/extras.js';

/* =====================================================================
   Multivers Escape · univers Backrooms (Thomas)
   Le niveau 0 : pièces jaunes vides qui se répètent à l'infini, moquette humide, néons qui bourdonnent.
   Interrupteur qui éteint tout (puis des pas au loin et des empreintes), coupure de courant toutes les minutes,
   lampe torche dans le noir, caméscope VHS en vue subjective, clone déformé et entité qui te poursuit dès l'arrivée,
   pistolet à portail dans la zone sans lumière (présent dès le début).
   Configuration : config.js · données : donnees.js (data/backrooms.json) · styles : css/backrooms.css
   ===================================================================== */
const SLUG = 'backrooms';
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
  const e = qs.get('entree');      // RG01/RG02 : parcours anonyme, l'univers par lequel on entre devient l'univers d'entrée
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
const QNOM = { qualite: 'Qualité', equilibre: 'Équilibré', performance: 'Performance' };
const faible = (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2;
// lancement du jeu (nouvel onglet ou nouvelle visite) : qualité Équilibré ; ensuite, le choix du joueur est gardé d'une page à l'autre
try { if (!sessionStorage.getItem('multivers-qualite')) { sessionStorage.setItem('multivers-qualite', '1'); store.quality = 'equilibre'; delete store.qualiteDefaut; localStorage.setItem('multivers-hall', JSON.stringify({ ...JSON.parse(localStorage.getItem('multivers-hall') || '{}'), quality: 'equilibre' })); } } catch (e) {}
let quality = QNOM[store.quality] ? store.quality : store.quality === 'haute' ? 'qualite' : store.quality === 'basse' ? 'equilibre' : faible ? 'performance' : 'equilibre';
const Q0 = quality, PERF = quality === 'performance'; // textures, lumières et anticrénelage sont fixés au chargement
const pixelRatio = () => quality === 'qualite' ? Math.min(devicePixelRatio, 2) : quality === 'equilibre' ? 1 : Math.min(devicePixelRatio, 1) * 0.7;
let ambKey = ['jour', 'aurore', 'nuit'].includes(store.amb) ? store.amb : 'jour';
const uni = s => DATA.univers_liste.find(u => u.slug === s) || { nom: s, couleur: '#fff' };
const MODES = { guide: 'Mode guidé', exploration: 'Mode exploration' };
const NEONS = { jour: 'Néons blancs', aurore: 'Néons ambrés', nuit: 'Néons faibles' };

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
  async suivant(){ // GET /api/parcours/{id}/suivant : 1 univers en mode guidé, 2 en mode exploration
    if (CONFIG.api) try { return await Api.call('GET', `/parcours/${parcours.id}/suivant?depuis=${SLUG}`); } catch (e) { console.warn(e); }
    return calculerSuivants(parcours.mode === 'exploration' ? 2 : 1);
  }
};
// RG09 + RG10 : anecdotes communes et conditionnelles (univers d'entrée), filtrées par densité, 3 ou 5 au maximum
function filtrerAnecdotes(list){
  const ok = list.filter(a => a.actif && (!a.univers_entree || a.univers_entree === parcours.entree) && (parcours.densite === 'riche' || a.densite === 'essentiel'));
  ok.sort((a, b) => a.priorite - b.priorite);
  return ok.slice(0, parcours.densite === 'riche' ? 5 : 3);
}
// RG04 à RG08 en local : démarrage à froid (liens suivis moins de 20 fois), seul le poids admin compte
function calculerSuivants(n){
  const liens = DATA.liens[SLUG] || {};
  return Object.entries(liens).filter(([s]) => !parcours.visites.includes(s) && s !== parcours.entree && s !== SLUG).sort((a, b) => b[1] - a[1]).slice(0, n).map(([s, w]) => ({ slug: s, nom: uni(s).nom, couleur: uni(s).couleur, score: w }));
}

/* ---------- utilitaires ---------- */
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const tick = () => new Promise(r => setTimeout(r, 0));
function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let toastT = 0;
function toast(msg, ms = 4600){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
function announce(msg){ const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 50); }

/* ---------- rendu ---------- */
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: !PERF, powerPreference: PERF ? 'default' : 'high-performance' }); } catch (e) { renderer = null; }
if (!renderer || !renderer.capabilities.isWebGL2) { showNoGL(); throw new Error('WebGL2 indisponible'); }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.86;
renderer.setPixelRatio(pixelRatio());
renderer.setSize(innerWidth, innerHeight);
document.body.prepend(renderer.domElement);
renderer.domElement.setAttribute('aria-label', 'Les Backrooms en 3D : des pièces jaunes vides. Flèches ou ZQSD pour marcher, E pour interagir avec ce qui est proche, C pour le caméscope.');
renderer.domElement.tabIndex = -1;
const scene = new THREE.Scene();
const FOG = { jour: '#4d4630', aurore: '#4f4029', nuit: '#2b2719' };
scene.background = new THREE.Color(FOG[ambKey]);
scene.fog = new THREE.FogExp2(FOG[ambKey], 0.05);
const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.05, 52);
const clock = new THREE.Clock();
const hemi = new THREE.HemisphereLight('#fff3d6', '#4a3b20', 0.32); scene.add(hemi);
// lampe torche : toujours dans la scène, intensité 0 quand elle est éteinte (pas de recompilation des matières)
const lampe = new THREE.SpotLight('#fff1d8', 0, 26, 0.52, 0.62, 1.5); scene.add(lampe, lampe.target);
// rendu en plusieurs passes : scène, halo des néons (Qualité), sortie (couleurs), caméscope VHS
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = Q0 === 'qualite' ? new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.3, 0.55, 0.92) : null;
if (bloom) composer.addPass(bloom);
composer.addPass(new OutputPass());
const vhsPass = new ShaderPass(VHSShader); vhsPass.uniforms.uRes.value = new THREE.Vector2(innerWidth, innerHeight); vhsPass.enabled = false; composer.addPass(vhsPass);

/* ---------- personnage commun du multivers (mêmes textures que les autres pages) ---------- */
const TEX = {};
const maxAniso = PERF ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
function mesh(geo, m, { x = 0, y = 0, z = 0, cast = true, recv = false } = {}){ const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.castShadow = cast; me.receiveShadow = recv; return me; }
function makeVNoise(seed){
  const r = mulberry32(seed), NN = 256, tb = new Float32Array(NN * NN); for (let i = 0; i < tb.length; i++) tb[i] = r();
  return (x, y, px, py) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, wx = a => ((a % px) + px) % px, wy = a => ((a % py) + py) % py;
    const g = (i, j) => tb[wx(i) * NN + wy(j)], u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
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
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = maxAniso;
  return t;
}
const gray = k => [k, k, k];
function canvasTex(S, draw, srgb = true, Hh = S){
  const cv = document.createElement('canvas'); cv.width = S; cv.height = Hh; const x = cv.getContext('2d'); draw(x, S, Hh);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = maxAniso; return t;
}
// léger liseré chaud sur le personnage (la lumière des néons), plus discret que dans les autres univers
const rimU = { c: { value: new THREE.Color('#fff0c4') }, k: { value: 0.16 } };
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
const persoD = () => ({ THREE, mesh, texClone, addRim, RoundedBoxGeometry, TEX });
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

/* ---------- monde ---------- */
let T, nv, monde, player, blob, sonsBR, clone = null, entite = null;
const P = { pos: new V3(SPAWN.x, 0, SPAWN.z), vy: 0, vel: new V3(), onGround: true, facing: Math.PI, walk: 0, squash: 0, court: false, bouge: false };
const PR = 0.3, PH = 1.62;

/* ---------- points interactifs ---------- */
let points = [], anecs = [], objet = null, suivants = [], interrupteur = null, collect = null;
const reperes = {};
function atDe(p){
  const D = monde.D, n = monde.neon;
  const at = { ecriture: D.ecriture?.at, empreintes: D.empreintes?.at, neon: n ? new V3(n.x, 1.7, n.z) : null, photo: D.photo?.at, plan: D.plan?.at, 'mur-flottant': new V3(p.x, 1.3, p.z),
    escalier: D.escalier?.at, voiture: D.voiture?.at, cassette: D.cassette?.at, porte: D.porte?.at, pistolet: D.pistolet?.at }[p.modele];
  return (at || new V3(p.x, 1, p.z)).clone();
}
const HAUT_REPERE = { neon: 2.35, voiture: 2.05, cassette: 0.85, empreintes: 0.75, 'mur-flottant': 2.6, escalier: 1.9 };
async function buildPoints(){
  const sc = await Api.scene();
  anecs = sc.anecdotes; const actifs = new Set(anecs.map(a => a.point));
  suivants = await Api.suivant();
  for (const g of Object.values(reperes)) g.visible = false;
  points = []; objet = null;
  for (const p of sc.points) {
    const portal = p.type === 'portail';
    if (!portal && !actifs.has(p.id)) continue;
    const at = atDe(p);
    let marker = null;
    if (!portal) { marker = reperes[p.id] || (reperes[p.id] = monde.repere(at.x, HAUT_REPERE[p.modele] ?? at.y + 0.85, at.z)); marker.visible = true; }
    const pt = { ...p, at, marker, portal, anec: portal ? null : anecs.find(a => a.point === p.id), done: false, cache: p.modele === 'empreintes' && !monde.D.empreintes.g.visible };
    if (pt.anec && parcours.decouvertes.includes(pt.anec.id)) { pt.done = true; monde.marquer(marker, true); }
    if (pt.cache && marker) marker.visible = false;
    points.push(pt);
    if (portal) objet = pt;
  }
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
  document.querySelectorAll('[data-amb]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.amb === ambKey)));
  $('#optReduce').checked = reduceMotion; $('#optInvert').checked = invertY; $('#optVhs').checked = vhs;
}
let hintGiven = false, hintNoir = false;
function updateProgress(){
  const list = points.filter(p => !p.portal), n = list.filter(p => p.done).length;
  $('#progTxt').textContent = `ANECDOTES ${n}/${list.length}` + (objet && objet.found ? ' · OBJET TROUVÉ' : '');
  $('#gems').innerHTML = list.map(p => `<i class="gem${p.done ? ' on' : ''}"></i>`).join('');
  if (n === list.length && list.length && !hintGiven) giveHint();
  const emp = list.find(p => p.modele === 'empreintes');
  if (emp && !emp.done && emp.cache && n === list.length - 1 && !hintNoir) { hintNoir = true; setTimeout(() => toast('Il manque une anecdote… As-tu essayé d’éteindre la lumière, dans la pièce d’arrivée ? Attends un peu dans le noir.', 7500), 2500); }
}
function giveHint(){
  hintGiven = true;
  if (objet && objet.found) return;
  toast('Toutes les anecdotes sont trouvées ! Le pistolet à portail t’attend dans la zone sans lumière, au nord-ouest (point vert sur la carte).', 8000);
  announce('Toutes les anecdotes sont trouvées. Le pistolet à portail est dans la zone sans lumière, au nord-ouest.');
}
// fenêtres
let openWin = null, lastFocus = null;
function openW(id){ closeW(true); lastFocus = document.activeElement; openWin = $(id); openWin.hidden = false; $('#prompt').classList.remove('on'); promptCle = ''; state = state === 'warp' ? 'warp' : 'dialog'; keys.clear(); const h = openWin.querySelector('h2'); h && h.focus(); }
function closeW(silent){ if (!openWin) return; openWin.hidden = true; openWin = null; sonsBR?.arreterTon(); if (state === 'dialog') state = 'play'; if (!silent && lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus(); else renderer.domElement.focus(); }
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
    body.innerHTML = `<p>${esc(d.question)}</p><div class="quiz" role="group" aria-label="Choix de réponse">${d.choix.map((c, i) => `<button class="brb" data-i="${i}">${esc(c)}</button>`).join('')}</div><p class="verdict" id="qzV" role="status"></p><div id="qzE" hidden><p>${esc(a.contenu)}</p></div>`;
    body.querySelectorAll('.quiz .brb').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i, good = i === d.bonne;
      body.querySelectorAll('.quiz .brb').forEach(x => { x.disabled = true; if (+x.dataset.i === d.bonne) { x.classList.add('good'); x.textContent = '✓ ' + x.textContent; } });
      if (!good) { b.classList.add('bad'); b.textContent = '✗ ' + b.textContent; }
      $('#qzV').textContent = good ? 'Bonne réponse !' : 'Pas tout à fait…'; $('#qzE').hidden = false; markDone(p);
    }));
  } else if (a.type === 'son') {
    const onde = '<svg class="onde" viewBox="0 0 44 18" aria-hidden="true"><path d="M0 9 Q5.5 0 11 9 T22 9 T33 9 T44 9"/></svg>';
    body.innerHTML = `<p>${esc(a.contenu)}</p><p><strong>Écoute la différence :</strong> chaque bouton joue deux secondes de bourdonnement.</p>
      <div class="tons" role="group" aria-label="Bourdonnements à écouter">${d.tons.map(t => `<button class="brb" data-hz="${t.hz}">${onde}${esc(t.nom)}</button>`).join('')}</div>
      <p class="trans"><strong>Transcription :</strong> ${esc(d.transcription)}</p>`;
    body.querySelectorAll('[data-hz]').forEach(b => b.addEventListener('click', () => {
      sonsBR.ton(+b.dataset.hz); body.querySelectorAll('[data-hz]').forEach(x => x.classList.remove('joue')); b.classList.add('joue'); setTimeout(() => b.classList.remove('joue'), 2200); markDone(p);
      if (!Sons.actif && !$('#anBody .muet')) $('#anBody .trans').insertAdjacentHTML('beforebegin', '<p class="small muet">Les sons sont coupés dans les réglages : la transcription ci-dessous décrit ce que tu entendrais.</p>');
    }));
  } else if (a.type === 'avant_apres') {
    body.innerHTML = `<p>${esc(a.contenu)}</p><div class="ba"><div class="cadre" id="baC" role="img" aria-label="Dessin de la pièce : à gauche en 2002, à droite aujourd’hui"><canvas id="baAv" width="640" height="360"></canvas><canvas id="baAp" class="apres" width="640" height="360"></canvas><div class="trait"></div></div>
      <label class="lb" for="baR">Glisse de 2002 à aujourd’hui</label><input type="range" id="baR" min="0" max="100" value="0"><p class="vals" id="baV" aria-live="polite"></p><p class="small">Dessins faits par l’équipe pour évoquer le lieu : ce ne sont pas les vraies photos.</p></div>`;
    T.dessinPiece($('#baAv')); T.dessinPiece($('#baAp'), { apres: true });
    const R = $('#baR'), upd = () => { const k = +R.value; $('#baC').style.setProperty('--cut', (100 - k) + '%'); const lab = k < 50 ? d.avant.label : d.apres.label; $('#baV').textContent = lab; R.setAttribute('aria-valuetext', lab); };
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
  if (p.done) return; p.done = true; if (p.marker) monde.marquer(p.marker, true);
  if (!parcours.decouvertes.includes(p.anec.id)) parcours.decouvertes.push(p.anec.id); saveParcours(); updateProgress();
}
// objet-portail : guidé (1 univers) ou exploration (2 au choix) ; ne téléporte qu'à l'interaction
function openPortal(){
  objet.found = true; updateProgress();
  const body = $('#poBody'), ex = parcours.mode === 'exploration', noted = !!parcours.avis[SLUG];
  const obj = s => DATA.objets[s] || 'Un pistolet à portail tombé d’une autre dimension';
  if (!suivants.length) { body.innerHTML = `<p>Tu as déjà visité tous les univers de ce parcours.</p><button class="brb big" data-go="hall">Retourner au hall</button>`; }
  else if (ex) {
    body.innerHTML = `<p><strong>Un pistolet à portail</strong>, perdu par un autre univers. Sa molette hésite entre deux destinations. Choisis la tienne :</p>
      <div class="dest">${suivants.map(s => `<button class="brb" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span>${esc(s.nom)}</button>`).join('')}</div>`;
  } else {
    const s = suivants[0];
    body.innerHTML = `<p><strong>${esc(obj(s.slug))}.</strong> Le multivers a choisi <strong>${esc(s.nom)}</strong> pour toi, d’après les visiteurs entrés comme toi par ${esc(uni(parcours.entree).nom)}.</p>
      <div class="dest"><button class="brb big" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span>${esc(s.nom)}</button></div>`;
  }
  body.insertAdjacentHTML('beforeend', `<p class="small">${CONFIG.pages[suivants[0]?.slug] ? '' : 'Cet univers est encore en construction : le portail te ramène au hall des portails.'}</p>` + (noted ? '' : `<p class="small">Avant de partir : <button class="brb" id="poAvis">Noter les Backrooms</button></p>`));
  body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => partir(b.dataset.go)));
  $('#poAvis')?.addEventListener('click', () => { closeW(true); openAvis(); });
  openW('#wPortal');
  announce('Objet-portail trouvé : un pistolet à portail.');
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
  if (player.g.visible) { player.g.rotation.y += dt * 12 * k; player.g.scale.setScalar(Math.max(0.05, 0.9 * (1 - k * 0.95))); player.g.position.y = warp.from.y + k * 0.8; }
  if (monde.D.pistolet) monde.D.pistolet.light.intensity = 1 + k * 8;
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
  $('#stars').innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" class="brb" role="radio" aria-checked="false" aria-label="${n} sur 5" data-n="${n}">★</button>`).join('');
  $('#stars').querySelectorAll('button').forEach(b => b.addEventListener('click', () => setNote(+b.dataset.n)));
  $('#stars').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setNote(Math.min(5, note + 1)); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setNote(Math.max(1, note - 1)); e.preventDefault(); } });
  setNote(done ? done.note : 0);
  const f = $('#avForm'); f.querySelectorAll('textarea,input,button').forEach(x => { x.disabled = !!done; });
  $('#avTxt').value = done ? done.texte : ''; $('#avPseudo').value = done ? done.pseudo : ''; countAvis();
  $('#avMsg').innerHTML = done ? `<p class="msg">Tu as noté les Backrooms ${done.note}/5. Avis envoyé, visible après validation.</p>` : '';
  Api.listeAvis().then(list => { if (list && list.length) $('#avListTxt').outerHTML = '<ul>' + list.map(a => `<li><strong>${esc(a.pseudo || 'Anonyme')}</strong> · ${'★'.repeat(a.note)} — ${esc(a.texte || '')}</li>`).join('') + '</ul>'; });
  openW('#wAvis');
}
function setNote(n){ note = n; $('#stars').querySelectorAll('button').forEach(b => { const on = +b.dataset.n <= n; b.setAttribute('aria-checked', String(+b.dataset.n === n)); b.style.color = on ? '#a37a00' : '#1c1a12'; b.tabIndex = (+b.dataset.n === (n || 1)) ? 0 : -1; }); }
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
  Object.assign(parcours, { statut: p.statut, fin: p.fin, profil: p.profil });
  $('#recapBody').innerHTML = ''; openW('#wRecap');
  await rendreRecap($('#recapBody'), { api: CONFIG.api, perso: imagePerso, recommencer: () => recommencer(CONFIG.hall) });
  if (controle !== 'manette') $('#recapT').focus();
}
$('#btnFin').addEventListener('click', ouvrirFin);
$('#setFin').addEventListener('click', ouvrirFin);
$('#setAvis').addEventListener('click', () => $('#btnAvis').click());
$('#setInv').addEventListener('click', ouvrirInventaire);
$('#finNon').addEventListener('click', () => closeW());
$('#finOui').addEventListener('click', confirmerFin);
// personnage : fenêtre sur le côté
let apercu = null;
function ouvrirSkins(){ rendreSkins($('#skinBody')); openW('#wSkin'); if (!apercu) apercu = creerApercu(persoD(), $('#skinApercu'), () => reduceMotion); apercu.maj(lireSkin()); }
$('#btnSkin').innerHTML = iconeSkin(38);
$('#btnSkin').addEventListener('click', ouvrirSkins);
addEventListener('multivers:skin', () => { if (player) changerPerso(persoD(), player, lireSkin()); if (apercu) apercu.maj(lireSkin()); });
document.querySelectorAll('[data-ctl]').forEach(b => b.addEventListener('click', () => setControle(b.dataset.ctl)));
function reduireTouches(on){
  const r = on ?? !$('#keys').classList.contains('reduit');
  $('#keys').classList.toggle('reduit', r); $('#keysList').hidden = r;
  const b = $('#keysTog'); b.setAttribute('aria-expanded', String(!r)); b.querySelector('.kt-txt').textContent = r ? 'Touches' : 'Réduire';
  if (on === undefined) { store.touches = r ? 'reduit' : 'ouvert'; saveStore(); }
}
$('#keysTog').addEventListener('click', () => { reduireTouches(); renderer.domElement.focus(); });
reduireTouches(store.touches === 'reduit');
// vue épurée (bouton œil, V, R3) : il ne reste que la carte, le compteur et le caméscope
const epure = creerVueEpuree({ bouton: $('#btnVue'), option: $('#optEpure'), prefs: store, sauver: saveStore, toast, apres: () => renderer.domElement.focus() });
addEventListener('multivers:inventaire', () => { majBadgeInv(); const b = $('#btnInv'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); });
majBadgeInv();
document.querySelectorAll('[data-amb]').forEach(b => b.addEventListener('click', () => { ambKey = b.dataset.amb; store.amb = ambKey; saveStore(); appliquerLumiere(); updateChips(); }));
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', async () => { parcours.mode = b.dataset.mode; store.mode = parcours.mode; saveStore(); saveParcours(); suivants = await Api.suivant(); updateChips(); toast(MODES[parcours.mode] + ' activé.'); }));
document.querySelectorAll('[data-dens]').forEach(b => b.addEventListener('click', async () => { if (parcours.densite === b.dataset.dens) return; parcours.densite = b.dataset.dens; store.densite = parcours.densite; saveStore(); saveParcours(); await buildPoints(); updateProgress(); updateChips(); toast(parcours.densite === 'riche' ? 'Beaucoup d’anecdotes : 5 dans cette scène.' : 'Peu d’anecdotes : 3 dans cette scène.'); }));
document.querySelectorAll('[data-snd]').forEach(b => b.addEventListener('click', () => { Sons.setActif(b.dataset.snd === 'on'); store.sons = Sons.actif; saveStore(); updateChips(); }));
document.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
  const q = b.dataset.q; if (q === quality || !QNOM[q]) return;
  quality = q; store.quality = q; updateChips();
  store.repriseBr = { t: Date.now(), x: P.pos.x, y: P.pos.y, z: P.pos.z, f: P.facing, yaw: camYaw, vhs }; saveStore();   // textures et lumières se règlent au chargement
  toast('Rechargement pour passer en mode ' + QNOM[q] + '…'); setTimeout(() => location.reload(), 700);
}));
$('#optReduce').addEventListener('change', e => { reduceMotion = e.target.checked; store.reduce = reduceMotion; saveStore(); document.body.classList.toggle('calme', reduceMotion); });
$('#optInvert').addEventListener('change', e => { invertY = e.target.checked; store.invert = invertY; saveStore(); });
$('#optVhs').addEventListener('change', e => basculerVhs(e.target.checked));
$('#btnVhs').addEventListener('click', () => { basculerVhs(); renderer.domElement.focus(); });
document.body.classList.toggle('calme', reduceMotion);
function ouvrirInventaire(){ rendreInventaire($('#invBody')); openW('#wInv'); }
function majBadgeInv(){ const c = compte(); $('#invBadge').textContent = c.n + '/' + c.total; }

/* ---------- lumière : néons allumés ou coupés à l'interrupteur ---------- */
let allume = true, noirT = 0, noirDebut = 0, pasT = 0, pasEntendus = false, pasSrc = { a: 0 }, cycleT = 0, coupures = 0;
function appliquerLumiere(){
  const f = monde.lumiere(allume, ambKey);
  const c = allume ? FOG[ambKey] : '#000000';
  scene.fog.color.set(c); scene.background.set(c);
  hemi.intensity = 0.32 * f; hemi.color.set(ambKey === 'aurore' ? '#ffdca8' : '#fff3d6');
  if (monde.neon) monde.neon.light.color.copy(monde.U.uCol.value);
}
function basculerLumiere(auto = false){
  allume = !allume; sonsBR.clic(allume); cycleT = 0;
  $('#btnLampe').hidden = allume;
  if (allume && lampeOn) basculerLampe(false, true);
  const it = monde.D.interrupteur; it.levier.rotation.x = allume ? -0.25 : 0.25; it.halo.intensity = allume ? 0 : 0.35;
  appliquerLumiere(); monde.majFeux(P.pos.x, P.pos.z, allume ? monde.U.uLum.value : 0);
  if (!allume) {
    noirT = 0; noirDebut = performance.now(); pasT = 0; pasEntendus = false; pasSrc = { a: Math.random() * Math.PI * 2 };
    sonsBR.bourdonNiveau(0, true);
    const k = controle === 'manette' ? 'carré' : 'F';
    if (auto) { coupures++; toast(coupures === 1 ? `Coupure de courant ! La lumière revient dans une minute, ou rallume-la à l’interrupteur de la pièce de départ. Touche ${k} : lampe torche.` : `Coupure de courant… Touche ${k} : lampe torche.`, coupures === 1 ? 8000 : 4000); }
    announce((auto ? 'Coupure de courant. ' : 'La lumière s’éteint. ') + 'Plus aucun bruit. Touche ' + k + ' pour la lampe torche.');
  } else {
    sonsBR.rallumage(); setTimeout(() => majBourdon(true), 380);
    if (pasEntendus) revelerEmpreintes();
    else if (auto) toast('Le courant revient.', 2600);
    announce('La lumière revient.');
  }
}
// toutes les minutes, le courant saute ; il revient tout seul au bout d'une minute (ou à l'interrupteur)
function updateCycle(dt){
  if (state !== 'play') return;           // le temps ne compte pas pendant la lecture d'une anecdote
  cycleT += dt;
  if (cycleT >= CONFIG.noir.cycle) basculerLumiere(true);
}
/* ---------- lampe torche : seulement quand la lumière est coupée (touche F, carré sur la manette) ---------- */
let lampeOn = false;
function basculerLampe(v, muet){
  const on = v ?? !lampeOn;
  if (on && allume) { if (!muet) toast('La lampe torche ne sert que dans le noir.', 2600); return; }
  lampeOn = on; if (!muet) sonsBR.declic();
  $('#btnLampe').setAttribute('aria-pressed', String(lampeOn));
  if (!muet) announce(lampeOn ? 'Lampe torche allumée.' : 'Lampe torche éteinte.');
}
const lampeDir = new V3();
function updateLampe(t){
  if (!lampeOn) { lampe.intensity = 0; return; }
  const tremble = reduceMotion ? 1 : (Math.sin(t * 13) > 0.995 ? 0.55 : 1);
  lampe.intensity = 36 * tremble;
  if (vhs) { const cp = Math.cos(fpPitch); lampeDir.set(-Math.sin(camYaw) * cp, Math.sin(fpPitch), -Math.cos(camYaw) * cp); lampe.position.copy(camera.position).addScaledVector(lampeDir, 0.2); lampe.position.y -= 0.15; }
  else { lampeDir.set(-Math.sin(camYaw), -0.1, -Math.cos(camYaw)); lampe.position.set(P.pos.x - Math.sin(camYaw) * 0.45 + Math.cos(camYaw) * 0.25, P.pos.y + 1.3, P.pos.z - Math.cos(camYaw) * 0.45 - Math.sin(camYaw) * 0.25); }
  lampe.target.position.copy(lampe.position).addScaledVector(lampeDir, 8);
}
function revelerEmpreintes(){
  const g = monde.D.empreintes.g; if (g.visible) return;
  g.visible = true;
  const p = points.find(q => q.modele === 'empreintes'); if (p) { p.cache = false; if (p.marker) p.marker.visible = true; }
  toast('Quelque chose est passé pendant le noir : des empreintes humides sortent tout droit d’un mur.', 6500);
  announce('Des empreintes de chaussures sont apparues sur la moquette, près de la pièce d’arrivée.');
}
function updateNoir(dt){
  if (allume) return;
  noirT = (performance.now() - noirDebut) / 1000;   // vraie durée dans le noir (même si l'image rame)
  if (noirT < CONFIG.noir.pas) return;
  if (!pasEntendus) { pasEntendus = true; announce('Des pas, au loin.'); }
  // des pas qui approchent un peu, puis s'éloignent, sans jamais arriver
  pasT -= dt;
  if (pasT <= 0) {
    const k = noirT - CONFIG.noir.pas, dist = 24 - 13 * Math.sin(Math.min(1, k / 16) * Math.PI);
    pasSrc.a += (Math.random() - 0.5) * 0.12;
    sonsBR.pas(dist, pasSrc.a - (vhs ? camYaw : P.facing), 1);
    pasT = Math.random() < 0.08 ? 1.6 + Math.random() : 0.56 + Math.random() * 0.12;
  }
}
let bourdonT = 0;
function majBourdon(force){ if (!allume) return; const l = nv.lumiere(P.pos.x, P.pos.z) * (ambKey === 'nuit' ? 0.6 : 1); sonsBR.bourdonNiveau(0.3 + 0.7 * l, false); }

/* ---------- le néon qui clignote ---------- */
const flk = { t: 2, rafale: 0, on: true, k: 0 };
function updateNeon(dt, t){
  const n = monde.neon; if (!n) return;
  const lum = allume ? monde.U.uLum.value : 0;
  if (!allume) { n.mat.color.setScalar(0.05); n.light.intensity = 0; return; }
  if (reduceMotion) { n.mat.color.setScalar(1.3 * lum); n.light.intensity = 0.9 * lum; return; }
  flk.t -= dt;
  if (flk.t <= 0) {
    if (flk.rafale > 0) { flk.on = !flk.on; flk.rafale--; flk.t = 0.03 + Math.random() * 0.11; if (flk.on) crepite(); }
    else if (!flk.on) { flk.on = true; flk.t = 1.2 + Math.random() * 5; crepite(); }
    else { flk.rafale = 2 + Math.floor(Math.random() * 6) * 2 + 1; flk.on = false; flk.t = 0.05; }
  }
  const v = flk.on ? 1.7 : 0.14;
  n.mat.color.setScalar(v * lum); n.light.intensity = (flk.on ? 1.3 : 0) * lum;
}
function crepite(){
  const n = monde.neon, dx = wrapD(n.x - P.pos.x), dz = wrapD(n.z - P.pos.z), d = Math.hypot(dx, dz);
  if (d > 16) return; sonsBR.gresille(Math.max(0.15, 1 - d / 16), Math.sin(Math.atan2(dx, dz) - (vhs ? camYaw : P.facing)) * -1);
}

/* ---------- l'entité : rôde dès l'arrivée, te poursuit, et te ramène au centre si elle t'attrape ---------- */
let capture = null, traque = false, peurSonT = 0;
function updateEntite(dt, t){
  if (!entite) return;
  const ev = entite.update(dt, t, { x: P.pos.x, z: P.pos.z, y: P.pos.y, cap: vhs ? camYaw + Math.PI : P.facing, actif: state === 'play',
    court: P.court, bouge: P.bouge, allume, lampe: lampeOn });
  if (ev === 'repere') { if (!traque) { sonsBR.alerte(); announce('Quelque chose te poursuit ! Cours !'); } traque = true; }
  else if (ev === 'perdu') { traque = false; announce('Plus rien ne te suit.'); }
  else if (ev === 'attrape') attrape();
  document.body.classList.toggle('traque', traque && entite.etat.mode === 'traque');
  // parasites : image (passe VHS, même hors caméscope) et son, selon la proximité de l'entité
  const pe = state === 'capture' ? 1 : entite.etat.peur;
  vhsPass.uniforms.uPeur.value = pe; vhsPass.uniforms.uForce.value = vhs ? 1 : Math.min(1, pe * 1.3);
  vhsPass.enabled = vhs || pe > 0.03;
  peurSonT -= dt; if (peurSonT <= 0) { peurSonT = 0.25; sonsBR.interference(pe > 0.08 ? pe : 0); }
}
function attrape(){
  state = 'capture'; capture = { t: 0, tp: false }; keys.clear(); traque = false;
  sonsBR.cri(); $('#attrape').classList.add('on'); document.body.classList.remove('traque');
  announce('L’entité t’a attrapé.');
}
function updateCapture(dt){
  capture.t += dt;
  if (!capture.tp && capture.t > 0.9) { // retour au centre du niveau, l'entité repart loin
    capture.tp = true; spawn(); entite.eloigner(P.pos.x, P.pos.z); entite.etat.repit = 8;
    monde.suivre(P.pos.x, P.pos.z); monde.majImages(P.pos.x, P.pos.z, true); monde.majFeux(P.pos.x, P.pos.z, allume ? monde.U.uLum.value : 0);
  }
  if (capture.t > 1.5) $('#attrape').classList.remove('on');
  if (capture.t > 2.1) { state = 'play'; capture = null; toast('L’entité t’a attrapé… Tu te réveilles dans la pièce de départ, au centre du niveau.', 5500); announce('Retour à la pièce de départ.'); }
}

/* ---------- le clone : là dès le début, il marche dans les couloirs ---------- */
function lancerClone(){
  if (clone) return;
  clone = creerClone({ THREE, D: persoD(), skin: lireSkin(), scene, nv, sons: sonsBR, camera, reduce: () => reduceMotion });
  clone.apparaitre(P.pos.x, P.pos.z);
  clone.etat.actif = true;
}

/* ---------- objet à collectionner : le poudrier de Totally Spies, tombé dans les Backrooms ---------- */
function preparerCollect(){
  const d = monde.D.poudrier;
  collect = { ...d, collect: true, pris: possede('poudrier'), libelle: 'Objet mystérieux à collectionner' };
  if (collect.pris) d.g.visible = false;
}
function ramasser(){
  if (!collect || collect.pris) return;
  collect.pris = true; collect.g.visible = false; Sons.joue('prise');
  ajouterObjet('poudrier'); const c = compte();
  toast(`Objet à collectionner trouvé : un poudrier-gadget, venu de Totally Spies ! (${c.n} / ${c.total}) · Touche I pour l’inventaire`, 6500);
  announce(`Objet à collectionner trouvé : poudrier-gadget, venu de Totally Spies. ${c.n} sur ${c.total}.`);
  near = null;
}

/* ---------- caméscope VHS en vue subjective ---------- */
let vhs = false, debutVisite = Date.now();
function basculerVhs(v){
  vhs = v ?? !vhs; store.vhs = vhs; saveStore();
  document.body.classList.toggle('vhs', vhs); vhsPass.enabled = vhs;
  $('#btnVhs').setAttribute('aria-pressed', String(vhs)); $('#btnVhs').title = (vhs ? 'Ranger le caméscope' : 'Caméscope VHS en vue subjective') + ' (touche C · L2 sur la manette)';
  $('#optVhs').checked = vhs;
  if (vhs) { fpPitch = 0; camYaw = P.facing + Math.PI; }
  else { camYaw = P.facing + Math.PI; camPitch = 0.3; camDistCur = 0.6; }
  announce(vhs ? 'Caméscope allumé : vue subjective, enregistrement en cours.' : 'Caméscope rangé : vue à la troisième personne.');
}
const MOIS = ['JANV.', 'FÉVR.', 'MARS', 'AVR.', 'MAI', 'JUIN', 'JUIL.', 'AOÛT', 'SEPT.', 'OCT.', 'NOV.', 'DÉC.'];
const p2 = n => String(n).padStart(2, '0');
let horlogeT = 0;
function majHorloge(dt){
  horlogeT -= dt; if (horlogeT > 0) return; horlogeT = 0.5;
  const s = Math.floor((Date.now() - debutVisite) / 1000), tc = `${p2(Math.floor(s / 3600))}:${p2(Math.floor(s / 60) % 60)}:${p2(s % 60)}`;
  const d = new Date(), date = `${p2(d.getDate())} ${MOIS[d.getMonth()]} ${d.getFullYear()}`, h = `${p2(d.getHours())}:${p2(d.getMinutes())}`;
  $('#tc').textContent = tc; $('#horodate').textContent = `${date} · ${h}`;
  $('#vTc').textContent = tc; $('#vDate').textContent = date; $('#vHeure').textContent = `${h}:${p2(d.getSeconds())}`;
}

/* ---------- carte : seulement les pièces déjà explorées, centrée sur le joueur ---------- */
let explore = null, carteT = 0;
function updateCarte(dt){
  carteT -= dt; if (carteT > 0) return; carteT = 0.1;
  const cx = Math.floor(P.pos.x / C), cz = Math.floor(P.pos.z / C);
  for (let z = -2; z <= 2; z++) for (let x = -2; x <= 2; x++) if (x * x + z * z <= 5) explore[mod(cz + z, N) * N + mod(cx + x, N)] = 1;
  const cv = $('#map'), x = cv.getContext('2d'), S = cv.width, ech = S / 44, o = S / 2;
  const ecran = (wx, wz) => [o + wrapD(wx - P.pos.x) * ech, o + wrapD(wz - P.pos.z) * ech];
  x.fillStyle = '#0d0c07'; x.fillRect(0, 0, S, S);
  const r = 8;
  for (let z = -r; z <= r; z++) for (let xx = -r; xx <= r; xx++) {
    const a = mod(cx + xx, N), b = mod(cz + z, N); if (!explore[b * N + a]) continue;
    const [sx, sz] = ecran(a * C, b * C), noire = a >= ZONE_NOIRE.x0 && a <= ZONE_NOIRE.x1 && b >= ZONE_NOIRE.z0 && b <= ZONE_NOIRE.z1;
    x.fillStyle = noire ? '#1d1a10' : allume ? '#5b522f' : '#231f12'; x.fillRect(sx, sz, C * ech + 0.5, C * ech + 0.5);
  }
  x.fillStyle = allume ? '#e8d78a' : '#6e6542';
  const vus = nv.mursPres(P.pos.x, P.pos.z, []);
  const tous = []; for (let z = -r; z <= r; z += 2) for (let xx = -r; xx <= r; xx += 2) nv.mursPres(mod(P.pos.x + xx * C, W), mod(P.pos.z + z * C, W), vus).forEach(i => tous.push(i));
  const deja = new Set();
  for (const i of tous) {
    if (deja.has(i)) continue; deja.add(i); const m = nv.murs[i]; if (m.invisible) continue;
    const mx = (m.x0 + m.x1) / 2, mz = (m.z0 + m.z1) / 2; if (!explore[mod(Math.floor(mz / C), N) * N + mod(Math.floor(mx / C), N)]) continue;
    const [sx, sz] = ecran(m.x0, m.z0); x.fillRect(sx, sz, Math.max(1.2, (m.x1 - m.x0) * ech), Math.max(1.2, (m.z1 - m.z0) * ech));
  }
  const dot = (wx, wz, col, s = 5) => { const [sx, sz] = ecran(wx, wz); if (sx < -4 || sz < -4 || sx > S + 4 || sz > S + 4) return; if (!explore[mod(Math.floor(wz / C), N) * N + mod(Math.floor(wx / C), N)]) return; x.fillStyle = '#000'; x.fillRect(sx - s / 2 - 1, sz - s / 2 - 1, s + 2, s + 2); x.fillStyle = col; x.fillRect(sx - s / 2, sz - s / 2, s, s); };
  for (const p of points) { if (p.cache || p.portal) continue; dot(p.at.x, p.at.z, p.done ? '#8fe38f' : '#fff3a8'); }
  if (objet) { // le pistolet à portail : toujours indiqué, au bord de la carte s'il est loin
    let [sx, sz] = ecran(objet.at.x, objet.at.z); const m = 5; sx = clamp(sx, m, S - m); sz = clamp(sz, m, S - m);
    x.fillStyle = '#000'; x.fillRect(sx - 4, sz - 4, 8, 8); x.fillStyle = '#7dff4a'; x.fillRect(sx - 3, sz - 3, 6, 6);
  }
  if (interrupteur) dot(interrupteur.x, interrupteur.z, allume ? '#ffffff' : '#ff8a2a', 4);
  const cap = vhs ? camYaw + Math.PI : P.facing;
  x.save(); x.translate(o, o); x.rotate(-cap + Math.PI); x.fillStyle = '#fff'; x.strokeStyle = '#000'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, -6); x.lineTo(4.5, 5); x.lineTo(-4.5, 5); x.closePath(); x.fill(); x.stroke(); x.restore();
}

/* ---------- contrôles ---------- */
const keys = new Set();
let state = 'load', camYaw = 0, camPitch = 0.3, fpPitch = 0, camDist = 3.8, camDistCur = 3.8, jumpQ = false, near = null, dragging = false, dragMoved = 0, lastX = 0, lastY = 0;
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
  if (e.code === 'KeyC' && !e.repeat) { basculerVhs(); return; }
  if (e.code === 'KeyF' && !e.repeat) { basculerLampe(); return; }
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
  camYaw -= dx * 0.006;
  if (vhs) fpPitch = clamp(fpPitch - dy * 0.005 * (invertY ? -1 : 1), -1.25, 1.25);
  else camPitch = clamp(camPitch + dy * 0.005 * (invertY ? -1 : 1), -0.25, 1.15);
});
renderer.domElement.addEventListener('pointerup', e => { if (dragging && dragMoved < 6 && state === 'play') clickPick(e); dragging = false; });
renderer.domElement.addEventListener('wheel', e => { if (!vhs) camDist = clamp(camDist + e.deltaY * 0.004, 1.6, 6.5); e.preventDefault(); }, { passive: false });
const ray = new THREE.Raycaster(), mv2 = new THREE.Vector2(), tmpV = new V3();
const imageDe = at => tmpV.set(proche(at.x, P.pos.x), at.y, proche(at.z, P.pos.z));
function cibles(){ const l = points.filter(p => !p.cache); if (interrupteur) l.push(interrupteur); if (collect && !collect.pris) l.push(collect); return l; }
function clickPick(e){
  mv2.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mv2, camera);
  let best = null;
  for (const p of cibles()) { const a = imageDe(p.at), d = ray.ray.distanceToPoint(a), dp = Math.hypot(a.x - P.pos.x, a.z - P.pos.z); if (d < 0.8 && dp < 8 && (!best || d < best.d)) best = { p, d }; }
  if (best) interact(best.p);
}
function interact(p, fromNav){
  if (state !== 'play' && !fromNav) return;
  if (p.collect) { ramasser(); return; }
  if (p.interrupteur) { basculerLumiere(); return; }
  if (p.portal) { openPortal(); return; }
  openAnecdote(p);
}
// tactile : joystick à gauche, caméra en glissant à droite
const joyEl = $('#joy'), joyK = $('#joyK');
if (matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) document.body.classList.add('touch');
joyEl.addEventListener('pointerdown', e => { joy.id = e.pointerId; joyEl.setPointerCapture(e.pointerId); joyMove(e); });
joyEl.addEventListener('pointermove', e => { if (e.pointerId === joy.id) joyMove(e); });
joyEl.addEventListener('pointerup', () => { joy.id = null; joy.x = joy.y = 0; joyK.style.transform = ''; });
function joyMove(e){ const r = joyEl.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), l = Math.min(1, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); joy.x = Math.cos(a) * l; joy.y = Math.sin(a) * l; joyK.style.transform = `translate(${joy.x * 37}px,${joy.y * 37}px)`; }
$('#tJump').addEventListener('click', () => { jumpQ = true; });
$('#tAct').addEventListener('click', () => { if (near) interact(near); else toast('Approche-toi d’un objet, d’une écriture ou de l’interrupteur pour interagir.'); });
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); vhsPass.uniforms.uRes.value.set(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

/* ---------- physique : collisions contre les murs (dans leur copie la plus proche) ---------- */
const liste = [];
function pousser(){
  for (let passe = 0; passe < 2; passe++) {
    nv.mursPres(P.pos.x, P.pos.z, liste);
    for (const i of liste) {
      const m = nv.murs[i]; if (P.pos.y >= m.y1 - 0.02 || P.pos.y + PH <= m.y0) continue;
      const cx = (m.x0 + m.x1) / 2, cz = (m.z0 + m.z1) / 2, sx = proche(cx, P.pos.x) - cx, sz = proche(cz, P.pos.z) - cz;
      const x0 = m.x0 + sx, x1 = m.x1 + sx, z0 = m.z0 + sz, z1 = m.z1 + sz;
      const qx = clamp(P.pos.x, x0, x1), qz = clamp(P.pos.z, z0, z1), dx = P.pos.x - qx, dz = P.pos.z - qz, d2 = dx * dx + dz * dz;
      if (d2 >= PR * PR) continue;
      if (d2 > 1e-9) { const d = Math.sqrt(d2), k = (PR - d) / d; P.pos.x += dx * k; P.pos.z += dz * k; }
      else { const g = P.pos.x - x0, dr = x1 - P.pos.x, b = P.pos.z - z0, t = z1 - P.pos.z, mn = Math.min(g, dr, b, t);
        if (mn === g) P.pos.x = x0 - PR; else if (mn === dr) P.pos.x = x1 + PR; else if (mn === b) P.pos.z = z0 - PR; else P.pos.z = z1 + PR; }
    }
  }
}
function dansMur(x, y, z, marge){
  nv.mursPres(x, z, liste);
  for (const i of liste) {
    const m = nv.murs[i]; if (m.invisible || y < m.y0 || y > m.y1) continue;
    const cx = (m.x0 + m.x1) / 2, cz = (m.z0 + m.z1) / 2, sx = proche(cx, x) - cx, sz = proche(cz, z) - cz;
    if (x > m.x0 + sx - marge && x < m.x1 + sx + marge && z > m.z0 + sz - marge && z < m.z1 + sz + marge) return true;
  }
  return false;
}
function spawn(){ P.pos.set(SPAWN.x, 0, SPAWN.z); P.vy = 0; P.vel.set(0, 0, 0); P.facing = Math.PI; camYaw = 0; camPitch = 0.28; }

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
function changerAmbiance(){ ambKey = AMB_ORDRE[(AMB_ORDRE.indexOf(ambKey) + 1) % 3]; store.amb = ambKey; saveStore(); appliquerLumiere(); toast(NEONS[ambKey]); }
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
  if (manette.appui(BTN.L2)) basculerVhs();
  if (manette.tenu(BTN.HAUT) && !vhs) camDist = clamp(camDist - dt * 4, 1.6, 6.5);
  if (manette.tenu(BTN.BAS) && !vhs) camDist = clamp(camDist + dt * 4, 1.6, 6.5);
  return false;
}
let escalierDit = false;
function updatePlayer(dt, t, menuPad){
  let ix = joy.x, iy = -joy.y, run = keys.has('ShiftLeft') || keys.has('ShiftRight');
  if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1; if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1; if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
  if (manette.pad && !menuPad) {
    ix += manette.axe(0); iy -= manette.axe(1); camYaw -= manette.axe(2) * 2.6 * dt;
    if (vhs) fpPitch = clamp(fpPitch - manette.axe(3) * 1.8 * dt * (invertY ? -1 : 1), -1.25, 1.25); else camPitch = clamp(camPitch + manette.axe(3) * 1.8 * dt * (invertY ? -1 : 1), -0.25, 1.15);
    if (manette.tenu(BTN.L3) || manette.tenu(BTN.R2) || manette.tenu(BTN.R1)) run = true;
    if (manette.appui(BTN.CROIX)) { if (near) interact(near); else jumpQ = true; }
    if (manette.appui(BTN.CARRE)) { if (!allume) basculerLampe(); else if (near) interact(near); }
  }
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
  let mx = fx * iy + rx * ix, mz = fz * iy + rz * ix; const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
  P.bouge = len > 0.1; P.court = run && P.bouge;
  const spd = run ? 6.2 : 3.9, k = 1 - Math.exp(-(P.onGround ? 12 : 3) * dt);
  P.vel.x += (mx * spd - P.vel.x) * k; P.vel.z += (mz * spd - P.vel.z) * k;
  const ox = P.pos.x, oz = P.pos.z;
  P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt;
  pousser();
  // marches : on monte tout seul une marche, une marche trop haute arrête
  const sol = monde.solA(mod(P.pos.x, W), mod(P.pos.z, W));
  if (sol - P.pos.y > 0.32) { P.pos.x = ox; P.pos.z = oz; P.vel.x = P.vel.z = 0; }
  else if (sol > P.pos.y && P.onGround) P.pos.y = sol;
  if (jumpQ && P.onGround) { P.vy = 5.2; P.onGround = false; ajouterStat('sauts'); }
  jumpQ = false;
  P.vy -= 22 * dt; P.pos.y += P.vy * dt;
  const sol2 = monde.solA(mod(P.pos.x, W), mod(P.pos.z, W));
  if (P.pos.y <= sol2) { if (P.vy < -9) P.squash = 1; P.pos.y = sol2; P.vy = 0; P.onGround = true; } else if (P.pos.y - sol2 > 0.05) P.onGround = false;
  if (P.pos.y + PH > H - 0.02) { P.pos.y = H - 0.02 - PH; P.vy = Math.min(P.vy, 0); }
  // l'escalier sans fin : arrivé près du plafond, on se retrouve quelques marches plus bas
  // (la tête toucherait le plafond à la 5e marche : on redescend de 4 marches, comme dans Super Mario 64)
  const E = monde.ESC;
  if (sol2 >= 5 * E.haut - 0.01 && P.vel.x < -0.1 && mod(P.pos.x, W) > E.x0 && mod(P.pos.x, W) < E.x1 && mod(P.pos.z, W) > E.z0 && mod(P.pos.z, W) < E.z1) {
    P.pos.x += 4 * E.giron; P.pos.y -= 4 * E.haut;
    if (!escalierDit) { escalierDit = true; toast('Tu montes, tu montes… et tu es toujours au même endroit.', 4800); }
  }
  // le niveau se répète : on reste toujours dans la copie de base
  P.pos.x = mod(P.pos.x, W); P.pos.z = mod(P.pos.z, W);
  if (len > 0.05) { let d = Math.atan2(mx, mz) - P.facing; d = Math.atan2(Math.sin(d), Math.cos(d)); P.facing += d * (1 - Math.exp(-14 * dt)); }
  if (vhs) P.facing = camYaw + Math.PI;
  // animation (identique au hall)
  const sp = Math.hypot(P.vel.x, P.vel.z); P.walk += dt * sp * 2.6; P.squash = Math.max(0, P.squash - dt * 4);
  const bob = P.onGround && !reduceMotion ? Math.abs(Math.sin(P.walk)) * Math.min(1, sp / 5) * 0.1 : 0;
  player.g.position.copy(P.pos); player.g.rotation.y = P.facing; player.model.position.y = bob;
  player.model.scale.set(1 + P.squash * 0.18, 1 - P.squash * 0.22 + (P.onGround ? 0 : 0.05), 1 + P.squash * 0.18);
  player.fl.position.z = 0.04 + Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4); player.fr.position.z = 0.04 - Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4);
  player.tail.rotation.x = -0.25 - Math.min(1.1, sp * 0.12) + Math.sin(t * 9) * 0.08 * Math.min(1, sp / 3);
  player.headG.rotation.z = Math.sin(P.walk * 0.5) * 0.05 * Math.min(1, sp / 4); player.sprout.rotation.z = 0.5 + Math.sin(t * 3 + P.walk) * 0.25;
  // point le plus proche
  near = null; let bd = 2.6;
  for (const p of cibles()) { const d = Math.hypot(wrapD(P.pos.x - p.at.x), (P.pos.y + 0.9) - p.at.y, wrapD(P.pos.z - p.at.z)); if (d < bd) { bd = d; near = p; } }
  showPrompt();
  return sp;
}
let promptCle = '';
function showPrompt(){
  const el = $('#prompt');
  if (!near || state !== 'play') { el.classList.remove('on'); promptCle = ''; return; }
  const verb = near.collect ? 'ramasser le poudrier (objet à collectionner)' : near.interrupteur ? (allume ? 'éteindre la lumière' : 'rallumer la lumière') : near.portal ? 'ramasser le pistolet à portail' : near.done ? 'relire l’anecdote' : 'lire l’anecdote';
  const cle = verb + controle; if (cle === promptCle) return; promptCle = cle;
  el.innerHTML = controle === 'manette' ? `${G.croix} ${verb}` : `<span class="k">E</span> ou <span class="k">Entrée</span> ${verb}`; el.classList.add('on');
}
const camT = new V3(), camW = new V3(), regard = new V3();
function updateCamera(dt, t, sp){
  if (apercu && openWin && openWin.id === 'wSkin') apercu.rendre(dt);
  if (vhs) { // vue subjective, caméscope à l'épaule : léger balancement
    const pas = reduceMotion ? 0 : Math.sin(P.walk) * 0.035 * Math.min(1, sp / 4), houle = reduceMotion ? 0 : Math.sin(t * 0.9) * 0.006;
    camera.position.set(P.pos.x, P.pos.y + 1.48 + Math.abs(pas), P.pos.z);
    const cp = Math.cos(fpPitch); regard.set(-Math.sin(camYaw) * cp, Math.sin(fpPitch) + houle, -Math.cos(camYaw) * cp);
    camera.lookAt(camera.position.x + regard.x, camera.position.y + regard.y, camera.position.z + regard.z);
    camera.rotation.z += reduceMotion ? 0 : Math.sin(t * 0.7) * 0.006 + pas * 0.15;
    player.g.visible = false;
    return;
  }
  camT.set(P.pos.x, P.pos.y + 1.42, P.pos.z);
  const cp = Math.cos(camPitch), dir = new V3(Math.sin(camYaw) * cp, Math.sin(camPitch), Math.cos(camYaw) * cp);
  // la caméra s'approche quand un mur la gêne (couloirs étroits)
  let d = camDist;
  for (let s = 0.25; s <= camDist; s += 0.1) { const x = camT.x + dir.x * s, y = camT.y + dir.y * s, z = camT.z + dir.z * s; if (y > H - 0.12 || y < 0.12 || dansMur(mod(x, W), y, mod(z, W), 0.16)) { d = Math.max(0.35, s - 0.22); break; } }
  camDistCur += (d - camDistCur) * (d < camDistCur ? 1 : 1 - Math.exp(-4 * dt));
  camW.copy(camT).addScaledVector(dir, camDistCur);
  camera.position.copy(camW); camera.lookAt(camT);
  if (player && state !== 'warp') player.g.visible = camDistCur > 0.9;
}
function updateWorld(dt, t){
  monde.suivre(P.pos.x, P.pos.z);
  for (const p of points) if (p.marker && p.marker.visible) p.marker.userData.sprite.position.y = (HAUT_REPERE[p.modele] ?? p.at.y + 0.85) + (reduceMotion ? 0 : Math.sin(t * 2 + p.at.x) * 0.05);
  const pg = monde.D.pistolet; if (pg) { pg.light.intensity = warp ? pg.light.intensity : 0.9 + (reduceMotion ? 0 : Math.sin(t * 2.4) * 0.25); pg.vert.emissiveIntensity = 1.4 + (reduceMotion ? 0 : Math.sin(t * 2.4) * 0.4); }
  const pd = monde.D.poudrier; if (pd && !collect?.pris) pd.lueur.intensity = 0.35 + (reduceMotion ? 0 : Math.max(0, Math.sin(t * 1.7)) * 0.4);
  blob.position.set(P.pos.x, monde.solA(P.pos.x, P.pos.z) + 0.006, P.pos.z); blob.visible = !vhs; blob.material.opacity = allume ? 0.32 : 0.05;
}
let feuxT = 0, tm = 0;
function showNoGL(){
  document.body.classList.add('ready'); $('#nogl').hidden = false;
  const list = filtrerAnecdotes(DATA.anecdotes);
  $('#noglList').innerHTML = list.map(a => `<div class="srcs"><h3>${esc(a.titre)}</h3>${a.type === 'quiz' ? `<p>${esc(a.donnees_interaction.question)}</p>` : ''}<p>${esc(a.contenu)}</p><ul>${a.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul></div>`).join('');
}

/* ---------- construction ---------- */
async function build(){
  setLoad('Impression du papier peint…', 6); await tick();
  T = creerTextures(THREE, { S: Q0 === 'qualite' ? 1024 : Q0 === 'equilibre' ? 512 : 256, aniso: maxAniso });
  setLoad('Pose des cloisons…', 34); await tick();
  nv = creerNiveau(DATA.points, { resCuisson: PERF ? 1 : 0.5 });
  explore = new Uint8Array(N * N);
  setLoad('Allumage des néons…', 62); await tick();
  const pmrem = new THREE.PMREMGenerator(renderer), env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; pmrem.dispose();
  monde = creerMonde({ THREE, RoundedBoxGeometry, scene, nv, T, qualite: Q0, points: DATA.points, envMap: env });
  setLoad('Le voyageur arrive…', 80); await tick();
  buildPlayerTextures(); player = creerPerso(persoD(), lireSkin()); player.g.scale.setScalar(0.9); scene.add(player.g);
  blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.32, depthWrite: false })); scene.add(blob);
  interrupteur = { ...monde.D.interrupteur, interrupteur: true, libelle: 'Interrupteur' };
  if (parcours.decouvertes.includes('br-kane')) monde.D.empreintes.g.visible = true;   // empreintes déjà découvertes lors d'une visite précédente
  await buildPoints(); preparerCollect();
  sonsBR = creerSonsBackrooms();
  entite = creerEntite({ THREE, scene, nv, sons: sonsBR, reduce: () => reduceMotion }); entite.eloigner(SPAWN.x, SPAWN.z, 34, 50);
  setLoad('Dernières finitions…', 94); await tick();
  spawn(); appliquerLumiere(); monde.suivre(P.pos.x, P.pos.z); monde.majImages(P.pos.x, P.pos.z, true); monde.majFeux(P.pos.x, P.pos.z, monde.U.uLum.value);
  updateChips(); updateProgress(); setControle(controle); majHorloge(1);
  if (store.vhs) basculerVhs(true);
  Api.entrer();
}
// démarrage (dans une fonction : la version tout-en-un pour le double-clic n'accepte pas « await » au premier niveau)
async function demarrer(){
  try {
    await build();
    document.body.classList.add('ready'); state = 'play'; renderer.domElement.focus();
    sonsBR.demarrerBourdon(); majBourdon(true);
    const rep = store.repriseBr; if (rep) { delete store.repriseBr; saveStore(); }
    if (rep && Date.now() - rep.t < 60000) { P.pos.set(rep.x, rep.y, rep.z); P.vy = 0; P.facing = rep.f; camYaw = rep.yaw; toast('Mode ' + QNOM[quality] + ' activé.'); }
    else {
      const n = points.filter(p => !p.portal).length;
      toast(`Bienvenue au niveau 0. ${n} anecdotes se cachent dans ces pièces, et un pistolet à portail traîne dans la zone sans lumière (point vert sur la carte). Tu n’es pas seul : si quelque chose te poursuit, cours. Touche C : le caméscope.`, 9000);
      announce(`Arrivée dans les Backrooms, niveau 0 : des pièces jaunes vides, une moquette humide et le bourdonnement des néons. ${n} anecdotes à découvrir et un pistolet à portail dans la zone sans lumière, au nord-ouest. Une entité rôde : si elle te poursuit, cours. Un interrupteur se trouve sur le mur derrière toi.`);
    }
    if (points.filter(p => !p.portal).every(p => p.done)) hintGiven = true;
    setTimeout(lancerClone, 4000);
    frame();
  } catch (err) { console.error(err); showNoGL(); }
}
demarrer();

function frame(){
  requestAnimationFrame(frame);
  const rdt = Math.min(1, clock.getDelta()), dt = Math.min(0.05, rdt); tm += dt;   // rdt : vraie durée (minuteries), dt : pas du jeu
  const menuPad = manette.lire() ? gererManette(dt) : false;
  let sp = 0;
  if (state === 'play') { const ax = P.pos.x, az = P.pos.z; sp = updatePlayer(dt, tm, menuPad); const d = Math.hypot(wrapD(P.pos.x - ax), wrapD(P.pos.z - az)); if (d < 2) ajouterStat('distance', d); }
  else if (state === 'warp') updateWarp(dt);
  else if (state === 'capture') updateCapture(rdt);
  updateCamera(dt, tm, sp); updateWorld(dt, tm); updateNeon(dt, tm); updateNoir(dt); updateCycle(rdt); updateEntite(dt, tm); updateLampe(tm);
  feuxT -= dt; if (feuxT <= 0) { feuxT = 0.2; monde.majFeux(P.pos.x, P.pos.z, allume ? monde.U.uLum.value : 0); }
  bourdonT -= dt; if (bourdonT <= 0) { bourdonT = 0.3; majBourdon(); }
  if (clone) clone.update(dt, tm, P.pos.x, P.pos.z, vhs ? camYaw + Math.PI : P.facing);
  majHorloge(dt); updateCarte(dt);
  vhsPass.uniforms.uTemps.value = tm; vhsPass.uniforms.uCalme.value = reduceMotion ? 1 : 0;
  composer.render();
}

// outils communs : bouton de retour à l'île, barre de progression, pages Progression et Anecdotes des réglages, langue
installerExtras({ slug: SLUG, hall: CONFIG.hall, store, saveStore, parcours: () => parcours, saveParcours, ouvrir: s => openW(s), fermer: silencieux => closeW(silencieux), partir: () => partir('hall') });
