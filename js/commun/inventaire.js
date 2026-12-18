/* Multivers Escape · inventaire commun à toutes les pages
   Objets à collectionner : un objet de chaque univers s'est perdu dans un AUTRE univers
   (le multivers se mélange). L'inventaire est gardé dans le navigateur (localStorage) et
   partagé entre le hall et les scènes d'univers.

   Pour ajouter la récupération dans une scène : import { ajouterObjet } from '../commun/inventaire.js';
   puis ajouterObjet('identifiant') quand le joueur ramasse l'objet.
   Quand le parcours a été créé par l'API, l'objet est aussi enregistré dans la base (POST /api/parcours/{id}/objets). */
import { apiDisponible, appelApi, idServeur } from './api.js';

export const NOMS = { hall: 'Hall des portails', minecraft: 'Minecraft', mario: 'Mario', 'rick-morty': 'Rick & Morty', backrooms: 'Backrooms', 'stranger-things': 'Stranger Things', 'totally-spies': 'Totally Spies' };
export const COULEURS = { hall: '#7fd0ff', minecraft: '#5DBB46', mario: '#E52521', 'rick-morty': '#97CE4C', backrooms: '#E5D27A', 'stranger-things': '#FF8A3D', 'totally-spies': '#FF4FB4' };

// origine = univers d'où vient l'objet ; lieu = endroit où il est caché
export const OBJETS = [
  { id: 'poisson-cubique', nom: 'Poisson en blocs', origine: 'minecraft', lieu: 'hall' },
  { id: 'eau-amande', nom: 'Bouteille d’eau d’amande', origine: 'backrooms', lieu: 'minecraft' },
  { id: 'poudrier', nom: 'Poudrier-gadget', origine: 'totally-spies', lieu: 'backrooms' },
  { id: 'piece-etoile', nom: 'Pièce d’or étoilée', origine: 'mario', lieu: 'totally-spies' },
  { id: 'gaufre', nom: 'Gaufre surgelée', origine: 'stranger-things', lieu: 'mario' },
  { id: 'fiole-verte', nom: 'Fiole de liquide vert', origine: 'rick-morty', lieu: 'stranger-things' },
];
export const OUTILS = [{ id: 'canne', nom: 'Canne à pêche', lieu: 'hall' }];

const KEY = 'multivers-inventaire';
export function lire(){
  try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && v.objets) return { objets: v.objets, outils: v.outils || {} }; } catch (e) {}
  return { objets: {}, outils: {} };
}
function ecrire(inv, quoi){
  try { localStorage.setItem(KEY, JSON.stringify(inv)); } catch (e) {}
  window.dispatchEvent(new CustomEvent('multivers:inventaire', { detail: { ...compte(inv), quoi } }));
}
export const possede = id => !!lire().objets[id];
export const objet = id => OBJETS.find(o => o.id === id);
export function compte(inv = lire()){ return { n: OBJETS.filter(o => inv.objets[o.id]).length, total: OBJETS.length }; }
// renvoie true si l'objet est nouveau
export function ajouterObjet(id){
  const inv = lire(); if (inv.objets[id] || !objet(id)) return false;
  inv.objets[id] = Date.now(); ecrire(inv, id);
  enregistrerDansLaBase(id);
  return true;
}
function enregistrerDansLaBase(id){
  if (!apiDisponible()) return;
  let p = null; try { p = JSON.parse(localStorage.getItem('multivers-parcours') || 'null'); } catch (e) {}
  if (p && idServeur(p.id) && p.statut !== 'termine') appelApi('POST', `/parcours/${p.id}/objets`, { code: id })
    .catch(e => console.info('Multivers Escape : objet non enregistré dans la base.', e.message));
}
export function setOutil(id, on){ const inv = lire(); if (on) inv.outils[id] = true; else delete inv.outils[id]; ecrire(inv, id); }

/* ---------- icônes (pixel art en SVG, aucune image externe) ---------- */
const px = (rows, pal) => { const w = Math.max(...rows.map(r => r.length)), h = rows.length, m = Math.max(w, h), ox = (m - w) / 2, oy = (m - h) / 2; let r = '';
  rows.forEach((row, y) => [...row].forEach((c, x) => { if (c !== '.') r += `<rect x="${x + ox}" y="${y + oy}" width="1.02" height="1.02" fill="${pal[c]}"/>`; }));
  return { svg: r, m }; };
const ICONES = {
  'poisson-cubique': px(['............', '..ddd.......', '.dbbbbbd..tt', 'dbebbcbbb.tt', 'dbbbbbbbbtt.', '.lllllllb.tt', '..lll.....tt', '............'], { d: '#7a5f40', b: '#b59a73', c: '#8a6f4f', e: '#1b1b1b', l: '#dccaa6', t: '#6b5236' }),
  'eau-amande': px(['....ww....', '....ww....', '...cccc...', '..pppppp..', '..pppppp..', '..yyyyyy..', '..ybbbby..', '..yyyyyy..', '..pppppp..', '..pppppp..', '...pppp...'], { w: '#ffffff', c: '#d9d9d9', p: '#f2ead0', y: '#d8c46e', b: '#7a6a2e' }),
  'poudrier': px(['...pppp...', '.ppqqqqpp.', 'ppqqmmqqpp', 'pqqmwmmqqp', 'pqqmmmmqqp', 'ppqqmmqqpp', '.ppqqqqpp.', '...pppp...'], { p: '#d93a96', q: '#ff4fb4', m: '#3bffb0', w: '#ffffff' }),
  'piece-etoile': px(['...oooo...', '.oyyyyyyo.', 'oyyyssyyyo', 'oyssssssyo', 'oyysssyyyo', 'oyyssssyyo', 'oysyyyysyo', '.oyyyyyyo.', '...oooo...'], { o: '#b37a00', y: '#f8b800', s: '#fff1a0' }),
  'gaufre': px(['gggggggggg', 'gdgdgdgdgg', 'gggggggggg', 'gdgdgdgdgg', 'gggggggggg', 'gdgdgdgdgg', 'gggggggggg', 'gdgdgdgdgg', 'gggggggggg'], { g: '#e0a84f', d: '#a86f22' }),
  'fiole-verte': px(['...kk...', '...gg...', '...gg...', '..gllg..', '.glllfg.', 'gllflllg', 'glllllfg', '.gggggg.'], { k: '#8a5a32', g: '#d7f2c8', l: '#97ce4c', f: '#e9ffc2' }),
  canne: px(['..........ww', '.........w..', '........b..w', '.......b...w', '......b....w', '.....b.....r', '....b.......', '...b........', '..mm........', '.mm.........'], { b: '#d9b66a', m: '#9aa3ad', w: '#f2f2f2', r: '#e8352f' }),
};
export const icone = (id, size = 48) => { const i = ICONES[id] || { svg: '', m: 1 }; return `<svg viewBox="0 0 ${i.m} ${i.m}" width="${size}" height="${size}" aria-hidden="true" shape-rendering="crispEdges">${i.svg}</svg>`; };

/* ---------- panneau d'inventaire (la mise en forme vient du CSS de chaque page) ---------- */
export function rendreInventaire(el){
  const inv = lire(), { n, total } = compte(inv);
  const cases = OBJETS.map(o => {
    const ok = !!inv.objets[o.id];
    return `<li class="inv-case ${ok ? 'trouve' : 'manque'}" tabindex="0" style="--c:${COULEURS[o.origine]}">
      <span class="inv-icone">${icone(o.id)}${ok ? '' : '<b>?</b>'}</span>
      <span class="inv-txt"><b class="inv-nom">${ok ? o.nom : 'Objet mystère'}</b>
      <span class="inv-orig">Objet de <i>${NOMS[o.origine]}</i></span>
      <span class="inv-lieu">${ok ? 'Trouvé dans : ' + NOMS[o.lieu] : 'Caché dans : ' + NOMS[o.lieu]}</span></span></li>`;
  }).join('');
  const outils = OUTILS.filter(o => inv.outils[o.id]).map(o => `<li class="inv-outil">${icone(o.id, 32)}<span><b>${o.nom}</b> · équipée</span></li>`).join('') || '<li class="inv-vide">Aucun outil pour l’instant.</li>';
  el.innerHTML = `<div class="inv-tete"><h2 id="invT" tabindex="-1">Inventaire</h2><span class="inv-compte">${n} / ${total}</span></div>
    <p class="inv-intro">Objets à collectionner : un objet de chaque univers s’est perdu dans un autre univers. Retrouve-les tous !</p>
    <ul class="inv-grille">${cases}</ul>
    <h3 class="inv-sous">Outils</h3><ul class="inv-outils">${outils}</ul>`;
  return { n, total };
}
