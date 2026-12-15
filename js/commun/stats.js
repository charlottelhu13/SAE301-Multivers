/* Petites statistiques de jeu du parcours en cours (distance, sauts, poissons…), communes à toutes les pages.
   Gardées dans le localStorage (clé multivers-stats), remises à zéro quand on recommence un parcours. */

const KEY = 'multivers-stats';
let cache = null, minuteur = null;

export function lireStats(){
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { cache = {}; }
  return cache;
}
function ecrire(){ minuteur = null; try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) {} }
// appelée souvent (distance à chaque image) : l'écriture est regroupée toutes les 2 s
export function ajouterStat(cle, n = 1){
  lireStats(); cache[cle] = (cache[cle] || 0) + n;
  if (!minuteur) minuteur = setTimeout(ecrire, 2000);
}
// nouveau parcours après un parcours terminé : objets et statistiques repartent de zéro
export function nouveauParcours(){ viderStats(); try { localStorage.removeItem('multivers-inventaire'); } catch (e) {} }
export function viderStats(){ cache = {}; clearTimeout(minuteur); minuteur = null; try { localStorage.removeItem(KEY); } catch (e) {} }
addEventListener('pagehide', () => { if (minuteur) { clearTimeout(minuteur); ecrire(); } });
