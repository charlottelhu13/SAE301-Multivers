import * as THREE from 'three';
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
import { Collisions, U, clamp, mulberry32, angleProche, DECOUPE } from './outils.js';
import { creerTextures, enseigne } from './textures.js';
import { construireMonde, dansIle } from './monde.js';
import { creerVehicules, creerVelo } from './vehicules.js';
import { creerGens } from './gens.js';
import { creerRodeurs } from './creatures.js';
import { creerAmbiance, AMB } from './ambiance.js';
import { SonsST } from './sons.js';
import { installerExtras } from '../commun/extras.js';

/* =====================================================================
   Multivers Escape · univers Stranger Things (Timéo) — Hawkins, 1983
   Une petite ville inventée dans l'esprit de la série, basculée dans le Monde à l'envers.
   Les gaufres ramènent le Hawkins normal pendant une minute. Aucun personnage, logo ni créature de la série n'est reproduit.
   Configuration : config.js · données : donnees.js (data/stranger-things.json) · styles : css/stranger-things.css
   ===================================================================== */
const SLUG = 'stranger-things';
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
if (parcours && parcours.maj && Date.now() - parcours.maj > 30 * 60 * 1000 && parcours.statut !== 'termine') parcours = null; // RG03 : parcours abandonné après 30 min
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
const Q0 = quality, PERF = quality === 'performance'; // le niveau de détail est fixé au chargement
// distance d'affichage (le brouillard la masque) et distance où les arbres passent en version simplifiée
const DRAW = { qualite: 260, equilibre: 180, performance: 120 }[Q0], LOD = { qualite: 80, equilibre: 58, performance: 40 }[Q0];
const pixelRatio = () => quality === 'qualite' ? Math.min(devicePixelRatio, 2) : quality === 'equilibre' ? 1 : Math.min(devicePixelRatio, 1) * 0.7;
let ambKey = ['jour', 'aurore', 'nuit'].includes(store.amb) ? store.amb : 'nuit';
const uni = s => DATA.univers_liste.find(u => u.slug === s) || { nom: s, couleur: '#fff' };
const MODES = { guide: 'Mode guidé', exploration: 'Mode exploration' };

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
// RG09 + RG10 : anecdotes communes et conditionnelles (univers d'entrée), filtrées par densité, 3 à 5 au maximum
function filtrerAnecdotes(list){
  const ok = list.filter(a => a.actif && (!a.univers_entree || a.univers_entree === parcours.entree) && (parcours.densite === 'riche' || a.densite === 'essentiel'));
  ok.sort((a, b) => a.priorite - b.priorite);
  return ok.slice(0, parcours.densite === 'riche' ? 5 : 3);
}
// RG04 à RG08 en local : démarrage à froid, seul le poids admin compte
function calculerSuivants(n){
  const liens = DATA.liens[parcours.entree] || DATA.liens[SLUG];
  return Object.entries(liens).filter(([s]) => !parcours.visites.includes(s) && s !== parcours.entree && s !== SLUG).sort((a, b) => b[1] - a[1]).slice(0, n).map(([s, w]) => ({ slug: s, nom: uni(s).nom, couleur: uni(s).couleur, score: w }));
}

/* ---------- utilitaires ---------- */
const rand = mulberry32(1311), rr = (a, b) => a + rand() * (b - a);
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
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.setPixelRatio(pixelRatio()); renderer.setSize(innerWidth, innerHeight);
if (!PERF) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = quality === 'qualite' ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap; }
document.body.prepend(renderer.domElement);
renderer.domElement.setAttribute('aria-label', 'Ville de Hawkins en 3D, dans le Monde à l’envers. Flèches ou ZQSD pour marcher, E pour interagir, F pour la lampe torche.');
renderer.domElement.tabIndex = -1;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.15, DRAW + 80); // plan proche plus loin = moins de scintillement au loin
const clock = new THREE.Clock();
{ const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.3; pm.dispose(); }

/* ---------- personnage commun du multivers (mêmes textures que les autres pages) ---------- */
const TEX = {};
const maxAniso = PERF ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
const TQ = PERF ? 0.5 : 1;
function reduire(cv){ if (TQ === 1 || cv.width < 128) return cv; const c = document.createElement('canvas'); c.width = Math.round(cv.width * TQ); c.height = Math.round(cv.height * TQ); c.getContext('2d').drawImage(cv, 0, 0, c.width, c.height); return c; }
function mesh(geo, m, { x = 0, y = 0, z = 0, cast = true, recv = false } = {}){ const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.castShadow = cast; me.receiveShadow = recv; return me; }
function makeVNoise(seed){
  const r = mulberry32(seed), N = 256, tb = new Float32Array(N * N); for (let i = 0; i < tb.length; i++) tb[i] = r();
  return (x, y, px, py) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, wx = a => ((a % px) + px) % px, wy = a => ((a % py) + py) % py; const g = (i, j) => tb[wx(i) * N + wy(j)], u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
}
const VN = makeVNoise(77);
const fbm = (u, v, fx, fy, oct) => { let s = 0, a = 0.5, n = 0; for (let o = 0; o < oct; o++) { s += a * VN(u * fx, v * fy, fx, fy); n += a; a *= 0.5; fx *= 2; fy *= 2; } return s / n; };
const hashN = (x, y) => { const q = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return q - Math.floor(q); };
function texFrom(size, fn){ const cv = document.createElement('canvas'); cv.width = cv.height = size; const ctx = cv.getContext('2d'), img = ctx.createImageData(size, size), d = img.data; for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const c = fn(x / size, y / size, x, y), i = (y * size + x) * 4; d[i] = c[0] * 255; d[i + 1] = c[1] * 255; d[i + 2] = c[2] * 255; d[i + 3] = 255; } ctx.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(reduire(cv)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = maxAniso; return t; }
const gray = k => [k, k, k];
function canvasTex(S, draw, srgb = true, H = S){ const cv = document.createElement('canvas'); cv.width = S; cv.height = H; const x = cv.getContext('2d'); draw(x, S, H); const t = new THREE.CanvasTexture(reduire(cv)); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = maxAniso; return t; }
const rimU = { c: { value: new THREE.Color('#ffd8c8') }, k: { value: 0.3 } };
function addRim(m, k = 1, pw = 2.5){ m.onBeforeCompile = sh => { sh.uniforms.uRimC = rimU.c; sh.uniforms.uRimK = rimU.k; sh.fragmentShader = 'uniform vec3 uRimC; uniform float uRimK;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${pw.toFixed(2)}); totalEmissiveRadiance += uRimC * fr * uRimK * ${k.toFixed(2)}; }`); }; m.customProgramCacheKey = () => 'rim' + k + pw; return m; }
function texClone(key, rx = 1, ry = 1){ const t = TEX[key].clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; }
const persoD = () => ({ THREE, mesh, texClone, addRim, RoundedBoxGeometry, TEX });
function buildPlayerTextures(){
  TEX.fuzz = texFrom(256, (u, v, x, y) => gray(clamp(0.8 + 0.12 * fbm(u, v, 32, 32, 3) + (hashN(x, y) - 0.5) * 0.16, 0, 1)));
  TEX.knit = texFrom(256, (u, v) => { const cx = u * 8, cy = v * 16, fx = cx - Math.floor(cx) - 0.5, fy = cy - Math.floor(cy), sd = fx < 0 ? -1 : 1; const lx = fx - sd * 0.24, ly = fy - 0.5, ca = Math.cos(sd * 0.55), sa = Math.sin(sd * 0.55), ex = (lx * ca - ly * sa) / 0.2, ey = (lx * sa + ly * ca) / 0.62; return gray(clamp(0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - ex * ex - ey * ey)), 0, 1)); });
  TEX.weave = texFrom(256, (u, v, x, y) => { const a = u * 40, b = v * 40, ia = Math.floor(a), ib = Math.floor(b), fa = a - ia, fb = b - ib; const h = (ia + ib) & 1 ? Math.sin(fb * Math.PI) * (0.75 + 0.25 * Math.sin(fa * Math.PI)) : Math.sin(fa * Math.PI) * (0.75 + 0.25 * Math.sin(fb * Math.PI)); return gray(clamp(0.62 + 0.3 * h + (hashN(x, y) - 0.5) * 0.08, 0, 1)); });
  TEX.leaf1 = canvasTex(256, (x, S) => { const g = x.createLinearGradient(0, 0, S, 0); g.addColorStop(0, '#3f9a32'); g.addColorStop(1, '#93df5c'); x.fillStyle = g; x.fillRect(0, 0, S, S); x.strokeStyle = 'rgba(225,255,195,.6)'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, S / 2); x.lineTo(S, S / 2); x.stroke(); x.lineWidth = 3; for (let k = 1; k < 7; k++) { const px = k / 7 * S * 0.92; for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(px, S / 2); x.quadraticCurveTo(px + S * 0.08, S / 2 + sd * S * 0.18, px + S * 0.17, S / 2 + sd * S * 0.42); x.stroke(); } } });
}
let player;
const P = { pos: new V3(), vy: 0, vel: new V3(), onGround: true, facing: Math.PI, walk: 0, squash: 0 };
const PR = 0.34, PH = 1.75;

/* ---------- monde ---------- */
const col = new Collisions();
let monde, veh, gens, rodeurs, amb, T;
let points = [], anecs = [], objet = null, suivants = [], collect = null, gaufres = [], velo = null;
const props = new THREE.Group(); scene.add(props);
const normal = { t: 0 }; // secondes de Hawkins normal restantes (gaufres)
U.uEnvers.value = 1;

/* lueur commune (gaufres, fiole, objet) */
const lueurTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const lueur = (c, s) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: lueurTex, color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(s); return sp; };
const stdM = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o));

/* modèles des points d'intérêt (le décor existe toujours ; seule l'anecdote dépend du filtrage) */
function modelePoint(p){
  const g = new THREE.Group(), y = monde.sol(p.x, p.z, 1.2); g.position.set(p.x, y, p.z); g.rotation.y = p.face || 0;
  let top = 2;
  if (p.modele === 'affichage') {
    const bois = stdM('#5b3d28', { roughness: 0.85 }); for (const s of [-1, 1]) { const m = mesh(new THREE.BoxGeometry(0.12, 2.1, 0.12), bois, { x: s * 0.85, y: 1.05 }); g.add(m); }
    const c = document.createElement('canvas'); c.width = 512; c.height = 360; const x = c.getContext('2d'), r = mulberry32(4); x.fillStyle = '#a8794a'; x.fillRect(0, 0, 512, 360); for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(${90 + r() * 60},${60 + r() * 40},${30 + r() * 20},.5)`; x.fillRect(r() * 512, r() * 360, 2, 2); }
    const notes = [['CLUB AUDIOVISUEL', 'réunion jeudi 16 h'], ['VIDE-GRENIER', 'samedi · parking du collège'], ['PERDU : CHIEN', 'répond au nom de Biscuit'], ['BAL DE L’HIVER', 'gymnase · 19 h'], ['COURS DE PIANO', 'téléphoner le soir'], ['TOURNOI D’ARCADE', 'record à battre !']];
    notes.forEach(([t, s], i) => { const px = 20 + (i % 3) * 165 + r() * 10, py = 20 + Math.floor(i / 3) * 170 + r() * 10; x.save(); x.translate(px + 70, py + 70); x.rotate((r() - 0.5) * 0.12); x.fillStyle = ['#f4efe2', '#f9e7a0', '#e8f0f8', '#f6d6d6', '#f4efe2', '#dff0d8'][i]; x.fillRect(-70, -70, 145, 150); x.fillStyle = '#1a1a1a'; x.font = '700 16px Oswald, Impact, sans-serif'; x.textAlign = 'center'; x.fillText(t, 2, -38); x.font = '13px "Special Elite", monospace'; x.fillText(s, 2, -12); for (let k = 0; k < 4; k++) { x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(-55, 10 + k * 14, 110 - r() * 40, 3); } x.fillStyle = '#c8302a'; x.beginPath(); x.arc(0, -64, 5, 0, 6.283); x.fill(); x.restore(); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    g.add(mesh(new THREE.BoxGeometry(1.9, 1.35, 0.08), stdM('#4a3020'), { y: 1.55 })); const pl = mesh(new THREE.PlaneGeometry(1.8, 1.25), stdM('#ffffff', { map: t, roughness: 0.9 }), { y: 1.55, z: 0.045 }); g.add(pl);
    g.add(mesh(new THREE.BoxGeometry(2.1, 0.1, 0.3), bois, { y: 2.28 })); top = 2.4;
    col.boite(p.x, p.z, 1.0, 0.2, p.face || 0, y, y + 2.3);
  } else if (p.modele === 'synthe') {
    const noir = stdM('#18181a', { roughness: 0.5 }), metal = stdM('#8a8e92', { metalness: 0.8, roughness: 0.35 });
    for (const s of [-1, 1]) { const b = mesh(new THREE.BoxGeometry(0.04, 1.0, 0.04), metal, { y: 0.45 }); b.rotation.z = s * 0.55; g.add(b); }
    const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#1c1c1e'; x.fillRect(0, 0, 512, 128); x.fillStyle = '#f4f2ec'; for (let i = 0; i < 25; i++) x.fillRect(8 + i * 20, 62, 18, 62); x.fillStyle = '#111'; [1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16, 18, 19, 20, 22, 23].forEach(i => x.fillRect(i * 20 - 2, 62, 12, 38));
    for (let i = 0; i < 12; i++) { x.fillStyle = '#d8d4c8'; x.beginPath(); x.arc(30 + i * 38, 26, 9, 0, 6.283); x.fill(); x.fillStyle = '#c8302a'; x.fillRect(29 + i * 38, 17, 2, 8); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    g.add(mesh(new THREE.BoxGeometry(1.1, 0.1, 0.38), noir, { y: 0.95 })); const dessus = mesh(new THREE.PlaneGeometry(1.08, 0.36), stdM('#ffffff', { map: t, roughness: 0.4 }), { y: 1.002 }); dessus.rotation.x = -Math.PI / 2; g.add(dessus);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.03), new THREE.MeshBasicMaterial({ color: '#ff3020' })); led.position.set(0.48, 1.01, -0.14); g.add(led);
    top = 1.35; col.boite(p.x, p.z, 0.6, 0.3, p.face || 0, y, y + 1.1);
  } else if (p.modele === 'cabine') {
    const alu = stdM('#b8bcc0', { metalness: 0.8, roughness: 0.35 }), verre = new THREE.MeshPhysicalMaterial({ color: '#cfe0e8', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.25 });
    for (const [a, b] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) g.add(mesh(new THREE.BoxGeometry(0.06, 2.3, 0.06), alu, { x: a, y: 1.15, z: b }));
    for (const [a, b, ry] of [[0, -0.45, 0], [-0.45, 0, Math.PI / 2], [0.45, 0, Math.PI / 2]]) { const v = mesh(new THREE.PlaneGeometry(0.88, 1.9), verre, { x: a, y: 1.2, z: b, cast: false }); v.rotation.y = ry; g.add(v); }
    g.add(mesh(new THREE.BoxGeometry(0.98, 0.32, 0.98), alu, { y: 2.42 }));
    const tx = enseigne('TÉLÉPHONE', { w: 512, h: 96, fond: '#1f4a8a', couleur: '#ffffff', police: '700 70px Oswald, Impact, sans-serif' });
    for (let k = 0; k < 4; k++) { const s = mesh(new THREE.PlaneGeometry(0.9, 0.2), new THREE.MeshStandardMaterial({ map: tx, emissiveMap: tx, emissive: '#ffffff', emissiveIntensity: 0.6 }), { y: 2.42 }); s.rotation.y = k * Math.PI / 2; s.position.x = Math.sin(k * Math.PI / 2) * 0.5; s.position.z = Math.cos(k * Math.PI / 2) * 0.5; g.add(s); }
    g.add(mesh(new THREE.BoxGeometry(0.32, 0.5, 0.15), stdM('#2a2a2a', { metalness: 0.5 }), { y: 1.35, z: -0.36 })); g.add(mesh(new THREE.CapsuleGeometry(0.03, 0.16, 4, 8), stdM('#111'), { x: -0.18, y: 1.4, z: -0.3 }));
    top = 2.7; col.boite(p.x, p.z, 0.5, 0.5, p.face || 0, y, y + 2.6, { camera: false });
  } else if (p.modele === 'objet') {
    const metal = stdM('#9a9ea2', { metalness: 0.8, roughness: 0.35 });
    g.add(mesh(new THREE.BoxGeometry(1.1, 0.05, 0.7), metal, { y: 0.9 })); g.add(mesh(new THREE.BoxGeometry(1.1, 0.04, 0.7), metal, { y: 0.3 }));
    for (const [a, b] of [[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.3], [0.5, 0.3]]) g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 6), metal, { x: a, y: 0.45, z: b }));
    top = 2.2;
  }
  props.add(g);
  return { g, y, top };
}
// l'objet venu d'un autre univers, posé sur le chariot devant la faille
function objetPortail(p, cible){
  const g = new THREE.Group(), y = monde.sol(p.x, p.z, 1.2) + 0.93; g.position.set(p.x, y, p.z); let spin = null;
  const pix = (draw) => { const c = document.createElement('canvas'); c.width = c.height = 16; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t; };
  if (cible === 'minecraft') {
    const r = mulberry32(2), top = pix(x => { for (let i = 0; i < 256; i++) { x.fillStyle = ['#5d9b34', '#6aa83c', '#78b446', '#538c2e'][(r() * 4) | 0]; x.fillRect(i % 16, i >> 4, 1, 1); } }), side = pix(x => { for (let i = 0; i < 256; i++) { const yy = i >> 4; x.fillStyle = yy < 3 + (r() < 0.4 ? 1 : 0) ? '#6aa83c' : ['#86603f', '#79553a', '#946b49'][(r() * 3) | 0]; x.fillRect(i % 16, yy, 1, 1); } }), dirt = pix(x => { for (let i = 0; i < 256; i++) { x.fillStyle = ['#86603f', '#79553a', '#946b49'][(r() * 3) | 0]; x.fillRect(i % 16, i >> 4, 1, 1); } });
    spin = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), [side, side, top, dirt, side, side].map(t => new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }))); spin.position.y = 0.5;
  } else if (cible === 'mario') {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#f2c230'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#c8901a'; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? 22 : 50; x.lineTo(64 + Math.cos(a) * rr2, 64 + Math.sin(a) * rr2); } x.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const or = new THREE.MeshStandardMaterial({ color: '#ffd23a', metalness: 0.85, roughness: 0.25, emissive: '#6a4a00', emissiveIntensity: 0.5 });
    spin = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.06, 32), [or, new THREE.MeshStandardMaterial({ map: t, metalness: 0.7, roughness: 0.3, emissive: '#5a3a00', emissiveIntensity: 0.4 }), new THREE.MeshStandardMaterial({ map: t, metalness: 0.7, roughness: 0.3, emissive: '#5a3a00', emissiveIntensity: 0.4 })]); spin.rotation.x = Math.PI / 2; spin.position.y = 0.5;
  } else if (cible === 'backrooms') {
    const papier = pix(x => { const r = mulberry32(5); for (let i = 0; i < 256; i++) { x.fillStyle = ['#c9b24f', '#d1ba57', '#c3ab48'][(r() * 3) | 0]; x.fillRect(i % 16, i >> 4, 1, 1); } });
    g.add(mesh(new THREE.BoxGeometry(0.55, 0.75, 0.55), new THREE.MeshStandardMaterial({ map: papier, roughness: 0.9 }), { y: 0.38 })); g.add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.12), new THREE.MeshBasicMaterial({ color: '#fffbe0' }))); g.children[g.children.length - 1].position.y = 0.95;
  } else if (cible === 'rick-morty') {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); for (let r2 = 64; r2 > 0; r2 -= 3) { x.fillStyle = r2 % 6 ? '#7ee04b' : '#d0ffa0'; x.beginPath(); x.arc(64 + Math.sin(r2 * 0.4) * 4, 64 + Math.cos(r2 * 0.4) * 4, r2, 0, 6.283); x.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; spin = new THREE.Mesh(new THREE.CircleGeometry(0.42, 36), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); spin.position.y = 0.6;
  } else {
    const rose = new THREE.MeshStandardMaterial({ color: '#ff5fb3', metalness: 0.4, roughness: 0.3 });
    g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.08, 28), rose, { y: 0.06 })); const lid = mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 28), rose, { y: 0.24, z: -0.2 }); lid.rotation.x = -1.2; g.add(lid); const mir = mesh(new THREE.CircleGeometry(0.21, 24), new THREE.MeshStandardMaterial({ color: '#d8f0ff', metalness: 1, roughness: 0.05 }), { y: 0.25, z: -0.18 }); mir.rotation.x = -1.2 + Math.PI / 2; g.add(mir);
  }
  if (spin) g.add(spin);
  const l = lueur(cible === 'rick-morty' ? '#7eff4b' : '#ffd8a0', 1.6); l.position.y = 0.55; g.add(l);
  props.add(g); return { g, spin, y };
}
function markerTex(done){
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.shadowColor = done ? '#40ff80' : '#ff5020'; x.shadowBlur = 18; x.lineWidth = 9; x.strokeStyle = done ? '#7dffa8' : '#ffb070'; x.fillStyle = 'rgba(12,8,10,.82)';
  x.beginPath(); x.arc(64, 64, 42, 0, 6.283); x.fill(); x.stroke(); x.shadowBlur = 8; x.fillStyle = done ? '#b8ffd0' : '#ffe0c0';
  if (done) { x.lineWidth = 11; x.strokeStyle = '#b8ffd0'; x.beginPath(); x.moveTo(42, 66); x.lineTo(58, 82); x.lineTo(88, 48); x.stroke(); } else { x.font = '700 64px "Special Elite", Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 64, 68); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let texTodo, texDone;
async function buildPoints(){
  const sc = await Api.scene();
  anecs = sc.anecdotes; const actifs = new Set(anecs.map(a => a.point));
  suivants = await Api.suivant();
  const cible = suivants[0]?.slug || 'backrooms';
  texTodo = texTodo || markerTex(false); texDone = texDone || markerTex(true);
  points = [];
  for (const p of sc.points) {
    const portal = p.type === 'portail';
    const m = modelePoint(p);
    if (!portal && !actifs.has(p.id)) continue;
    let marker = null;
    if (!portal) { marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: texTodo, transparent: true, depthWrite: false, depthTest: true })); marker.scale.setScalar(0.62); marker.position.set(p.x, m.y + m.top + 0.3, p.z); marker.renderOrder = 8; props.add(marker); }
    const pt = { ...p, y: m.y, top: m.top, at: new V3(p.x, m.y + 1.0, p.z), model: m.g, marker, portal, anec: portal ? null : anecs.find(a => a.point === p.id), done: false };
    if (portal) { pt.obj = objetPortail(p, cible); objet = pt; pt.cible = cible; }
    if (pt.anec && parcours.decouvertes.includes(pt.anec.id)) { pt.done = true; marker.material.map = texDone; }
    points.push(pt);
  }
}
async function rebuildPoints(){ props.clear(); objet = null; points = []; await buildPoints(); updateProgress(); }

/* gaufres : ramènent le Hawkins normal ; elles reviennent au bout d'un moment */
let matGaufre = null, matAssiette = null, matBeurre = null;
function modeleGaufre(){
  const g = new THREE.Group(), assiette = mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.025, 28), matAssiette || (matAssiette = stdM('#f4f2ec', { roughness: 0.3 })), { y: 0.013 }); g.add(assiette);
  const dessus = matGaufre || (matGaufre = new THREE.MeshStandardMaterial({ map: T.gaufre, normalMap: T.gaufreN, normalScale: new THREE.Vector2(1.4, 1.4), roughness: 0.55, color: '#ffffff', emissive: '#4a2a00', emissiveIntensity: 0.35 }));
  g.add(mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.075, 28), dessus, { y: 0.064 })); // deux gaufres empilées (un seul maillage)
  g.add(mesh(new THREE.BoxGeometry(0.05, 0.02, 0.04), matBeurre || (matBeurre = stdM('#ffe680', { roughness: 0.3 })), { y: 0.112 }));
  const l = lueur('#ffb040', 0.9); l.position.y = 0.12; g.add(l); g.userData.l = l;
  g.scale.setScalar(1.45);
  return g;
}
function buildGaufres(){
  for (const s of monde.gaufres) { const g = modeleGaufre(); g.position.set(s.x, s.y, s.z); scene.add(g); gaufres.push({ ...s, g, dispo: true, retour: 0, at: new V3(s.x, s.y + 0.2, s.z), gaufre: true }); }
}
function mangerGaufre(w){
  if (!w.dispo) return;
  w.dispo = false; w.retour = performance.now() + CONFIG.normal.retourGaufre * 1000; w.g.visible = false;   // horloge réelle : la gaufre revient même si une fenêtre est ouverte
  const avant = normal.t; normal.t = Math.min(CONFIG.normal.max, normal.t + CONFIG.normal.gaufre);
  ajouterStat('gaufres'); SonsST.joue('gaufre'); if (avant <= 0) SonsST.joue('bascule', { versEnvers: false });
  const s = Math.round(normal.t);
  toast(avant > 0 ? `Encore une gaufre : Hawkins reste normal ${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s.` : 'Une gaufre ! Hawkins redevient normal pendant une minute : plus de Rôdeurs, la ville se réveille.', 5200);
  announce('Gaufre mangée. Hawkins redevient normal pendant ' + s + ' secondes.');
  near = null;
}
/* objet à collectionner : une fiole de liquide vert tombée de chez Rick & Morty, sur le porche de la cabane */
const COLLECT = { id: 'fiole-verte' };
function buildCollect(){
  const s = monde.collect, g = new THREE.Group(); g.position.set(s.x, s.y, s.z);
  const verre = new THREE.MeshPhysicalMaterial({ color: '#e8fff0', roughness: 0.05, transparent: true, opacity: 0.35, depthWrite: false });
  const liquide = new THREE.MeshStandardMaterial({ color: '#4aff3a', emissive: '#3aff2a', emissiveIntensity: 1.6, roughness: 0.2 });
  const fiole = new THREE.Group(); fiole.add(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 16), liquide, { y: 0.09 })); const vr = mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.24, 16), verre, { y: 0.12, cast: false }); vr.renderOrder = 3; fiole.add(vr);
  fiole.add(mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.05, 12), stdM('#8a5a34'), { y: 0.27 })); fiole.scale.setScalar(1.5); g.add(fiole);
  const l = lueur('#6aff4a', 1.1); l.position.y = 0.18; g.add(l);
  scene.add(g);
  collect = { g, fiole, l, y: s.y, at: new V3(s.x, s.y + 0.3, s.z), collect: true, pris: possede(COLLECT.id) };
  if (collect.pris) g.visible = false;
}
function ramasser(){
  if (!collect || collect.pris) return;
  collect.pris = true; collect.g.visible = false; Sons.joue('prise');
  ajouterObjet(COLLECT.id); const c = compte();
  toast(`Objet à collectionner trouvé : une fiole de liquide vert, venue de Rick & Morty ! (${c.n} / ${c.total}) · Touche I pour l’inventaire`, 6500);
  announce(`Objet à collectionner trouvé : fiole de liquide vert, venue de Rick & Morty. ${c.n} sur ${c.total}.`);
  near = null;
}
function ouvrirInventaire(){ rendreInventaire($('#invBody')); openW('#wInv'); }
function majBadgeInv(){ const c = compte(); $('#invBadge').textContent = c.n + '/' + c.total; }

/* ---------- vélo ---------- */
function monter(v){
  velo = v; v.monte = true; v.g.rotation.z = 0; P.facing = v.ry; P.vel.set(0, 0, 0); P.pos.set(v.x, P.pos.y, v.z);
  SonsST.joue('sonnette'); toast(controle === 'manette' ? 'En selle ! ○ pour descendre du vélo.' : 'En selle ! E pour descendre du vélo.', 3500); ajouterStat('velo'); near = null;
}
function descendre(){
  if (!velo) return; const v = velo; velo = null; v.monte = false;
  v.x = P.pos.x; v.z = P.pos.z; v.ry = P.facing; v.y = monde.sol(v.x, v.z, P.pos.y + 0.5); v.g.position.set(v.x, v.y, v.z); v.g.rotation.set(0, v.ry, 0.12);
  P.pos.x += Math.cos(P.facing) * 0.9; P.pos.z -= Math.sin(P.facing) * 0.9; player.g.position.y = P.pos.y;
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
  $('#optReduce').checked = reduceMotion; $('#optInvert').checked = invertY; $('#optEpure').checked = epure.actif;
}
function updateProgress(){
  const list = points.filter(p => !p.portal), n = list.filter(p => p.done).length;
  $('#progTxt').textContent = `Anecdotes ${n}/${list.length}` + (objet && objet.found ? ' · objet trouvé' : '');
  $('#gems').innerHTML = list.map(p => `<i class="gem${p.done ? ' on' : ''}"></i>`).join('');
  if (n === list.length && list.length && !hintGiven) giveHint();
}
let hintGiven = false;
function giveHint(){ hintGiven = true; toast('Toutes les anecdotes sont trouvées ! Une lueur rouge pulse au fond du laboratoire, au nord-ouest de la ville…', 7000); announce('Toutes les anecdotes sont trouvées. Un objet étrange attend dans le hall du laboratoire, au nord-ouest.'); }
// fenêtres
let openWin = null, lastFocus = null;
function openW(id){ closeW(true); lastFocus = document.activeElement; openWin = $(id); openWin.hidden = false; $('#prompt').classList.remove('on'); promptCle = ''; state = state === 'warp' ? 'warp' : 'dialog'; keys.clear(); const h = openWin.querySelector('h2'); h && h.focus(); }
function closeW(silent){ if (!openWin) return; openWin.hidden = true; openWin = null; arreterSynthe(); if (state === 'dialog') state = 'play'; if (!silent && lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus(); else renderer.domElement.focus(); }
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
    body.innerHTML = `<p>${esc(d.question)}</p><div class="quiz" role="group" aria-label="Choix de réponse">${d.choix.map((c, i) => `<button class="btn" data-i="${i}">${esc(c)}</button>`).join('')}</div><p class="verdict" id="qzV" role="status"></p><div id="qzE" hidden><p>${esc(a.contenu)}</p></div>`;
    body.querySelectorAll('.quiz .btn').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i, good = i === d.bonne;
      body.querySelectorAll('.quiz .btn').forEach(x => { x.disabled = true; if (+x.dataset.i === d.bonne) { x.classList.add('good'); x.textContent = '✓ ' + x.textContent; } });
      if (!good) { b.classList.add('bad'); b.textContent = '✗ ' + b.textContent; }
      $('#qzV').textContent = good ? 'Bonne réponse !' : 'Pas tout à fait…'; $('#qzE').hidden = false; markDone(p);
    }));
  } else if (a.type === 'son') {
    body.innerHTML = `<p>${esc(a.contenu)}</p><p><strong>Joue avec le synthétiseur :</strong> choisis une forme d’onde, lance l’arpège et tourne le filtre.</p>
      <div class="formes" role="radiogroup" aria-label="Forme d’onde">${d.formes.map((f, i) => `<button class="btn" role="radio" aria-checked="${i === 0}" data-forme="${f.id}">${onde(f.id)}<span>${esc(f.nom)}</span></button>`).join('')}</div>
      <div class="synthe"><button class="btn big" id="synPlay" aria-pressed="false">▶ Lancer l’arpège</button><label class="lb" for="synF">Filtre</label><input type="range" id="synF" min="200" max="5000" value="1400" aria-valuetext="1400 hertz"><div class="pas" aria-hidden="true">${d.notes.map(() => '<i></i>').join('')}</div></div>
      <p class="trans"><strong>Transcription :</strong> ${esc(d.transcription)}</p>`;
    synthe = { forme: d.formes[0].id, filtre: 1400, notes: d.notes, tempo: d.tempo, on: false, i: 0, t: 0, p };
    body.querySelectorAll('[data-forme]').forEach(b => b.addEventListener('click', () => { body.querySelectorAll('[data-forme]').forEach(x => x.setAttribute('aria-checked', 'false')); b.setAttribute('aria-checked', 'true'); synthe.forme = b.dataset.forme; if (!synthe.on) SonsST.joue('note', { f: 146.8, forme: synthe.forme, filtre: synthe.filtre }); }));
    $('#synF').addEventListener('input', e => { synthe.filtre = +e.target.value; e.target.setAttribute('aria-valuetext', synthe.filtre + ' hertz'); });
    $('#synPlay').addEventListener('click', () => { synthe.on = !synthe.on; $('#synPlay').setAttribute('aria-pressed', String(synthe.on)); $('#synPlay').textContent = synthe.on ? '■ Arrêter' : '▶ Lancer l’arpège'; synthe.t = 0; if (synthe.on) markDone(p); });
  } else if (a.type === 'avant_apres') {
    const A = d.avant, Bp = d.apres;
    body.innerHTML = `<p>${esc(a.contenu)}</p><div class="ba"><ol class="classement" aria-hidden="true">${[1, 2, 3, 4, 5].map(n => `<li data-n="${n}"><b>N° ${n}</b><span></span></li>`).join('')}</ol>
      <div><label class="lb" for="baR">Glisse de ${A.annee} à ${Bp.annee}</label><input type="range" id="baR" min="0" max="100" value="0"><p class="vals" id="baV" aria-live="polite"></p><p class="small">Classement officiel des ventes de singles au Royaume-Uni.</p></div></div>`;
    const R = $('#baR'), upd = () => { const k = R.value / 100, place = Math.round(A.place + (Bp.place - A.place) * k), an = Math.round(A.annee + (Bp.annee - A.annee) * k), age = Math.round(A.age + (Bp.age - A.age) * k), lab = k < 0.5 ? A.label : Bp.label;
      body.querySelectorAll('.classement li').forEach(li => { const on = +li.dataset.n === place; li.classList.toggle('on', on); li.querySelector('span').textContent = on ? '« Running Up That Hill »' : ''; });
      $('#baV').textContent = `${an} · ${lab} : ${place}${place === 1 ? 're' : 'e'} place, Kate Bush a ${age} ans`; R.setAttribute('aria-valuetext', $('#baV').textContent); };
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
const onde = id => { let d = ''; if (id === 'sawtooth') d = 'M0 22 L20 4 L20 22 L40 4 L40 22 L60 4 L60 22 L80 4'; else if (id === 'square') d = 'M0 22 L0 4 L20 4 L20 22 L40 22 L40 4 L60 4 L60 22 L80 22'; else d = 'M0 22 L10 4 L30 22 L50 4 L70 22 L80 13'; return `<svg viewBox="0 0 80 26" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>`; };
let synthe = null;
function arreterSynthe(){ if (synthe) synthe.on = false; synthe = null; }
function majSynthe(dt){
  if (!synthe || !synthe.on) return;
  synthe.t -= dt; if (synthe.t > 0) return;
  synthe.t += 60 / synthe.tempo / 2; const n = synthe.notes[synthe.i % synthe.notes.length]; SonsST.joue('note', { f: 440 * Math.pow(2, (n - 69) / 12), forme: synthe.forme, filtre: synthe.filtre });
  document.querySelectorAll('.synthe .pas i').forEach((e, k) => e.classList.toggle('on', k === synthe.i % synthe.notes.length)); synthe.i++;
}
document.querySelectorAll('#wAnec [data-r]').forEach(b => b.addEventListener('click', () => {
  if (!curAnec) return; parcours.reactions[curAnec.id] = b.dataset.r; saveParcours(); Api.reaction(curAnec.id, b.dataset.r);
  document.querySelectorAll('#wAnec [data-r]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
}));
function markDone(p){
  if (p.done) return; p.done = true; if (p.marker) p.marker.material.map = texDone;
  if (!parcours.decouvertes.includes(p.anec.id)) parcours.decouvertes.push(p.anec.id); saveParcours(); updateProgress();
}
// objet-portail : mode guidé (1 univers) ou exploration (2 au choix)
function openPortal(){
  objet.found = true; updateProgress();
  const body = $('#poBody'), ex = parcours.mode === 'exploration', noted = !!parcours.avis[SLUG];
  const obj = DATA.objets[objet.cible] || 'Un objet venu d’ailleurs';
  if (!suivants.length) body.innerHTML = `<p>Tu as déjà visité tous les univers de ce parcours.</p><button class="btn big" data-go="hall">Retourner au hall</button>`;
  else if (ex) body.innerHTML = `<p><strong>${esc(obj)}.</strong> Deux mondes t’appellent à travers la faille. Choisis ta destination :</p><div class="dest">${suivants.map(s => `<button class="btn" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span>${esc(s.nom)}</button>`).join('')}</div>`;
  else { const s = suivants[0]; body.innerHTML = `<p><strong>${esc(obj)}.</strong> Il vient de l’univers <strong>${esc(s.nom)}</strong> : le multivers l’a choisi pour toi d’après les visiteurs entrés comme toi par ${esc(uni(parcours.entree).nom)}.</p><div class="dest"><button class="btn big" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span>${esc(s.nom)}</button></div>`; }
  body.insertAdjacentHTML('beforeend', `<p class="small">${suivants.some(s => CONFIG.pages[s.slug]) || !suivants.length ? '' : 'Cet univers est encore en construction : la traversée te ramène au hall des portails.'}</p>` + (noted ? '' : `<p class="small">Avant de partir : <button class="btn" id="poAvis">Noter Stranger Things</button></p>`));
  body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => partir(b.dataset.go)));
  $('#poAvis')?.addEventListener('click', () => { closeW(true); openAvis(); });
  openW('#wPortal'); announce('Objet-portail trouvé.');
}
let warp = null;
function partir(slug){
  closeW(true); state = 'warp'; if (velo) descendre();
  const c = slug === 'hall' ? '#ffffff' : uni(slug).couleur; $('#warp').style.setProperty('--c', c);
  warp = { t: 0, slug, from: P.pos.clone() };
  if (slug !== 'hall') { parcours.dernierChoix = slug; saveParcours(); ajouterStat('portails'); }
  announce(slug === 'hall' ? 'Retour au hall des portails.' : `Téléportation vers ${uni(slug).nom}…`);
  window.dispatchEvent(new CustomEvent('multivers:portail', { detail: { depuis: SLUG, slug, mode: parcours.mode, densite: parcours.densite } }));
}
function updateWarp(dt){
  warp.t += dt; const k = Math.min(1, warp.t / 1.2);
  player.g.rotation.y += dt * 12 * k; player.g.scale.setScalar(Math.max(0.05, 0.9 * (1 - k * 0.95))); player.g.position.y = warp.from.y + k * 0.8;
  if (warp.t > 0.45) $('#warp').classList.add('on');
  if (warp.t > 1.4 && !warp.done) { warp.done = true; const page = CONFIG.pages[warp.slug] || CONFIG.hall, sep = page.includes('?') ? '&' : '?'; location.href = `${page}${sep}retour=${SLUG}&suivant=${encodeURIComponent(warp.slug)}&mode=${parcours.mode}&densite=${parcours.densite}`; }
}
// note et avis (RG11 à RG13)
let note = 0;
function openAvis(){
  const done = parcours.avis[SLUG];
  $('#stars').innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" class="btn" role="radio" aria-checked="false" aria-label="${n} sur 5" data-n="${n}">★</button>`).join('');
  $('#stars').querySelectorAll('button').forEach(b => b.addEventListener('click', () => setNote(+b.dataset.n)));
  setNote(done ? done.note : 0);
  const f = $('#avForm'); f.querySelectorAll('textarea,input,button').forEach(x => { x.disabled = !!done; });
  $('#avTxt').value = done ? done.texte : ''; $('#avPseudo').value = done ? done.pseudo : ''; countAvis();
  $('#avMsg').innerHTML = done ? `<p class="msg">Tu as noté Stranger Things ${done.note}/5. Avis envoyé, visible après validation.</p>` : '';
  Api.listeAvis().then(list => { if (list && list.length) $('#avListTxt').outerHTML = '<ul>' + list.map(a => `<li><strong>${esc(a.pseudo || 'Anonyme')}</strong> · ${'★'.repeat(a.note)} — ${esc(a.texte || '')}</li>`).join('') + '</ul>'; });
  openW('#wAvis');
}
$('#stars').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setNote(Math.min(5, note + 1)); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setNote(Math.max(1, note - 1)); e.preventDefault(); } });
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
// fin du parcours (RG03) : confirmation, puis carte avec toutes les statistiques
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
$('#btnSkin').innerHTML = iconeSkin(34);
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
// vue épurée (bouton œil, V, R3) : il ne reste que la carte, les compteurs et le chrono du Hawkins normal
const epure = creerVueEpuree({ bouton: $('#btnVue'), option: $('#optEpure'), prefs: store, sauver: saveStore, toast, apres: () => renderer.domElement.focus() });
const vueEpuree = () => epure.basculer();
addEventListener('multivers:inventaire', () => { majBadgeInv(); const b = $('#btnInv'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); });
majBadgeInv();
document.querySelectorAll('[data-amb]').forEach(b => b.addEventListener('click', () => { ambKey = b.dataset.amb; store.amb = ambKey; saveStore(); if (amb) amb.st.amb = ambKey; updateChips(); }));
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', async () => { parcours.mode = b.dataset.mode; store.mode = parcours.mode; saveStore(); saveParcours(); suivants = await Api.suivant(); updateChips(); toast(MODES[parcours.mode] + ' activé.'); }));
document.querySelectorAll('[data-dens]').forEach(b => b.addEventListener('click', async () => { if (parcours.densite === b.dataset.dens) return; parcours.densite = b.dataset.dens; store.densite = parcours.densite; saveStore(); saveParcours(); await rebuildPoints(); updateChips(); toast(parcours.densite === 'riche' ? 'Beaucoup d’anecdotes : 5 dans cette scène.' : 'Peu d’anecdotes : 3 dans cette scène.'); }));
document.querySelectorAll('[data-snd]').forEach(b => b.addEventListener('click', () => { Sons.setActif(b.dataset.snd === 'on'); store.sons = Sons.actif; saveStore(); updateChips(); if (Sons.actif) SonsST.joue('gaufre', { vol: 0.5 }); }));
document.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
  const q = b.dataset.q; if (q === quality || !QNOM[q]) return;
  quality = q; store.quality = q; updateChips();
  store.repriseSt = { t: Date.now(), x: P.pos.x, y: P.pos.y, z: P.pos.z, f: P.facing, yaw: camYaw, normal: normal.t }; saveStore();
  toast('Rechargement pour passer en mode ' + QNOM[q] + '…'); setTimeout(() => location.reload(), 700);
}));
$('#optReduce').addEventListener('change', e => { reduceMotion = e.target.checked; store.reduce = reduceMotion; saveStore(); });
$('#optInvert').addEventListener('change', e => { invertY = e.target.checked; store.invert = invertY; saveStore(); });

/* ---------- carte ---------- */
let fondCarte = null;
function drawMap(t){
  const c = $('#map'), x = c.getContext('2d'), S = c.width, k = S / 270, X = v => (v + 135) * k;
  x.drawImage(fondCarte, 0, 0, S, S);
  if (U.uEnvers.value > 0.5) { x.fillStyle = `rgba(90,0,10,${0.25 * U.uEnvers.value})`; x.fillRect(0, 0, S, S); }
  const dot = (px, pz, col, s = 5) => { x.fillStyle = '#000'; x.beginPath(); x.arc(X(px), X(pz), s / 2 + 1.2, 0, 6.283); x.fill(); x.fillStyle = col; x.beginPath(); x.arc(X(px), X(pz), s / 2, 0, 6.283); x.fill(); };
  for (const g of gaufres) if (g.dispo) dot(g.x, g.z, '#ffb83a', 5);
  for (const p of points) { if (p.portal) { if (hintGiven || p.found) dot(p.x, p.z, '#c66bff', 7); continue; } dot(p.x, p.z, p.done ? '#5cff8a' : '#ffd23a', 6); }
  if (rodeurs && U.uEnvers.value > 0.6) for (const r of rodeurs.rodeurs) if (r.etat === 'traque' && r.g.visible) dot(r.x, r.z, '#ff2a2a', 4 + Math.sin(t * 8) * 1.5);
  x.save(); x.translate(X(P.pos.x), X(P.pos.z)); x.rotate(-P.facing + Math.PI); x.fillStyle = '#fff'; x.strokeStyle = '#000'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, -7); x.lineTo(5, 6); x.lineTo(-5, 6); x.closePath(); x.fill(); x.stroke(); x.restore();
}

/* ---------- contrôles ---------- */
const keys = new Set();
let state = 'load', camYaw = 0, camPitch = 0.34, camDist = 6, camDistCur = 6, jumpQ = false, near = null, dragging = false, dragMoved = 0, lastX = 0, lastY = 0;
const joy = { x: 0, y: 0, id: null };
addEventListener('keydown', e => {
  if (openWin) { if (openWin.id === 'wRecap') return; if (e.key === 'Escape' || (e.code === 'KeyI' && openWin.id === 'wInv' && !e.repeat)) { closeW(); e.preventDefault(); } return; }
  if (state !== 'play') return;
  const tag = document.activeElement?.tagName; if (tag === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.key === 'Escape') { updateChips(); openW('#wSet'); return; }
  if ((e.code === 'KeyE' || e.key === 'Enter') && !e.repeat) { if (near) interact(near); else if (velo) descendre(); return; }
  if (e.code === 'KeyF' && !e.repeat) { basculerLampe(); return; }
  if (e.code === 'KeyI' && !e.repeat) { ouvrirInventaire(); return; }
  if (e.code === 'KeyH' && !e.repeat) { reduireTouches(); return; }
  if (e.code === 'KeyV' && !e.repeat) { vueEpuree(); return; }
  if (e.code === 'Space' && !e.repeat) jumpQ = true;
  keys.add(e.code);
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
const cv = () => renderer.domElement;
renderer.domElement.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.4) return; dragging = true; dragMoved = 0; lastX = e.clientX; lastY = e.clientY; cv().setPointerCapture(e.pointerId); });
renderer.domElement.addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; dragMoved += Math.abs(dx) + Math.abs(dy); camYaw -= dx * 0.006; camPitch = clamp(camPitch + dy * 0.005 * (invertY ? -1 : 1), -0.25, 1.3); });
renderer.domElement.addEventListener('pointerup', e => { if (dragging && dragMoved < 6 && state === 'play') clickPick(e); dragging = false; });
renderer.domElement.addEventListener('wheel', e => { camDist = clamp(camDist + e.deltaY * 0.004, 2.5, 13); e.preventDefault(); }, { passive: false });
const ray = new THREE.Raycaster(), mv2 = new THREE.Vector2();
function interactifs(){ return [...points, ...(collect && !collect.pris ? [collect] : []), ...gaufres.filter(g => g.dispo), ...(veh ? veh.velosGares.filter(v => !v.monte).map(v => ({ velo: v, at: new V3(v.x, v.y + 0.8, v.z) })) : [])]; }
function clickPick(e){
  mv2.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mv2, camera);
  let best = null; for (const p of interactifs()) { const d = ray.ray.distanceToPoint(p.at), dp = p.at.distanceTo(P.pos); if (d < 0.9 && dp < 9 && (!best || d < best.d)) best = { p, d }; }
  if (best) interact(best.p);
}
function interact(p, fromNav){
  if (state !== 'play' && !fromNav) return;
  if (p.parle) { toast(`« ${p.parle.replique} »`, 4200); p.parle.replique = gens.REPLIQUES[(Math.random() * gens.REPLIQUES.length) | 0]; return; }
  if (p.velo) { if (velo) descendre(); else monter(p.velo); return; }
  if (p.gaufre) { mangerGaufre(p); return; }
  if (p.collect) { ramasser(); return; }
  if (p.portal) { openPortal(); return; }
  openAnecdote(p);
}
// lampe torche (F / □) : repousse les Rôdeurs
let lampeOn = false, lampe, cone;
function basculerLampe(){ lampeOn = !lampeOn; SonsST.joue('lampe'); $('#tLampe')?.setAttribute('aria-pressed', String(lampeOn)); if (!store.lampeVue) { store.lampeVue = 1; saveStore(); toast(lampeOn ? 'Lampe allumée : son faisceau fait fuir les Rôdeurs.' : 'Lampe éteinte.', 3200); } }
const lampeInfo = { on: false, x: 0, z: 0, dx: 0, dz: 1 };
// frayeur : un Rôdeur a frôlé le joueur
let frayeurT = 0, secousse = 0;
function frayeur(r){
  if (frayeurT > 0) return;
  const dx = P.pos.x - r.x, dz = P.pos.z - r.z, d = Math.hypot(dx, dz) || 1;
  P.vel.x = dx / d * 11; P.vel.z = dz / d * 11; P.vy = 4.5; P.onGround = false; if (velo) descendre();
  frayeurT = 1.2; secousse = 0.7; ajouterStat('frayeurs'); SonsST.joue('frayeur');
  $('#frayeur').classList.remove('on'); void $('#frayeur').offsetWidth; $('#frayeur').classList.add('on');
  toast(controle === 'manette' ? 'Frayeur ! Un Rôdeur t’a frôlé. □ pour la lampe torche, ou trouve une gaufre.' : 'Frayeur ! Un Rôdeur t’a frôlé. F pour la lampe torche, ou trouve une gaufre.', 5000);
  announce('Frayeur : un Rôdeur t’a frôlé. Allume la lampe torche pour les repousser.');
}
// tactile : joystick à gauche, caméra en glissant à droite
const joyEl = $('#joy'), joyK = $('#joyK');
if (matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) document.body.classList.add('touch');
joyEl.addEventListener('pointerdown', e => { joy.id = e.pointerId; joyEl.setPointerCapture(e.pointerId); joyMove(e); });
joyEl.addEventListener('pointermove', e => { if (e.pointerId === joy.id) joyMove(e); });
joyEl.addEventListener('pointerup', () => { joy.id = null; joy.x = joy.y = 0; joyK.style.transform = ''; });
function joyMove(e){ const r = joyEl.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), l = Math.min(1, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); joy.x = Math.cos(a) * l; joy.y = Math.sin(a) * l; joyK.style.transform = `translate(${joy.x * 37}px,${joy.y * 37}px)`; }
$('#tJump').addEventListener('click', () => { jumpQ = true; });
$('#tAct').addEventListener('click', () => { if (near) interact(near); else if (velo) descendre(); else toast('Approche-toi d’un panneau, d’une gaufre ou d’un vélo pour interagir.'); });
$('#tLampe').addEventListener('click', basculerLampe);
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); amb && amb.taille(innerWidth, innerHeight); });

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
function changerAmbiance(){ ambKey = AMB_ORDRE[(AMB_ORDRE.indexOf(ambKey) + 1) % 3]; store.amb = ambKey; saveStore(); amb.st.amb = ambKey; updateChips(); toast('Ambiance : ' + AMB[ambKey].nom + (U.uEnvers.value > 0.5 ? ' (le Monde à l’envers reste sombre : mange une gaufre pour la voir)' : '')); }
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
  if (manette.appui(BTN.R3)) vueEpuree();
  if (manette.tenu(BTN.HAUT)) camDist = clamp(camDist - dt * 5, 2.5, 13);
  if (manette.tenu(BTN.BAS)) camDist = clamp(camDist + dt * 5, 2.5, 13);
  return false;
}

/* ---------- déplacement : à pied ou à vélo ---------- */
let dedans = null;
function interieurDe(x, z){ for (const it of monde.interieurs) { const dx = x - it.rep.x, dz = z - it.rep.z, lx = dx * it.rep.cs - dz * it.rep.sn, lz = dx * it.rep.sn + dz * it.rep.cs; if (Math.abs(lx) < it.w / 2 - 0.1 && lz < -0.05 && lz > -it.d + 0.1) return it; } return null; }
function updatePlayer(dt, t, menuPad){
  let ix = joy.x, iy = -joy.y, run = keys.has('ShiftLeft') || keys.has('ShiftRight');
  if (keys.has('KeyW') || keys.has('KeyZ') || keys.has('ArrowUp')) iy += 1; if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
  if (keys.has('KeyA') || keys.has('KeyQ') || keys.has('ArrowLeft')) ix -= 1; if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
  if (manette.pad && !menuPad) {
    ix += manette.axe(0); iy -= manette.axe(1); camYaw -= manette.axe(2) * 2.6 * dt; camPitch = clamp(camPitch + manette.axe(3) * 1.8 * dt * (invertY ? -1 : 1), -0.25, 1.3);
    if (manette.tenu(BTN.L3) || manette.tenu(BTN.R2) || manette.tenu(BTN.R1)) run = true;
    if (manette.appui(BTN.CROIX)) { if (near) interact(near); else jumpQ = true; }
    if (manette.appui(BTN.CARRE)) basculerLampe();
    if (manette.appui(BTN.ROND) && velo) descendre();
  }
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
  let mx = fx * iy + rx * ix, mz = fz * iy + rz * ix; const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
  const sol0 = monde.sol(P.pos.x, P.pos.z, P.pos.y);
  if (velo) { // à vélo : on avance dans la direction du guidon, qui tourne vers la direction voulue
    const cible = len > 0.1 ? Math.atan2(mx, mz) : P.facing, vmax = (run ? 13 : 9.5) * Math.min(1, len * 1.2);
    P.facing = angleProche(P.facing, cible, 1 - Math.exp(-3.2 * dt));
    const v = Math.hypot(P.vel.x, P.vel.z), nv = v + clamp(vmax - v, -10 * dt, 5 * dt);
    P.vel.x = Math.sin(P.facing) * nv; P.vel.z = Math.cos(P.facing) * nv;
  } else {
    const spd = run ? 7.2 : 4.6, k = 1 - Math.exp(-(P.onGround ? 14 : 4) * dt);
    if (frayeurT <= 0.6) { P.vel.x += (mx * spd - P.vel.x) * k; P.vel.z += (mz * spd - P.vel.z) * k; }
  }
  frayeurT = Math.max(0, frayeurT - dt);
  const ax = P.pos.x, az = P.pos.z;
  P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt;
  const touche = col.resoudre(P.pos, velo ? 0.5 : PR, P.pos.y, PH) | veh.pousser(P.pos, velo ? 0.6 : PR, P.pos.y - sol0);
  if (touche && velo) { const v = Math.hypot(P.pos.x - ax, P.pos.z - az) / Math.max(dt, 1e-4); P.vel.x = Math.sin(P.facing) * Math.min(v, 3); P.vel.z = Math.cos(P.facing) * Math.min(v, 3); }
  // hauteur : on monte les marches, on tombe, on saute
  const g = monde.sol(P.pos.x, P.pos.z, P.pos.y);
  if (jumpQ && P.onGround) { P.vy = velo ? 5.2 : 7.6; P.onGround = false; ajouterStat('sauts'); }
  jumpQ = false;
  if (P.onGround && g < P.pos.y - 0.6) P.onGround = false;
  if (!P.onGround) { P.vy -= 24 * dt; P.vy = Math.max(P.vy, -30); P.pos.y += P.vy * dt; if (P.pos.y <= g) { if (P.vy < -13) P.squash = 1; P.pos.y = g; P.vy = 0; P.onGround = true; } }
  else P.pos.y += (g - P.pos.y) * Math.min(1, dt * 18);
  if (!dansIle(P.pos.x, P.pos.z, 1) || P.pos.y < -30) { spawn(); toast('Retour au point d’arrivée.'); }
  if (!velo && len > 0.05 && frayeurT <= 0.6) P.facing = angleProche(P.facing, Math.atan2(mx, mz), 1 - Math.exp(-14 * dt));
  // animation du personnage
  const sp = Math.hypot(P.vel.x, P.vel.z); P.walk += dt * sp * (velo ? 1.6 : 2.6); P.squash = Math.max(0, P.squash - dt * 4);
  const bob = P.onGround && !reduceMotion && !velo ? Math.abs(Math.sin(P.walk)) * Math.min(1, sp / 5) * 0.1 : 0;
  if (velo) {
    velo.x = P.pos.x; velo.z = P.pos.z; velo.y = P.pos.y; velo.ry = P.facing; velo.g.position.set(P.pos.x, P.pos.y, P.pos.z); velo.g.rotation.set(0, P.facing, clamp((angleProche(0, 0, 0)), 0, 0));
    for (const w of velo.roues) w.rotation.z -= sp * dt / velo.R; velo.pedalier.rotation.x += sp * dt / velo.R * 0.5;
    player.g.position.set(P.pos.x - Math.sin(P.facing) * 0.22, P.pos.y + 0.5, P.pos.z - Math.cos(P.facing) * 0.22); player.g.rotation.y = P.facing; player.model.position.y = 0;
    player.fl.position.z = 0.15 + Math.sin(velo.pedalier.rotation.x) * 0.12; player.fr.position.z = 0.15 - Math.sin(velo.pedalier.rotation.x) * 0.12;
  } else {
    player.g.position.copy(P.pos); player.g.rotation.y = P.facing; player.model.position.y = bob;
    player.fl.position.z = 0.04 + Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4); player.fr.position.z = 0.04 - Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4);
  }
  player.model.scale.set(1 + P.squash * 0.18, 1 - P.squash * 0.22 + (P.onGround ? 0 : 0.05), 1 + P.squash * 0.18);
  player.tail.rotation.x = -0.25 - Math.min(1.1, sp * 0.12) + Math.sin(t * 9) * 0.08 * Math.min(1, sp / 3);
  player.headG.rotation.z = Math.sin(P.walk * 0.5) * 0.05 * Math.min(1, sp / 4); player.sprout.rotation.z = 0.5 + Math.sin(t * 3 + P.walk) * 0.25;
  // gaufres : on les mange en passant dessus
  for (const w of gaufres) if (w.dispo && Math.hypot(P.pos.x - w.x, P.pos.z - w.z) < 0.85 && Math.abs(P.pos.y + 0.5 - w.y) < 1.4) mangerGaufre(w);
  // ce qui est proche
  near = null; let bd = 2.5;
  for (const p of interactifs()) { const d = Math.hypot(P.pos.x - p.at.x, (P.pos.y + 0.9) - p.at.y, P.pos.z - p.at.z); if (d < bd) { bd = d; near = p; } }
  if (!near && U.uEnvers.value < 0.5) { const o = gens.proche(P.pos.x, P.pos.z, 2.2); if (o) near = { parle: o, at: new V3(o.x, P.pos.y + 1, o.z) }; }
  dedans = interieurDe(P.pos.x, P.pos.z);
  showPrompt();
}
let promptCle = '';
function showPrompt(){
  const el = $('#prompt');
  if (!near || state !== 'play') { if (velo && state === 'play') { const cle = 'velo' + controle; if (cle !== promptCle) { promptCle = cle; el.innerHTML = controle === 'manette' ? `${G.rond} descendre du vélo` : '<span class="k">E</span> descendre du vélo'; el.classList.add('on'); } return; } el.classList.remove('on'); promptCle = ''; return; }
  const verb = near.parle ? 'parler à cette personne' : near.velo ? (velo ? 'descendre du vélo' : 'monter sur le vélo') : near.gaufre ? 'manger la gaufre' : near.collect ? 'ramasser la fiole (objet à collectionner)' : near.portal ? 'toucher l’objet étrange' : near.done ? 'relire l’anecdote' : 'lire l’anecdote';
  const cle = verb + controle; if (cle === promptCle) return; promptCle = cle;
  el.innerHTML = controle === 'manette' ? `${G.croix} ${verb}` : `<span class="k">E</span> ou <span class="k">Entrée</span> ${verb}`; el.classList.add('on');
}
const camT = new V3(), camW = new V3(), camD = new V3();
let toitCache = null;
function updateCamera(dt, t){
  if (apercu && openWin && openWin.id === 'wSkin') apercu.rendre(dt);
  camT.set(P.pos.x, P.pos.y + (velo ? 2.0 : 1.55), P.pos.z);
  // dans un bâtiment : on enlève son toit et la caméra regarde de plus haut
  if (toitCache !== dedans) { if (toitCache) toitCache.groupe.visible = true; if (dedans) dedans.groupe.visible = false; toitCache = dedans; }
  const pitch = dedans ? Math.max(camPitch, 0.72) : camPitch, dist = dedans ? Math.min(camDist, 7.5) : camDist;
  const cp = Math.cos(pitch); camD.set(Math.sin(camYaw) * cp, Math.sin(pitch), Math.cos(camYaw) * cp);
  camW.copy(camT).addScaledVector(camD, dist);
  let f = col.rayon(camT, camW); if (dedans) f = Math.max(f, 0.55);
  const d = Math.max(0.9, dist * f - 0.3);
  camDistCur += (d - camDistCur) * (d < camDistCur ? 1 : 1 - Math.exp(-4 * dt));
  camera.position.copy(camT).addScaledVector(camD, camDistCur);
  const gy = monde.hauteur(camera.position.x, camera.position.z) + 0.4; if (camera.position.y < gy) camera.position.y = gy;
  camera.lookAt(camT);
  if (secousse > 0 && !reduceMotion) { secousse = Math.max(0, secousse - dt); camera.position.x += (Math.random() - 0.5) * secousse * 0.4; camera.position.y += (Math.random() - 0.5) * secousse * 0.3; }
  if (player && state !== 'warp') player.g.visible = camDistCur > 1.3;
  // lampe torche : part de la poitrine, éclaire là où regarde la caméra
  const lx = -Math.sin(camYaw), lz = -Math.cos(camYaw);
  lampe.position.set(P.pos.x + lx * 0.4, P.pos.y + 1.35, P.pos.z + lz * 0.4); lampe.target.position.set(P.pos.x + lx * 12, P.pos.y + 0.6, P.pos.z + lz * 12);
  lampe.intensity = lampeOn ? 70 + (U.uEnvers.value > 0.5 && Math.sin(t * 31) > 0.97 ? -40 : 0) : 0;
  if (cone) { cone.visible = lampeOn; cone.position.copy(lampe.position); cone.lookAt(lampe.target.position); }
  Object.assign(lampeInfo, { on: lampeOn, x: P.pos.x, z: P.pos.z, dx: lx, dz: lz });
}
function updateWorld(dt, t){
  for (const p of points) if (p.marker) p.marker.position.y = p.y + p.top + 0.3 + (reduceMotion ? 0 : Math.sin(t * 2.2 + p.x) * 0.08);
  if (objet && objet.obj) { if (objet.obj.spin) objet.obj.spin.rotation[objet.cible === 'rick-morty' ? 'z' : objet.cible === 'mario' ? 'z' : 'y'] += dt * 2.2; objet.obj.g.position.y = objet.obj.y + Math.sin(t * 1.6) * 0.04; }
  const fl = monde.faille; fl.mesh.material.opacity = 0.55 + Math.sin(t * 3.1) * 0.12 + (Math.sin(t * 17) > 0.9 ? 0.12 : 0); fl.mesh.scale.setScalar(1 + Math.sin(t * 1.3) * 0.03);
  for (const w of gaufres) {
    if (!w.dispo) { if (performance.now() >= w.retour) { w.dispo = true; w.g.visible = true; if (state === 'play') toast('Une gaufre est réapparue : regarde la carte (point orange).', 3500); } continue; }
    w.g.rotation.y = t * 0.8; w.g.position.y = w.y + 0.04 + Math.sin(t * 2 + w.x) * 0.03; w.g.userData.l.material.opacity = 0.6 + Math.sin(t * 3 + w.z) * 0.3;
  }
  if (collect && !collect.pris) { collect.fiole.rotation.y = t * 0.9; collect.fiole.position.y = Math.sin(t * 2.2) * 0.03; collect.l.material.opacity = 0.7 + Math.sin(t * 4) * 0.3; }
  // Hawkins normal : le chrono des gaufres
  if (normal.t > 0) { normal.t -= dt; if (normal.t <= 0) { normal.t = 0; SonsST.joue('bascule', { versEnvers: true }); toast('Le Monde à l’envers revient… Trouve une autre gaufre !', 4500); announce('Retour du Monde à l’envers.'); } }
  const cible = normal.t > 0 ? 0 : 1, e = U.uEnvers.value; U.uEnvers.value = e + clamp(cible - e, -dt / 2.2, dt / 2.2);
  const E = U.uEnvers.value;
  const pill = $('#monde');
  if (normal.t > 0) { const s = Math.ceil(normal.t); pill.classList.add('normal'); pill.classList.toggle('fin', normal.t < 10); $('#mondeTxt').textContent = `Hawkins normal · ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; $('#mondeBar').style.width = (normal.t / CONFIG.normal.max * 100) + '%'; }
  else { pill.classList.remove('normal', 'fin'); $('#mondeTxt').textContent = 'Monde à l’envers'; $('#mondeBar').style.width = '0%'; }
  scene.environmentIntensity = 0.3 - E * 0.18;
  rimU.c.value.set(E > 0.5 ? '#ff9a8a' : ambKey === 'nuit' ? '#7f9cff' : '#ffe2c8'); rimU.k.value = E > 0.5 ? 0.45 : 0.3;
  // ombre ronde sous le personnage
  blob.position.set(P.pos.x, monde.sol(P.pos.x, P.pos.z, P.pos.y + 0.1) + 0.03, P.pos.z); blob.material.opacity = clamp(0.4 - (P.pos.y - blob.position.y) * 0.1, 0, 0.4);
}
let blob, tm = 0;
function spawn(){ const a = monde.arrivee; P.pos.set(a.x, monde.sol(a.x, a.z), a.z); P.vy = 0; P.vel.set(0, 0, 0); P.facing = a.cap; camYaw = 0; P.onGround = true; }
function showNoGL(){
  document.body.classList.add('ready'); $('#nogl').hidden = false;
  const list = filtrerAnecdotes(DATA.anecdotes);
  $('#noglList').innerHTML = list.map(a => `<div class="srcs"><h3>${esc(a.titre)}</h3>${a.type === 'quiz' ? `<p>${esc(a.donnees_interaction.question)}</p>` : ''}<p>${esc(a.contenu)}</p><ul>${a.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul></div>`).join('');
}

/* ---------- construction ---------- */
async function build(){
  setLoad('Chargement des polices…', 4);
  try { await Promise.race([Promise.all(['400 60px Monoton', '700 60px Oswald', '400 30px "Special Elite"'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  setLoad('Peinture des façades…', 10); await tick();
  T = creterTextures(); await tick();
  setLoad('Construction de Hawkins…', 26); await tick();
  monde = construireMonde({ scene, T, col, qualite: Q0 });
  setLoad('Garage des voitures et des vélos…', 52); await tick();
  veh = creerVehicules({ scene, M: monde.M, T, col, sol: monde.sol, elec: monde.elec, qualite: Q0, garees: monde.voitures.garees, boucle: monde.voitures.boucle, velos: monde.velos });
  setLoad('Les habitants sortent de chez eux…', 64); await tick();
  gens = creerGens({ scene, sol: monde.sol, qualite: Q0, trottoirs: monde.trottoirs, chemin: veh.chemin });
  setLoad('Le ciel se déchire…', 74); await tick();
  amb = creerAmbiance({ scene, renderer, camera, qualite: Q0, distance: DRAW, elec: monde.elec, lampes: monde.lampes, tvs: monde.tvs, ecrans: monde.arcade.ecrans || [] });
  amb.st.amb = ambKey;
  const eviter = (x, z) => !!interieurDe(x, z) || (Math.abs(x) < 10 && z > 70);
  rodeurs = creerRodeurs({ scene, sol: monde.sol, qualite: Q0, dansIle, eviter });
  setLoad('Placement des points et des gaufres…', 84); await tick();
  buildPlayerTextures(); player = creerPerso(persoD(), lireSkin()); player.g.scale.setScalar(0.9); scene.add(player.g);
  blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.4, depthWrite: false })); scene.add(blob);
  lampe = new THREE.SpotLight('#fff2d8', 0, 30, 0.42, 0.55, 1.4); lampe.castShadow = false; scene.add(lampe, lampe.target);
  if (!PERF) { const g = new THREE.ConeGeometry(2.6, 9, 24, 1, true); g.translate(0, -4.5, 0); g.rotateX(-Math.PI / 2); cone = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#fff0d0', transparent: true, opacity: 0.045, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); cone.visible = false; scene.add(cone); }
  await buildPoints(); buildGaufres(); buildCollect();
  setLoad('Dernières finitions…', 94); await tick();
  fondCarte = monde.dessinerFond(512);
  spawn(); updateChips(); updateProgress(); setControle(controle);
  Api.entrer();
}
function creterTextures(){ return creerTextures({ taille: PERF ? 256 : 512, grand: Q0 === 'qualite' ? 1024 : PERF ? 256 : 512, aniso: maxAniso }); }
async function demarrer(){
try {
  await build();
  document.body.classList.add('ready'); state = 'play'; renderer.domElement.focus();
  const rep = store.repriseSt; if (rep) { delete store.repriseSt; saveStore(); }
  if (rep && Date.now() - rep.t < 60000) { P.pos.set(rep.x, rep.y, rep.z); P.vy = 0; P.facing = rep.f; camYaw = rep.yaw; normal.t = rep.normal || 0; U.uEnvers.value = normal.t > 0 ? 0 : 1; toast('Mode ' + QNOM[quality] + ' activé.'); }
  else {
    const n = points.filter(p => !p.portal).length;
    toast(`Bienvenue à Hawkins… dans le Monde à l’envers. ${n} anecdotes t’attendent. Une gaufre ramène la ville à la normale ; F allume la lampe torche.`, 8000);
    announce(`Arrivée à Hawkins, dans le Monde à l’envers. ${n} anecdotes à découvrir, puis l’objet-portail. Les gaufres ramènent le Hawkins normal pendant une minute.`);
  }
  cull(true); frame();
} catch (err) { console.error(err); showNoGL(); }
}
demarrer();
/* ---------- optimisation : n'afficher que ce qui est utile ---------- */
// morceaux de décor hors de la distance d'affichage masqués, arbres simplifiés au loin, passants lointains figés
let nCull = 0;
function cull(force = false){
  if (!force && ++nCull % 6) return;
  const cx = camera.position.x, cz = camera.position.z;
  for (const m of DECOUPE) { const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const b = g.boundingSphere; m.visible = Math.hypot(b.center.x - cx, b.center.z - cz) - b.radius < DRAW; }
  for (const v of monde.vegetation) { const d = Math.hypot(v.x - cx, v.z - cz), e = d > DRAW + 34 ? 0 : d < LOD + 34 ? 1 : 2; if (e !== v.etat) { v.etat = e; for (const m of v.proche) m.visible = e === 1; for (const m of v.loin) m.visible = e === 2; } }
  for (const c of veh.roulantes) c.g.visible = Math.hypot(c.x - cx, c.z - cz) < DRAW;
}
// résolution dynamique : si l'image met trop de temps à sortir, on calcule moins de pixels (et on remonte quand ça va mieux)
let echelle = 1, tRes = 0, sRes = 0, nRes = 0;
function resolutionDynamique(brut){
  if (brut > 1) return; sRes += brut; nRes++; tRes += brut;
  if (tRes < 1.5) return;
  const ms = sRes / nRes * 1000; tRes = sRes = nRes = 0;
  let e = echelle;
  if (ms > 21) e = Math.max(0.55, 0.5 / pixelRatio(), echelle - (ms > 32 ? 0.15 : 0.08)); // jamais sous un demi-pixel else if (ms < 15.5 && echelle < 1) e = Math.min(1, echelle + 0.05);
  if (e !== echelle) { echelle = e; renderer.setPixelRatio(pixelRatio() * echelle); renderer.setSize(innerWidth, innerHeight); amb.taille(innerWidth, innerHeight); }
}
let tCarte = -1;
function frame(){
  requestAnimationFrame(frame);
  const brut = clock.getDelta(), dt = Math.min(0.05, brut); tm += dt;
  resolutionDynamique(brut);
  const menuPad = manette.lire() ? gererManette(dt) : false;
  if (state === 'play') { const ax = P.pos.x, az = P.pos.z; updatePlayer(dt, tm, menuPad); const d = Math.hypot(P.pos.x - ax, P.pos.z - az); if (d < 3) ajouterStat('distance', d); } else if (state === 'warp') updateWarp(dt);
  const E = U.uEnvers.value;
  veh.majRoulantes(dt, tm, E, state === 'play' ? P.pos : null);
  gens.maj(dt, tm, E, P.pos, camera.position, Math.min(DRAW, 110));
  rodeurs.maj(dt, tm, state === 'play' ? E : Math.min(E, 0.5), { x: P.pos.x, z: P.pos.z, dedans: !!dedans }, lampeInfo, frayeur, (nom, r) => { const dx = r.x - P.pos.x, dz = r.z - P.pos.z; SonsST.joue(nom, { pan: (dx * Math.cos(camYaw) - dz * Math.sin(camYaw)) / Math.max(4, Math.hypot(dx, dz)), vol: clamp(1.4 - Math.hypot(dx, dz) / 20, 0.2, 1) }); });
  updateCamera(dt, tm); updateWorld(dt, tm); majSynthe(dt);
  amb.maj(dt, tm, E, camera, P.pos, dedans || nearInterieur(), (n) => SonsST.joue(n, { vol: 0.9 }));
  SonsST.ambiance(E, AMB[ambKey].nuit);
  if (tm - tCarte > 0.1) { tCarte = tm; drawMap(tm); } // la carte n'a pas besoin de 60 images par seconde
  cull();
  amb.rendre(clamp(frayeurT, 0, 1));
}
function nearInterieur(){ let b = null, bd = 14; for (const it of monde.interieurs) { const [x, z] = it.rep.w(0, -it.d / 2), d = Math.hypot(x - P.pos.x, z - P.pos.z); if (d < bd) { bd = d; b = it; } } return b; }

// outils communs : bouton de retour à l'île, barre de progression, pages Progression et Anecdotes des réglages, langue
installerExtras({ slug: SLUG, hall: CONFIG.hall, store, saveStore, parcours: () => parcours, saveParcours, ouvrir: s => openW(s), fermer: silencieux => closeW(silencieux), partir: () => partir('hall') });
