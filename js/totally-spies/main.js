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
import { rendreInventaire, ajouterObjet, possede, compte } from '../commun/inventaire.js';
import { creerManette, BTN, piloterMenu, G } from '../commun/manette.js';
import { creerPerso, changerPerso } from '../commun/perso.js';
import { creerApercu } from '../commun/apercu.js';
import { terminerParcours, rendreRecap, recommencer } from '../commun/recap.js';
import { ajouterStat, nouveauParcours } from '../commun/stats.js';
import { lireSkin, rendreSkins, iconeSkin } from '../commun/skins.js';
import { creerVueEpuree } from '../commun/epure.js';
import { creerTexturesTS } from './textures.js';
import { creerMonde, QG_Y } from './monde.js';
import { creerPnjs, creerHumain, creerChien } from './pnj.js';
import { creerCombat } from './combat.js';
import { creerVoiture, creerTrafic } from './vehicules.js';
import { creerSonsTS } from './sons.js';
import { GADGETS, ICONES, modeleGadget } from './gadgets.js';
import { installerExtras } from '../commun/extras.js';

/* =====================================================================
   Multivers Escape · univers Totally Spies (Adélie)
   Une petite ville chic et ensoleillée de Californie, dans le style des décors de la série (aplats, ombres colorées) :
   plage, campus au bord de l'océan, centre commercial aux boutiques meublées, place du Soleil, café, cinéma, villas.
   Passages secrets balisés en rose (casier n° 7, cabine photo, canapé rond, jacuzzi en cœur) vers le QG de l'agence :
   écrans géants, labo des gadgets, salle des pièces à conviction (objet-portail).
   Combats à combos, gadgets, personnages à qui parler, décapotable rose, mission contre la Docteure Paillettes.
   Rien n'est repris de la série : ni logo, ni personnage, ni image. Polices rondes libres (Baloo 2, Fredoka).
   Configuration : config.js · données : donnees.js (data/totally-spies.json) · styles : css/totally-spies.css
   ===================================================================== */
const SLUG = 'totally-spies';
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
if (!parcours.visites.includes(SLUG)) parcours.visites.push(SLUG);
parcours.courant = SLUG;
parcours.ts = parcours.ts || { gadgets: [], passages: [], qg: false, missions: 0 };
parcours.ts.services = parcours.ts.services || {};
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
const Q0 = quality, PERF = quality === 'performance';
const pixelRatio = () => quality === 'qualite' ? Math.min(devicePixelRatio, 2) : quality === 'equilibre' ? 1 : Math.min(devicePixelRatio, 1) * 0.75;
let ambKey = ['jour', 'aurore', 'nuit'].includes(store.amb) ? store.amb : 'jour';
const uni = s => DATA.univers_liste.find(u => u.slug === s) || { nom: s, couleur: '#fff' };
const MODES = { guide: 'Mode guidé', exploration: 'Mode exploration' };
const AMBS = { jour: 'Plein soleil', aurore: 'Coucher de soleil', nuit: 'Nuit et néons' };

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
  async objet(id){ if (CONFIG.api) try { await Api.call('POST', `/parcours/${parcours.id}/objets`, { objet: id }); } catch (e) { console.warn(e); } },
  async suivant(){ if (CONFIG.api) try { return await Api.call('GET', `/parcours/${parcours.id}/suivant?depuis=${SLUG}`); } catch (e) { console.warn(e); } return calculerSuivants(parcours.mode === 'exploration' ? 2 : 1); }
};
// RG09 + RG10 : anecdotes communes et conditionnelles (univers d'entrée), filtrées par densité, 3 ou 5 au maximum
function filtrerAnecdotes(list){
  const ok = list.filter(a => a.actif && (!a.univers_entree || a.univers_entree === parcours.entree) && (parcours.densite === 'riche' || a.densite === 'essentiel'));
  ok.sort((a, b) => a.priorite - b.priorite);
  return ok.slice(0, parcours.densite === 'riche' ? 5 : 3);
}
// RG04 à RG08 en local : démarrage à froid, seul le poids admin compte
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
function mulberry32(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const K = c => controle === 'manette' ? c.m : c.k;   // nom de touche selon le contrôle affiché
const TOUCHE = { agir: { k: '<span class="k">E</span>', m: G.croix }, poing: { k: '<span class="k">J</span>', m: G.carre }, pied: { k: '<span class="k">K</span>', m: G.rond }, garde: { k: '<span class="k">L</span>', m: '<span class="k">R1</span>' }, gadget: { k: '<span class="k">G</span>', m: '<span class="k">L1</span>' }, suivant: { k: '<span class="k">R</span>', m: '<span class="k">L2</span>' } };
const toucheTxt = { gadget: { k: 'G', m: 'L1' }, suivant: { k: 'R', m: 'L2' }, poing: { k: 'J', m: 'carré' }, pied: { k: 'K', m: 'rond' } };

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
renderer.domElement.setAttribute('aria-label', 'Une ville ensoleillée de Californie en 3D : campus, boutiques, plage. ZQSD ou flèches pour marcher, E pour interagir, J et K pour les coups.');
renderer.domElement.tabIndex = -1;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#cfeeff');
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 2000);
const clock = new THREE.Clock();
// rendu : scène, halo léger (Qualité), sortie (couleurs), étalonnage vintage (couleurs vives, grain, vignette)
// cible de rendu multi-échantillonnée : garde l'anticrénelage malgré le post-traitement (4 en Qualité, 2 en Équilibré)
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: Q0 === 'qualite' ? 4 : Q0 === 'equilibre' ? 2 : 0 }));
composer.setPixelRatio(pixelRatio());
composer.addPass(new RenderPass(scene, camera));
const bloom = Q0 === 'qualite' ? new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.22, 0.5, 0.92) : null;
if (bloom) composer.addPass(bloom);
composer.addPass(new OutputPass());
const VintageShader = {
  uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uGrain: { value: 0.012 }, uDegats: { value: 0 }, uXray: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uT; uniform float uGrain; uniform float uDegats; uniform float uXray; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, 1.12);                                  // couleurs vives
      c = c * vec3(1.02, 1.0, 0.97) + vec3(0.012, 0.006, 0.0);    // teinte un peu chaude (dessin animé des années 2000)
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.15);                  // contraste doux
      vec2 d = vUv - 0.5; c *= 1.0 - dot(d, d) * 0.3;             // vignette légère
      float n = fract(sin(dot(floor(vUv * 900.0) + uT, vec2(12.9898, 78.233))) * 43758.5453);
      c += (n - 0.5) * uGrain;                                    // grain de pellicule
      c = mix(c, vec3(1.0, 0.2, 0.35), uDegats * smoothstep(0.2, 0.75, length(d)));
      if (uXray > 0.0) { float sc = 0.5 + 0.5 * sin(vUv.y * 600.0); c = mix(c, vec3(l * 0.6 + 0.2, l * 0.3 + 0.1, l * 0.7 + 0.25) * (0.9 + 0.1 * sc), 0.55 * uXray); }
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`
};
const vintagePass = new ShaderPass(VintageShader); composer.addPass(vintagePass);
if (PERF) vintagePass.uniforms.uGrain.value = 0;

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
// liseré rose sur le personnage (la lumière de la ville)
const rimU = { c: { value: new THREE.Color('#ffd0ec') }, k: { value: 0.22 } };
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
let T, monde, player, gants = null, pnjs, combat, voiture, voitures = [], voitureActive = null, trafic, sonsTS, blob;
const P = { pos: new V3(0, 0, 40), vy: 0, vel: new V3(), onGround: true, facing: Math.PI, walk: 0, squash: 0, pv: CONFIG.mission.pv, invul: 0, sansCoup: 0, doubleSaut: false, plane: false };
const PR = 0.32, PH = 1.62;

/* ---------- points interactifs (anecdotes et objet-portail) ---------- */
let points = [], anecs = [], objet = null, suivants = [];
const reperes = {};
async function buildPoints(){
  const sc = await Api.scene();
  anecs = sc.anecdotes; const actifs = new Set(anecs.map(a => a.point));
  suivants = await Api.suivant();
  for (const g of Object.values(reperes)) { g.visible = false; g.userData.faisceau.visible = false; }
  points = []; objet = null;
  for (const p of sc.points) {
    const portal = p.type === 'portail';
    if (!portal && !actifs.has(p.id)) continue;
    const at = (monde.at[p.modele] || new V3(p.x, 1, p.z)).clone();
    let marker = null;
    if (!portal) { marker = reperes[p.id] || (reperes[p.id] = monde.repere(at.x, at.y + 1.7, at.z)); marker.visible = true; marker.userData.faisceau.visible = true; }
    else marker = reperes[p.id] || (reperes[p.id] = monde.balise('portail', at.x, at.y + 1.9, at.z, '#7dff4a'));
    const pt = { ...p, at, marker, portal, anec: portal ? null : anecs.find(a => a.point === p.id), done: false };
    if (pt.anec && parcours.decouvertes.includes(pt.anec.id)) { pt.done = true; monde.marquer(marker, true); }
    points.push(pt); if (portal) objet = pt;
  }
  monde.objetPortail(suivants[0]?.slug || 'hall');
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
  $('#optReduce').checked = reduceMotion; $('#optInvert').checked = invertY;
  $('#setMission').hidden = mission.etat === 'off';
}
let hintGiven = false;
function updateProgress(){
  const list = points.filter(p => !p.portal), n = list.filter(p => p.done).length;
  const sv = ['chien', 'glace', 'lunettes'], nsv = sv.filter(k => parcours.ts.services[k] === 'fini').length, ssv = sv.some(k => parcours.ts.services[k]);
  $('#progTxt').textContent = `Anecdotes ${n}/${list.length}` + (objet && objet.found ? ' · objet trouvé' : '') + (ssv ? ` · services ${nsv}/3` : '');
  $('#gems').innerHTML = list.map(p => `<i class="gem${p.done ? ' on' : ''}"></i>`).join('');
  if (n === list.length && list.length && !hintGiven) { hintGiven = true; if (!(objet && objet.found)) toast('Toutes les anecdotes sont trouvées ! L’objet venu d’un autre univers attend au QG secret, dans la salle des pièces à conviction.', 7500); }
}
// fenêtres
let openWin = null, lastFocus = null;
function openW(id){ closeW(true); lastFocus = document.activeElement; openWin = $(id); openWin.hidden = false; $('#prompt').classList.remove('on'); promptCle = ''; state = (state === 'warp' || state === 'tube') ? state : 'dialog'; keys.clear(); const h = openWin.querySelector('h2'); h && h.focus(); }
function closeW(silent){ if (!openWin) return; const id = openWin.id; openWin.hidden = true; openWin = null; if (state === 'dialog') state = 'play'; if (id === 'wDial') finDialogue(); if (!silent && lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus(); else renderer.domElement.focus(); }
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
  } else if (a.type === 'avant_apres') {
    body.innerHTML = `<p>${esc(a.contenu)}</p><div class="ba"><div class="cadre" id="baC" role="img" aria-label="Dessin d’un personnage inventé : à gauche avant la machine, à droite après la « fabulisation »"><canvas id="baAv" width="640" height="360"></canvas><canvas id="baAp" class="apres" width="640" height="360"></canvas><div class="trait"></div></div>
      <label class="lb" for="baR">Glisse pour passer dans la machine</label><input type="range" id="baR" min="0" max="100" value="0"><p class="vals" id="baV" aria-live="polite"></p><p class="small">Dessins faits par l’équipe avec un personnage inventé : ce ne sont pas des images du film.</p></div>`;
    T.dessinFabulise($('#baAv')); T.dessinFabulise($('#baAp'), { apres: true });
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
  const obj = s => DATA.objets[s] || 'Un objet tombé d’une autre dimension';
  if (!suivants.length) body.innerHTML = `<p>${esc(DATA.objets.hall)}. Tu as déjà visité tous les univers de ce parcours.</p><button class="brb big" data-go="hall">Retourner au hall</button>`;
  else if (ex) body.innerHTML = `<p>Dans la vitrine, deux objets saisis par l’agence vibrent : ils viennent d’autres univers. Choisis ta destination :</p>
      <div class="dest">${suivants.map(s => `<button class="brb" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span><span><strong>${esc(s.nom)}</strong><br><small>${esc(obj(s.slug))}</small></span></button>`).join('')}</div>`;
  else { const s = suivants[0]; body.innerHTML = `<p><strong>${esc(obj(s.slug))}.</strong> Saisi par l’agence, il vibre quand on l’approche. Le multivers a choisi <strong>${esc(s.nom)}</strong> pour toi, d’après les visiteurs entrés comme toi par ${esc(uni(parcours.entree).nom)}.</p>
      <div class="dest"><button class="brb big" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span>${esc(s.nom)}</button></div>`; }
  body.insertAdjacentHTML('beforeend', `<p class="small">${!suivants.length || CONFIG.pages[suivants[0]?.slug] ? '' : 'Cet univers est encore en construction : l’objet te ramène au hall des portails.'}</p>` + (noted ? '' : `<p class="small">Avant de partir : <button class="brb" id="poAvis">Noter Totally Spies</button></p>`));
  body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => partir(b.dataset.go)));
  $('#poAvis')?.addEventListener('click', () => { closeW(true); openAvis(); });
  openW('#wPortal'); announce('Objet-portail trouvé dans la vitrine du QG.');
}
let warp = null;
function partir(slug){
  closeW(true); state = 'warp';
  $('#warp').style.setProperty('--c', slug === 'hall' ? '#ffffff' : uni(slug).couleur);
  warp = { t: 0, slug };
  if (slug !== 'hall') { parcours.dernierChoix = slug; saveParcours(); }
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
  $('#avMsg').innerHTML = done ? `<p class="msg">Tu as noté Totally Spies ${done.note}/5. Avis envoyé, visible après validation.</p>` : '';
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
addEventListener('multivers:skin', () => { if (player) { changerPerso(persoD(), player, lireSkin()); poserGants(); trouverFlammes(); } if (apercu) apercu.maj(lireSkin()); });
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
document.querySelectorAll('[data-amb]').forEach(b => b.addEventListener('click', () => { ambKey = b.dataset.amb; store.amb = ambKey; saveStore(); if (mission.etat === 'off') monde?.ambiance(ambKey); updateChips(); }));
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', async () => { parcours.mode = b.dataset.mode; store.mode = parcours.mode; saveStore(); saveParcours(); suivants = await Api.suivant(); monde.objetPortail(suivants[0]?.slug || 'hall'); updateChips(); toast(MODES[parcours.mode] + ' activé.'); }));
document.querySelectorAll('[data-dens]').forEach(b => b.addEventListener('click', async () => { if (parcours.densite === b.dataset.dens) return; parcours.densite = b.dataset.dens; store.densite = parcours.densite; saveStore(); saveParcours(); await buildPoints(); updateProgress(); updateChips(); toast(parcours.densite === 'riche' ? 'Beaucoup d’anecdotes : 5 dans cette scène.' : 'Peu d’anecdotes : 3 dans cette scène.'); }));
document.querySelectorAll('[data-snd]').forEach(b => b.addEventListener('click', () => { Sons.setActif(b.dataset.snd === 'on'); store.sons = Sons.actif; saveStore(); updateChips(); }));
document.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
  const q = b.dataset.q; if (q === quality || !QNOM[q]) return;
  quality = q; store.quality = q; updateChips();
  store.repriseTs = { t: Date.now(), x: P.pos.x, y: P.pos.y, z: P.pos.z, f: P.facing, yaw: camYaw }; saveStore();
  toast('Rechargement pour passer en mode ' + QNOM[q] + '…'); setTimeout(() => location.reload(), 700);
}));
$('#optReduce').addEventListener('change', e => { reduceMotion = e.target.checked; store.reduce = reduceMotion; saveStore(); document.body.classList.toggle('calme', reduceMotion); });
$('#optInvert').addEventListener('change', e => { invertY = e.target.checked; store.invert = invertY; saveStore(); });
$('#setMission').addEventListener('click', () => { closeW(true); abandonnerMission(); });
document.body.classList.toggle('calme', reduceMotion);
function ouvrirInventaire(){ rendreInventaire($('#invBody')); openW('#wInv'); }
function majBadgeInv(){ const c = compte(); $('#invBadge').textContent = c.n + '/' + c.total; }

/* ---------- vie du joueur ---------- */
function majVie(){ $('#vie').innerHTML = Array.from({ length: CONFIG.mission.pv }, (_, i) => `<i class="coeur${i < P.pv ? '' : ' vide'}"></i>`).join(''); $('#vie').setAttribute('aria-label', `Vie : ${P.pv} sur ${CONFIG.mission.pv}`); }
let degatsFlash = 0;
function blesser(deg, dir){
  if (P.invul > 0 || state !== 'play') return;
  P.pv = Math.max(0, P.pv - deg); P.invul = 0.9; P.sansCoup = 0; degatsFlash = 1; sonsTS.touche();
  P.vel.x += dir.x * 7; P.vel.z += dir.z * 7; P.vy = Math.max(P.vy, 3.5); P.onGround = false;
  majVie(); announce(`Touché ! Vie : ${P.pv} sur ${CONFIG.mission.pv}.`);
  if (P.pv <= 0) { toast('K.O. ! L’équipe médicale du QG te remet sur pied.', 5000); P.pv = CONFIG.mission.pv; majVie(); aspirer('qg', true); }
}
function majCombo(nom, n){
  const el = $('#combo');
  if (!nom && n < 2) { el.classList.remove('on'); return; }
  el.innerHTML = (nom ? `<b>${esc(nom)}</b>` : '') + (n >= 2 ? `<span>x${n}</span>` : '');
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  if (nom) announce('Combo : ' + nom);
}

/* ---------- gadgets ---------- */
let gadgetSel = 0, xray = false, grappin = null;
const recharge = {};
const aGadget = id => parcours.ts.gadgets.includes(id);
function majGadgets(){
  const bar = $('#gadgets'), dispo = GADGETS.filter(g => aGadget(g.id));
  bar.hidden = !dispo.length;
  if (!dispo.length) return;
  if (!aGadget(GADGETS[gadgetSel].id)) gadgetSel = GADGETS.findIndex(g => aGadget(g.id));
  bar.innerHTML = GADGETS.map((g, i) => aGadget(g.id) ? `<button type="button" class="gad${i === gadgetSel ? ' sel' : ''}${g.id === 'lunettes' && xray ? ' actif' : ''}" data-g="${i}" title="${esc(g.nom)} : ${esc(g.desc)}" aria-pressed="${i === gadgetSel}">${ICONES[g.id]}<span>${esc(g.court)}</span></button>` : '').join('') + `<p class="gad-aide">${K(TOUCHE.gadget)} utiliser · ${K(TOUCHE.suivant)} changer</p>`;
  bar.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.g; if (i === gadgetSel) utiliserGadget(); else { gadgetSel = i; majGadgets(); } renderer.domElement.focus(); }));
}
function gadgetSuivant(){ const dispo = GADGETS.map((g, i) => aGadget(g.id) ? i : -1).filter(i => i >= 0); if (!dispo.length) return; gadgetSel = dispo[(dispo.indexOf(gadgetSel) + 1) % dispo.length]; majGadgets(); sonsTS.clic(); toast(GADGETS[gadgetSel].nom, 1500); }
const xrayMarques = [];
function basculerXray(v){
  xray = v ?? !xray; sonsTS.lunettes(xray); document.body.classList.toggle('xray', xray);
  for (const m of xrayMarques) m.visible = xray && (!m.userData.piece || !possede('piece-etoile'));
  for (const p of points) if (p.marker) { p.marker.material.depthTest = !xray; p.marker.renderOrder = xray ? 5 : 0; }
  majGadgets(); announce(xray ? 'Lunettes à rayons X : les passages secrets et les objets cachés brillent en rose.' : 'Lunettes rangées.');
}
const grappinCable = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 6).translate(0, 0.5, 0).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#2a1638' }));
grappinCable.visible = false; scene.add(grappinCable);
const laserRayon = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 8).translate(0, 0.5, 0).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ff4fb4', transparent: true, opacity: 0.9 }));
laserRayon.visible = false; scene.add(laserRayon); let laserT = 0;
function utiliserGadget(){
  if (state !== 'play' || dansVoiture) return;
  const g = GADGETS[gadgetSel]; if (!g || !aGadget(g.id)) { toast('Pas encore de gadget : ils sont au labo du QG secret.', 3500); return; }
  if ((recharge[g.id] || 0) > 0) return;
  recharge[g.id] = g.recharge;
  const devant = new V3(Math.sin(P.facing), 0, Math.cos(P.facing));
  if (g.id === 'lunettes') basculerXray();
  else if (g.id === 'grappin') {
    const cam = new V3(-Math.sin(camYaw), 0, -Math.cos(camYaw));
    let best = null, bs = 1e9;
    for (const a of monde.ancres) { const v = a.clone().sub(P.pos), d = v.length(); if (d > 28 || d < 1.5 || a.y < P.pos.y + 0.5) continue; const dir = v.setY(0).normalize(), s = d - (dir.dot(cam) + dir.dot(devant)) * 6; if (s < bs) { bs = s; best = a; } }
    if (!best) { toast('Aucun anneau rose d’accroche à portée (28 m) au-dessus de toi.', 3000); recharge[g.id] = 0.3; return; }
    grappin = { de: P.pos.clone(), a: best.clone().add(new V3(0, 0.05, 0)), t: 0, d: Math.max(0.5, P.pos.distanceTo(best) / 20) }; sonsTS.grappin();
    P.facing = Math.atan2(best.x - P.pos.x, best.z - P.pos.z);
  } else if (g.id === 'bottes') { if (P.onGround) { P.vy = 12.5; P.onGround = false; P.doubleSaut = false; sonsTS.jet(); jetFx(); } else { recharge[g.id] = 0.1; } }
  else if (g.id === 'laser') {
    const cible = cibleProche(18); const o = P.pos.clone().add(new V3(0, 1.1, 0)), dir = cible ? cible.clone().add(new V3(0, 1.1, 0)).sub(o).normalize() : devant.clone();
    if (cible) P.facing = Math.atan2(dir.x, dir.z);
    const fin = combat.laser(o, dir, 20); laserRayon.position.copy(o); laserRayon.lookAt(fin); laserRayon.scale.set(1, 1, o.distanceTo(fin)); laserRayon.visible = true; laserT = 0.14; sonsTS.laser();
  } else if (g.id === 'parfum') {
    const n = combat.etourdir(P.pos, 4.8); sonsTS.parfum();
    for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.nuage, transparent: true, depthWrite: false })); s.position.copy(P.pos).add(new V3((Math.random() - 0.5) * 6, 0.6 + Math.random() * 1.5, (Math.random() - 0.5) * 6)); s.scale.setScalar(2 + Math.random() * 2); scene.add(s); nuages.push({ s, t: 0 }); }
    if (!n) toast('Pschhh… ça sent bon, mais personne à endormir ici.', 2200);
  }
}
const nuages = [], jets = [];
function jetFx(){ for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.nuage, color: '#ffd0a0', transparent: true, depthWrite: false })); s.position.copy(P.pos).add(new V3((Math.random() - 0.5) * 0.6, 0.1, (Math.random() - 0.5) * 0.6)); s.scale.setScalar(0.8); scene.add(s); jets.push({ s, t: 0 }); } }
const VOL = { poussee: 40, vMonte: 7, plafond: 58 };
let volFx = 0, volSon = 0, flammesSac = [], sacFusee = lireSkin().sac === 'fusee';
const peutVoler = () => sacFusee || aGadget('bottes');
// les deux flammes du sac Fusée (ou des bottes) : on les retrouve dans le modèle du perso
function trouverFlammes(){ flammesSac = []; sacFusee = lireSkin().sac === 'fusee'; player.g.traverse(o => { if (o.isMesh && o.geometry?.type === 'ConeGeometry' && Math.abs((o.geometry.parameters?.radius ?? 0) - 0.075) < 1e-3) flammesSac.push(o); }); }
function majFlammes(vol, t){ for (const f of flammesSac) { const k = vol ? 2.2 + Math.sin(t * 40 + f.id) * 0.4 : 1; f.scale.set(vol ? 1.4 : 1, k, vol ? 1.4 : 1); } }
const matFlamme = new THREE.SpriteMaterial({ color: '#ffb35a', transparent: true, depthWrite: false });
function jetFlamme(){
  const f = P.facing, c = Math.cos(f), sn = Math.sin(f), pts = sacFusee ? [[-0.13, 0.62, -0.47], [0.13, 0.62, -0.47]] : [[-0.17, 0.02, 0], [0.17, 0.02, 0]];
  for (const [lx, ly, lz] of pts) { const s = new THREE.Sprite(matFlamme.clone()); s.material.map = T.nuage; s.position.set(P.pos.x + lx * c + lz * sn, P.pos.y + ly, P.pos.z - lx * sn + lz * c).add(new V3((Math.random() - 0.5) * 0.08, 0, (Math.random() - 0.5) * 0.08)); s.scale.setScalar(0.45 + Math.random() * 0.2); scene.add(s); jets.push({ s, t: 0 }); }
}
function majEffets(dt){
  for (const [l, vie] of [[nuages, 1.6], [jets, 0.5]]) for (let i = l.length - 1; i >= 0; i--) { const f = l[i]; f.t += dt; f.s.material.opacity = Math.max(0, 1 - f.t / vie); f.s.position.y += dt * (l === jets ? -0.6 : 0.4); if (f.t > vie) { scene.remove(f.s); f.s.material.dispose(); l.splice(i, 1); } }
  if (laserT > 0) { laserT -= dt; if (laserT <= 0) laserRayon.visible = false; }
  for (const k in recharge) recharge[k] = Math.max(0, recharge[k] - dt);
}
function cibleProche(max){ let best = null, bd = max; for (const e of combat.ennemis) { if (e.etat === 'ko') continue; const d = e.pos.distanceTo(P.pos); if (d < bd) { bd = d; best = e.pos; } } for (const c of combat.cibles) { if (!c.actif()) continue; const d = c.at.distanceTo(P.pos); if (d < bd) { bd = d; best = c.at.clone().sub(new V3(0, 1.1, 0)); } } return best; }
function prendreGadget(i){
  const g = GADGETS[i]; if (aGadget(g.id)) return;
  parcours.ts.gadgets.push(g.id); saveParcours(); presentoirs[i].modele.visible = false; sonsTS.gadget();
  gadgetSel = i; majGadgets();
  toast(`${g.nom} : ${g.desc} ${toucheTxt.gadget[controle === 'manette' ? 'm' : 'k']} pour l’utiliser.`, 6500); announce(`Gadget pris : ${g.nom}.`);
}

/* ---------- passages secrets, tube d'aspiration, ascenseurs ---------- */
let tube = null;
function aspirer(dest, ko = false){
  if (dansVoiture) sortirVoiture();
  state = 'tube'; keys.clear(); tube = { t: 0, dest, fait: false };
  document.body.classList.add('tube'); sonsTS.tube();
  if (!ko) announce(dest === 'qg' ? 'Aspiration ! Tu glisses dans un tube vers le QG secret.' : 'L’ascenseur remonte vers la surface.');
}
function updateTube(dt){
  tube.t += dt;
  if (!tube.fait && tube.t > 0.9) {
    tube.fait = true; const d = tube.dest;
    if (d === 'qg') { const a = monde.D.arrivee; P.pos.set(a.x, a.y + 0.2, a.z); P.facing = Math.PI / 2; camYaw = a.yaw; if (!parcours.ts.qg) { parcours.ts.qg = true; saveParcours(); setTimeout(() => toast('Bienvenue au QG secret de l’agence ! Parle à l’agente Vega, au centre de commandement. Le labo des gadgets est à l’est.', 7500), 900); } }
    else { const s = d.sortie; P.pos.set(s.x, s.y, s.z); P.facing = s.yaw; camYaw = s.yaw + Math.PI; }
    P.vy = 0; P.vel.set(0, 0, 0); camPitch = 0.3;
  }
  if (tube.t > 1.6) { document.body.classList.remove('tube'); state = 'play'; tube = null; }
}
function utiliserPassage(pa){
  if (!parcours.ts.passages.includes(pa.id)) { parcours.ts.passages.push(pa.id); saveParcours(); }
  if (pa.id === 'photo') sonsTS.flash(); else if (pa.id === 'jacuzzi') sonsTS.plouf();
  aspirer('qg');
}
const SORTIES = () => [
  { id: 'casier', nom: 'Campus : hall du lycée (casier n° 7)' }, { id: 'photo', nom: 'Galeries du Soleil : cabine photo' }, { id: 'canape', nom: 'Villa de verre : salon' }, { id: 'jacuzzi', nom: 'Villa rose : jardin au jacuzzi' }
].map(s => ({ ...s, passage: monde.passages.find(p => p.id === s.id) }));
function ouvrirAscenseurQG(){
  $('#ascBody').innerHTML = `<p>L’ascenseur remonte jusqu’à l’une des entrées secrètes. Choisis ta sortie :</p><div class="dest">${SORTIES().map(s => `<button class="brb" data-sortie="${s.id}"><span class="sw" style="background:#ff4fb4"></span>${esc(s.nom)}</button>`).join('')}</div>`;
  $('#ascBody').querySelectorAll('[data-sortie]').forEach(b => b.addEventListener('click', () => { const s = SORTIES().find(x => x.id === b.dataset.sortie); closeW(true); sonsTS.ascenseur(); aspirer(s.passage); }));
  openW('#wAsc');
}
let ascTour = null;
function prendreAscenseurTour(monter){
  ascTour = { t: 0, monter, d: 3.2 }; state = 'asc'; sonsTS.ascenseur(); keys.clear();
  const A = monde.D.ascTour; P.pos.set(A.bas.x, monter ? A.bas.y : A.haut.y, A.bas.z); P.vel.set(0, 0, 0); P.vy = 0;
  announce(monter ? 'L’ascenseur vitré monte au sommet de la tour.' : 'L’ascenseur redescend au pied de la tour.');
}
function updateAscTour(dt){
  const A = monde.D.ascTour; ascTour.t += dt; const k = Math.min(1, ascTour.t / ascTour.d), e = k * k * (3 - 2 * k);
  const y = ascTour.monter ? A.bas.y + (A.haut.y - A.bas.y) * e : A.haut.y + (A.bas.y - A.haut.y) * e;
  A.g.position.y = y; P.pos.set(A.bas.x, y + 0.15, A.bas.z);
  if (k >= 1) { state = 'play'; ascTour = null; if (P.pos.y > 40) { P.pos.z -= 2.2; P.facing = Math.PI; } else { P.pos.z += 1.8; P.facing = 0; } A.g.position.y = A.bas.y; }
}

/* ---------- la mission : la Docteure Paillettes et sa « Fabuliseuse » ---------- */
const mission = { etat: 'off' };
let objectifTxt = '', objectifT = 0;
function majObjectif(){
  const el = $('#objectif');
  if (mission.etat === 'off') { el.hidden = true; objectifTxt = ''; clearTimeout(objectifT); return; }
  el.hidden = false;
  const txt = { sbires: `Neutralise les sbires en ville : ${8 - combat.restants('sol')} / 8`, tour: 'Le pont est ouvert : rejoins la tour sur l’île et prends l’ascenseur vitré', sommet: `Détruis les cristaux de la machine : ${3 - monde.D.tour.cristaux.filter(c => c.pv > 0).length} / 3`, fini: 'Mission accomplie !' }[mission.etat];
  if (txt === objectifTxt) return;
  // nouveau texte (sbire K.O., cristal brisé, nouvelle étape) : l'objectif réapparaît quelques secondes, puis s'efface
  objectifTxt = txt; el.innerHTML = `<b>Mission</b> ${esc(txt)}`; el.classList.remove('cache');
  clearTimeout(objectifT); objectifT = setTimeout(() => el.classList.add('cache'), mission.etat === 'fini' ? 6000 : 4000);
}
function ouvrirMission(){
  if (mission.etat !== 'off') { $('#miBody').innerHTML = `<p>Mission en cours. ${esc($('#objectif').textContent.replace('Mission', '').trim())}</p><div class="fin-actions"><button class="brb big" id="miStop">Abandonner la mission</button><button class="brb big" data-close>Continuer</button></div>`; $('#miStop').addEventListener('click', () => { closeW(true); abandonnerMission(); }); openW('#wMission'); return; }
  $('#miBody').innerHTML = `<p><strong>Alerte !</strong> La Docteure Paillettes, une savante qui trouve le monde « affreusement mal habillé », a construit au sommet de sa tour une machine qui doit « fabuliser » toute la ville : un relooking forcé, en paillettes et en strass.</p>
    <p>Ses sbires en combinaison violette patrouillent déjà en ville. Neutralise-les : la barrière du pont s’ouvrira. Ensuite, monte au sommet de la tour et brise les trois cristaux qui alimentent la machine.</p>
    <p class="small">Combats : ${K(TOUCHE.poing)} poing · ${K(TOUCHE.pied)} pied · ${K(TOUCHE.garde)} garde (maintenue). Les gadgets du labo aident beaucoup !</p>
    <div class="fin-actions"><button class="brb big" id="miGo">Accepter la mission</button><button class="brb big" data-close>Plus tard</button></div>`;
  $('#miGo').addEventListener('click', () => { closeW(true); lancerMission(); });
  openW('#wMission');
}
function lancerMission(){
  mission.etat = 'sbires'; combat.vider(); combat.spawn(monde.sbiresSol, 'sol');
  for (const c of monde.D.tour.cristaux) { c.pv = 3; c.g.visible = true; }
  monde.ambiance('mission'); monde.setEcran('mission'); sonsTS.mission(); majObjectif(); updateChips();
  toast('Mission lancée : 8 sbires en ville. Reprends l’ascenseur du QG pour remonter à la surface.', 7000); announce('Mission lancée. Huit sbires patrouillent en ville.');
}
function abandonnerMission(){ mission.etat = 'off'; combat.vider(); fermerPont(); monde.ambiance(ambKey); monde.setEcran('veille'); majObjectif(); updateChips(); toast('Mission abandonnée. La Docteure Paillettes attendra.'); }
function ouvrirPont(){ const b = monde.D.barriere; b.col.off = true; b.ouvre = true; }
function fermerPont(){ const b = monde.D.barriere; b.col.off = false; b.ouvre = false; }
function updateMission(dt, ev){
  const b = monde.D.barriere; for (const m of b.g.children) m.position.y += ((b.ouvre ? -1.6 : 2.2) - m.position.y) * Math.min(1, dt * 3);
  if (mission.etat === 'off') return;
  majObjectif();
  if (mission.etat === 'sbires' && combat.restants('sol') === 0) {
    mission.etat = 'tour'; ouvrirPont(); combat.spawn(monde.sbiresToit.map(([x, z]) => [x, z, monde.D.tour.h + 1]), 'toit'); sonsTS.combo(); majObjectif();
    toast('Tous les sbires de la ville sont K.O. ! La barrière du pont s’ouvre : direction la tour, sur l’île au nord.', 7000); announce('La barrière du pont est ouverte.');
  }
  if (mission.etat === 'tour' && P.pos.y > monde.D.tour.h - 1 && Math.hypot(P.pos.x - monde.D.tour.x, P.pos.z - monde.D.tour.z) < 16) { mission.etat = 'sommet'; majObjectif(); toast('Brise les trois cristaux roses de la machine (coups ou laser) !', 5000); }
  if (mission.etat === 'sommet' && monde.D.tour.cristaux.every(c => c.pv <= 0)) {
    mission.etat = 'fini'; majObjectif(); sonsTS.victoire(); combat.paillettes(monde.D.tour.machine.position.clone(), 40, '#ff9ad5');
    parcours.ts.missions = (parcours.ts.missions || 0) + 1; saveParcours(); ajouterStat('missions');
    toast('Mission accomplie ! La Fabuliseuse s’éteint et la ville garde son style. La Docteure Paillettes s’envole en criant : « Vous n’avez aucun goût ! »', 8000);
    announce('Mission accomplie.');
    setTimeout(() => { mission.etat = 'off'; combat.vider(); fermerPont(); monde.ambiance(ambKey); monde.setEcran('finie'); majObjectif(); updateChips(); }, 6000);
  }
}

/* ---------- objet à collectionner : la pièce d'or étoilée de Mario, tout en haut du dôme bleu ---------- */
let piece = null;
function preparerPiece(){
  const g = new THREE.Group(), m = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.1, 24).rotateX(Math.PI / 2), new THREE.MeshToonMaterial({ color: '#ffc72c', gradientMap: T.degrade, emissive: '#7a5200', emissiveIntensity: 0.5 }));
  g.add(m); g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.14, 24).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#2a1638', side: THREE.BackSide })));
  const et = new THREE.Mesh(new THREE.CircleGeometry(0.22, 5), new THREE.MeshBasicMaterial({ color: '#fff3a0' })); et.position.z = 0.06; et.rotation.z = Math.PI / 2; g.add(et);
  const brille = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.paillette, transparent: true, depthWrite: false })); brille.scale.setScalar(1.6); g.add(brille);
  g.position.copy(monde.D.piece.at); scene.add(g);
  piece = { g, at: monde.D.piece.at, pris: possede('piece-etoile') }; g.visible = !piece.pris;
}
function ramasserPiece(){
  if (piece.pris) return; piece.pris = true; piece.g.visible = false; sonsTS.piece(); Sons.joue('prise');
  ajouterObjet('piece-etoile'); Api.objet('piece-etoile'); const c = compte();
  toast(`Objet à collectionner trouvé : une pièce d’or étoilée, venue de l’univers Mario ! (${c.n} / ${c.total}) · Touche I pour l’inventaire`, 6500);
  announce(`Objet à collectionner trouvé : pièce d’or étoilée, venue de Mario. ${c.n} sur ${c.total}.`);
  for (const m of xrayMarques) if (m.userData.piece) m.visible = false;
}

/* ---------- personnages à qui parler (tous inventés) ---------- */
const T_ = k => toucheTxt[k][controle === 'manette' ? 'm' : 'k'];
// assis face à une table de café : position de la chaise n (0 ou 1) et orientation vers la table
const chaise = (x, y, z, n) => { const a = n * Math.PI + 0.3, cx = x + Math.cos(a) * 0.95, cz = z + Math.sin(a) * 0.95; return { pos: [cx, y, cz], yaw: Math.atan2(x - cx, z - cz), pose: 'assis' }; };
const LOOKS = [
  { peau: '#f1c7a8', cheveux: '#2a1638', coupe: 'queue', haut: '#ff9ad5', bas: '#2a4fd6', jupe: true }, { peau: '#8a5a3a', cheveux: '#2a1638', coupe: 'court', haut: '#7fdcff', bas: '#ffffff' },
  { peau: '#e8b48f', cheveux: '#ffd24a', coupe: 'carre', haut: '#ffe05a', bas: '#7a54ff', jupe: true }, { peau: '#c98d6a', cheveux: '#6b3f1c', coupe: 'long', haut: '#c69bff', bas: '#2a1638', jupe: true },
  { peau: '#f1c7a8', cheveux: '#ff6ec7', coupe: 'pique', haut: '#8ff0c8', bas: '#2a4fd6' }, { peau: '#8a5a3a', cheveux: '#2a1638', coupe: 'chignon', haut: '#ff9a4a', bas: '#ffffff', jupe: true },
  { peau: '#e8b48f', cheveux: '#6b3f1c', coupe: 'afro', haut: '#ffffff', bas: '#ff4fb4' }, { peau: '#f6d2b8', cheveux: '#3fd8c0', coupe: 'carre', haut: '#ff4fb4', bas: '#2a1638', jupe: true }
];
const PHRASES = ['Trop beau, ce soleil !', 'Tu as vu les soldes chez Paillettes ?', 'Il paraît que la cabine photo des Galeries ne rend jamais les photos.', 'Le café Azur fait les meilleurs smoothies de la ville.',
  'Ce soir, je vais voir « Mission fabuleuse » au Ciné Palace.', 'Les sbires violets, tu les as vus ? Non ? Tant mieux.', 'On dit que le dôme bleu du lycée cache un trésor tout en haut.', 'Le jacuzzi en cœur de la villa rose fait des bulles bizarres…',
  'Le juke-box de Disco Star joue toujours la même chanson.', 'Tu as vu la villa de verre ? On dirait un aquarium géant.', 'Le casier n° 7 du lycée est toujours fermé. Bizarre, non ?', 'J’adore cette ville, il fait beau tous les jours.'];
const PERSOS = () => [
  { id: 'jade', nom: 'Jade', role: 'étudiante à Mali-U', pos: [-5.3, 0.06, 2], yaw: -Math.PI / 2, voix: 1.25, lignes: ['…'], look: { peau: '#f6d2b8', cheveux: '#3fd8c0', coupe: 'queue', haut: '#ffd24a', bas: '#7a54ff', jupe: true, yeux: '#7a54ff' } },
  { id: 'malik', nom: 'Malik', role: 'surfeur', pos: [-64, 0.03, -42], yaw: 0, voix: 0.8, lignes: ['…'], look: { peau: '#8a5a3a', cheveux: '#2a1638', coupe: 'afro', haut: '#3fe0b0', bas: '#ff9a4a', yeux: '#5a3a20' } },
  { id: 'ortega', nom: 'Mme Ortega', role: 'boutique Paillettes', pos: [-53.5, 0.13, 38], yaw: Math.PI / 2, voix: 1.05, lignes: ['…'], look: { peau: '#e8b48f', cheveux: '#9a6cff', coupe: 'chignon', haut: '#ff4fb4', bas: '#2a1638', jupe: true, lunettes: true } },
  { id: 'noah', nom: 'Noah', role: 'marchand de journaux', pos: [1.4, 0.05, 35.6], yaw: -2.4, voix: 1.1, look: { peau: '#f1c7a8', cheveux: '#ffd24a', coupe: 'pique', haut: '#7fdcff', bas: '#4a3a7a', yeux: '#3aa04a' },
    lignes: ['Journaux, magazines, potins ! Demande, je sais tout.', 'Tu cherches les anecdotes ? Suis les étoiles jaunes : on les voit de loin, avec leur colonne de lumière.', 'Et les balises roses… paraît qu’elles mènent sous la ville. Moi, je dis rien.'] },
  { id: 'lina', nom: 'Lina', role: 'camion de glaces', pos: [-12.5, 0.03, -30.6], yaw: Math.PI, voix: 1.3, look: { peau: '#f3c9b0', cheveux: '#ff6ec7', coupe: 'carre', haut: '#8ff0c8', bas: '#ffffff', jupe: true, yeux: '#ff4fb4' },
    lignes: ['Une glace ? Fraise-paillettes, c’est la spécialité de la maison ! Demande au guichet du camion.', 'De ma camionnette, je vois un truc doré qui brille tout en haut du dôme bleu du lycée. Comme une pièce géante.', 'Pour monter là-haut, il faudrait des gadgets d’espion… ou des ailes.'] },
  { id: 'coco', nom: 'Coco', role: 'glacier des Galeries', pos: [-29, 0.13, 85.3], yaw: Math.PI, voix: 1.15, look: { peau: '#c98d6a', cheveux: '#ffffff', coupe: 'court', haut: '#ffffff', bas: '#ff9ad5' },
    lignes: ['Bienvenue chez Glaces Coco ! Huit parfums, dont un aux paillettes comestibles.', 'Commande au comptoir, juste devant moi.'] },
  { id: 'theo', nom: 'Théo', role: 'vendeur de Game Zone', pos: [-51.5, 0.13, 78.9], yaw: Math.PI, voix: 0.95, look: { peau: '#f1c7a8', cheveux: '#6b3f1c', coupe: 'pique', haut: '#6f5bff', bas: '#2a1638', lunettes: true },
    lignes: ['Salut ! Les bornes d’arcade marchent sans pièce aujourd’hui.', 'Les vieilles consoles portables, c’est ma passion. Regarde le présentoir au milieu.'] },
  { id: 'lou', nom: 'Mme Lou', role: 'agence Évasion', pos: [-72.6, 0.13, 47.5], yaw: Math.PI / 2, voix: 1.05, look: { peau: '#8a5a3a', cheveux: '#2a1638', coupe: 'chignon', haut: '#ffd24a', bas: '#2a4fd6', jupe: true },
    lignes: ['Envie de partir ? Singapour est à la mode cette année, regarde l’affiche.', 'Ma voisine, à la boutique photo, perd tous ses clients dans sa cabine. Moi, je n’y mets pas les pieds.'] },
  { id: 'sacha', nom: 'Sacha', role: 'Photo Minute', pos: [-66.5, 0.13, 63.1], yaw: Math.PI, voix: 1.2, look: { peau: '#f6d2b8', cheveux: '#c69bff', coupe: 'long', haut: '#7fdcff', bas: '#ffffff', jupe: true },
    lignes: ['Photo Minute, bonjour ! La cabine photo est au fond…', '… mais je te préviens : elle avale les clients. Ils ressortent plus tard, ailleurs, avec un grand sourire.'] },
  { id: 'rio', nom: 'Rio', role: 'disquaire', pos: [-67, 0.13, 70.8], yaw: -Math.PI / 2, voix: 0.85, look: { peau: '#c98d6a', cheveux: '#2a1638', coupe: 'afro', haut: '#ff4fb4', bas: '#2a1638', lunettes: true },
    lignes: ['Disco Star, le paradis du vinyle !', `Le juke-box au fond marche encore : approche-toi et appuie sur ${controle === 'manette' ? '✕' : 'E'}.`] },
  { id: 'ines', nom: 'Inès', role: 'café Azur', pos: [32.9, 0.13, 35], yaw: -Math.PI / 2, voix: 1.2, look: { peau: '#e8b48f', cheveux: '#ff9a4a', coupe: 'queue', haut: '#7fdcff', bas: '#ffffff', jupe: true },
    lignes: ['Bienvenue au café Azur ! Le smoothie fraise est à tomber.', 'Les clients de la villa de verre viennent ici tous les matins. Paraît que leur canapé est… spécial.'] },
  { id: 'max', nom: 'Max', role: 'Ciné Palace', pos: [26, 0.13, 60.7], yaw: 0, voix: 0.9, look: { peau: '#f1c7a8', cheveux: '#2a1638', coupe: 'court', haut: '#ff2f5a', bas: '#2a1638' },
    lignes: ['Pop-corn, boissons, bonbons ! Ce soir, on repasse un vieux film d’espionnes.', 'Les affiches sont au fond du hall. Il y a une histoire de machine à « fabuliser »…'] },
  { id: 'vega', nom: 'Agente Vega', role: 'cheffe des opérations', pos: [5, QG_Y, -7.6], yaw: Math.PI, voix: 0.95, look: { peau: '#c98d6a', cheveux: '#2a1638', coupe: 'long', haut: '#2a4fd6', bas: '#1a2a5a', yeux: '#ff4fb4' }, action: 'mission',
    lignes: ['Bienvenue au QG, recrue. Tu viens d’arriver par l’un de nos tubes… comme tout le monde.', 'Ici, on protège le monde avec du style. Le labo des gadgets est à l’est. La salle des pièces à conviction, derrière la porte « haute sécurité », est à l’ouest.', 'Une alerte vient de tomber : la Docteure Paillettes prépare sa « Fabuliseuse » dans sa tour, sur l’île. Je t’explique la mission.'] },
  { id: 'zephyr', nom: 'Dr Zéphyr', role: 'inventeur du labo', pos: [35, QG_Y, -6], yaw: Math.PI, voix: 0.7, lignes: ['…'], look: { peau: '#f1c7a8', cheveux: '#ffffff', coupe: 'pique', haut: '#ffffff', bas: '#3fe0b0', lunettes: true } },
  // figurants : assis, allongés, qui discutent
  { id: 'eleve1', nom: 'Zoé', role: 'étudiante', pos: [-39, 0.05, -12], yaw: Math.PI, discute: 1, look: LOOKS[0], lignes: [PHRASES[10]] },
  { id: 'eleve2', nom: 'Léo', role: 'étudiant', pos: [-39, 0.05, -13.6], yaw: 0, discute: 2, look: LOOKS[1], lignes: [PHRASES[6]] },
  { id: 'eleve3', nom: 'Inaya', role: 'étudiante', pos: [-36, 0, -2], yaw: Math.PI / 2, pose: 'assis', look: LOOKS[2], lignes: ['Je révise pour le contrôle de chimie. Les paillettes, c’est du mica et de la couleur, tu savais ?'] },
  { id: 'plage1', nom: 'Sami', role: 'en vacances', pos: [-56, 0.06, -45], yaw: 0.2, pose: 'allonge', look: LOOKS[6], lignes: ['Chut… je bronze.'] },
  { id: 'plage2', nom: 'Maya', role: 'en vacances', pos: [14, 0.06, -46], yaw: -0.2, pose: 'allonge', look: LOOKS[3], lignes: ['Les mouettes ont volé mon sandwich. Encore.'] },
  { id: 'cafe1', nom: 'Hugo', role: 'client du café', ...chaise(14, 0.05, 33, 0), look: LOOKS[4], lignes: [PHRASES[3]] },
  { id: 'cafe2', nom: 'Nina', role: 'cliente du café', ...chaise(14, 0.05, 42, 1), look: LOOKS[5], lignes: [PHRASES[4]] },
  { id: 'cafe3', nom: 'Tom', role: 'client du café', ...chaise(23.5, 0.13, 39, 1), look: LOOKS[1], lignes: [PHRASES[9]] },
  { id: 'mall1', nom: 'Lila', role: 'en pause', ...chaise(-55, 0.1, 63, 0), look: LOOKS[7], lignes: [PHRASES[1]] },
  { id: 'mall2', nom: 'Yanis', role: 'en pause', ...chaise(-51, 0.1, 65, 1), look: LOOKS[6], lignes: [PHRASES[2]] },
  { id: 'cine1', nom: 'Rose', role: 'spectatrice', pos: [22, 0.13, 80], yaw: Math.PI / 2, pose: 'assis', look: LOOKS[3], lignes: ['J’attends la séance de 19 h. Le grand relooking, il paraît que c’est drôle.'] },
  // passants qui se promènent
  ...[[0, 0], [0, 4], [2, 1], [2, 5], [3, 2], [3, 3], [3, 7], [4, 0], [5, 6], [1, 4]].map(([ch, k], i) => ({
    id: 'passant' + i, nom: ['Zack', 'Eva', 'Malo', 'Jules', 'Ana', 'Lou', 'Kenza', 'Paul', 'Mia', 'Enzo'][i], role: 'passant', voix: 0.9 + (i % 4) * 0.12,
    pos: [0, 0.1, 0], chemin: monde.trottoirs[ch], vitesse: 1.1 + (i % 3) * 0.2, look: { ...LOOKS[k], lunettes: i % 3 === 0 }, lignes: [PHRASES[(i * 5) % PHRASES.length]] }))
];
let dialogue = null;
const SV = parcours.ts.services;
function lignesDe(p){
  if (p.id === 'ortega') {
    if (SV.chien === 'suit') return { lignes: ['Biscuit ! Mon petit Biscuit ! Tu l’as retrouvé !', 'Merci mille fois. Tiens, un secret : les gadgets des espionnes ressemblent à du maquillage. Un poudrier, un rouge à lèvres… personne ne se méfie.'], apres: () => finService('chien', 'Biscuit est rentré à la boutique Paillettes.') };
    if (SV.chien === 'fini') return { lignes: ['Biscuit ne quitte plus la boutique, grâce à toi.', 'Essaie la cabine d’essayage au fond : un nouveau look, ça fait toujours du bien !'] };
    return { lignes: ['Bienvenue chez Paillettes !', 'Oh là là… mon chien Biscuit s’est encore sauvé. Il adore la plage, il doit courir après les mouettes près du filet de volley.', 'Si tu le trouves, ramène-le-moi, s’il te plaît !'], apres: () => debutService('chien', 'Petit service : retrouve Biscuit, le chien de Mme Ortega, sur la plage près du filet de volley.') };
  }
  if (p.id === 'jade') {
    if (SV.glace === 'cherche' && aGlace > 0) return { lignes: ['Une glace fraise-paillettes ! Pour moi ? Tu es un amour.', 'Bon, je te dois bien un secret : le casier n° 7 du hall du lycée… il souffle de l’air froid. Ouvre-le, tu verras.'], apres: () => { aGlace = 0; finService('glace', 'Jade se régale.'); } };
    if (SV.glace === 'fini') return { lignes: ['Encore merci pour la glace !', 'Tu as essayé le plongeoir de la piscine ? Saute au bout : ça propulse très haut.'] };
    return { lignes: ['Salut, toi ! Première visite sur le campus ?', 'Je rêve d’une glace fraise-paillettes, mais je ne peux pas quitter la piscine : j’attends mes amies.', 'Le camion de Lina est sur la promenade, juste derrière le portique. Tu m’en rapportes une ?'], apres: () => debutService('glace', 'Petit service : rapporte une glace fraise-paillettes à Jade, au bord de la piscine du campus.') };
  }
  if (p.id === 'malik') {
    if (SV.lunettes === 'porte') return { lignes: ['Mes lunettes ! Tu es monté tout là-haut ? Respect.', 'Pour te remercier : la tour violette sur l’île appartient à une savante, la Docteure Paillettes. Le pont est fermé… sauf pour les agents secrets.'], apres: () => finService('lunettes', 'Malik a retrouvé ses lunettes.') };
    if (SV.lunettes === 'fini') return { lignes: ['La mer est parfaite aujourd’hui.', 'Si tu cherches la villa de verre, c’est la maison lilas avec l’énorme verrière, à l’est de la plage.'] };
    return { lignes: ['Tu vois la tour violette, là-bas sur l’île ? Elle s’allume en rose depuis une semaine.', 'Et moi, j’ai oublié mes lunettes de soleil en haut de la tour des sauveteurs. L’escalier est à l’arrière.', 'Tu me les rapportes ?'], apres: () => debutService('lunettes', 'Petit service : récupère les lunettes de Malik en haut de la tour des sauveteurs, sur la plage.') };
  }
  if (p.id === 'zephyr') return { lignes: ['Ah, du sang neuf ! Prends les gadgets sur les présentoirs : ils sont faits pour toi.', `Lunettes à rayons X, sèche-cheveux grappin, bottes à réaction, rouge à lèvres laser et parfum endormant. ${T_('gadget')} pour utiliser, ${T_('suivant')} pour changer.`, `Les mannequins d’entraînement ne mordent pas : essaie les combos ! Poing, poing, pied (${T_('poing')}, ${T_('poing')}, ${T_('pied')}), c’est mon préféré.`] };
  if (p.id === 'vega' && mission.etat !== 'off') return { lignes: ['La mission est en cours. Les écrans suivent tes progrès. Courage, recrue !'] };
  if (p.id === 'vega' && parcours.ts.missions > 0) return { lignes: ['Bravo pour la tour Paillettes ! La ville te doit son style.', 'La Docteure Paillettes a sûrement un plan de secours. Tu peux relancer la mission depuis le terminal quand tu veux.'] };
  return { lignes: p.lignes };
}
function parler(p){
  const l = lignesDe(p);
  dialogue = { p, lignes: l.lignes, apres: l.apres || null, i: 0 }; p.parle = true; p.h.etat.parle = 1;
  afficherLigne(); openW('#wDial');
}
function afficherLigne(){
  const d = dialogue, fin = d.i >= d.lignes.length - 1;
  $('#diNom').textContent = d.p.nom; $('#diRole').textContent = d.p.role;
  $('#diTxt').textContent = d.lignes[d.i]; $('#diSuite').textContent = fin ? (d.p.action === 'mission' && mission.etat === 'off' ? 'Voir la mission' : 'Au revoir') : 'Suite';
  sonsTS.voix(d.p.voix || 1, Math.min(10, 3 + Math.floor(d.lignes[d.i].length / 18))); d.p.h.etat.parle = 1.2;
  announce(`${d.p.nom} : ${d.lignes[d.i]}`);
}
$('#diSuite').addEventListener('click', () => { if (!dialogue) return; if (dialogue.i < dialogue.lignes.length - 1) { dialogue.i++; afficherLigne(); } else { const act = dialogue.p.action, apres = dialogue.apres; closeW(); if (apres) apres(); if (act === 'mission' && mission.etat === 'off') ouvrirMission(); } });
function finDialogue(){ if (dialogue) { dialogue.p.parle = false; dialogue = null; } }

/* ---------- petits services : le chien de Mme Ortega, la glace de Jade, les lunettes de Malik ---------- */
function debutService(id, msg){ if (SV[id]) return; SV[id] = 'cherche'; saveParcours(); toast(msg, 6500); announce(msg); updateProgress(); }
function finService(id, msg){ SV[id] = 'fini'; saveParcours(); sonsTS.gadget(); ajouterStat('services'); const n = ['chien', 'glace', 'lunettes'].filter(k => SV[k] === 'fini').length; toast(`${msg} Service rendu (${n} / 3) !`, 5000); announce(`Service rendu, ${n} sur 3.`); updateProgress(); combat.paillettes(P.pos.clone().add(new V3(0, 1.5, 0)), 16, '#ffe05a'); }
let chien = null, aGlace = 0, coneGlace = null, lunettesMesh = null;
const CHIEN_PLAGE = new V3(34, 0.03, -41);
function majChien(dt, t){
  if (!chien) return;
  const c = chien, sous = P.pos.y < -20;
  let cible = null, v = 0;
  if (SV.chien === 'suit' && !sous) {
    const d = Math.hypot(P.pos.x - c.pos.x, P.pos.z - c.pos.z);
    if (d > 30 || Math.abs(P.pos.y - c.pos.y) > 4) { c.pos.set(P.pos.x - Math.sin(P.facing) * 1.6, P.pos.y, P.pos.z - Math.cos(P.facing) * 1.6); }
    else if (d > 1.8) cible = P.pos;
  } else if (SV.chien === 'fini') { cible = new V3(-55 + Math.sin(t * 0.3) * 1.5, 0.13, 40.5); }
  else { cible = new V3(CHIEN_PLAGE.x + Math.sin(t * 0.4) * 5, 0.03, CHIEN_PLAGE.z + Math.sin(t * 0.7) * 2.5); }
  if (cible) { const dx = cible.x - c.pos.x, dz = cible.z - c.pos.z, d = Math.hypot(dx, dz); if (d > 0.3) { v = SV.chien === 'suit' ? Math.min(7, d * 2) : 2.2; const s = Math.min(d, v * dt); c.pos.x += dx / d * s; c.pos.z += dz / d * s; let a = Math.atan2(dx, dz) - c.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); c.yaw += a * Math.min(1, dt * 8); } }
  monde.pousser(c.pos, 0.3, 0.7); c.pos.y = monde.hauteurSol(c.pos.x, c.pos.z, c.pos.y + 0.3);
  c.m.g.position.copy(c.pos); c.m.g.rotation.y = c.yaw; c.m.g.visible = !sous || false; c.m.anim(dt, t, v);
  if (Math.random() < dt * 0.05 && Math.hypot(P.pos.x - c.pos.x, P.pos.z - c.pos.z) < 12) sonsTS.aboie();
}
function majGlace(dt){ if (aGlace > 0 && SV.glace !== 'cherche') aGlace = Math.max(0, aGlace - dt); if (coneGlace) coneGlace.visible = aGlace > 0 && !dansVoiture; }
function faireAction(a){
  if (a.id === 'essayage') { sonsTS.porte(); ouvrirSkins(); toast('Cabine d’essayage : choisis ton nouveau look !', 3500); }
  else if (a.id === 'glace') { aGlace = 45; sonsTS.piece(); ajouterStat('glaces'); toast(SV.glace === 'cherche' ? 'Une glace fraise-paillettes ! Vite, avant qu’elle fonde : Jade attend au bord de la piscine du campus.' : 'Une glace fraise-paillettes ! Miam.', 5000); }
  else if (a.id === 'jukebox') { const on = sonsTS.musique(); toast(on ? '♪ Le juke-box joue « Soleil pop » (mélodie inventée par l’équipe). E pour l’arrêter.' : 'Le juke-box s’arrête.', 3500); }
}
/* ---------- la décapotable ---------- */
let dansVoiture = false;
function entrerVoiture(vt = voiture){ voitureActive = vt; dansVoiture = true; vt.v.dedans = true; player.g.visible = false; blob.visible = false; sonsTS.clic(); announce(`Tu conduis ${vt.nom}. E pour descendre.`); toast(controle === 'manette' ? 'Stick gauche : conduire · R2 turbo · ✕ klaxon · ○ descendre' : 'ZQSD : conduire · Maj turbo · Espace klaxon · E descendre', 5000); }
function sortirVoiture(){
  dansVoiture = false; voitureActive.v.dedans = false; sonsTS.moteur(0);
  const v = voitureActive.v; P.pos.set(v.pos.x - Math.cos(v.yaw) * 1.9, v.pos.y, v.pos.z + Math.sin(v.yaw) * 1.9); monde.pousser(P.pos, PR, PH);
  P.facing = v.yaw; P.vel.set(0, 0, 0); player.g.visible = true; blob.visible = true; v.vit = 0;
}

/* ---------- carte vue de dessus ---------- */
let carteT = 0;
function updateCarte(dt){
  carteT -= dt; if (carteT > 0) return; carteT = 0.1;
  const cv = $('#map'), x = cv.getContext('2d'), S = cv.width, sous = P.pos.y < -20, C = sous ? monde.carteQG : monde.carte, vue = sous ? 40 : 90, ech = S / vue;
  x.fillStyle = sous ? '#06204a' : '#3fb6ff'; x.fillRect(0, 0, S, S);
  const sx = (P.pos.x - vue / 2 - C.x0) * C.ech, sz = (P.pos.z - vue / 2 - C.z0) * C.ech;
  x.imageSmoothingEnabled = true; x.drawImage(C.canvas, sx, sz, vue * C.ech, vue * C.ech, 0, 0, S, S);
  const ecran = (wx, wz) => [S / 2 + (wx - P.pos.x) * ech, S / 2 + (wz - P.pos.z) * ech];
  const dot = (wx, wz, col, s = 6, bord = true) => { let [a, b] = ecran(wx, wz); if (bord) { a = clamp(a, 4, S - 4); b = clamp(b, 4, S - 4); } else if (a < -4 || b < -4 || a > S + 4 || b > S + 4) return; x.fillStyle = '#2a1638'; x.beginPath(); x.arc(a, b, s / 2 + 1.5, 0, 7); x.fill(); x.fillStyle = col; x.beginPath(); x.arc(a, b, s / 2, 0, 7); x.fill(); };
  // étoile (anecdote), losange rose (entrée du QG)
  const etoile = (wx, wz, col, bord) => { let [a, b] = ecran(wx, wz); if (bord) { a = clamp(a, 6, S - 6); b = clamp(b, 6, S - 6); } else if (a < -6 || b < -6 || a > S + 6 || b > S + 6) return; x.fillStyle = col; x.strokeStyle = '#2a1638'; x.lineWidth = 2; x.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 2.6 : 6; x.lineTo(a + Math.cos(an) * r, b + Math.sin(an) * r); } x.closePath(); x.fill(); x.stroke(); };
  const losange = (wx, wz, col) => { let [a, b] = ecran(wx, wz); if (a < -6 || b < -6 || a > S + 6 || b > S + 6) return; x.fillStyle = col; x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.beginPath(); x.moveTo(a, b - 6); x.lineTo(a + 5, b); x.lineTo(a, b + 6); x.lineTo(a - 5, b); x.closePath(); x.fill(); x.stroke(); };
  for (const p of points) if (!p.portal && (p.at.y < -20) === sous) { if (p.done) dot(p.at.x, p.at.z, '#3fe0b0', 6, false); else etoile(p.at.x, p.at.z, '#ffe05a', true); }
  if (objet && sous) dot(objet.at.x, objet.at.z, '#7dff4a', 8, true);
  if (!sous) {
    for (const pa of monde.passages) losange(pa.at.x, pa.at.z, '#ff4fb4');
    if (chien && SV.chien && SV.chien !== 'fini' && SV.chien !== 'suit') dot(chien.pos.x, chien.pos.z, '#f4c27a', 6, true);
    if (SV.lunettes === 'cherche') dot(monde.D.lunettes.x, monde.D.lunettes.z, '#2a1638', 6, true);
    for (const vt of voitures) if (!(dansVoiture && vt === voitureActive)) dot(vt.v.pos.x, vt.v.pos.z, vt.couleur || '#ffd21a', 6, false);
    if (mission.etat !== 'off') { for (const e of combat.ennemis) if (e.etat !== 'ko') dot(e.pos.x, e.pos.z, '#9b5cff', 5, mission.etat === 'sbires'); if (mission.etat !== 'sbires') dot(monde.D.tour.x, monde.D.tour.z, '#ff2f5a', 8, true); }
  }
  const cap = dansVoiture ? voitureActive.v.yaw : P.facing;
  x.save(); x.translate(S / 2, S / 2); x.rotate(-cap + Math.PI); x.fillStyle = '#fff'; x.strokeStyle = '#2a1638'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -7); x.lineTo(5, 6); x.lineTo(-5, 6); x.closePath(); x.fill(); x.stroke(); x.restore();
}

/* ---------- guide : une flèche vers l'anecdote la plus proche, puis vers le QG et l'objet-portail ---------- */
let guideT = 0;
function majGuide(){
  guideT -= 1 / 30; if (guideT > 0) return; guideT = 0.15;
  const el = $('#guide'); if (!el || state === 'load') return;
  const sous = P.pos.y < -20; let cible = null, nom = '';
  const proche = l => { let b = null, bd = 1e9; for (const o of l) { const d = Math.hypot(o.at.x - P.pos.x, o.at.z - P.pos.z); if (d < bd) { bd = d; b = o; } } return b; };
  const restantes = points.filter(p => !p.portal && !p.done && (p.at.y < -20) === sous);
  if (restantes.length) { const p = proche(restantes); cible = p.at; nom = 'Anecdote : ' + p.libelle; }
  else if (objet && !objet.found) {
    if (sous) { cible = objet.at; nom = 'Objet-portail : salle des pièces à conviction'; }
    else { const pa = proche(monde.passages); cible = pa.at; nom = 'Entrée du QG : ' + pa.nom; }
  } else if (sous) { cible = monde.D.ascenseurQG; nom = 'Ascenseur vers la surface'; }
  else if (SV.chien === 'suit') { cible = new V3(-57, 0, 40); nom = 'Ramène Biscuit chez Paillettes'; }
  if (!cible || dansVoiture && !nom) { el.hidden = true; return; }
  const dx = cible.x - P.pos.x, dz = cible.z - P.pos.z, d = Math.hypot(dx, dz);
  if (d < 3) { el.hidden = true; return; }
  el.hidden = false;
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
  const ang = Math.atan2((dx * rx + dz * rz), (dx * fx + dz * fz));
  $('#guideFl').style.transform = `rotate(${ang}rad)`;
  $('#guideTxt').textContent = `${nom} · ${Math.round(d)} m`;
}

/* ---------- contrôles ---------- */
const keys = new Set();
let state = 'load', camYaw = 0, camPitch = 0.32, camDist = 5.2, camDistCur = 5.2, jumpQ = false, near = null, dragging = false, dragMoved = 0, lastX = 0, lastY = 0, sautTenu = false;
const joy = { x: 0, y: 0, id: null };
addEventListener('keydown', e => {
  if (openWin) {
    if (openWin.id === 'wRecap') return;
    if (openWin.id === 'wDial' && (e.code === 'KeyE' || e.code === 'Space') && !e.repeat) { $('#diSuite').click(); e.preventDefault(); return; }
    if (e.key === 'Escape' || (e.code === 'KeyI' && openWin.id === 'wInv' && !e.repeat)) { closeW(); e.preventDefault(); } return;
  }
  if (state !== 'play') return;
  const tag = document.activeElement?.tagName; if (tag === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.key === 'Escape') { updateChips(); openW('#wSet'); return; }
  if ((e.code === 'KeyE' || e.key === 'Enter') && !e.repeat) { if (dansVoiture) sortirVoiture(); else if (near) near.action(); return; }
  if (e.code === 'KeyI' && !e.repeat) { ouvrirInventaire(); return; }
  if (e.code === 'KeyH' && !e.repeat) { reduireTouches(); return; }
  if (e.code === 'KeyV' && !e.repeat) { epure.basculer(); return; }
  if (!dansVoiture) {
    if (e.code === 'KeyJ' && !e.repeat) { visee(); combat.frapper('P', P); return; }
    if (e.code === 'KeyK' && !e.repeat) { visee(); combat.frapper('K', P); return; }
    if (e.code === 'KeyG' && !e.repeat) { utiliserGadget(); return; }
    if (e.code === 'KeyR' && !e.repeat) { gadgetSuivant(); return; }
  }
  if (e.code === 'Space' && !e.repeat) { if (dansVoiture) sonsTS.klaxon(); else jumpQ = true; }
  keys.add(e.code);
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
const cv = () => renderer.domElement;
renderer.domElement.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.4) return; dragging = true; dragMoved = 0; lastX = e.clientX; lastY = e.clientY; cv().setPointerCapture(e.pointerId); });
renderer.domElement.addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; dragMoved += Math.abs(dx) + Math.abs(dy); camYaw -= dx * 0.006; camPitch = clamp(camPitch + dy * 0.005 * (invertY ? -1 : 1), -0.2, 1.2); camLibre = 1.5; });
renderer.domElement.addEventListener('pointerup', () => { dragging = false; });
renderer.domElement.addEventListener('wheel', e => { camDist = clamp(camDist + e.deltaY * 0.005, 2.2, 9); e.preventDefault(); }, { passive: false });
let camLibre = 0;
// tactile : joystick à gauche, boutons à droite
const joyEl = $('#joy'), joyK = $('#joyK');
if (matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) document.body.classList.add('touch');
joyEl.addEventListener('pointerdown', e => { joy.id = e.pointerId; joyEl.setPointerCapture(e.pointerId); joyMove(e); });
joyEl.addEventListener('pointermove', e => { if (e.pointerId === joy.id) joyMove(e); });
joyEl.addEventListener('pointerup', () => { joy.id = null; joy.x = joy.y = 0; joyK.style.transform = ''; });
function joyMove(e){ const r = joyEl.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), l = Math.min(1, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); joy.x = Math.cos(a) * l; joy.y = Math.sin(a) * l; joyK.style.transform = `translate(${joy.x * 37}px,${joy.y * 37}px)`; }
$('#tJump').addEventListener('click', () => { jumpQ = true; });
$('#tAct').addEventListener('click', () => { if (dansVoiture) sortirVoiture(); else if (near) near.action(); else toast('Approche-toi d’une personne, d’un objet ou d’un panneau pour interagir.'); });
$('#tPoing').addEventListener('click', () => { visee(); combat.frapper('P', P); });
$('#tPied').addEventListener('click', () => { visee(); combat.frapper('K', P); });
$('#tGadget').addEventListener('click', utiliserGadget);
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });
// au moment de frapper, on se tourne vers le sbire le plus proche
function visee(){ const c = cibleProche(3.2); if (c) P.facing = Math.atan2(c.x - P.pos.x, c.z - P.pos.z); }

// manette
let controle = store.controle === 'manette' ? 'manette' : 'clavier';
const manette = creerManette(() => { if (controle !== 'manette') setControle('manette', true); });
function setControle(c, auto){
  controle = c; store.controle = c; saveStore();
  document.querySelectorAll('[data-ctl]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ctl === c)));
  document.querySelectorAll('[data-liste]').forEach(l => { l.hidden = l.dataset.liste !== c; });
  promptCle = ''; majGadgets();
  if (auto) toast('Manette détectée : les touches affichées sont celles de la manette.');
}
const AMB_ORDRE = ['jour', 'aurore', 'nuit'];
function changerAmbiance(){ ambKey = AMB_ORDRE[(AMB_ORDRE.indexOf(ambKey) + 1) % 3]; store.amb = ambKey; saveStore(); if (mission.etat === 'off') monde.ambiance(ambKey); toast(AMBS[ambKey]); }
function gererManette(dt){
  const recapOuvert = openWin && openWin.id === 'wRecap';
  const menu = openWin ? { el: openWin.querySelector('.panel') || openWin, fermer: recapOuvert ? null : () => closeW(), premier: openWin.id === 'wFin' ? '#finNon' : openWin.id === 'wDial' ? '#diSuite' : recapOuvert ? '.rc-dl' : null } : null;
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
  if (manette.tenu(BTN.HAUT)) camDist = clamp(camDist - dt * 5, 2.2, 9);
  if (manette.tenu(BTN.BAS)) camDist = clamp(camDist + dt * 5, 2.2, 9);
  if (dansVoiture) { if (manette.appui(BTN.ROND)) sortirVoiture(); if (manette.appui(BTN.CROIX)) sonsTS.klaxon(); return false; }
  if (manette.appui(BTN.CARRE)) { visee(); combat.frapper('P', P); }
  if (manette.appui(BTN.ROND)) { visee(); combat.frapper('K', P); }
  if (manette.appui(BTN.L1)) utiliserGadget();
  if (manette.appui(BTN.L2)) gadgetSuivant();
  return false;
}

/* ---------- joueur ---------- */
const GANT = { g: null, d: null };
function poserGants(){
  if (GANT.g) { player.model.remove(GANT.g); player.model.remove(GANT.d); }
  const mk = () => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), new THREE.MeshToonMaterial({ color: '#ff4fb4', gradientMap: T.degrade })); g.add(m);
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 12), new THREE.MeshBasicMaterial({ color: '#2a1638', side: THREE.BackSide })));
    const poignet = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.045, 8, 16), new THREE.MeshToonMaterial({ color: '#ffffff', gradientMap: T.degrade })); poignet.position.z = -0.12; g.add(poignet); return g; };
  GANT.g = mk(); GANT.d = mk(); player.model.add(GANT.g, GANT.d);
  if (coneGlace) { coneGlace.position.set(0, 0.12, 0.05); GANT.d.add(coneGlace); }
  GANT.flY = player.fl.position.y; GANT.frY = player.fr.position.y;
}
function animerGants(dt, t, sp){
  const po = combat.pose, bob = reduceMotion ? 0 : Math.sin(t * 3) * 0.04;
  const repos = s => new V3(s * 0.62, 0.95 + bob + (s > 0 ? 0.02 : 0), 0.18);
  let G1 = repos(-1), G2 = repos(1);
  if (po.garde) { G1.set(-0.22, 1.45, 0.55); G2.set(0.22, 1.35, 0.6); }
  if (po.poing) { const k = po.k, cible = po.haut ? new V3(0, 2.0, 0.6) : new V3(0, 1.05, 1.05); const g = po.poing === 1 ? G1 : G2; g.lerp(cible, k); }
  if (sp > 0.5 && !po.poing && !po.garde) { const s = Math.sin(P.walk); G1.z += s * 0.15; G2.z -= s * 0.15; }
  GANT.g.position.lerp(G1, Math.min(1, dt * 22)); GANT.d.position.lerp(G2, Math.min(1, dt * 22));
  GANT.g.scale.setScalar(po.poing === 1 ? 1 + po.k * 0.25 : 1); GANT.d.scale.setScalar(po.poing === 2 ? 1 + po.k * 0.25 : 1);
  if (po.pied) { const f = po.pied === 1 ? player.fl : player.fr, y0 = po.pied === 1 ? GANT.flY : GANT.frY; f.position.z = 0.04 + po.k * 0.75; f.position.y = y0 + po.k * 0.55; }
  else { player.fl.position.y += (GANT.flY - player.fl.position.y) * Math.min(1, dt * 20); player.fr.position.y += (GANT.frY - player.fr.position.y) * Math.min(1, dt * 20); }
  player.model.rotation.y = po.tourne;
  player.model.rotation.x = po.pied ? -po.k * 0.25 : po.poing ? po.k * 0.12 : 0;
}
function updatePlayer(dt, t, menuPad){
  let ix = joy.x, iy = -joy.y, run = keys.has('ShiftLeft') || keys.has('ShiftRight');
  if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1; if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1; if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
  let gardeIn = keys.has('KeyL');
  sautTenu = keys.has('Space');
  if (manette.pad && !menuPad) {
    ix += manette.axe(0); iy -= manette.axe(1); camYaw -= manette.axe(2) * 2.6 * dt; camPitch = clamp(camPitch + manette.axe(3) * 1.8 * dt * (invertY ? -1 : 1), -0.2, 1.2);
    if (Math.abs(manette.axe(2)) > 0.2) camLibre = 1.5;
    if (manette.tenu(BTN.L3) || manette.tenu(BTN.R2)) run = true;
    if (manette.tenu(BTN.R1)) gardeIn = true;
    if (!dansVoiture) { if (manette.appui(BTN.CROIX)) { if (near) near.action(); else jumpQ = true; } if (manette.tenu(BTN.CROIX)) sautTenu = true; }
  }
  // en voiture
  if (dansVoiture) {
    const va = voitureActive; va.conduire(dt, clamp(iy, -1, 1), clamp(ix, -1, 1), run); va.majModele(dt);
    P.pos.copy(va.v.pos); P.facing = va.v.yaw;
    sonsTS.moteur(Math.min(1, Math.abs(va.v.vit) / 25));
    if (mission.etat !== 'off') combat.heurter(va.v.pos, Math.abs(va.v.vit), new V3(Math.sin(va.v.yaw), 0, Math.cos(va.v.yaw)));
    near = null; showPrompt(); return Math.abs(va.v.vit);
  }
  combat.setGarde(gardeIn, t);
  // grappin : le câble tire jusqu'à l'anneau
  if (grappin) {
    grappin.t += dt; const k = Math.min(1, grappin.t / grappin.d), e = k * k * (3 - 2 * k);
    P.pos.lerpVectors(grappin.de, grappin.a, e); P.pos.y += Math.sin(k * Math.PI) * 1.2;
    grappinCable.visible = true; grappinCable.position.copy(P.pos).add(new V3(0, 1.1, 0)); grappinCable.lookAt(grappin.a); grappinCable.scale.set(1, 1, Math.max(0.1, grappinCable.position.distanceTo(grappin.a)));
    if (k >= 1) { grappin = null; grappinCable.visible = false; P.vy = 0; P.vel.set(0, 0, 0); P.onGround = true; }
    placerJoueur(dt, t, 0); near = null; showPrompt(); return 0;
  }
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
  let mx = fx * iy + rx * ix, mz = fz * iy + rz * ix; const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
  const attaque = combat.enAttaque(), dansEau = monde.dansEau(P.pos.x, P.pos.z, P.pos.y), lent = (attaque ? 0.25 : gardeIn ? 0.4 : 1) * (dansEau ? 0.55 : 1);
  if (dansEau && !etaitDansEau) { sonsTS.plouf(); combat.paillettes(P.pos.clone().add(new V3(0, 0.1, 0)), 10, '#bff4ff'); } etaitDansEau = dansEau;
  const enVol = P.plane && !P.onGround, spd = (run ? 7.2 : 4.4) * lent * (enVol ? 1.6 : 1), k = 1 - Math.exp(-(P.onGround ? 12 : enVol ? 5 : 3) * dt);
  P.vel.x += (mx * spd - P.vel.x) * k; P.vel.z += (mz * spd - P.vel.z) * k;
  P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt;
  monde.pousser(P.pos, PR, PH);
  for (const c of trafic.voitures) { const dx = P.pos.x - c.pos.x, dz = P.pos.z - c.pos.z, d = Math.hypot(dx, dz); if (d < 2.4 && d > 0.01) { P.pos.x = c.pos.x + dx / d * 2.4; P.pos.z = c.pos.z + dz / d * 2.4; } }
  for (const vt of voitures) { const v = vt.v, dx = P.pos.x - v.pos.x, dz = P.pos.z - v.pos.z, d = Math.hypot(dx, dz); if (d < 2.3 && d > 0.01 && Math.abs(P.pos.y - v.pos.y) < 1.2) { P.pos.x = v.pos.x + dx / d * 2.3; P.pos.z = v.pos.z + dz / d * 2.3; } }
  // sauts : double saut et vol plané avec les bottes à réaction
  const yAvant = P.pos.y;
  const pl = monde.D.plongeoir, surPlongeoir = P.onGround && P.pos.x > pl.x0 && P.pos.x < pl.x1 && P.pos.z > pl.z0 && P.pos.z < pl.z1 && Math.abs(P.pos.y - pl.y) < 0.25;
  if (jumpQ) {
    if (surPlongeoir) { P.vy = 12.5; P.onGround = false; P.doubleSaut = false; sonsTS.jet(); ajouterStat('sauts'); }
    else if (P.onGround) { P.vy = dansEau ? 7.2 : 6.4; P.onGround = false; P.doubleSaut = false; ajouterStat('sauts'); }
    else if (aGadget('bottes') && !P.doubleSaut) { P.vy = 7.6; P.doubleSaut = true; sonsTS.jet(); jetFx(); }
  }
  jumpQ = false;
  const plonge = combat.plongeon();
  P.vy -= (plonge ? 60 : 22) * dt;
  // vol : avec le sac à dos Fusée ou les bottes à réaction, garder la touche de saut enfoncée en l'air fait monter
  const vol = peutVoler() && !P.onGround && sautTenu && !plonge;
  if (vol) {
    P.vy = Math.min(P.vy + VOL.poussee * dt, VOL.vMonte);
    if (P.pos.y > VOL.plafond) P.vy = Math.min(P.vy, 0);
    volFx -= dt; if (volFx <= 0) { volFx = 0.05; jetFlamme(); }
    volSon -= dt; if (volSon <= 0) { volSon = 0.45; sonsTS.jet(); }
  } else volSon = 0;
  P.plane = vol; majFlammes(vol, t);
  P.pos.y += P.vy * dt;
  const plaf = monde.plafond(P.pos.x, P.pos.z, P.pos.y, PH); if (P.pos.y + PH > plaf) { P.pos.y = plaf - PH; P.vy = Math.min(P.vy, 0); }
  const sol = monde.hauteurSol(P.pos.x, P.pos.z, Math.max(yAvant, P.pos.y));
  if (P.pos.y <= sol) { if (P.vy < -11) P.squash = 1; P.pos.y = sol; P.vy = 0; P.onGround = true; P.doubleSaut = false; }
  else if (P.pos.y - sol > 0.08) P.onGround = false;
  // tombé à l'eau (ou du haut de l'île) : retour sur la plage
  if (P.pos.y < -6 && P.pos.y > -30) { P.pos.set(clamp(P.pos.x, -150, 150), 0, -44); P.vy = 0; P.vel.set(0, 0, 0); toast('Plouf ! Retour sur la plage, tout mouillé.', 3000); sonsTS.choc(0.5); }
  if (len > 0.05 && !attaque) { let d = Math.atan2(mx, mz) - P.facing; d = Math.atan2(Math.sin(d), Math.cos(d)); P.facing += d * (1 - Math.exp(-14 * dt)); }
  const sp = Math.hypot(P.vel.x, P.vel.z);
  placerJoueur(dt, t, sp);
  // élément le plus proche avec lequel interagir
  near = null; let bd = 1e9;
  for (const c of cibles()) { const d = Math.hypot(P.pos.x - c.at.x, (P.pos.y + 0.9) - c.at.y, P.pos.z - c.at.z); if (d < (c.r || 2.6) && d < bd) { bd = d; near = c; } }
  const pn = pnjs.plusProche(P.pos, 3); if (pn) { const d = Math.hypot(P.pos.x - pn.pos.x, P.pos.z - pn.pos.z); if (!near || d < bd) near = { at: pn.pos, verbe: `parler à ${pn.nom}`, action: () => parler(pn) }; }
  showPrompt();
  return sp;
}
function placerJoueur(dt, t, sp){
  P.walk += dt * sp * 2.4; P.squash = Math.max(0, P.squash - dt * 4);
  const bob = P.onGround && !reduceMotion ? Math.abs(Math.sin(P.walk)) * Math.min(1, sp / 5) * 0.1 : 0;
  player.g.position.copy(P.pos); player.g.rotation.y = P.facing; player.model.position.y = bob;
  player.model.scale.set(1 + P.squash * 0.18, 1 - P.squash * 0.22 + (P.onGround ? 0 : 0.05), 1 + P.squash * 0.18);
  if (!combat.pose.pied) { player.fl.position.z = 0.04 + Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4); player.fr.position.z = 0.04 - Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4); }
  player.tail.rotation.x = -0.25 - Math.min(1.1, sp * 0.12) + Math.sin(t * 9) * 0.08 * Math.min(1, sp / 3);
  player.headG.rotation.z = Math.sin(P.walk * 0.5) * 0.05 * Math.min(1, sp / 4); if (player.sprout) player.sprout.rotation.z = 0.5 + Math.sin(t * 3 + P.walk) * 0.25;
  animerGants(dt, t, sp);
  player.g.visible = !dansVoiture && (P.invul <= 0 || Math.floor(t * 14) % 2 === 0 || reduceMotion);
  blob.position.set(P.pos.x, monde.hauteurSol(P.pos.x, P.pos.z, P.pos.y + 0.2) + 0.04, P.pos.z); blob.visible = !dansVoiture;
}
// tout ce avec quoi on peut interagir (E, ✕ ou Agir)
let presentoirs = [], mannequins = [];
function cibles(){
  const l = [];
  for (const p of points) if (!p.portal) l.push({ at: p.at, verbe: p.done ? 'relire l’anecdote' : 'lire l’anecdote', action: () => openAnecdote(p) });
  if (objet) l.push({ at: objet.at, verbe: 'examiner l’objet venu d’un autre univers', action: openPortal });
  for (const pa of monde.passages) l.push({ at: pa.at, r: 2.3, verbe: parcours.ts.passages.includes(pa.id) ? `${pa.nom} : passage secret vers le QG` : `${pa.nom} : ${pa.indice} (entrée du QG)`, action: () => utiliserPassage(pa) });
  presentoirs.forEach((pr, i) => { if (!aGadget(GADGETS[i].id)) l.push({ at: pr.at, verbe: `prendre : ${GADGETS[i].nom}`, action: () => prendreGadget(i) }); });
  l.push({ at: monde.D.terminal, verbe: mission.etat === 'off' ? 'consulter le terminal de mission' : 'voir la mission en cours', action: ouvrirMission });
  l.push({ at: monde.D.ascenseurQG, verbe: 'prendre l’ascenseur vers la surface', action: ouvrirAscenseurQG });
  const A = monde.D.ascTour; l.push({ at: new V3(A.bas.x, A.bas.y + 1, A.bas.z), r: 2.2, verbe: 'prendre l’ascenseur vitré (monter)', action: () => prendreAscenseurTour(true) });
  l.push({ at: new V3(A.bas.x, A.haut.y + 1, A.bas.z - 2.2), r: 2.4, verbe: 'prendre l’ascenseur vitré (descendre)', action: () => prendreAscenseurTour(false) });
  for (const vt of voitures) l.push({ at: vt.v.pos.clone().add(new V3(0, 0.9, 0)), r: 3.2, verbe: 'conduire ' + vt.nom, action: () => entrerVoiture(vt) });
  if (piece && !piece.pris) l.push({ at: piece.at, r: 2.2, verbe: 'ramasser la pièce d’or étoilée (objet à collectionner)', action: ramasserPiece });
  for (const a of monde.actions) l.push({ at: a.at, r: a.r, verbe: a.verbe, action: () => faireAction(a) });
  if (chien && (SV.chien === 'cherche' || !SV.chien)) l.push({ at: chien.pos.clone().add(new V3(0, 0.9, 0)), r: 2.2, verbe: SV.chien === 'cherche' ? 'appeler Biscuit (il te suivra)' : 'caresser le chien', action: () => { sonsTS.aboie(); if (SV.chien === 'cherche') { SV.chien = 'suit'; saveParcours(); toast('Biscuit te suit ! Ramène-le à Mme Ortega, dans la boutique Paillettes des Galeries du Soleil.', 6000); } else toast('Wouf ! Le chien porte un collier rose : « Biscuit, boutique Paillettes ».', 4000); } });
  if (SV.lunettes === 'cherche') l.push({ at: monde.D.lunettes, r: 2, verbe: 'ramasser les lunettes de Malik', action: () => { SV.lunettes = 'porte'; saveParcours(); sonsTS.piece(); toast('Lunettes récupérées ! Rapporte-les à Malik, sur la plage.', 4500); } });
  return l;
}
let promptCle = '', etaitDansEau = false;
function showPrompt(){
  const el = $('#prompt');
  const verb = dansVoiture ? 'descendre de la voiture' : near ? near.verbe : '';
  if (!verb || state !== 'play') { el.classList.remove('on'); promptCle = ''; return; }
  const cle = verb + controle; if (cle === promptCle) return; promptCle = cle;
  el.innerHTML = (controle === 'manette' ? (dansVoiture ? G.rond : G.croix) : '<span class="k">E</span>') + ' ' + esc(verb); el.classList.add('on');
}
const camT = new V3(), camW = new V3();
let lieuAvant = null;
const NOMS_LIEUX = { lycee: 'Lycée Mali-U · hall et salle de classe', paillettes: 'Paillettes · boutique de mode', talons: 'Talons Hauts · chaussures', bijoux: 'Bijoux Soleil', jeux: 'Game Zone · jeux vidéo', beaute: 'Beauté Pop · maquillage', glacier: 'Glaces Coco', voyage: 'Évasion · agence de voyages', photo: 'Photo Minute', disques: 'Disco Star · disquaire', atrium: 'Galeries du Soleil', cafe: 'Café Azur', cinema: 'Ciné Palace · le hall', villa: 'La villa de verre' };
function updateCamera(dt, t, sp){
  if (apercu && openWin && openWin.id === 'wSkin') apercu.rendre(dt);
  camLibre = Math.max(0, camLibre - dt);
  if (dansVoiture) {
    const v = voitureActive.v; camT.set(v.pos.x, v.pos.y + 1.6, v.pos.z);
    if (camLibre <= 0 && Math.abs(v.vit) > 1) { let d = v.yaw + Math.PI - camYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); camYaw += d * Math.min(1, dt * 2.5); }
  } else camT.set(P.pos.x, P.pos.y + 1.45, P.pos.z);
  const zi = monde.interieur(P.pos.x, P.pos.y, P.pos.z);
  if (zi !== lieuAvant) { lieuAvant = zi; if (zi && NOMS_LIEUX[zi.id]) { const el = $('#lieu'); el.textContent = NOMS_LIEUX[zi.id]; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); } }
  const dist = dansVoiture ? Math.max(camDist, 7.5) : zi ? Math.min(camDist, zi.camMax) : camDist;
  const cp = Math.cos(camPitch), dir = new V3(Math.sin(camYaw) * cp, Math.sin(camPitch), Math.cos(camYaw) * cp);
  let d = dist;
  for (let s = 0.3; s <= dist; s += 0.15) { const x = camT.x + dir.x * s, y = camT.y + dir.y * s, z = camT.z + dir.z * s; if (monde.dans(x, y, z, 0.2) || (y < 0.15 && P.pos.y > -5 && P.pos.y < 2)) { d = Math.max(0.6, s - 0.25); break; } }
  camDistCur += (d - camDistCur) * (d < camDistCur ? 1 : 1 - Math.exp(-4 * dt));
  camW.copy(camT).addScaledVector(dir, camDistCur);
  camera.position.copy(camW); camera.lookAt(camT);
}
function showNoGL(){
  document.body.classList.add('ready'); $('#nogl').hidden = false;
  const list = filtrerAnecdotes(DATA.anecdotes);
  $('#noglList').innerHTML = list.map(a => `<div class="srcs"><h3>${esc(a.titre)}</h3>${a.type === 'quiz' ? `<p>${esc(a.donnees_interaction.question)}</p>` : ''}<p>${esc(a.contenu)}</p><ul>${a.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul></div>`).join('');
}

/* ---------- construction ---------- */
async function build(){
  setLoad('Chargement des polices…', 4);
  try { await Promise.race([Promise.all([document.fonts.load('800 64px "Baloo 2"'), document.fonts.load('600 32px Fredoka')]), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  setLoad('Peinture des façades…', 12); await tick();
  T = creerTexturesTS(THREE, { aniso: maxAniso, S: Q0 === 'qualite' ? 512 : Q0 === 'equilibre' ? 256 : 128 });
  setLoad('Construction du campus et de la ville…', 30); await tick();
  monde = creerMonde({ THREE, scene, Q: Q0, T });
  monde.ambiance(ambKey);
  setLoad('Le voyageur arrive…', 62); await tick();
  buildPlayerTextures(); player = creerPerso(persoD(), lireSkin()); player.g.scale.setScalar(0.9); scene.add(player.g); poserGants(); trouverFlammes();
  for (const m of [player.g]) m.traverse(o => { if (o.isMesh) o.castShadow = true; });
  blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#2a1638', transparent: true, opacity: 0.28, depthWrite: false })); scene.add(blob);
  sonsTS = creerSonsTS();
  setLoad('Les habitants sortent…', 72); await tick();
  pnjs = creerPnjs({ THREE, T, scene, monde, liste: PERSOS().filter(p => !PERF || !p.id.startsWith('passant') || +p.id.slice(-1) < 4) });
  chien = { m: creerChien(THREE, T), pos: CHIEN_PLAGE.clone(), yaw: 0 }; scene.add(chien.m.g);
  if (SV.chien === 'suit') { chien.pos.set(-30, 0.06, -32); }
  coneGlace = new THREE.Group(); { const tm = c => new THREE.MeshLambertMaterial({ color: c }); const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 10).rotateX(Math.PI), tm('#e8a860')); c1.position.y = 0.18; coneGlace.add(c1); const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), tm('#ff9ad5')); b.position.y = 0.36; coneGlace.add(b); coneGlace.visible = false; }
  if (GANT.d) { coneGlace.position.set(0, 0.12, 0.05); GANT.d.add(coneGlace); }
  lunettesMesh = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: '#2a1638' }), f = new THREE.MeshBasicMaterial({ color: '#ff4fb4' }); for (const s2 of [-1, 1]) { const v = new THREE.Mesh(new THREE.CircleGeometry(0.14, 14), m); v.position.x = s2 * 0.17; lunettesMesh.add(v); const r = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.025, 6, 16), f); r.position.x = s2 * 0.17; lunettesMesh.add(r); } const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.03), f); lunettesMesh.add(b); lunettesMesh.position.copy(monde.D.lunettes); scene.add(lunettesMesh); }
  combat = creerCombat({ THREE, T, scene, monde, sons: sonsTS, hud: { combo: majCombo }, reduce: () => reduceMotion });
  voiture = creerVoiture({ THREE, T, scene, monde, sons: sonsTS, spawn: monde.D.voitureSpawn });
  voitures = [voiture, creerVoiture({ THREE, T, scene, monde, sons: sonsTS, spawn: monde.D.voiture2Spawn, type: 'coupe', couleur: '#ffd21a', nom: 'le coupé sport jaune' }),
    creerVoiture({ THREE, T, scene, monde, sons: sonsTS, spawn: monde.D.voiture3Spawn, type: 'berline', couleur: '#8f5bff', nom: 'la berline violette' })]; voitureActive = voiture;
  trafic = creerTrafic({ THREE, T, scene, boucle: monde.boucle, n: PERF ? 4 : 6 });
  setLoad('Le QG s’allume…', 84); await tick();
  // présentoirs du labo, mannequins d'entraînement, cristaux de la machine, cibles de tir
  presentoirs = monde.D.presentoirs.map((p, i) => { const m = modeleGadget(THREE, T, GADGETS[i].id); m.position.copy(p.at); m.scale.setScalar(1.6); scene.add(m); m.visible = !aGadget(GADGETS[i].id); return { at: p.at, modele: m }; });
  mannequins = monde.D.mannequins.map(at => { const h = creerHumain(THREE, T, { sbire: true, haut: '#ffd24a', bas: '#2a7fd6', chaussures: '#2a7fd6' }); h.g.position.copy(at); h.g.rotation.y = Math.PI; scene.add(h.g); const m = { h, at: at.clone().add(new V3(0, 1, 0)), t: 0 };
    combat.cibles.push({ at: m.at, rayon: 0.4, actif: () => true, onHit: (deg, nom) => { m.t = 0.4; h.etat.touche = 1; combat.bulle(m.at.clone().add(new V3(0, 0.8, 0)), deg > 1 ? 'WHAM !' : ['POW !', 'PAF !', 'BAM !'][Math.floor(Math.random() * 3)]); sonsTS.impact(deg > 1 ? 1.3 : 1); } }); return m; });
  for (const c of monde.D.tour.cristaux) combat.cibles.push({ at: c.at, rayon: 0.6, actif: () => mission.etat === 'sommet' && c.pv > 0, onHit: deg => { c.pv -= deg; combat.paillettes(c.at.clone(), 10, '#ff4fb4'); sonsTS.impact(1.2); c.m.material.emissiveIntensity = 2; setTimeout(() => { c.m.material.emissiveIntensity = 0.6; }, 120); if (c.pv <= 0) { c.g.visible = false; combat.bulle(c.at.clone().add(new V3(0, 1, 0)), 'K.O. !'); sonsTS.ko(); } majObjectif(); } });
  for (const at of monde.D.cibles) combat.cibles.push({ at, rayon: 0.6, actif: () => true, onHit: (deg, nom) => { if (nom === 'laser') { combat.bulle(at.clone().add(new V3(-0.5, 0.6, 0)), 'ZAP !'); sonsTS.combo(); } } });
  // marques des lunettes à rayons X (passages secrets et pièce cachée)
  const texX = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.strokeStyle = '#ff4fb4'; x.lineWidth = 10; x.beginPath(); x.arc(64, 64, 50, 0, 7); x.stroke(); x.fillStyle = '#ff4fb4'; x.font = '800 70px "Baloo 2", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 64, 68); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  for (const pa of monde.passages) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texX, depthTest: false, transparent: true })); s.position.copy(pa.at).add(new V3(0, 0.4, 0)); s.scale.setScalar(1.4); s.renderOrder = 6; s.visible = false; scene.add(s); xrayMarques.push(s); }
  setLoad('Dernières retouches…', 94); await tick();
  await buildPoints(); preparerPiece();
  { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texX, depthTest: false, transparent: true, color: '#ffe05a' })); s.position.copy(piece.at); s.scale.setScalar(1.6); s.renderOrder = 6; s.visible = false; s.userData.piece = true; scene.add(s); xrayMarques.push(s); }
  const sp = monde.spawn; P.pos.set(sp.x, 0.06, sp.z); P.facing = sp.yaw; camYaw = sp.yaw + Math.PI;
  updateChips(); updateProgress(); setControle(controle); majVie(); majGadgets(); majObjectif();
  Api.entrer();
}
async function demarrer(){
  try {
    await build();
    document.body.classList.add('ready'); state = 'play'; renderer.domElement.focus();
    const rep = store.repriseTs; if (rep) { delete store.repriseTs; saveStore(); }
    if (rep && Date.now() - rep.t < 60000) { P.pos.set(rep.x, rep.y, rep.z); P.facing = rep.f; camYaw = rep.yaw; toast('Mode ' + QNOM[quality] + ' activé.'); }
    else {
      const n = points.filter(p => !p.portal).length;
      toast(`Bienvenue à Beverly Hills ! ${n} anecdotes se cachent en ville. Une étudiante, près de la piscine du campus, a quelque chose à te raconter…`, 8000);
      announce(`Arrivée à Beverly Hills, sur le campus au bord de l’océan. ${n} anecdotes à découvrir et un objet venu d’un autre univers, caché au QG secret de l’agence.`);
    }
    frame();
  } catch (err) { console.error(err); showNoGL(); }
}
demarrer();

let tm = 0, ambT = 0;
function frame(){
  requestAnimationFrame(frame);
  const rdt = Math.min(1, clock.getDelta()), dt = Math.min(0.05, rdt); tm += dt;
  const menuPad = manette.lire() ? gererManette(dt) : false;
  let sp = 0;
  if (state === 'play') sp = updatePlayer(dt, tm, menuPad);
  else if (state === 'warp') updateWarp(dt);
  else if (state === 'tube') updateTube(rdt);
  else if (state === 'asc') updateAscTour(dt);
  if (state !== 'play' && state !== 'warp') placerJoueur(dt, tm, 0);
  const ev = combat.update(dt, tm, P, { vulnerable: () => P.invul <= 0 && state === 'play', chasser: state === 'play' && !(P.pos.y < -20) });
  for (const e of ev) { if (e.type === 'joueurTouche') blesser(e.deg, e.dir); if (e.type === 'secousse' && !reduceMotion) camDistCur *= 0.92; }
  updateMission(dt, ev);
  P.invul = Math.max(0, P.invul - dt); P.sansCoup += dt; if (P.sansCoup > 6 && P.pv < CONFIG.mission.pv) { P.pv++; P.sansCoup = 3; majVie(); }
  degatsFlash = Math.max(0, degatsFlash - dt * 2.5); vintagePass.uniforms.uDegats.value = degatsFlash * 0.6;
  vintagePass.uniforms.uXray.value += ((xray ? 1 : 0) - vintagePass.uniforms.uXray.value) * Math.min(1, dt * 6);
  vintagePass.uniforms.uT.value = reduceMotion ? 0 : Math.floor(tm * 12);
  for (const vt of voitures) if (!(dansVoiture && vt === voitureActive)) vt.majModele(dt);
  trafic.update(dt, [P.pos, ...voitures.map(vt => vt.v.pos)]);
  pnjs.update(dt, tm, P.pos, P.pos.y < -20);
  for (const m of mannequins) { m.t = Math.max(0, m.t - dt); m.h.corps.rotation.z = Math.sin(tm * 30) * m.t * 0.3; m.h.anim(dt, tm, 0); }
  for (let i = 0; i < presentoirs.length; i++) presentoirs[i].modele.rotation.y += dt * 1.2;
  if (piece && !piece.pris) { piece.g.rotation.y += dt * 2.4; piece.g.position.y = piece.at.y + Math.sin(tm * 2) * 0.12; }
  for (const p of points) if (p.marker && p.marker.visible) p.marker.position.y = p.marker.userData.y0 + (reduceMotion ? 0 : Math.sin(tm * 2 + p.at.x) * 0.12);
  for (const pa of monde.passages) pa.balise.position.y = pa.balise.userData.y0 + (reduceMotion ? 0 : Math.sin(tm * 2.4 + pa.at.z) * 0.12);
  majChien(dt, tm); majGlace(dt); majGuide();
  if (lunettesMesh) { lunettesMesh.visible = parcours.ts.services.lunettes !== 'porte' && parcours.ts.services.lunettes !== 'fini'; lunettesMesh.rotation.y += dt; }
  majEffets(dt);
  monde.update(dt, tm, P.pos.x, P.pos.y, P.pos.z);
  updateCamera(dt, tm, sp);
  updateCarte(dt);
  ambT -= dt; if (ambT <= 0) { ambT = 0.5; const plage = P.pos.y > -10 ? clamp(1 - (P.pos.z + 30) / 40, 0, 1) : 0; sonsTS.vagues(plage); if (plage > 0.5 && Math.random() < 0.08) sonsTS.mouette(); if (!dansVoiture) sonsTS.moteur(0); }
  composer.render();
}

// outils communs : bouton de retour à l'île, barre de progression, pages Progression et Anecdotes des réglages, langue
installerExtras({ slug: SLUG, hall: CONFIG.hall, store, saveStore, parcours: () => parcours, saveParcours, ouvrir: s => openW(s), fermer: silencieux => closeW(silencieux), partir: () => partir('hall') });
