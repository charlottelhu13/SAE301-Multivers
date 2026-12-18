/* Choix des listes déroulantes (univers, scènes, points), lus dans l'API et gardés jusqu'au prochain enregistrement. */
import { api } from './api.js';

const cache = new Map();
const lire = chemin => {
  if (!cache.has(chemin)) cache.set(chemin, api('GET', chemin).catch(e => { cache.delete(chemin); throw e; }));
  return cache.get(chemin);
};

export const universListe = () => lire('/admin/univers');
export const viderOptions = () => cache.clear();

const option = (valeur, texte) => Object.assign(document.createElement('option'), { value: String(valeur), textContent: texte });
function groupe(libelle, options) {
  const g = document.createElement('optgroup');
  g.label = libelle;
  g.append(...options);
  return g;
}
/** Regroupe les éléments par univers (optgroup), dans l'ordre des portails. */
async function parUnivers(elements, valeur, texte) {
  const noms = Object.fromEntries((await universListe()).map(u => [u.slug, u.nom]));
  const groupes = new Map();
  for (const e of elements) {
    if (!groupes.has(e.univers)) groupes.set(e.univers, []);
    groupes.get(e.univers).push(option(valeur(e), texte(e)));
  }
  return [...groupes].map(([slug, opts]) => groupe(noms[slug] ?? slug, opts));
}

const SOURCES = {
  univers: async () => (await universListe()).map(u => option(u.id, u.actif ? u.nom : `${u.nom} (inactif)`)),
  slugs: async () => (await universListe()).map(u => option(u.slug, u.nom)),
  scenes: async () => parUnivers(await lire('/admin/scenes'), s => s.id, s => s.titre),
  points: async () => parUnivers(await lire('/admin/points'), p => p.id, p => `${p.scene} · ${p.libelle} (${p.code})`),
};

/** Remplit chaque <select data-options="…"> du formulaire ; data-vide ajoute un premier choix « aucun » (valeur vide). */
export async function remplirListes(form) {
  for (const select of form.querySelectorAll('select[data-options]')) {
    const options = await SOURCES[select.dataset.options]();
    select.replaceChildren(...(select.dataset.vide !== undefined ? [option('', select.dataset.vide)] : []), ...options);
  }
}
