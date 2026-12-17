/* Préférences, parcours et progression, enregistrés dans le navigateur (localStorage)
   - multivers-hall     : préférences partagées avec le hall (ambiance, qualité, son…)
   - multivers-parcours : parcours anonyme partagé avec le hall et les autres univers (RG01 à RG03)
   - multivers-mario    : progression propre à cet univers (lunes, pouvoirs, pièces), liée au parcours */
import { DATA } from '../data.js';
import { SLUG } from './state.js';
import { nouveauParcours } from '../../commun/stats.js';

const read = (k, def) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? def; } catch (e) { return def; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* navigation privée : on continue sans sauvegarde */ } };

/* ---------- préférences ---------- */
export const prefs = read('multivers-hall', {});
prefs.reduce ??= matchMedia('(prefers-reduced-motion: reduce)').matches;
// graphismes communs à tout le site : « qualite », « equilibre » (ancien « économe »), « performance » (petites configs)
export const QNOM = { qualite: 'Qualité', equilibre: 'Équilibré', performance: 'Performance' };
const faible = (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2;
// lancement du jeu (nouvel onglet ou nouvelle visite) : qualité Équilibré ; ensuite, le choix du joueur est gardé d'une page à l'autre
try { if (!sessionStorage.getItem('multivers-qualite')) { sessionStorage.setItem('multivers-qualite', '1'); prefs.quality = 'equilibre'; delete prefs.qualiteDefaut; localStorage.setItem('multivers-hall', JSON.stringify({ ...JSON.parse(localStorage.getItem('multivers-hall') || '{}'), quality: 'equilibre' })); } } catch (e) {}
prefs.quality = QNOM[prefs.quality] ? prefs.quality : prefs.quality === 'haute' ? 'qualite' : prefs.quality === 'basse' ? 'equilibre' : faible ? 'performance' : 'equilibre';
export const PERF = prefs.quality === 'performance';   // fixé au chargement : textures réduites, sans anticrénelage
export const TQ = PERF ? 0.5 : 1;
prefs.amb = ['jour', 'aurore', 'nuit'].includes(prefs.amb) ? prefs.amb : 'jour';
prefs.sound = prefs.sons !== undefined ? prefs.sons !== false : prefs.sound !== false; // « Bruitages » est commun au hall et aux univers
prefs.music = prefs.music !== false;
export const savePrefs = () => { prefs.sons = prefs.sound; write('multivers-hall', { ...read('multivers-hall', {}), ...prefs }); };

/* ---------- parcours (RG01 : anonyme ; RG02 : univers d'entrée ; RG03 : 30 min d'inactivité) ---------- */
const qs = new URLSearchParams(location.search);
const SLUGS = DATA.univers_liste.map(u => u.slug);
const normMode = m => (m === 'exploration' || m === 'explorateur') ? 'exploration' : (m === 'guide' || m === 'destin') ? 'guide' : null;
const normDens = d => d === 'riche' || d === 'essentiel' ? d : null;

let p = read('multivers-parcours', null);
if (!p || p.statut === 'termine' || Date.now() - (p.maj || 0) > 30 * 60 * 1000) {
  if (p) nouveauParcours(); // parcours précédent fini ou expiré : objets et statistiques repartent de zéro
  const e = qs.get('entree');
  p = {
    id: 'local-' + Math.random().toString(36).slice(2, 10),
    mode: normMode(qs.get('mode')) || normMode(prefs.mode) || 'guide',
    densite: normDens(qs.get('densite')) || normDens(prefs.densite) || 'essentiel',
    entree: SLUGS.includes(e) ? e : SLUG,
    visites: [], reactions: {}, decouvertes: [], avis: {}, statut: 'en_cours', debut: Date.now()
  };
}
if (normMode(qs.get('mode'))) p.mode = normMode(qs.get('mode'));
if (normDens(qs.get('densite'))) p.densite = normDens(qs.get('densite'));
p.visites ||= []; p.reactions ||= {}; p.decouvertes ||= []; p.avis ||= {};
if (!p.visites.includes(SLUG)) p.visites.push(SLUG);
const precedent = p.courant; // univers d'où l'on arrive (rechargement de Mario : 'mario')
p.courant = SLUG;
export const parcours = p;
export const saveParcours = () => { parcours.maj = Date.now(); write('multivers-parcours', parcours); };
saveParcours();

/* ---------- progression dans l'univers Mario ---------- */
let prog = read('multivers-mario', null);
if (!prog || prog.parcours !== parcours.id) prog = { parcours: parcours.id, lunes: [], pouvoirs: [], pieces: 0, ramassees: [], blocs: [] };
// les pouvoirs trouvés restent acquis pour tout le parcours : on les retrouve en revenant dans Mario
void precedent;
export const progress = prog;
export const saveProgress = () => write('multivers-mario', progress);

/* ---------- petits accès ---------- */
export const uni = s => DATA.univers_liste.find(u => u.slug === s) || { slug: s, nom: s, couleur: '#ffffff' };
export const MODES = { guide: 'Mode guidé', exploration: 'Mode exploration' };
