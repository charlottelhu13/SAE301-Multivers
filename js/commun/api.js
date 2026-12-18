/* Multivers Escape · lien entre le jeu et l'API PHP (dossier api/ du site).
   Quand l'API répond, le parcours est enregistré dans la base : création au clic sur « Jouer », entrée dans chaque univers,
   anecdotes lues dans la base, réactions, avis, objets ramassés, fin avec « Terminer le parcours ».
   Le jeton de session voyage dans un cookie HttpOnly (RG01) : le JavaScript ne le voit jamais.
   Sans serveur PHP (Live Server, double-clic), les appels échouent sans bruit et le jeu reste entièrement local. */

// Adresse de l'API. null : le dossier api/ du même site, trouvé à partir de ce fichier (js/commun/ → ../../api),
// que la page soit index.html ou univers/<univers>.html.
// Jeu ouvert avec Live Server et API sous WAMP/MAMP : mettre l'adresse complète, ex. 'http://localhost/sae301/api',
// et ajouter l'adresse de Live Server dans api.origines de app/config/config.local.php.
const API_FIXE = null;

export const apiDisponible = () => /^https?:$/.test(location.protocol);

let base = null;
/** Adresse complète de l'API, sans « / » final (ex. http://localhost/sae301/api). */
export function adresseApi(){
  if (base === null) base = (API_FIXE || new URL('../../api', import.meta.url).href).replace(/\/$/, '');
  return base;
}

/** true pour un identifiant donné par la base (nombre), false pour un parcours resté local ('local-…'). */
export const idServeur = id => Number.isInteger(id) || /^\d+$/.test(String(id ?? ''));

/**
 * Adresse de l'API pour le CONFIG.api d'une page d'univers : seulement si le parcours en cours a été créé
 * par l'API (clic sur « Jouer » avec le serveur PHP). Sinon null : l'univers garde ses données locales.
 */
export function apiDuJeu(){
  if (!apiDisponible()) return null;
  try {
    const p = JSON.parse(localStorage.getItem('multivers-parcours') || 'null');
    return p && idServeur(p.id) && p.statut !== 'termine' ? adresseApi() : null;
  } catch (e) { return null; }
}

/** Appel JSON à l'API. Renvoie le JSON de la réponse ; lève une erreur (avec .statut) si l'API refuse ou ne répond pas. */
export async function appelApi(methode, chemin, corps, delai = 4000){
  const ctl = new AbortController(), minuteur = setTimeout(() => ctl.abort(), delai);
  try {
    const r = await fetch(adresseApi() + chemin, {
      method: methode, credentials: 'include', signal: ctl.signal,
      headers: corps === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: corps === undefined ? undefined : JSON.stringify(corps)
    });
    const donnees = r.status === 204 ? null : await r.json().catch(e => { if (e.name === 'AbortError') throw e; return null; });
    if (!r.ok) throw Object.assign(new Error(donnees?.erreur?.message || `API ${r.status}`), { statut: r.status, donnees });
    return donnees;
  } finally { clearTimeout(minuteur); }
}
