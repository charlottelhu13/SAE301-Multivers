/* Préférences, parcours et progression, enregistrés dans le navigateur (localStorage)
   - multivers-hall     : préférences partagées avec le hall (ambiance, qualité, son…)
   - multivers-parcours : parcours anonyme partagé avec le hall et les autres univers (RG01 à RG03)
   - multivers-totally-spies : progression propre à cet univers (gadgets, diamants, objet en main, missions réussies), liée au parcours */
import { DATA } from '../data.js';
import { SLUG } from './state.js';

const read = (k, def) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? def; } catch (e) { return def; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* navigation privée : on continue sans sauvegarde */ } };

/* ---------- préférences ---------- */
export const prefs = read('multivers-hall', {});
prefs.reduce ??= matchMedia('(prefers-reduced-motion: reduce)').matches;
prefs.quality = prefs.quality === 'basse' ? 'basse' : 'haute';
prefs.amb = ['jour', 'aurore', 'nuit'].includes(prefs.amb) ? prefs.amb : 'jour';
prefs.sound = prefs.sound !== false;
prefs.music = prefs.music !== false;
export const savePrefs = () => write('multivers-hall', prefs);

/* ---------- parcours (RG01 : anonyme ; RG02 : univers d'entrée ; RG03 : 30 min d'inactivité) ---------- */
const qs = new URLSearchParams(location.search);
const SLUGS = DATA.univers_liste.map(u => u.slug);
const normMode = m => (m === 'exploration' || m === 'explorateur') ? 'exploration' : (m === 'guide' || m === 'destin') ? 'guide' : null;
const normDens = d => d === 'riche' || d === 'essentiel' ? d : null;

let p = read('multivers-parcours', null);
if (!p || p.statut === 'termine' || Date.now() - (p.maj || 0) > 30 * 60 * 1000) {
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
p.courant = SLUG;
export const parcours = p;
export const saveParcours = () => { parcours.maj = Date.now(); write('multivers-parcours', parcours); };
saveParcours();

/* ---------- progression dans l'univers Totally Spies ---------- */
let prog = read('multivers-totally-spies', null);
if (!prog || prog.parcours !== parcours.id) prog = { parcours: parcours.id, gadgets: [], pieces: 0, ramassees: [], objet: null, resolus: [], etapes: {} };
export const progress = prog;
export const saveProgress = () => write('multivers-totally-spies', progress);

/* ---------- petits accès ---------- */
export const uni = s => DATA.univers_liste.find(u => u.slug === s) || { slug: s, nom: s, couleur: '#ffffff' };
export const MODES = { guide: 'Mode guidé', exploration: 'Mode exploration' };
