/* Multivers Escape · lien entre le jeu et l'API PHP du parcours (dossier api/ du site).
   Quand l'API répond, le parcours est enregistré dans la base : création au clic sur « Jouer », entrée dans chaque univers,
   fin avec « Terminer le parcours ». Le jeton de session voyage dans un cookie HttpOnly (RG01) : le JavaScript ne le voit jamais.
   Sans serveur PHP (Live Server, double-clic), les appels échouent sans bruit et le jeu reste entièrement local. */

// Adresse de l'API, relative aux pages du jeu. null : jeu 100 % local.
// Jeu ouvert avec Live Server et API sous WAMP/MAMP : mettre l'adresse complète, ex. 'http://localhost/sae301/api',
// et ajouter l'adresse de Live Server dans api.origines de app/config/config.local.php.
export const API = 'api';

export const apiDisponible = () => !!API && /^https?:$/.test(location.protocol);

/** true pour un identifiant donné par la base (nombre), false pour un parcours resté local ('local-…'). */
export const idServeur = id => Number.isInteger(id) || /^\d+$/.test(String(id ?? ''));

/** Appel JSON à l'API. Renvoie le JSON de la réponse ; lève une erreur (avec .statut) si l'API refuse ou ne répond pas. */
export async function appelApi(methode, chemin, corps, delai = 4000){
  const ctl = new AbortController(), minuteur = setTimeout(() => ctl.abort(), delai);
  try {
    const r = await fetch(API + chemin, {
      method: methode, credentials: 'include', signal: ctl.signal,
      headers: corps === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: corps === undefined ? undefined : JSON.stringify(corps)
    });
    const donnees = r.status === 204 ? null : await r.json().catch(e => { if (e.name === 'AbortError') throw e; return null; });
    if (!r.ok) throw Object.assign(new Error(donnees?.erreur?.message || `API ${r.status}`), { statut: r.status, donnees });
    return donnees;
  } finally { clearTimeout(minuteur); }
}
