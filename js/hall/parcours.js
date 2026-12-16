/* Multivers Escape · parcours anonyme (RG01 à RG03)
   Stocké dans localStorage sous la même clé que les pages d'univers ; expire après 30 min d'inactivité. */

import { nouveauParcours } from '../commun/stats.js';

export const PKEY = 'multivers-parcours';
export function loadParcours(){ try { const p = JSON.parse(localStorage.getItem(PKEY) || 'null'); return p && p.statut !== 'termine' && Date.now() - (p.maj || 0) < 30 * 60 * 1000 ? p : null; } catch (e) { return null; } }
export function saveParcours(p){ p.maj = Date.now(); try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch (e) {} }
export function entrerUnivers(slug, mode = 'guide', densite = 'essentiel'){
  let p = loadParcours();
  if (!p) { try { if ((JSON.parse(localStorage.getItem(PKEY) || 'null') || {}).statut === 'termine') nouveauParcours(); } catch (e) {} }
  if (!p) p = { id: 'local-' + Math.random().toString(36).slice(2, 10), entree: slug, visites: [], reactions: {}, decouvertes: [], avis: {}, statut: 'en_cours', debut: Date.now() };
  p.mode = mode; p.densite = densite;
  if (!p.visites.includes(slug)) p.visites.push(slug);
  saveParcours(p); return p;
}
