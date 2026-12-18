import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CONFIG } from './config.js';
import { DATA } from './donnees.js';
import { Sons } from '../commun/sons.js';
import { rendreInventaire, compte } from '../commun/inventaire.js';
import { creerManette, BTN, piloterMenu, G } from '../commun/manette.js';
import { creerPerso, changerPerso } from '../commun/perso.js';
import { creerApercu } from '../commun/apercu.js';
import { terminerParcours, rendreRecap, recommencer } from '../commun/recap.js';
import { ajouterStat, nouveauParcours } from '../commun/stats.js';
import { lireSkin, rendreSkins, iconeSkin } from '../commun/skins.js';
import { creerVueEpuree } from '../commun/epure.js';
import { creerTexturesRM } from './textures.js';
import { creerMonde, LIEUX, PLATEAU, zoneDe as zoneMonde } from './monde.js';
import { creerAutoradio } from './autoradio.js';
import { creerSonsRM } from './sons.js';
import { installerExtras } from '../commun/extras.js';

/* =====================================================================
   Multivers Escape · univers Rick & Morty (Gérald)
   Un garage de banlieue et son allée, arrachés au temps, flottent dans un vide étoilé où dérivent des chats.
   Dans le garage : établi encombré, écrans, tableau blanc de lignes temporelles, guirlande sur l'étagère (décor). Sur l'allée, une soucoupe bricolée : on s'assoit au volant (vue à la
   première personne), on rétablit le circuit de la batterie (trois molettes) et on file vers la dimension 35-C :
   ciel jaune, plateau ocre, bottes pour descendre la falaise, bosquet de Méga-Arbres et Méga-Fruit.
   En mode « Beaucoup d'anecdotes » : l'autoradio du cockpit (autoradio.js, fiche « Le jazz des serpents ») et le Point
   privé (fiche aimantée sur le tableau blanc → coordonnées → console Destinations → clairière des toilettes, prive.js).
   Garage, cockpit et 35-C comptent pour UNE seule visite. L'état propre à l'univers (lieu de la soucoupe, bottes,
   molettes) est rangé dans le parcours (parcours.rm) : il est repris au rechargement et remis à zéro avec un nouveau parcours.
   Rien n'est repris de la série : ni logo, ni personnage, ni image, ni musique. Polices libres (Fredoka, Kalam, Space Mono).
   Configuration : config.js · données : donnees.js (data/rick-morty.json) · styles : css/rick-morty.css
   ===================================================================== */
const SLUG = 'rick-morty';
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
  if (parcours) nouveauParcours();
  const e = qs.get('entree');
  parcours = { id: 'local-' + Math.random().toString(36).slice(2, 10), mode: normMode(qs.get('mode')) || normMode(store.mode) || 'guide', densite: qs.get('densite') === 'riche' ? 'riche' : qs.get('densite') === 'essentiel' ? 'essentiel' : (store.densite === 'riche' ? 'riche' : 'essentiel'),
    entree: SLUGS.includes(e) ? e : SLUG, visites: [], reactions: {}, decouvertes: [], avis: {}, statut: 'en_cours', debut: Date.now() };
}
if (normMode(qs.get('mode'))) parcours.mode = normMode(qs.get('mode'));
if (qs.get('densite') === 'riche' || qs.get('densite') === 'essentiel') parcours.densite = qs.get('densite');
if (!parcours.visites.includes(SLUG)) parcours.visites.push(SLUG);   // garage, cockpit et 35-C : une seule visite
parcours.courant = SLUG;
// état propre à l'univers, lié à l'identifiant du parcours (un nouveau parcours repart de zéro)
if (!parcours.rm || parcours.rm.parcours !== parcours.id) parcours.rm = { parcours: parcours.id, lieu: 'garage', bottes: false, molettes: [false, false, false], batterie: false, pos: null };
const RM = parcours.rm;
const saveParcours = () => { parcours.maj = Date.now(); try { localStorage.setItem(PKEY, JSON.stringify(parcours)); } catch (e) {} };
saveParcours();
let reduceMotion = store.reduce ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
Sons.init(CONFIG.sons, store.sons !== false);
let sonsAmb = store.sonsAmb !== false;
let invertY = !!store.invert;
const QNOM = { qualite: 'Qualité', equilibre: 'Équilibré', performance: 'Performance' };
const faible = (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2;
// lancement du jeu (nouvel onglet ou nouvelle visite) : qualité Équilibré ; ensuite, le choix du joueur est gardé d'une page à l'autre
try { if (!sessionStorage.getItem('multivers-qualite')) { sessionStorage.setItem('multivers-qualite', '1'); store.quality = 'equilibre'; delete store.qualiteDefaut; localStorage.setItem('multivers-hall', JSON.stringify({ ...JSON.parse(localStorage.getItem('multivers-hall') || '{}'), quality: 'equilibre' })); } } catch (e) {}
let quality = QNOM[store.quality] ? store.quality : store.quality === 'haute' ? 'qualite' : store.quality === 'basse' ? 'equilibre' : faible ? 'performance' : 'equilibre';
const Q0 = quality, PERF = quality === 'performance';
const pixelRatio = () => quality === 'qualite' ? Math.min(devicePixelRatio, 2) : quality === 'equilibre' ? 1 : Math.min(devicePixelRatio, 1) * 0.75;
let ambKey = ['atelier', 'secours'].includes(store.ambRm) ? store.ambRm : 'atelier';
const uni = s => DATA.univers_liste.find(u => u.slug === s) || { nom: s, couleur: '#fff' };
const MODES = { guide: 'Mode guidé', exploration: 'Mode exploration' };
const AMBS = { atelier: 'Lampes de l’atelier', secours: 'Éclairage de secours' };

/* ---------- API (cahier des charges, partie 6) : appels AJAX si CONFIG.api, sinon local ---------- */
const Api = {
  async call(method, path, body){
    const r = await fetch(CONFIG.api + path, { method, headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': document.querySelector('meta[name=csrf]')?.content || '' }, credentials: 'include', body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) throw new Error('API ' + r.status); return r.status === 204 ? null : r.json();
  },
  async scene(){ if (CONFIG.api) try { const sc = await Api.call('GET', `/univers/${SLUG}/scene?parcours=${encodeURIComponent(parcours.id)}`); return { points: DATA.points, anecdotes: sc.anecdotes }; } catch (e) { console.warn(e); } return { points: DATA.points, anecdotes: filtrerAnecdotes(DATA.anecdotes) }; },
  async entrer(){ if (CONFIG.api) try { await Api.call('POST', `/parcours/${parcours.id}/univers`, { slug: SLUG, depuis: new URLSearchParams(location.search).get('retour') }); } catch (e) { console.warn(e); } },
  async reaction(id, r){ if (CONFIG.api) try { await Api.call('POST', `/anecdotes/${id}/reaction`, { reaction: r }); } catch (e) { console.warn(e); } },
  async avis(note, texte, pseudo){ if (CONFIG.api) return Api.call('POST', `/univers/${SLUG}/avis`, { note, texte, pseudo }); return { statut: 'en_attente' }; },
  async listeAvis(){ if (CONFIG.api) try { return await Api.call('GET', `/univers/${SLUG}/avis`); } catch (e) { console.warn(e); } return []; },
  async suivant(){ if (CONFIG.api) try { return await Api.call('GET', `/parcours/${parcours.id}/suivant?depuis=${SLUG}`); } catch (e) { console.warn(e); } return calculerSuivants(parcours.mode === 'exploration' ? 2 : 1); }
};
// RG09 + RG10 : anecdotes communes et conditionnelles (univers d'entrée), filtrées par densité, 3 ou 5 au maximum
function filtrerAnecdotes(list){
  const ok = list.filter(a => a.actif && (!a.univers_entree || a.univers_entree === parcours.entree) && (parcours.densite === 'riche' || a.densite === 'essentiel'));
  ok.sort((a, b) => a.priorite - b.priorite);
  return ok.slice(0, parcours.densite === 'riche' ? 5 : 3);
}
// RG04 à RG08 en local : démarrage à froid, seul le poids admin du graphe compte (depuis Rick & Morty : Stranger Things, puis Backrooms…)
function calculerSuivants(n){
  const liens = DATA.liens[SLUG] || {};
  return Object.entries(liens).filter(([s]) => !parcours.visites.includes(s) && s !== parcours.entree && s !== SLUG).sort((a, b) => b[1] - a[1]).slice(0, n).map(([s, w]) => ({ slug: s, nom: uni(s).nom, couleur: uni(s).couleur, score: w }));
}

/* ---------- utilitaires ---------- */
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lisse = k => k * k * (3 - 2 * k);
const tick = () => new Promise(r => setTimeout(r, 0));
function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let toastT = 0;
function toast(msg, ms = 4600){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
function announce(msg){ const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 50); }
function mulberry32(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- rendu ---------- */
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: !PERF, powerPreference: PERF ? 'default' : 'high-performance' }); } catch (e) { renderer = null; }
if (!renderer || !renderer.capabilities.isWebGL2) { showNoGL(); throw new Error('WebGL2 indisponible'); }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
renderer.setPixelRatio(pixelRatio());
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = !PERF; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);
renderer.domElement.setAttribute('aria-label', 'Un garage qui flotte dans un vide étoilé, en 3D, et une soucoupe garée sur l’allée. ZQSD ou flèches pour marcher, E pour interagir.');
renderer.domElement.tabIndex = -1;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#0b1418');
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.05, 2400);
const clock = new THREE.Clock();
// rendu : scène, halo (Qualité), sortie, puis étalonnage « dessin animé » (couleurs franches, vignette, grain léger)
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: Q0 === 'qualite' ? 4 : Q0 === 'equilibre' ? 2 : 0 }));
composer.setPixelRatio(pixelRatio());
composer.addPass(new RenderPass(scene, camera));
const bloom = Q0 === 'qualite' ? new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.32, 0.5, 0.9) : null;
if (bloom) composer.addPass(bloom);
composer.addPass(new OutputPass());
const SerieShader = {
  uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uGrain: { value: 0.014 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uT; uniform float uGrain; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, 1.1);                                   // couleurs franches
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.12);                  // contraste doux
      vec2 d = vUv - 0.5; c *= 1.0 - dot(d, d) * 0.34;            // vignette
      float n = fract(sin(dot(floor(vUv * 900.0) + uT, vec2(12.9898, 78.233))) * 43758.5453);
      c += (n - 0.5) * uGrain;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`
};
const seriePass = new ShaderPass(SerieShader); composer.addPass(seriePass);
if (PERF) seriePass.uniforms.uGrain.value = 0;

/* ---------- personnage commun du multivers (mêmes textures que les autres pages) ---------- */
const TEX = {};
const maxAniso = PERF ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
function mesh(geo, m, { x = 0, y = 0, z = 0, cast = true, recv = false } = {}){ const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.castShadow = cast; me.receiveShadow = recv; return me; }
function makeVNoise(seed){
  const r = mulberry32(seed), NN = 256, tb = new Float32Array(NN * NN); for (let i = 0; i < tb.length; i++) tb[i] = r();
  return (x, y, px, py) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, wx = a => ((a % px) + px) % px, wy = a => ((a % py) + py) % py;
    const g = (i, j) => tb[wx(i) * NN + wy(j)], u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
}
const VN = makeVNoise(77);
const fbm = (u, v, fx, fy, oct) => { let s = 0, a = 0.5, n = 0; for (let o = 0; o < oct; o++) { s += a * VN(u * fx, v * fy, fx, fy); n += a; a *= 0.5; fx *= 2; fy *= 2; } return s / n; };
const hashN = (x, y) => { const q = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return q - Math.floor(q); };
function texFrom(size, fn){
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const c = fn(x / size, y / size, x, y), i = (y * size + x) * 4; d[i] = c[0] * 255; d[i + 1] = c[1] * 255; d[i + 2] = c[2] * 255; d[i + 3] = 255; }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = maxAniso; return t;
}
const gray = k => [k, k, k];
function canvasTex(S, draw, srgb = true, Hh = S){ const cv = document.createElement('canvas'); cv.width = S; cv.height = Hh; const x = cv.getContext('2d'); draw(x, S, Hh); const t = new THREE.CanvasTexture(cv); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = maxAniso; return t; }
// liseré vert pâle sur le personnage (la lumière du vide et des portails)
const rimU = { c: { value: new THREE.Color('#d8ffb0') }, k: { value: 0.2 } };
function addRim(m, k = 1, pw = 2.5){
  m.onBeforeCompile = sh => { sh.uniforms.uRimC = rimU.c; sh.uniforms.uRimK = rimU.k;
    sh.fragmentShader = 'uniform vec3 uRimC; uniform float uRimK;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${pw.toFixed(2)}); totalEmissiveRadiance += uRimC * fr * uRimK * ${k.toFixed(2)}; }`); };
  m.customProgramCacheKey = () => 'rim' + k + pw; return m;
}
function texClone(key, rx = 1, ry = 1){ const t = TEX[key].clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; }
const persoD = () => ({ THREE, mesh, texClone, addRim, RoundedBoxGeometry, TEX });
function buildPlayerTextures(){
  const S = PERF ? 128 : 256;
  TEX.fuzz = texFrom(S, (u, v, x, y) => gray(clamp(0.8 + 0.12 * fbm(u, v, 32, 32, 3) + (hashN(x, y) - 0.5) * 0.16, 0, 1)));
  TEX.knit = texFrom(S, (u, v) => { const cx = u * 8, cy = v * 16, fx = cx - Math.floor(cx) - 0.5, fy = cy - Math.floor(cy), sd = fx < 0 ? -1 : 1, lx = fx - sd * 0.24, ly = fy - 0.5, ca = Math.cos(sd * 0.55), sa = Math.sin(sd * 0.55), ex = (lx * ca - ly * sa) / 0.2, ey = (lx * sa + ly * ca) / 0.62; return gray(clamp(0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - ex * ex - ey * ey)), 0, 1)); });
  TEX.weave = texFrom(S, (u, v, x, y) => { const a = u * 40, b = v * 40, ia = Math.floor(a), ib = Math.floor(b), fa = a - ia, fb = b - ib, h = (ia + ib) & 1 ? Math.sin(fb * Math.PI) * (0.75 + 0.25 * Math.sin(fa * Math.PI)) : Math.sin(fa * Math.PI) * (0.75 + 0.25 * Math.sin(fb * Math.PI)); return gray(clamp(0.62 + 0.3 * h + (hashN(x, y) - 0.5) * 0.08, 0, 1)); });
  TEX.leaf1 = canvasTex(256, (x, S2) => { const g = x.createLinearGradient(0, 0, S2, 0); g.addColorStop(0, '#3f9a32'); g.addColorStop(1, '#93df5c'); x.fillStyle = g; x.fillRect(0, 0, S2, S2); x.strokeStyle = 'rgba(225,255,195,.6)'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, S2 / 2); x.lineTo(S2, S2 / 2); x.stroke(); });
}

/* ---------- monde ---------- */
let T, monde, D, player, sons, blob;
const P = { pos: new V3(0, 0, 0), vy: 0, vel: new V3(), onGround: true, facing: 0, walk: 0, squash: 0 };
const PR = 0.32, PH = 1.62;
const zoneDe = zoneMonde;     // 'garage', 'c35' ou 'prive'
const riche = () => parcours.densite === 'riche';
const NOM_LIEU = { garage: 'Garage · allée suspendue', c35: 'Dimension 35-C', prive: 'Point privé · clairière' };

/* ---------- points interactifs (anecdotes et objet-portail) ---------- */
let points = [], anecs = [], objet = null, suivants = [];
const reperes = {};
const positionPoint = p => p.modele === 'batterie' || p.modele === 'radio' ? D.vaisseau.position.clone().add(new V3(0, 3.0, 0)) : (monde.at[p.modele] || new V3(p.x, 1, p.z)).clone();
async function buildPoints(){
  const sc = await Api.scene();
  anecs = sc.anecdotes; const actifs = new Set(anecs.map(a => a.point));
  suivants = await Api.suivant();
  for (const g of Object.values(reperes)) { g.visible = false; g.userData.faisceau.visible = false; }
  points = []; objet = null;
  for (const p of sc.points) {
    const portal = p.type === 'portail';
    if (!portal && !actifs.has(p.id)) continue;
    const at = positionPoint(p);
    let marker;
    if (!portal && p.modele === 'radio') marker = null;
    else if (!portal) { const dedans = false; marker = reperes[p.id] || (reperes[p.id] = monde.repere(at.x, at.y + (p.modele === 'batterie' ? 0 : 1.2), at.z, { colonne: !dedans && p.modele !== 'batterie', taille: p.modele === 'batterie' ? 0.75 : 1.1 })); marker.visible = true; marker.userData.faisceau.visible = marker.userData.colonne; }
    else marker = reperes[p.id] || (reperes[p.id] = monde.balise('portail', at.x + 0.25, at.y + 0.85, at.z, '#97CE4C', { colonne: false, taille: 0.8 }));
    const pt = { ...p, at, marker, portal, anec: portal ? null : anecs.find(a => a.point === p.id), done: false };
    if (pt.anec && parcours.decouvertes.includes(pt.anec.id)) { pt.done = true; if (marker) monde.marquer(marker, true); }
    points.push(pt); if (portal) objet = pt;
  }
}
const pointDe = modele => points.find(p => p.modele === modele);

/* ---------- interface ---------- */
function updateChips(){
  $('#chipEntree').textContent = 'Entrée : ' + uni(parcours.entree).nom;
  $('#chipMode').textContent = MODES[parcours.mode];
  $('#chipDens').textContent = parcours.densite === 'riche' ? 'Beaucoup d’anecdotes (5)' : 'Peu d’anecdotes (3)';
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === parcours.mode)));
  document.querySelectorAll('[data-dens]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dens === parcours.densite)));
  document.querySelectorAll('[data-q]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.q === quality)));
  document.querySelectorAll('[data-snd]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.snd === 'on') === Sons.actif)));
  document.querySelectorAll('[data-sa]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.sa === 'on') === sonsAmb)));
  document.querySelectorAll('[data-amb]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.amb === ambKey)));
  $('#optReduce').checked = reduceMotion; $('#optInvert').checked = invertY;
}
let hintGiven = false;
function updateProgress(){
  const list = points.filter(p => !p.portal), n = list.filter(p => p.done).length;
  $('#progTxt').textContent = `Anecdotes ${n}/${list.length}` + (objet && objet.found ? ' · objet trouvé' : '');
  $('#gems').innerHTML = list.map(p => `<i class="gem${p.done ? ' on' : ''}"></i>`).join('');
  if (n === list.length && list.length && !hintGiven) { hintGiven = true; if (!(objet && objet.found)) toast('Toutes les anecdotes sont trouvées ! Dans la dimension 35-C, au pied de la falaise, une lueur verte brille sur un rocher…', 7500); }
}
// fenêtres
let openWin = null, lastFocus = null, etatAvantFenetre = 'play';
function openW(id){ closeW(true); lastFocus = document.activeElement; openWin = $(id); openWin.hidden = false; $('#prompt').classList.remove('on'); promptCle = '';
  if (state === 'play' || state === 'cockpit') { etatAvantFenetre = state; state = 'dialog'; } keys.clear(); const h = openWin.querySelector('h2'); h && h.focus(); }
function closeW(silent){ if (!openWin) return; const id = openWin.id; openWin.hidden = true; openWin = null; if (state === 'dialog') state = etatAvantFenetre; if (id === 'wBatt') finBatterie(); if (id === 'wRadio') radio?.fermer();
  if (!silent && lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus(); else renderer.domElement.focus(); majCockpitBar(); }
document.querySelectorAll('.win').forEach(w => {
  w.addEventListener('click', e => { if (w.id === 'wRecap') return; if (e.target === w || e.target.closest('[data-close]')) closeW(); });
  w.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = [...w.querySelectorAll('button:not([disabled]),a,input,textarea,[tabindex="0"]')].filter(x => x.offsetParent !== null); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); } });
});
const TYPES = { texte: 'Anecdote', quiz: 'Quiz', son: 'Son', avant_apres: 'Avant / après', objet: 'Objet à trouver' };
let curAnec = null;
function openAnecdote(p, o = {}){
  const a = p.anec; curAnec = a;
  $('#anRetourP').hidden = !o.radio;
  $('#anTags').innerHTML = `<span class="tag">${TYPES[a.type] || 'Anecdote'}</span>` + (a.univers_entree ? `<span class="tag cond">Parce que tu es entré par ${esc(uni(a.univers_entree).nom)}</span>` : '');
  $('#anT').textContent = a.titre;
  const d = a.donnees_interaction || {};
  // anecdote de la batterie : le schéma du circuit rétabli, en tête
  const schema = d.schema ? `<div class="schema" role="img" aria-label="Schéma : ${esc(d.schema.join(', puis '))}. Circuit rétabli.">${d.schema.map(s => `<span>${esc(s)}</span>`).join('<i aria-hidden="true">→</i>')}<em>Circuit rétabli</em></div>` : '';
  if (a.type === 'quiz') {
    $('#anBody').innerHTML = `<p>${esc(d.question)}</p><div class="quiz" role="group" aria-label="Choix de réponse">${d.choix.map((c, i) => `<button class="brb" data-i="${i}">${esc(c)}</button>`).join('')}</div><p class="verdict" id="qzV" role="status"></p><div id="qzE" hidden><p>${esc(a.contenu)}</p></div>`;
    $('#anBody').querySelectorAll('.quiz .brb').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i, good = i === d.bonne;
      $('#anBody').querySelectorAll('.quiz .brb').forEach(x => { x.disabled = true; if (+x.dataset.i === d.bonne) { x.classList.add('good'); x.textContent = '✓ ' + x.textContent; } });
      if (!good) { b.classList.add('bad'); b.textContent = '✗ ' + b.textContent; }
      $('#qzV').textContent = good ? 'Bonne réponse !' : 'Pas tout à fait…'; $('#qzE').hidden = false; markDone(p);
    }));
  } else { $('#anBody').innerHTML = schema + `<p>${esc(a.contenu)}</p>`; markDone(p); }
  $('#anSrc').innerHTML = `<h3>Sources</h3><ul>${a.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul>`;
  const cur = parcours.reactions[a.id];
  document.querySelectorAll('#wAnec [data-r]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.r === cur)));
  openW('#wAnec');
}
document.querySelectorAll('#wAnec [data-r]').forEach(b => b.addEventListener('click', () => {
  if (!curAnec) return; parcours.reactions[curAnec.id] = b.dataset.r; saveParcours(); Api.reaction(curAnec.id, b.dataset.r);
  document.querySelectorAll('#wAnec [data-r]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
}));
$('#anRetour').addEventListener('click', () => { closeW(true); ouvrirRadio(); });
function markDone(p){
  if (p.done) return; p.done = true; if (p.marker) monde.marquer(p.marker, true);
  if (!parcours.decouvertes.includes(p.anec.id)) parcours.decouvertes.push(p.anec.id); saveParcours(); updateProgress();
}
// objet-portail (le lanceur de portails, au pied de la falaise de 35-C) : aiguillage commun, guidé (1 univers) ou exploration (2 au choix) ; ne téléporte qu'à l'interaction
function openPortal(){
  objet.found = true; updateProgress(); sons.objet();
  const body = $('#poBody'), ex = parcours.mode === 'exploration', noted = !!parcours.avis[SLUG];
  const obj = s => DATA.objets[s] || 'Un objet tombé d’une autre dimension';
  if (!suivants.length) body.innerHTML = `<p>${esc(DATA.objets.hall)}. Tu as déjà visité tous les univers de ce parcours.</p><button class="brb big" data-go="hall">Retourner au hall</button>`;
  else if (ex) body.innerHTML = `<p>Le cadran du lanceur de portails hésite entre deux autres univers et la fiole verte bouillonne. Choisis ta destination :</p>
      <div class="dest">${suivants.map(s => `<button class="brb" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span><span><strong>${esc(s.nom)}</strong><br><small>${esc(obj(s.slug))}</small></span></button>`).join('')}</div>`;
  else { const s = suivants[0]; body.innerHTML = `<p>Le cadran du lanceur de portails s’est réglé tout seul et la fiole verte bouillonne. Le multivers a choisi <strong>${esc(s.nom)}</strong> pour toi, d’après les visiteurs entrés comme toi par ${esc(uni(parcours.entree).nom)}.</p>
      <div class="dest"><button class="brb big" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span><span><strong>${esc(s.nom)}</strong><br><small>${esc(obj(s.slug))}</small></span></button></div>`; }
  body.insertAdjacentHTML('beforeend', `<p class="small">${!suivants.length || CONFIG.pages[suivants[0]?.slug] ? '' : 'Cet univers est encore en construction : le lanceur te ramène au hall des portails.'}</p>` + (noted ? '' : `<p class="small">Avant de partir : <button class="brb" id="poAvis">Noter Rick &amp; Morty</button></p>`) + `<p class="small"><button class="brb" data-close>Rester ici</button></p>`);
  body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => partir(b.dataset.go)));
  $('#poAvis')?.addEventListener('click', () => { closeW(true); openAvis(); });
  openW('#wPortal'); announce('Objet-portail trouvé : le lanceur de portails, au pied de la falaise.');
}
let warp = null;
function partir(slug){
  closeW(true); state = 'warp';
  $('#warp').style.setProperty('--c', slug === 'hall' ? '#ffffff' : uni(slug).couleur);
  warp = { t: 0, slug }; sons.portail();
  if (slug !== 'hall') { parcours.dernierChoix = slug; saveParcours(); ajouterStat('portails'); }
  announce(slug === 'hall' ? 'Retour au hall des portails.' : `Téléportation vers ${uni(slug).nom}…`);
  window.dispatchEvent(new CustomEvent('multivers:portail', { detail: { depuis: SLUG, slug, mode: parcours.mode, densite: parcours.densite } }));
}
function updateWarp(dt){
  warp.t += dt; const k = Math.min(1, warp.t / 1.2);
  if (player.g.visible) { player.g.rotation.y += dt * 12 * k; player.g.scale.setScalar(Math.max(0.05, 0.9 * (1 - k * 0.95))); }
  if (warp.t > 0.45) $('#warp').classList.add('on');
  if (warp.t > 1.4 && !warp.done) { warp.done = true; const page = CONFIG.pages[warp.slug] || CONFIG.hall, sep = page.includes('?') ? '&' : '?'; location.href = `${page}${sep}retour=${SLUG}&suivant=${encodeURIComponent(warp.slug)}&mode=${parcours.mode}&densite=${parcours.densite}`; }
}
// note et avis (RG11 à RG13)
let note = 0;
function openAvis(){
  const done = parcours.avis[SLUG];
  $('#stars').innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" class="brb" role="radio" aria-checked="false" aria-label="${n} sur 5" data-n="${n}">★</button>`).join('');
  $('#stars').querySelectorAll('button').forEach(b => b.addEventListener('click', () => setNote(+b.dataset.n)));
  $('#stars').onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setNote(Math.min(5, note + 1)); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setNote(Math.max(1, note - 1)); e.preventDefault(); } };
  setNote(done ? done.note : 0);
  $('#avForm').querySelectorAll('textarea,input,button').forEach(x => { x.disabled = !!done; });
  $('#avTxt').value = done ? done.texte : ''; $('#avPseudo').value = done ? done.pseudo : ''; countAvis();
  $('#avMsg').innerHTML = done ? `<p class="msg">Tu as noté Rick &amp; Morty ${done.note}/5. Avis envoyé, visible après validation.</p>` : '';
  Api.listeAvis().then(list => { if (list && list.length) $('#avListTxt').outerHTML = '<ul>' + list.map(a => `<li><strong>${esc(a.pseudo || 'Anonyme')}</strong> · ${'★'.repeat(a.note)} — ${esc(a.texte || '')}</li>`).join('') + '</ul>'; });
  openW('#wAvis');
}
function setNote(n){ note = n; $('#stars').querySelectorAll('button').forEach(b => { const on = +b.dataset.n <= n; b.setAttribute('aria-checked', String(+b.dataset.n === n)); b.classList.toggle('on', on); b.tabIndex = (+b.dataset.n === (n || 1)) ? 0 : -1; }); }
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
// fin du parcours (RG03)
function ouvrirFin(){ openW('#wFin'); $('#finNon').focus(); }
function imagePerso(w, h){ const ap = creerApercu(persoD(), document.createElement('canvas')); ap.maj(lireSkin()); const img = ap.image(w, h), copie = document.createElement('canvas'); copie.width = w; copie.height = h; if (img) copie.getContext('2d').drawImage(img, 0, 0); ap.liberer(); return copie; }
async function confirmerFin(){
  closeW(true); saveParcours(); const p = terminerParcours(CONFIG.api);
  Object.assign(parcours, { statut: p.statut, fin: p.fin, profil: p.profil });
  $('#recapBody').innerHTML = ''; openW('#wRecap');
  await rendreRecap($('#recapBody'), { api: CONFIG.api, perso: imagePerso, recommencer: () => recommencer(CONFIG.hall) });
  if (controle !== 'manette') $('#recapT').focus();
}
$('#btnFin').addEventListener('click', ouvrirFin); $('#setFin').addEventListener('click', ouvrirFin);
$('#setAvis').addEventListener('click', () => $('#btnAvis').click()); $('#setInv').addEventListener('click', ouvrirInventaire);
$('#finNon').addEventListener('click', () => closeW()); $('#finOui').addEventListener('click', confirmerFin);
let apercu = null;
function ouvrirSkins(){ rendreSkins($('#skinBody')); openW('#wSkin'); if (!apercu) apercu = creerApercu(persoD(), $('#skinApercu'), () => reduceMotion); apercu.maj(lireSkin()); }
$('#btnSkin').innerHTML = iconeSkin(38);
$('#btnSkin').addEventListener('click', ouvrirSkins);
addEventListener('multivers:skin', () => { if (player) { changerPerso(persoD(), player, lireSkin()); poserBottes(); } if (apercu) apercu.maj(lireSkin()); });
document.querySelectorAll('[data-ctl]').forEach(b => b.addEventListener('click', () => setControle(b.dataset.ctl)));
function reduireTouches(on){
  const r = on ?? !$('#keys').classList.contains('reduit');
  $('#keys').classList.toggle('reduit', r); $('#keysList').hidden = r;
  const b = $('#keysTog'); b.setAttribute('aria-expanded', String(!r)); b.querySelector('.kt-txt').textContent = r ? 'Touches' : 'Réduire';
  if (on === undefined) { store.touches = r ? 'reduit' : 'ouvert'; saveStore(); }
}
$('#keysTog').addEventListener('click', () => { reduireTouches(); renderer.domElement.focus(); });
reduireTouches(store.touches === 'reduit');
const epure = creerVueEpuree({ bouton: $('#btnVue'), option: $('#optEpure'), prefs: store, sauver: saveStore, toast, apres: () => renderer.domElement.focus() });
addEventListener('multivers:inventaire', () => { majBadgeInv(); const b = $('#btnInv'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); });
majBadgeInv();
document.querySelectorAll('[data-amb]').forEach(b => b.addEventListener('click', () => { ambKey = b.dataset.amb; store.ambRm = ambKey; saveStore(); monde?.ambiance(ambKey); updateChips(); }));
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', async () => { parcours.mode = b.dataset.mode; store.mode = parcours.mode; saveStore(); saveParcours(); suivants = await Api.suivant(); updateChips(); toast(MODES[parcours.mode] + ' activé.'); }));
document.querySelectorAll('[data-dens]').forEach(b => b.addEventListener('click', async () => { if (parcours.densite === b.dataset.dens) return; parcours.densite = b.dataset.dens; store.densite = parcours.densite; saveStore(); saveParcours(); await buildPoints(); updateProgress(); updateChips(); majRiche(); toast(parcours.densite === 'riche' ? 'Beaucoup d’anecdotes : 5 fiches ici, dont l’autoradio de la soucoupe et le Point privé (fiche du tableau blanc).' : 'Peu d’anecdotes : 3 dans cette scène.'); }));
document.querySelectorAll('[data-snd]').forEach(b => b.addEventListener('click', () => { Sons.setActif(b.dataset.snd === 'on'); store.sons = Sons.actif; saveStore(); updateChips(); radio?.majSon(); }));
document.querySelectorAll('[data-sa]').forEach(b => b.addEventListener('click', () => { sonsAmb = b.dataset.sa === 'on'; store.sonsAmb = sonsAmb; saveStore(); sons?.setAmbiance(sonsAmb); updateChips(); }));
document.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
  const q = b.dataset.q; if (q === quality || !QNOM[q]) return;
  quality = q; store.quality = q; updateChips();
  store.repriseRm = { t: Date.now(), x: P.pos.x, y: P.pos.y, z: P.pos.z, f: P.facing, yaw: camYaw, cockpit: etatAvantFenetre === 'cockpit' }; saveStore();
  toast('Rechargement pour passer en mode ' + QNOM[q] + '…'); setTimeout(() => location.reload(), 700);
}));
$('#optReduce').addEventListener('change', e => { reduceMotion = e.target.checked; store.reduce = reduceMotion; saveStore(); document.body.classList.toggle('calme', reduceMotion); });
$('#optInvert').addEventListener('change', e => { invertY = e.target.checked; store.invert = invertY; saveStore(); });
document.body.classList.toggle('calme', reduceMotion);
function ouvrirInventaire(){ rendreInventaire($('#invBody')); openW('#wInv'); }
function majBadgeInv(){ const c = compte(); $('#invBadge').textContent = c.n + '/' + c.total; }

/* ---------- fondus (montée dans la soucoupe, bascule des lieux) ---------- */
let fonduCb = null;
function fondu(couleur, apres, duree = 0.3){ const f = $('#fondu'); f.style.setProperty('--c', couleur); f.style.transitionDuration = duree + 's'; f.classList.add('on'); clearTimeout(fonduCb); fonduCb = setTimeout(() => { apres(); requestAnimationFrame(() => f.classList.remove('on')); }, duree * 1000 + 30); }
function annoncerLieu(txt){ const el = $('#lieu'); el.textContent = txt; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }

/* =====================================================================
   SOUCOUPE : cockpit à la première personne, volant, batterie, voyants
   ===================================================================== */
let yawC = 0, pitchC = -0.18, cockpitT = 0, voyantsT = 0;
const ray = new THREE.Raycaster(), souris = new THREE.Vector2();
const destPrive = () => riche() && RM.coords && RM.prochain === 'prive' && RM.lieu === 'garage';
const NOMS_ZONES = { volant: () => RM.lieu === 'garage' ? (destPrive() ? 'Piloter vers le Point privé' : 'Piloter vers 35-C') : 'Rentrer au garage', batterie: () => RM.batterie ? 'Relire : une batterie habitée' : 'Inspecter la batterie', voyants: () => 'Tester les voyants',
  radio: () => 'Régler l’autoradio', destinations: () => 'Choisir une destination' };
function monterSoucoupe(){
  if (state !== 'play') return;
  state = 'transit'; sons.porte();
  $('#prompt').classList.remove('on'); promptCle = ''; near = null;
  fondu('#05090c', () => { state = 'cockpit'; yawC = 0; pitchC = -0.18; player.g.visible = false; blob.visible = false; $('#cockpit').hidden = false; document.body.classList.add('cockpit'); majCockpitBar(); majPilule(); annoncerLieu('Cockpit de la soucoupe');
    announce(`Tu es assis au volant. ${NOMS_ZONES.volant()} : Entrée. Batterie : E. Voyants : T. Descendre : X.`);
    if (!RM.batterie) toast('Les instruments clignotent : la batterie a un souci. Inspecte-la (E ou clic sur la jauge) avant ou après le voyage, comme tu veux.', 6500); }, 0.25);
}
function descendre(){
  if (state !== 'cockpit') return;
  state = 'transit'; sons.porte();
  fondu('#05090c', () => { const s = monde.sortieSoucoupe[RM.lieu]; P.pos.copy(s); P.vy = 0; P.vel.set(0, 0, 0); P.onGround = true;
    const v = D.vaisseau.position; P.facing = Math.atan2(s.x - v.x, s.z - v.z); meilleureVue();
    player.g.visible = true; $('#cockpit').hidden = true; document.body.classList.remove('cockpit'); state = 'play'; dernierSur.copy(P.pos); sauverPos(); majPilule();
    annoncerLieu(RM.lieu === 'c35' ? 'Dimension 35-C · plateau' : NOM_LIEU[RM.lieu]); renderer.domElement.focus(); }, 0.25);
}
function majCockpitBar(){
  if (!D) return;
  $('#cpVolant').innerHTML = `${controle === 'manette' ? G.croix : '<span class="k">Entrée</span>'} ${NOMS_ZONES.volant()}`;
  $('#cpBatt').innerHTML = `${controle === 'manette' ? G.carre : '<span class="k">E</span>'} ${RM.batterie ? 'Relire la batterie' : 'Inspecter la batterie'}`;
  $('#cpVoy').innerHTML = `${controle === 'manette' ? '<span class="k">R1</span>' : '<span class="k">T</span>'} Voyants`;
  $('#cpSortir').innerHTML = `${controle === 'manette' ? G.rond : '<span class="k">X</span>'} Descendre`;
  $('#cpRadio').innerHTML = `${controle === 'manette' ? '<span class="k">L1</span>' : '<span class="k">R</span>'} Autoradio`;
  $('#cpDest').innerHTML = `${controle === 'manette' ? '<span class="k">L2</span>' : '<span class="k">N</span>'} Destinations`;
  $('#cpRadio').hidden = $('#cpDest').hidden = !riche();
  if (RM.lieu === 'garage') D.majNav(destPrive() ? '04-02-17' : '35-C', destPrive() ? 'point privé' : 'trajet habituel', destPrive()); else D.majNav('GARAGE', 'retour', false);
  const enVol = state === 'vol'; for (const b of $('#cockpit').querySelectorAll('button')) b.disabled = enVol;
}
$('#cpVolant').addEventListener('click', () => { voyager(); renderer.domElement.focus(); });
$('#cpBatt').addEventListener('click', () => ouvrirBatterie());
$('#cpVoy').addEventListener('click', () => { testerVoyants(); renderer.domElement.focus(); });
$('#cpSortir').addEventListener('click', () => descendre());
$('#cpRadio').addEventListener('click', () => ouvrirRadio());
$('#cpDest').addEventListener('click', () => ouvrirDestinations());
function actionZone(nom){ if (nom === 'volant') voyager(); else if (nom === 'batterie') ouvrirBatterie(); else if (nom === 'voyants') testerVoyants(); else if (nom === 'radio') ouvrirRadio(); else if (nom === 'destinations') ouvrirDestinations(); }
function zoneSous(e){
  const r = renderer.domElement.getBoundingClientRect(); souris.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(souris, camera); const h = ray.intersectObjects(D.zonesCockpit.filter(z => riche() || !['radio', 'destinations'].includes(z.userData.zone)), false)[0]; return h ? h.object.userData.zone : null;
}
function testerVoyants(){ if (state !== 'cockpit') return; voyantsT = 2.2; sons.voyants(); toast(RM.batterie ? 'Autotest des voyants : moteur, gravité, portail, batterie, ceinture… tout est au vert.' : 'Autotest des voyants : le voyant BATT reste rouge. Le circuit de la batterie est ouvert.', 4200); }
// animation du tableau de bord : aiguilles, barre de batterie, molettes, voyants, volant
function majTableau(dt, t){
  const n = RM.molettes.filter(Boolean).length, ok = RM.batterie, enVol = state === 'vol';
  const cible = enVol ? 1 : ok ? 0.62 : 0.18 + n * 0.12;
  D.aiguilles.forEach((a, i) => { const bruit = ok ? Math.sin(t * 2 + i) * 0.03 : (Math.sin(t * 13 + i * 3) * 0.12 + (Math.random() - 0.5) * 0.08) * (reduceMotion ? 0 : 1); const ang = -Math.PI * 0.75 - clamp(cible + bruit, 0, 1) * Math.PI * 1.5 * (i ? 0.85 : 1); a.rotation.z += (ang - Math.PI / 2 - a.rotation.z) * Math.min(1, dt * 6); });
  const f = ok ? 1 : n / 3; D.barre.scale.x = 0.44 * (440 / 512) * Math.max(0.05, f); D.matBarre.color.set(f >= 1 ? '#B4F53B' : f >= 0.6 ? '#F9D85A' : '#ff5a3a');
  if (!ok && !reduceMotion && Math.floor(t * 4) % 2) D.matBarre.color.set('#5a1a14');
  D.molettes.forEach((m, i) => { const c = RM.molettes[i] || ok ? -Math.PI / 2 : 0; m.rotation.z += (c - m.rotation.z) * Math.min(1, dt * 10); });
  voyantsT = Math.max(0, voyantsT - dt);
  D.voyants.forEach((m, i) => { let c = '#3a3a36'; if (voyantsT > 0) c = Math.floor((2.2 - voyantsT) * 6) % 5 === i ? '#ffffff' : (i === 3 && !ok ? '#ff3a24' : '#B4F53B'); else if (i === 3) c = ok ? '#B4F53B' : (Math.floor(t * 2) % 2 || reduceMotion ? '#ff3a24' : '#5a1a14'); else if (state === 'cockpit' || enVol) c = i === 2 && enVol ? '#84D7EA' : '#6fbf3a'; m.material.color.set(c); });
  const virage = enVol && vol ? Math.sin(vol.t * 1.4) * 0.5 : 0; D.roue.rotation.z += (virage - D.roue.rotation.z) * Math.min(1, dt * 4);
}

/* ---------- le voyage : décollage, portail vert, arrivée ---------- */
let vol = null;
const _f = new V3();
function voyager(){
  if (state !== 'cockpit' || vol) return;     // une seule activation pendant la transition
  // depuis le garage : 35-C (trajet habituel) ou le Point privé s'il a été sélectionné (pour ce départ seulement)
  const de = RM.lieu, vers = de === 'garage' ? (destPrive() ? 'prive' : 'c35') : 'garage';
  if (RM.prochain) { RM.prochain = null; saveParcours(); }
  const pret = vers === 'prive' ? monde.construirePrive() : null;
  vol = { t: 0, de, vers, bascule: false, flash: false, pos0: D.vaisseau.position.clone(), yaw0: D.vaisseau.rotation.y, pret: !pret };
  if (pret) pret.then(() => { if (vol) vol.pret = true; }).catch(e => { console.error(e); if (vol) { vol.pret = true; vol.vers = 'c35'; } });
  state = 'vol'; majCockpitBar(); sons.decollage(); ajouterStat('voyages');
  announce(vers === 'c35' ? 'Décollage. Un portail vert s’ouvre : direction la dimension 35-C.' : vers === 'prive' ? 'Décollage. Un portail vert s’ouvre : direction le Point privé, coordonnées 04-02-17.' : 'Décollage. Un portail vert s’ouvre : retour au garage.');
  if (reduceMotion) { vol.calme = true; const go = () => fondu('#B4F53B', () => { basculerLieu(vol.vers); monde.placerVaisseau(vol.vers); vol.t = 99; }, 0.45); if (pret) pret.then(go, go); else go(); }
}
function basculerLieu(vers){ RM.lieu = vers; RM.pos = null; if (vers === 'c35') RM.vu35 = true; if (vers === 'prive') RM.vuPrive = true; saveParcours(); majCockpitBar(); annoncerLieu(NOM_LIEU[vers]); }
const L_ARR = { garage: new V3(13, 5.5, 0), c35: new V3(-13, 6.5, 0), prive: new V3(-14, 9, 0) };
const angleVers = (a, b, k) => { let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return a + d * k; };
function updateVol(dt){
  const v = vol, V = D.vaisseau; v.t += dt;
  if (v.calme) { if (v.t > 50) finVol(); return; }
  if (!v.pret && v.t > 2.6) v.t = 2.6;        // on attend que la clairière soit construite avant de traverser
  const t = v.t, portail = D.portail, U = D.portailU;
  const avant = yaw => _f.set(Math.cos(yaw), 0, -Math.sin(yaw));
  if (t < 2.7) {
    const k = clamp(t / 1.6, 0, 1), e = lisse(k), sortieYaw = 0;
    const yaw = angleVers(v.yaw0, sortieYaw, e);
    V.rotation.set(0, yaw, -0.06 * Math.sin(k * Math.PI));
    const base = v.pos0.clone().add(new V3(0, 5 * e, 0));
    if (t > 1.6) { const k2 = (t - 1.6) / 1.1; base.addScaledVector(avant(sortieYaw), 14 * k2 * k2); V.rotation.z = 0.05; }
    V.position.copy(base);
    if (t > 1.15 && !v.portailVu) { v.portailVu = true; sons.portail(); portail.visible = true; portail.position.copy(v.pos0).add(new V3(0, 5, 0)).addScaledVector(avant(sortieYaw), 15); portail.lookAt(v.pos0.clone().add(new V3(0, 5, 0))); }
    if (portail.visible) { const a = clamp((t - 1.15) / 0.5, 0, 1); U.uA.value = a; portail.scale.setScalar(0.2 + 0.8 * lisse(a)); portail.rotation.z += dt * 0.8; }
    sons.moteur(0.4 + e * 0.6);
    if (t > 2.35 && !v.flash) { v.flash = true; $('#flash').classList.add('on'); }
  } else {
    if (!v.bascule) { v.bascule = true; basculerLieu(v.vers); const L = LIEUX[v.vers]; v.dest = new V3(L.x, L.y, L.z); v.debut = v.dest.clone().add(L_ARR[v.vers]); v.yawA = L.yaw;
      V.position.copy(v.debut); V.rotation.set(0, v.yawA, 0); portail.position.copy(v.debut); portail.lookAt(v.dest.clone().add(new V3(0, 1.5, 0))); U.uA.value = 1; portail.scale.setScalar(1);
      setTimeout(() => $('#flash').classList.remove('on'), 120); }
    const k = clamp((t - 2.7) / 2.0, 0, 1), e = 1 - (1 - k) ** 3;
    const haut = v.dest.clone().add(new V3(0, 1.5, 0));
    V.position.lerpVectors(v.debut, haut, e);
    if (t > 4.7) { const k2 = clamp((t - 4.7) / 0.7, 0, 1); V.position.copy(haut).add(new V3(0, -1.5 * lisse(k2), 0)); if (k2 >= 1 && !v.pose) { v.pose = true; sons.atterrissage(); } }
    V.rotation.z = -0.05 * (1 - e);
    const a = clamp(1 - (t - 2.9) / 0.6, 0, 1); U.uA.value = a; portail.visible = a > 0; portail.rotation.z += dt * 0.8;
    sons.moteur(1 - e * 0.7);
    if (t > 5.6) finVol();
  }
}
function finVol(){
  monde.placerVaisseau(RM.lieu); D.portail.visible = false; $('#flash').classList.remove('on');
  vol = null; state = 'cockpit'; sons.moteur(0.12); majCockpitBar(); saveParcours();
  const n = pointDe('batterie');
  if (RM.lieu === 'prive') { toast('Posé dans la clairière du Point privé. Descends (X) : les toilettes sont au bord du ruisseau. Le volant te ramènera au garage.', 6500); announce('Arrivée au Point privé : une clairière de nuit, un ruisseau, des cristaux et des aurores. Les toilettes sont sur une dalle basse, au bord de l’eau.'); }
  else if (RM.lieu === 'c35') { toast(RM.bottes ? 'Posé sur le plateau de 35-C. Le bosquet des Méga-Arbres est en bas de la falaise.' : 'Posé sur le plateau de la dimension 35-C ! Descends (X) : des bottes attendent près du bord de la falaise.', 6500); announce('Arrivée sur le plateau de la dimension 35-C : ciel jaune, falaise, et en bas, les Méga-Arbres.'); }
  else { toast('De retour sur l’allée du garage.', 3500); announce('Retour sur l’allée du garage, au milieu du vide.'); }
  if (n && n.marker) n.marker.position.copy(positionPoint(n));
}

/* ---------- mode « Beaucoup d'anecdotes » : autoradio, console de navigation, fiche du Point privé ---------- */
let radio = null;
function majRiche(){
  const r = riche(); if (!D) return;
  D.radio.visible = D.nav.visible = r; D.fiche.visible = r;
  document.querySelectorAll('#keys .riche').forEach(e => { e.hidden = !r; });
  majCockpitBar();
}
function ouvrirRadio(){
  if (!riche() || !radio) return;
  if (state !== 'cockpit' && !(state === 'dialog' && etatAvantFenetre === 'cockpit')) return;
  radio.ouvrir();
}
function ouvrirDestinations(){
  if (!riche()) return;
  if (state !== 'cockpit' && !(state === 'dialog' && etatAvantFenetre === 'cockpit')) return;
  const L = $('#deListe'), garage = RM.lieu === 'garage';
  if (!garage) {
    L.innerHTML = `<button type="button" class="de-opt" role="radio" aria-checked="true"><span>Retour au garage</span><small>trajet du volant</small></button>`;
    $('#deAide').textContent = 'Depuis ici, le volant ramène au garage.';
  } else {
    const prive = RM.prochain === 'prive';
    L.innerHTML = `<button type="button" class="de-opt" role="radio" data-d="c35" aria-checked="${!prive}"><span>Trajet habituel · Garage et 35-C</span><small>${prive ? '' : 'Sélectionné'}</small></button>`
      + `<button type="button" class="de-opt" role="radio" data-d="prive" aria-checked="${prive}" aria-disabled="${!RM.coords}"><span>Point privé</span><small>${!RM.coords ? 'Coordonnées requises' : prive ? '04-02-17 · Sélectionné' : '04-02-17 · Prêt à sélectionner'}</small></button>`;
    $('#deAide').textContent = RM.coords ? 'Le volant lance le trajet sélectionné. Le Point privé ne vaut que pour le prochain départ.' : 'Une fiche dans le garage peut débloquer cette destination.';
    L.querySelectorAll('.de-opt').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.d === 'prive' && !RM.coords) { sons.erreur(); announce('Point privé verrouillé : coordonnées requises. Une fiche dans le garage peut débloquer cette destination.'); return; }
      RM.prochain = b.dataset.d === 'prive' ? 'prive' : null; saveParcours(); majCockpitBar();
      announce(RM.prochain ? 'Point privé sélectionné, coordonnées 04-02-17. Le volant lance le trajet.' : 'Trajet habituel sélectionné : garage et 35-C.');
      ouvrirDestinations(); $('#deListe .de-opt[aria-checked=true]')?.focus(); }));
  }
  if (!openWin || openWin.id !== 'wDest') openW('#wDest');
}
function ouvrirFichePrive(){
  if (!RM.coords) { RM.coords = true; saveParcours(); majCockpitBar(); sons.objet(); announce('Coordonnées 04-02-17 enregistrées. Ouvre les destinations du cockpit pour sélectionner le Point privé.'); }
  openW('#wPrive');
}

/* ---------- mini-jeu : « Rétablis le circuit » (trois molettes à deux positions) ---------- */
const BRANCHES = [{ nom: 'Alimentation', ouvert: 'Circuit ouvert', ok: 'Entrée rétablie' }, { nom: 'Relais', ouvert: 'Relais ouvert', ok: 'Relais rétabli' }, { nom: 'Instruments', ouvert: 'Sortie ouverte', ok: 'Sortie rétablie' }];
function ouvrirBatterie(){
  if (state !== 'cockpit') return;
  const p = pointDe('batterie');
  if (RM.batterie) { if (p && p.anec) { openAnecdote(p); return; } toast('Le circuit de la batterie est rétabli.'); return; }
  $('#baMol').innerHTML = BRANCHES.map((b, i) => `<div class="mol"><button type="button" class="molette" role="switch" aria-checked="false" data-m="${i}" aria-describedby="baE${i}"><span class="dial" aria-hidden="true"><i></i></span><span class="mol-num" aria-hidden="true">${i + 1}</span><span class="mol-nom">${b.nom}</span></button><p class="mol-etat" id="baE${i}"></p></div>`).join('');
  $('#baMol').querySelectorAll('.molette').forEach(b => b.addEventListener('click', () => tournerMolette(+b.dataset.m)));
  majBatterie(); openW('#wBatt');
  announce('Diagnostic de la batterie. Trois molettes à deux positions : Alimentation, Relais, Instruments. Touches 1, 2 et 3, ou clic.');
}
function tournerMolette(i){
  if (RM.batterie) return;
  RM.molettes[i] = !RM.molettes[i]; saveParcours(); sons.molette(RM.molettes[i]);
  majBatterie();
  const n = RM.molettes.filter(Boolean).length;
  announce(`${BRANCHES[i].nom} : ${RM.molettes[i] ? BRANCHES[i].ok : BRANCHES[i].ouvert}. ${n} sur 3 branches rétablies.`);
  if (n === 3) { RM.batterie = true; saveParcours(); sons.circuit(); $('#baCpt').textContent = '3 / 3 branches rétablies · circuit rétabli !'; document.querySelectorAll('#baMol .molette').forEach(b => { b.disabled = true; });
    setTimeout(() => { if (openWin && openWin.id === 'wBatt') { closeW(true); const p = pointDe('batterie'); if (p && p.anec) openAnecdote(p); } }, reduceMotion ? 300 : 1100); }
}
// l'affichage se déduit entièrement des trois booléens
function majBatterie(){
  const m = RM.molettes, n = m.filter(Boolean).length;
  $('#baCpt').textContent = `${n} / 3 branches rétablies`;
  m.forEach((on, i) => { const b = $(`#baMol [data-m="${i}"]`); if (!b) return; b.setAttribute('aria-checked', String(on)); b.classList.toggle('on', on); $(`#baE${i}`).textContent = on ? BRANCHES[i].ok : BRANCHES[i].ouvert; });
  const seg = [['#baS0', m[0]], ['#baS1', m[1]], ['#baS2', m[2]]];
  for (const [id, on] of seg) { const s = $(id); s.classList.toggle('on', on); }
  $('#baSvg').setAttribute('aria-label', `Tracé du circuit : micro-univers, ${m[0] ? 'relié' : 'coupé'} ; batterie, ${m[1] ? 'reliée' : 'coupée'} au relais ; relais, ${m[2] ? 'relié' : 'coupé'} aux instruments.`);
}
function finBatterie(){ /* on revient simplement au cockpit (état gardé dans le parcours) */ }

/* =====================================================================
   35-C : les bottes et la falaise
   ===================================================================== */
let bottesJoueur = [];
function poserBottes(){
  for (const b of bottesJoueur) b.parent && b.parent.remove(b);
  bottesJoueur = [];
  if (!RM.bottes || !player) return;
  for (const f of [player.fl, player.fr]) { const b = monde.modeleBotte(); b.scale.set(1.05 / f.scale.x, 1.05 / f.scale.y, 1.05 / f.scale.z); b.position.set(0, -0.12 / f.scale.y, -0.06 / f.scale.z); f.add(b); bottesJoueur.push(b); }
}
function prendreBottes(){
  if (RM.bottes) return;
  RM.bottes = true; saveParcours(); D.bottesSol.visible = false; poserBottes(); sons.bottes(); majPilule();
  toast('Bottes enfilées ! Leurs semelles adhèrent à la roche : le chemin balisé en vert descend la falaise.', 6000);
  announce('Bottes enfilées. La descente de la falaise est maintenant possible, au bord balisé en vert.');
}
function majPilule(){
  const el = $('#pilule'), z = zoneDe(P.pos.x);
  if (z !== 'c35' || state === 'cockpit' || state === 'vol') { el.hidden = true; return; }
  el.hidden = false;
  const bas = P.pos.y < PLATEAU - 4;
  el.className = 'hud ' + (RM.bottes ? 'ok' : 'non');
  el.textContent = !RM.bottes ? 'Falaise · bottes requises' : bas ? 'Bottes actives · remontée possible' : 'Bottes actives · descente possible';
}
// traversée de la paroi : on marche sur la roche, le corps à l'horizontale, le long du chemin balisé
let paroi = null;
const QU = new THREE.Quaternion(), QW = new THREE.Quaternion(), _m4 = new THREE.Matrix4();
const orienter = (q, haut, avant) => { const droite = new V3().crossVectors(haut, avant).normalize(); const av = new V3().crossVectors(droite, haut).normalize(); _m4.makeBasis(droite, haut, av); return q.setFromRotationMatrix(_m4); };
function traverser(sens){
  if (state !== 'play') return;
  if (!RM.bottes) { sons.erreur(); toast('Trop raide pour descendre à pied. Il te faut les bottes posées sur le rocher plat, près du bord.', 5000); announce('Descente impossible sans les bottes.'); return; }
  const Dd = D.descente, desc = sens === 'bas';
  if (reduceMotion) { state = 'transit'; fondu('#16242C', () => { P.pos.copy(desc ? Dd.bas : Dd.haut); P.facing = desc ? Math.PI / 2 : -Math.PI / 2; meilleureVue(); state = 'play'; dernierSur.copy(P.pos); sauverPos(); majPilule(); annoncerLieu(desc ? 'Bosquet des Méga-Arbres' : 'Dimension 35-C · plateau'); }, 0.35); return; }
  const dirParoi = new V3().subVectors(Dd.paroiBas, Dd.paroiHaut).normalize();
  paroi = { t: 0, desc, A: desc ? Dd.haut.clone() : Dd.bas.clone(), B: desc ? Dd.paroiHaut.clone() : Dd.paroiBas.clone(), C: desc ? Dd.paroiBas.clone() : Dd.paroiHaut.clone(), Dz: desc ? Dd.bas.clone() : Dd.haut.clone(), pasT: 0,
    qDebut: orienter(new THREE.Quaternion(), new V3(0, 1, 0), new V3(desc ? 1 : -1, 0, 0)), qMur: orienter(new THREE.Quaternion(), new V3(1, 0, 0), desc ? dirParoi : dirParoi.clone().negate()), qFin: orienter(new THREE.Quaternion(), new V3(0, 1, 0), new V3(desc ? 1 : -1, 0, 0)) };
  state = 'paroi'; sons.bottes(); announce(desc ? 'Descente de la falaise le long du chemin balisé.' : 'Remontée de la falaise.');
}
function updateParoi(dt, t){
  const p = paroi; p.t += dt;
  const T1 = 0.7, T2 = T1 + 3.6, T3 = T2 + 0.7;
  let q;
  if (p.t < T1) { const k = lisse(p.t / T1); P.pos.lerpVectors(p.A, p.B, k); q = QU.copy(p.qDebut).slerp(p.qMur, k); }
  else if (p.t < T2) { const k = (p.t - T1) / (T2 - T1); P.pos.lerpVectors(p.B, p.C, k); q = QU.copy(p.qMur); P.walk += dt * 9; p.pasT -= dt; if (p.pasT <= 0) { p.pasT = 0.32; sons.pas(); } }
  else { const k = lisse(clamp((p.t - T2) / (T3 - T2), 0, 1)); P.pos.lerpVectors(p.C, p.Dz, k); q = QU.copy(p.qMur).slerp(p.qFin, k); }
  player.g.position.copy(P.pos); player.g.quaternion.copy(q);
  const s = p.t > T1 && p.t < T2 ? 3 : 0; player.fl.position.z = 0.04 + Math.sin(P.walk) * 0.2 * (s ? 1 : 0); player.fr.position.z = 0.04 - Math.sin(P.walk) * 0.2 * (s ? 1 : 0);
  blob.visible = false;
  if (p.t >= T3) { P.facing = p.desc ? Math.PI / 2 : -Math.PI / 2; player.g.quaternion.identity(); meilleureVue(); P.vy = 0; P.onGround = true; paroi = null; state = 'play'; dernierSur.copy(P.pos); sauverPos(); majPilule();
    annoncerLieu(p.desc ? 'Bosquet des Méga-Arbres' : 'Dimension 35-C · plateau'); if (p.desc && !(pointDe('fruit')?.done)) toast('En bas ! Un Méga-Fruit est tombé au pied des Méga-Arbres.', 4500); }
}

/* ---------- carte : un plan par lieu ---------- */
let carteT = 0;
function updateCarte(dt){
  carteT -= dt; if (carteT > 0) return; carteT = 0.1;
  const cv = $('#map'), x = cv.getContext('2d'), S = cv.width, z = zoneDe(P.pos.x), C = monde.carte(z), vue = z === 'garage' ? 30 : z === 'prive' ? 40 : 64, ech = S / vue;
  if (!C) return;
  x.fillStyle = C.fond; x.fillRect(0, 0, S, S);
  const sx = (P.pos.x - vue / 2 - C.x0) * C.ech, sz = (P.pos.z - vue / 2 - C.z0) * C.ech;
  x.imageSmoothingEnabled = true; x.drawImage(C.canvas, sx, sz, vue * C.ech, vue * C.ech, 0, 0, S, S);
  const ecran = (wx, wz) => [S / 2 + (wx - P.pos.x) * ech, S / 2 + (wz - P.pos.z) * ech];
  const dot = (wx, wz, col, s = 6, bord = true) => { let [a, b] = ecran(wx, wz); if (bord) { a = clamp(a, 5, S - 5); b = clamp(b, 5, S - 5); } else if (a < -4 || b < -4 || a > S + 4 || b > S + 4) return; x.fillStyle = '#16242C'; x.beginPath(); x.arc(a, b, s / 2 + 1.5, 0, 7); x.fill(); x.fillStyle = col; x.beginPath(); x.arc(a, b, s / 2, 0, 7); x.fill(); };
  const etoile = (wx, wz, col) => { let [a, b] = ecran(wx, wz); a = clamp(a, 6, S - 6); b = clamp(b, 6, S - 6); x.fillStyle = col; x.strokeStyle = '#16242C'; x.lineWidth = 2; x.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 2.6 : 6; x.lineTo(a + Math.cos(an) * r, b + Math.sin(an) * r); } x.closePath(); x.fill(); x.stroke(); };
  // la soucoupe (disque gris), les bottes, le haut du chemin
  { const v = D.vaisseau.position; if (zoneDe(v.x) === z) { const [a, b] = ecran(v.x, v.z); x.fillStyle = '#16242C'; x.beginPath(); x.arc(a, b, 2.3 * ech + 2, 0, 7); x.fill(); x.fillStyle = '#a6aeae'; x.beginPath(); x.arc(a, b, 2.1 * ech, 0, 7); x.fill(); x.fillStyle = '#cfeff0'; x.beginPath(); x.arc(a, b, 1.1 * ech, 0, 7); x.fill(); } }
  if (z === 'c35') { if (!RM.bottes) dot(D.bottesSol.position.x, D.bottesSol.position.z, '#ff7fc2', 7, true); const h = D.descente.haut; dot(h.x, h.z, '#B4F53B', 6, false); }
  for (const p of points) if (!p.portal && zoneDe(p.at.x) === z) { if (p.done) dot(p.at.x, p.at.z, '#B4F53B', 6, false); else etoile(p.at.x, p.at.z, '#F9D85A'); }
  if (objet && zoneDe(objet.at.x) === z) dot(objet.at.x, objet.at.z, '#97CE4C', 8, true);
  const cap = state === 'cockpit' || state === 'vol' ? Math.PI / 2 - D.vaisseau.rotation.y + yawC : P.facing;
  x.save(); x.translate(S / 2, S / 2); x.rotate(-cap + Math.PI); x.fillStyle = '#ffffff'; x.strokeStyle = '#16242C'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -7); x.lineTo(5, 6); x.lineTo(-5, 6); x.closePath(); x.fill(); x.stroke(); x.restore();
}

/* ---------- guide : une flèche vers la prochaine étape ---------- */
let guideT = 0;
function majGuide(){
  guideT -= 1 / 30; if (guideT > 0) return; guideT = 0.15;
  const el = $('#guide'); if (!el || state === 'load') return;
  if (state === 'cockpit' || state === 'vol' || state === 'paroi') { el.hidden = true; return; }
  const z = zoneDe(P.pos.x), bas = z === 'c35' && P.pos.y < PLATEAU - 4, D2 = D.descente;
  const fait = m => { const p = pointDe(m); return !p || p.done; };
  const soucoupe = D.vaisseau.position;
  let cible = null, nom = '';
  if (z === 'garage') {
    if (!fait('chat')) { cible = monde.at.chat; nom = 'Anecdote : le chat flottant, au bord de l’allée'; }
    else if (!fait('batterie') || !fait('fruit')) { cible = soucoupe; nom = !fait('batterie') ? 'Monte dans la soucoupe : batterie' : 'Monte dans la soucoupe : cap sur 35-C'; }
    else if (riche() && !RM.coords && monde.at.fiche) { cible = monde.at.fiche; nom = 'Une fiche sur le tableau blanc'; }
    else if (!fait('radio')) { cible = soucoupe; nom = 'Monte dans la soucoupe : l’autoradio'; }
    else if (!fait('toilettes')) { cible = soucoupe; nom = 'Soucoupe : destinations, puis le Point privé'; }
    else if (objet && !objet.found) { cible = soucoupe; nom = 'Soucoupe : l’objet-portail est dans la dimension 35-C'; }
  } else if (z === 'prive') {
    if (!fait('toilettes')) { cible = monde.at.toilettes || pointDe('toilettes')?.at; nom = 'Anecdote : les toilettes, au bord du ruisseau'; }
    else { cible = soucoupe; nom = 'Soucoupe : retour au garage'; }
  } else {
    if (!fait('fruit')) { if (bas) { cible = monde.at.fruit; nom = 'Anecdote : le Méga-Fruit'; } else if (!RM.bottes) { cible = D.bottesSol.position; nom = 'Les bottes, sur le rocher plat'; } else { cible = D2.haut; nom = 'Descends la falaise par le chemin vert'; } }
    else if (objet && !objet.found && (bas || RM.bottes)) { cible = bas ? objet.at : D2.haut; nom = bas ? 'Objet-portail : le rocher au pied de la falaise' : 'Objet-portail : descends la falaise'; }
    else if (bas) { cible = D2.bas; nom = 'Remonte la falaise'; }
    else { cible = soucoupe; nom = !fait('batterie') ? 'Soucoupe : batterie, puis retour au garage' : 'Soucoupe : retour au garage'; }
  }
  if (!cible) { el.hidden = true; return; }
  const dx = cible.x - P.pos.x, dz = cible.z - P.pos.z, d = Math.hypot(dx, dz);
  if (d < 2.6) { el.hidden = true; return; }
  el.hidden = false;
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
  $('#guideFl').style.transform = `rotate(${Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz)}rad)`;
  $('#guideTxt').textContent = `${nom} · ${Math.round(d)} m`;
}

/* ---------- contrôles ---------- */
const keys = new Set();
let state = 'load', camYaw = 0, camPitch = 0.3, camDist = 4.6, camDistCur = 3, jumpQ = false, near = null, dragging = false, dragMoved = 0, lastX = 0, lastY = 0;
const joy = { x: 0, y: 0, id: null };
addEventListener('keydown', e => {
  if (openWin) {
    if (openWin.id === 'wRecap') return;
    if (openWin.id === 'wBatt' && ['Digit1', 'Digit2', 'Digit3', 'Numpad1', 'Numpad2', 'Numpad3'].includes(e.code) && !e.repeat) { tournerMolette(+e.code.slice(-1) - 1); e.preventDefault(); return; }
    if (e.key === 'Escape' || (e.code === 'KeyI' && openWin.id === 'wInv' && !e.repeat)) { closeW(); e.preventDefault(); } return;
  }
  const tag = document.activeElement?.tagName; if (tag === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
  if (state === 'cockpit') {
    if (e.key === 'Escape') { updateChips(); openW('#wSet'); return; }
    if (e.repeat) return;
    if (e.key === 'Enter') { voyager(); e.preventDefault(); return; }
    if (e.code === 'KeyE') { ouvrirBatterie(); return; }
    if (e.code === 'KeyT') { testerVoyants(); return; }
    if (e.code === 'KeyR') { ouvrirRadio(); return; }
    if (e.code === 'KeyN') { ouvrirDestinations(); return; }
    if (e.code === 'KeyX' || e.key === 'Backspace') { descendre(); e.preventDefault(); return; }
    if (e.code === 'KeyI') { ouvrirInventaire(); return; }
    if (e.code === 'KeyV') { epure.basculer(); return; }
    if (e.code === 'KeyH') { reduireTouches(); return; }
    return;
  }
  if (state !== 'play') return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.key === 'Escape') { updateChips(); openW('#wSet'); return; }
  if ((e.code === 'KeyE' || e.key === 'Enter') && !e.repeat) { if (near) near.action(); return; }
  if (e.code === 'KeyI' && !e.repeat) { ouvrirInventaire(); return; }
  if (e.code === 'KeyH' && !e.repeat) { reduireTouches(); return; }
  if (e.code === 'KeyV' && !e.repeat) { epure.basculer(); return; }
  if (e.code === 'Space' && !e.repeat) jumpQ = true;
  keys.add(e.code);
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
const cv = () => renderer.domElement;
renderer.domElement.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.4 && state !== 'cockpit') return; dragging = true; dragMoved = 0; lastX = e.clientX; lastY = e.clientY; cv().setPointerCapture(e.pointerId); });
renderer.domElement.addEventListener('pointermove', e => {
  if (state === 'cockpit' && !dragging) { const z = zoneSous(e); cv().style.cursor = z ? 'pointer' : ''; const el = $('#prompt'); if (z) { el.innerHTML = '<span class="k">Clic</span> ' + esc(NOMS_ZONES[z]()); el.classList.add('on'); promptCle = 'cockpit'; } else if (promptCle === 'cockpit') { el.classList.remove('on'); promptCle = ''; } }
  if (!dragging) return; const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; dragMoved += Math.abs(dx) + Math.abs(dy);
  if (state === 'cockpit' || state === 'vol') { yawC = clamp(yawC - dx * 0.004, -1.25, 1.25); pitchC = clamp(pitchC - dy * 0.004 * (invertY ? -1 : 1), -0.75, 0.55); return; }
  camYaw -= dx * 0.006; camPitch = clamp(camPitch + dy * 0.005 * (invertY ? -1 : 1), -0.15, 1.2); });
renderer.domElement.addEventListener('pointerup', e => { const clic = dragging && dragMoved < 6; dragging = false; if (clic && state === 'cockpit') { const z = zoneSous(e); if (z) actionZone(z); } });
renderer.domElement.addEventListener('wheel', e => { if (state !== 'play') return; camDist = clamp(camDist + e.deltaY * 0.005, 2.2, 8); e.preventDefault(); }, { passive: false });
// tactile : joystick à gauche, boutons à droite (le mobile n'est pas encore pris en charge, mais rien ne bloque)
const joyEl = $('#joy'), joyK = $('#joyK');
if (matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) document.body.classList.add('touch');
joyEl.addEventListener('pointerdown', e => { joy.id = e.pointerId; joyEl.setPointerCapture(e.pointerId); joyMove(e); });
joyEl.addEventListener('pointermove', e => { if (e.pointerId === joy.id) joyMove(e); });
joyEl.addEventListener('pointerup', () => { joy.id = null; joy.x = joy.y = 0; joyK.style.transform = ''; });
function joyMove(e){ const r = joyEl.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), l = Math.min(1, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); joy.x = Math.cos(a) * l; joy.y = Math.sin(a) * l; joyK.style.transform = `translate(${joy.x * 37}px,${joy.y * 37}px)`; }
$('#tJump').addEventListener('click', () => { jumpQ = true; });
$('#tAct').addEventListener('click', () => { if (near) near.action(); else toast('Approche-toi d’un objet ou de la soucoupe pour interagir.'); });
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

// manette
let controle = store.controle === 'manette' ? 'manette' : 'clavier';
const manette = creerManette(() => { if (controle !== 'manette') setControle('manette', true); });
function setControle(c, auto){
  controle = c; store.controle = c; saveStore();
  document.querySelectorAll('[data-ctl]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ctl === c)));
  document.querySelectorAll('[data-liste]').forEach(l => { l.hidden = l.dataset.liste !== c; });
  promptCle = ''; majCockpitBar();
  if (auto) toast('Manette détectée : les touches affichées sont celles de la manette.');
}
function changerAmbiance(){ ambKey = ambKey === 'atelier' ? 'secours' : 'atelier'; store.ambRm = ambKey; saveStore(); monde.ambiance(ambKey); toast(AMBS[ambKey]); }
function gererManette(dt){
  const recapOuvert = openWin && openWin.id === 'wRecap';
  const menu = openWin ? { el: openWin.querySelector('.panel') || openWin, fermer: recapOuvert ? null : () => closeW(), premier: openWin.id === 'wFin' ? '#finNon' : openWin.id === 'wBatt' ? '.molette' : openWin.id === 'wRadio' ? '#raCurseur' : openWin.id === 'wDest' ? '.de-opt[aria-checked=true]' : recapOuvert ? '.rc-dl' : null } : null;
  piloterMenu(manette, menu, dt, controle === 'manette');
  if ((state === 'play' || state === 'dialog' || state === 'cockpit') && !recapOuvert) {
    if (manette.appui(BTN.TRIANGLE)) { if (openWin && openWin.id === 'wInv') closeW(); else ouvrirInventaire(); }
    if (manette.appui(BTN.OPTIONS)) { if (openWin && openWin.id === 'wSet') closeW(); else { updateChips(); openW('#wSet'); } }
  }
  if (menu) return true;
  if (state === 'cockpit') {
    if (manette.appui(BTN.CROIX)) voyager(); if (manette.appui(BTN.CARRE)) ouvrirBatterie(); if (manette.appui(BTN.R1)) testerVoyants(); if (manette.appui(BTN.ROND)) descendre();
    if (manette.appui(BTN.L1)) ouvrirRadio(); if (manette.appui(BTN.L2)) ouvrirDestinations();
    yawC = clamp(yawC - manette.axe(2) * 1.8 * dt, -1.25, 1.25); pitchC = clamp(pitchC - manette.axe(3) * 1.4 * dt * (invertY ? -1 : 1), -0.75, 0.55);
    return false;
  }
  if (state !== 'play') return false;
  if (manette.appui(BTN.GAUCHE)) changerAmbiance();
  if (manette.appui(BTN.DROITE)) ouvrirSkins();
  if (manette.appui(BTN.R3)) epure.basculer();
  if (manette.tenu(BTN.HAUT)) camDist = clamp(camDist - dt * 5, 2.2, 8);
  if (manette.tenu(BTN.BAS)) camDist = clamp(camDist + dt * 5, 2.2, 8);
  return false;
}

/* ---------- joueur ---------- */
const dernierSur = new V3(); let surT = 0, posT = 0;
function sauverPos(){ RM.pos = { x: +P.pos.x.toFixed(2), y: +P.pos.y.toFixed(2), z: +P.pos.z.toFixed(2), f: +P.facing.toFixed(2) }; saveParcours(); }
function updatePlayer(dt, t, menuPad){
  let ix = joy.x, iy = -joy.y, run = keys.has('ShiftLeft') || keys.has('ShiftRight');
  if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1; if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1; if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
  if (manette.pad && !menuPad) {
    ix += manette.axe(0); iy -= manette.axe(1); camYaw -= manette.axe(2) * 2.6 * dt; camPitch = clamp(camPitch + manette.axe(3) * 1.8 * dt * (invertY ? -1 : 1), -0.15, 1.2);
    if (manette.tenu(BTN.L3) || manette.tenu(BTN.R2)) run = true;
    if (manette.appui(BTN.CROIX)) { if (near) near.action(); else jumpQ = true; }
  }
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
  let mx = fx * iy + rx * ix, mz = fz * iy + rz * ix; const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
  const spd = run ? 6.8 : 4.2, k = 1 - Math.exp(-(P.onGround ? 12 : 3) * dt);
  P.vel.x += (mx * spd - P.vel.x) * k; P.vel.z += (mz * spd - P.vel.z) * k;
  P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt;
  monde.pousser(P.pos, PR, PH);
  const yAvant = P.pos.y;
  if (jumpQ && P.onGround) { P.vy = 6.2; P.onGround = false; ajouterStat('sauts'); }
  jumpQ = false;
  P.vy -= 22 * dt; P.pos.y += P.vy * dt;
  const plaf = monde.plafond(P.pos.x, P.pos.z, P.pos.y, PH); if (P.pos.y + PH > plaf) { P.pos.y = plaf - PH; P.vy = Math.min(P.vy, 0); }
  const sol = monde.hauteurSol(P.pos.x, P.pos.z, Math.max(yAvant, P.pos.y));
  if (P.pos.y <= sol) { if (P.vy < -11) P.squash = 1; P.pos.y = sol; P.vy = 0; P.onGround = true; }
  else if (P.pos.y - sol > 0.08) P.onGround = false;
  // filet de sécurité : si l'on tombe quand même dans le vide (ou du plateau), retour au dernier point sûr
  if (P.pos.y < (zoneDe(P.pos.x) === 'c35' ? -6 : -5)) { P.pos.copy(dernierSur); P.vy = 0; P.vel.set(0, 0, 0); toast('Le vide t’a recraché à ton dernier point sûr.', 3000); }
  surT -= dt; if (P.onGround && surT <= 0) { surT = 0.4; dernierSur.copy(P.pos); }
  posT -= dt; if (P.onGround && posT <= 0) { posT = 3; sauverPos(); }
  if (len > 0.05) { let d = Math.atan2(mx, mz) - P.facing; d = Math.atan2(Math.sin(d), Math.cos(d)); P.facing += d * (1 - Math.exp(-14 * dt)); }
  const sp = Math.hypot(P.vel.x, P.vel.z);
  placerJoueur(dt, t, sp);
  near = null; let bd = 1e9;
  for (const c of cibles()) { const d = Math.hypot(P.pos.x - c.at.x, (P.pos.y + 0.9) - c.at.y, P.pos.z - c.at.z); if (d < (c.r || 2.4) && d < bd) { bd = d; near = c; } }
  showPrompt();
  return sp;
}
function placerJoueur(dt, t, sp){
  P.walk += dt * sp * 2.4; P.squash = Math.max(0, P.squash - dt * 4);
  const bob = P.onGround && !reduceMotion ? Math.abs(Math.sin(P.walk)) * Math.min(1, sp / 5) * 0.1 : 0;
  player.g.position.copy(P.pos); player.g.rotation.set(0, P.facing, 0); player.model.position.y = bob;
  player.model.scale.set(1 + P.squash * 0.18, 1 - P.squash * 0.22 + (P.onGround ? 0 : 0.05), 1 + P.squash * 0.18);
  player.fl.position.z = 0.04 + Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4); player.fr.position.z = 0.04 - Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4);
  player.tail.rotation.x = -0.25 - Math.min(1.1, sp * 0.12) + Math.sin(t * 9) * 0.08 * Math.min(1, sp / 3);
  player.headG.rotation.z = Math.sin(P.walk * 0.5) * 0.05 * Math.min(1, sp / 4); if (player.sprout) player.sprout.rotation.z = 0.5 + Math.sin(t * 3 + P.walk) * 0.25;
  blob.position.set(P.pos.x, monde.hauteurSol(P.pos.x, P.pos.z, P.pos.y + 0.2) + 0.03, P.pos.z); blob.visible = player.g.visible;
}
// tout ce avec quoi on peut interagir (E, ✕ ou Agir)
function cibles(){
  const l = [], z = zoneDe(P.pos.x);
  for (const p of points) if (!p.portal && p.modele !== 'batterie' && p.modele !== 'radio' && zoneDe(p.at.x) === z) l.push({ at: p.at, r: p.modele === 'toilettes' ? 2.6 : undefined, verbe: (p.done ? 'relire : ' : '') + (p.modele === 'chat' ? 'observer le chat flottant' : p.modele === 'fruit' ? 'examiner le Méga-Fruit' : p.modele === 'toilettes' ? 'examiner les toilettes' : 'lire l’anecdote'), action: () => { if (p.modele === 'chat') sons.miaou(); if (p.modele === 'fruit') sons.fruit(); openAnecdote(p); } });
  if (objet && zoneDe(objet.at.x) === z && P.pos.y < objet.at.y + 3) l.push({ at: objet.at, r: 2.0, verbe: 'ramasser le lanceur de portails (objet-portail)', action: openPortal });
  if (z === 'garage' && riche() && monde.at.fiche) l.push({ at: monde.at.fiche, r: 2.7, verbe: RM.coords ? 'relire la fiche du tableau blanc' : 'examiner la fiche du tableau blanc', action: ouvrirFichePrive });
  const v = D.vaisseau.position; if (zoneDe(v.x) === z) l.push({ at: v.clone().add(new V3(0, 1, 0)), r: 3.4, verbe: 'monter dans la soucoupe', action: monterSoucoupe });
  if (z === 'c35') {
    if (!RM.bottes) l.push({ at: D.bottesSol.position.clone().add(new V3(0, 0.4, 0)), r: 2.2, verbe: 'enfiler les bottes', action: prendreBottes });
    l.push({ at: D.descente.haut.clone().add(new V3(0, 1, 0)), r: 2.2, verbe: RM.bottes ? 'descendre la paroi par le chemin balisé' : 'falaise · bottes requises', action: () => traverser('bas') });
    l.push({ at: D.descente.bas.clone().add(new V3(0, 1, 0)), r: 2.4, verbe: 'remonter la paroi', action: () => traverser('haut') });
  }
  return l;
}
let promptCle = '';
function showPrompt(){
  const el = $('#prompt');
  const verb = near ? near.verbe : '';
  if (!verb || state !== 'play') { if (promptCle !== 'cockpit') { el.classList.remove('on'); promptCle = ''; } return; }
  const cle = verb + controle; if (cle === promptCle) return; promptCle = cle;
  el.innerHTML = (controle === 'manette' ? G.croix : '<span class="k">E</span>') + ' ' + esc(verb); el.classList.add('on');
}
const camT = new V3(), camW = new V3(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
let zoneAvant = null, basAvant = null;
function updateCamera(dt){
  if (apercu && openWin && openWin.id === 'wSkin') apercu.rendre(dt);
  const vue = (state === 'dialog' ? etatAvantFenetre : state);
  if (vue === 'cockpit' || vue === 'vol' || (state === 'transit' && !player.g.visible)) {
    // vue à la première personne, assis au volant
    const V = D.vaisseau; V.updateMatrixWorld();
    camera.position.copy(D.pilote).applyMatrix4(V.matrixWorld);
    _e.set(pitchC, yawC - Math.PI / 2, 0, 'YXZ'); _q.setFromEuler(_e); camera.quaternion.copy(V.quaternion).multiply(_q);
    if (camera.fov !== 72) { camera.fov = 72; camera.updateProjectionMatrix(); }
    return;
  }
  if (camera.fov !== 62) { camera.fov = 62; camera.updateProjectionMatrix(); }
  if (vue === 'paroi' && paroi) { camT.copy(P.pos).add(new V3(0.6, 0.6, 0)); camW.copy(camT).add(new V3(5.5, 1.4, 4.2)); camera.position.lerp(camW, Math.min(1, dt * 4)); camera.lookAt(camT); return; }
  camT.set(P.pos.x, P.pos.y + 1.45, P.pos.z);
  const z = zoneDe(P.pos.x), bas = z === 'c35' && P.pos.y < PLATEAU - 4;
  if (z !== zoneAvant || bas !== basAvant) { if (zoneAvant !== null && state === 'play') annoncerLieu(z === 'garage' ? 'Garage · allée suspendue' : z === 'prive' ? NOM_LIEU.prive : bas ? 'Bosquet des Méga-Arbres' : 'Dimension 35-C · plateau'); zoneAvant = z; basAvant = bas; majPilule();
    $('#brandSous').textContent = z === 'garage' ? 'Garage · allée suspendue · suis les étoiles jaunes (anecdotes) et la flèche du guide.' : z === 'prive' ? 'Point privé · clairière de nuit · les toilettes sont au bord du ruisseau, la soucoupe ramène au garage.' : 'Dimension 35-C · ciel jaune, falaise et Méga-Arbres · la soucoupe attend sur le plateau.'; }
  const dedans = monde.dansGarage(P.pos.x, P.pos.y, P.pos.z);
  const dist = dedans ? Math.min(camDist, 3.3) : camDist;
  const cp = Math.cos(camPitch), dir = new V3(Math.sin(camYaw) * cp, Math.sin(camPitch), Math.cos(camYaw) * cp);
  let d = dist;
  for (let s = 0.3; s <= dist; s += 0.12) { const x = camT.x + dir.x * s, y = camT.y + dir.y * s, zz = camT.z + dir.z * s; if (monde.dans(x, y, zz, 0.2)) { d = Math.max(0.5, s - 0.22); break; } }
  camDistCur += (d - camDistCur) * (d < camDistCur ? 1 : 1 - Math.exp(-4 * dt));
  camW.copy(camT).addScaledVector(dir, camDistCur);
  camera.position.copy(camW); camera.lookAt(camT);
}
// angle de caméra le plus dégagé derrière le voyageur (au départ, dans le garage étroit)
function meilleureVue(){
  let best = P.facing + Math.PI, bd = -1;
  for (let a = 0; a <= 1.4; a += 0.1) for (const s of a ? [-1, 1] : [1]) {
    const yaw = P.facing + Math.PI + s * a, cp = Math.cos(0.4), dir = new V3(Math.sin(yaw) * cp, Math.sin(0.4), Math.cos(yaw) * cp); let d = 5;
    for (let k = 0.3; k <= 5; k += 0.12) if (monde.dans(P.pos.x + dir.x * k, P.pos.y + 1.45 + dir.y * k, P.pos.z + dir.z * k, 0.2)) { d = k; break; }
    if (d > bd + 0.25) { bd = d; best = yaw; } }
  camYaw = best; camPitch = 0.4; camDistCur = Math.min(camDist, bd);
}
function showNoGL(){
  document.body.classList.add('ready'); $('#nogl').hidden = false;
  const list = filtrerAnecdotes(DATA.anecdotes);
  $('#noglList').innerHTML = list.map(a => `<div class="srcs"><h3>${esc(a.titre)}</h3><p>${esc(a.contenu)}</p><ul>${a.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul></div>`).join('');
}

/* ---------- construction ---------- */
async function build(){
  setLoad('Chargement des polices…', 4);
  try { await Promise.race([Promise.all([document.fonts.load('700 64px Kalam'), document.fonts.load('700 32px "Space Mono"'), document.fonts.load('600 32px Fredoka')]), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  setLoad('Peinture du béton, de la roche et de l’écorce…', 12); await tick();
  T = creerTexturesRM(THREE, { aniso: maxAniso, S: Q0 === 'qualite' ? 512 : Q0 === 'equilibre' ? 256 : 128 });
  setLoad('Le garage se détache du temps…', 30); await tick();
  monde = creerMonde({ THREE, scene, Q: Q0, T }); D = monde.D;
  monde.ambiance(ambKey);
  setLoad('Le voyageur arrive…', 70); await tick();
  buildPlayerTextures(); player = creerPerso(persoD(), lireSkin()); player.g.scale.setScalar(0.9); scene.add(player.g);
  player.g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#16242C', transparent: true, opacity: 0.3, depthWrite: false })); scene.add(blob);
  sons = creerSonsRM(); sons.setAmbiance(sonsAmb);
  setLoad('Les chats se mettent à flotter…', 86); await tick();
  if (RM.lieu === 'prive') { setLoad('Retour au Point privé…', 88); await monde.construirePrive(); }
  monde.placerVaisseau(RM.lieu);
  D.bottesSol.visible = !RM.bottes; poserBottes();
  await buildPoints();
  // point de départ : près de la porte de la maison, ou à l'endroit où l'on était (même parcours, même lieu)
  const rp = RM.pos && zoneDe(RM.pos.x) === zoneDe(LIEUX[RM.lieu].x) ? RM.pos : null;
  if (rp) { P.pos.set(rp.x, rp.y, rp.z); P.facing = rp.f; }
  else if (RM.lieu === 'c35') { P.pos.set(monde.spawn35.x, PLATEAU, monde.spawn35.z); P.facing = monde.spawn35.yaw; }
  else if (RM.lieu === 'prive') { const s = monde.sortieSoucoupe.prive; P.pos.set(s.x, 0, s.z); P.facing = 2.3; }
  else { P.pos.set(monde.spawn.x, 0, monde.spawn.z); P.facing = monde.spawn.yaw; }
  P.pos.y = monde.hauteurSol(P.pos.x, P.pos.z, P.pos.y + 0.5); dernierSur.copy(P.pos);
  meilleureVue();
  radio = creerAutoradio({ RM, sauver: saveParcours, sonActif: () => Sons.actif, reduire: () => reduceMotion, config: CONFIG.radio || {}, ouvrirFenetre: () => openW('#wRadio'),
    decouvrir: () => { const p = pointDe('radio'); if (!p || !p.anec) return; closeW(true); openAnecdote(p, { radio: true }); }, dejaLu: () => { const p = pointDe('radio'); return !!(p && p.done); }, annoncer: announce, ecran: (f, ok) => D.majRadio(f, ok) });
  majRiche();
  updateChips(); updateProgress(); setControle(controle);
  Api.entrer();
}
async function demarrer(){
  try {
    await build();
    document.body.classList.add('ready'); state = 'play'; renderer.domElement.focus();
    const rep = store.repriseRm; if (rep) { delete store.repriseRm; saveStore(); }
    if (rep && Date.now() - rep.t < 60000) { P.pos.set(rep.x, rep.y, rep.z); P.facing = rep.f; camYaw = rep.yaw; toast('Mode ' + QNOM[quality] + ' activé.'); if (rep.cockpit) { state = 'play'; monterSoucoupe(); } }
    else if (RM.pos || RM.lieu !== 'garage') { toast(RM.lieu === 'c35' ? 'Reprise du parcours : tu es dans la dimension 35-C, la soucoupe t’attend sur le plateau.' : RM.lieu === 'prive' ? 'Reprise du parcours : tu es au Point privé, la soucoupe t’attend dans la clairière.' : 'Reprise du parcours : retour au garage.', 5000); annoncerLieu(NOM_LIEU[RM.lieu]); }
    else {
      const n = points.filter(p => !p.portal).length;
      toast(`Bienvenue dans le garage ! ${n} anecdotes t’attendent. Derrière la grande porte, il n’y a plus de rue : seulement le vide… et un chat qui flotte.`, 8000);
      announce(`Arrivée dans le garage, près de la porte de la maison. Le garage et son allée flottent dans un vide étoilé. ${n} anecdotes à découvrir ; la soucoupe attend sur l’allée.`);
      annoncerLieu('Garage · allée suspendue');
    }
    frame();
  } catch (err) { console.error(err); showNoGL(); }
}
demarrer();

let tm = 0, ambT = 0, miaouT = 6;
function frame(){
  requestAnimationFrame(frame);
  const rdt = Math.min(1, clock.getDelta()), dt = Math.min(0.05, rdt); tm += dt;
  const menuPad = manette.lire() ? gererManette(dt) : false;
  let sp = 0;
  if (state === 'play') { const ax = P.pos.x, az = P.pos.z; sp = updatePlayer(dt, tm, menuPad); const d = Math.hypot(P.pos.x - ax, P.pos.z - az); if (d < 2) ajouterStat('distance', d); }
  else if (state === 'warp') updateWarp(dt);
  else if (state === 'vol') updateVol(dt);
  else if (state === 'paroi') updateParoi(dt, tm);
  if (state === 'cockpit' || state === 'vol') { P.pos.copy(D.vaisseau.position); }
  else if (state !== 'play' && state !== 'warp' && state !== 'paroi' && player.g.visible) placerJoueur(dt, tm, 0);
  seriePass.uniforms.uT.value = reduceMotion ? 0 : Math.floor(tm * 12);
  for (const p of points) if (p.marker && p.marker.visible) { if (p.modele === 'batterie') p.marker.position.copy(positionPoint(p)).add(new V3(0, reduceMotion ? 0 : Math.sin(tm * 2) * 0.1, 0)); else p.marker.position.y = p.marker.userData.y0 + (reduceMotion ? 0 : Math.sin(tm * 2 + p.at.x) * 0.1); }
  for (const p of points) if (p.modele === 'batterie' && p.marker) p.marker.visible = state !== 'cockpit' && state !== 'vol' && !(state === 'dialog' && etatAvantFenetre === 'cockpit');
  majTableau(dt, tm); majGuide(); radio?.tick(rdt);
  // repère de l'objet-portail : seulement à portée (au pied de la falaise, une fois descendu)
  if (objet && objet.marker) objet.marker.visible = state === 'play' && zoneDe(P.pos.x) === zoneDe(objet.at.x) && P.pos.y < objet.at.y + 3 && Math.hypot(P.pos.x - objet.at.x, P.pos.z - objet.at.z) < 4;
  monde.update(dt, tm, P.pos.x, P.pos.y, P.pos.z, { reduce: reduceMotion, regard: P.pos });
  updateCamera(dt);
  updateCarte(dt);
  ambT -= dt; if (ambT <= 0) { ambT = 0.5; const z = zoneDe(P.pos.x), dedans = monde.dansGarage(P.pos.x, P.pos.y, P.pos.z), assis = state === 'cockpit' || etatAvantFenetre === 'cockpit';
    if (z === 'garage') { sons.garage(dedans ? 1 : 0.35, dedans ? 0.4 : 1); sons.vent(0); } else if (z === 'prive') { sons.garage(0, 0); sons.vent(0.4); } else { sons.garage(0, 0); sons.vent(P.pos.y < PLATEAU - 4 ? 0.6 : 1); }
    if (state !== 'vol') sons.moteur(assis ? 0.12 : 0);
    miaouT -= 0.5; if (miaouT <= 0 && z === 'garage' && !dedans && state === 'play') { miaouT = 8 + Math.random() * 10; sons.miaou(); } }
  composer.render();
}

// outils communs : bouton de retour à l'île, barre de progression, pages Progression et Anecdotes des réglages, langue
installerExtras({ slug: SLUG, hall: CONFIG.hall, store, saveStore, parcours: () => parcours, saveParcours, ouvrir: s => openW(s), fermer: silencieux => closeW(silencieux), partir: () => partir('hall') });
