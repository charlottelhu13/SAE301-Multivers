/* Multivers Escape · parcours anonyme (RG01 à RG03)
   Stocké dans localStorage sous la même clé que les pages d'univers ; expire après 30 min d'inactivité. */

import { nouveauParcours } from '../commun/stats.js';
import { apiDisponible, appelApi } from '../commun/api.js';

export const PKEY = 'multivers-parcours';
export function loadParcours(){ try { const p = JSON.parse(localStorage.getItem(PKEY) || 'null'); return p && p.statut !== 'termine' && Date.now() - (p.maj || 0) < 30 * 60 * 1000 ? p : null; } catch (e) { return null; } }
export function saveParcours(p){ p.maj = Date.now(); try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch (e) {} }
export function entrerUnivers(slug, mode = 'guide', densite = 'essentiel'){
  let p = loadParcours();
  if (!p) { try { if ((JSON.parse(localStorage.getItem(PKEY) || 'null') || {}).statut === 'termine') nouveauParcours(); } catch (e) {} }
  if (!p) p = { id: 'local-' + Math.random().toString(36).slice(2, 10), entree: slug, visites: [], reactions: {}, decouvertes: [], avis: {}, statut: 'en_cours', debut: Date.now() };
  p.mode = mode; p.densite = densite;
  if (!p.entree) p.entree = slug; // parcours créé par l'API au clic sur « Jouer » : le premier portail devient l'entrée (RG02)
  if (!p.visites.includes(slug)) p.visites.push(slug);
  saveParcours(p); return p;
}

/* Clic sur « Jouer » : le parcours anonyme est créé dans la base (POST /api/parcours) et le jeton part dans le cookie (RG01).
   On garde l'identifiant donné par la base ; sans API, le parcours sera créé en local au premier portail. */
export async function creerParcoursApi(mode, densite, preferences = {}){
  if (!apiDisponible()) return null;
  try {
    const d = await appelApi('POST', '/parcours', { mode, densite, preferences });
    let p = loadParcours();
    if (!p) {
      try { if ((JSON.parse(localStorage.getItem(PKEY) || 'null') || {}).statut === 'termine') nouveauParcours(); } catch (e) {}
      p = { entree: null, visites: [], reactions: {}, decouvertes: [], avis: {}, statut: 'en_cours', debut: Date.now() };
    }
    p.id = d.parcours.id; p.mode = mode; p.densite = densite;
    saveParcours(p); return p;
  } catch (e) { console.info('Multivers Escape : API indisponible, parcours gardé dans le navigateur.', e.message); return null; }
}
