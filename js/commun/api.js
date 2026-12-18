/* Multivers Escape · lien entre le jeu et l'API PHP (dossier api/ du site), avec fetch en async/await.
   Quand l'API répond, le parcours est enregistré dans la base : création au clic sur « Jouer », entrée dans chaque univers,
   anecdotes lues dans la base, réactions, avis, objets ramassés, univers suivant, fin avec « Terminer le parcours ».
   Le jeton de session voyage dans un cookie HttpOnly (RG01) : le JavaScript ne le voit jamais.

   Si l'API ne répond pas, le jeu continue :
   - chaque appel abandonne au bout de 6 secondes (appelApi) ; après un appel sans réponse, les suivants n'attendent plus
     pendant 30 secondes (disjoncteur) : le jeu bascule tout de suite sur ses données locales ;
   - les lectures (scène, univers suivant, avis publiés, statistiques) reprennent les données locales de data/*.json ;
   - les envois qui ne doivent pas se perdre (entrée, réaction, avis, objet, fin) passent par envoyer() : gardés dans
     le navigateur, ils repartent dès que l'API répond de nouveau (renvoyerEnAttente(), à chaque page) ;
   - sans serveur PHP du tout (Live Server, double-clic), le parcours reste local du début à la fin. */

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

/* Hébergeur qui ignore api/.htaccess (pas de réécriture d'adresses) : /api/univers y répond 404 avec une page HTML.
   On essaie alors /api/index.php/univers, puis /api/index.php?route=/univers ; la forme qui marche est gardée pour la visite. */
const FORMES = ['', '/index.php', '/index.php?route='];
let forme = (() => { try { return Math.max(0, FORMES.indexOf(sessionStorage.getItem('multivers-api-forme') ?? '')); } catch (e) { return 0; } })();
/** Adresse complète d'une route de l'API (ex. '/univers/mario/avis?x=1'), dans la forme qui marche chez l'hébergeur. */
export function urlApi(chemin){
  const f = FORMES[forme];
  if (!f.endsWith('=')) return adresseApi() + f + chemin;
  const [route, requete] = chemin.split('?');
  return adresseApi() + f + encodeURIComponent(route) + (requete ? '&' + requete : '');
}
/** fetch vers l'API ; une page « 404 » du serveur (pas le JSON de l'API) fait essayer la forme d'adresse suivante. */
export async function fetchApi(chemin, options){
  for (;;) {
    const r = await fetch(urlApi(chemin), options);
    const html = r.status === 404 && !(r.headers.get('content-type') || '').includes('json');
    if (!html || forme >= FORMES.length - 1) return r;
    forme++;
    try { sessionStorage.setItem('multivers-api-forme', FORMES[forme]); } catch (e) {}
  }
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

// Disjoncteur : après un appel sans réponse (ou une erreur 5xx), on considère l'API hors ligne pendant 30 s.
const PAUSE_HORS_LIGNE = 30000;
let horsLigneJusqua = 0;

/** Appel JSON à l'API (fetch en async/await). Renvoie le JSON de la réponse ;
    lève une erreur avec .statut (code HTTP, ou 0 sans réponse) si l'API refuse ou ne répond pas. */
export async function appelApi(methode, chemin, corps, delai = 6000){
  if (Date.now() < horsLigneJusqua) throw Object.assign(new Error('API hors ligne'), { statut: 0 });
  const ctl = new AbortController(), minuteur = setTimeout(() => ctl.abort(), delai);
  try {
    const r = await fetchApi(chemin, {
      method: methode, credentials: 'include', signal: ctl.signal,
      headers: corps === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: corps === undefined ? undefined : JSON.stringify(corps)
    });
    const donnees = r.status === 204 ? null : await r.json().catch(e => { if (e.name === 'AbortError') throw e; return null; });
    if (r.status >= 500) horsLigneJusqua = Date.now() + PAUSE_HORS_LIGNE;
    if (!r.ok) throw Object.assign(new Error(donnees?.erreur?.message || `API ${r.status}`), { statut: r.status, donnees });
    horsLigneJusqua = 0;
    return donnees;
  } catch (e) {
    if (!e.statut) { horsLigneJusqua = Date.now() + PAUSE_HORS_LIGNE; e.statut = 0; } // pas de réponse : réseau coupé ou délai dépassé
    throw e;
  } finally { clearTimeout(minuteur); }
}

/* ------------------------------------------------------------------ envois gardés si l'API ne répond pas */

const CLE_ATTENTE = 'multivers-api-attente', MAX_ATTENTE = 100;
const lireAttente = () => { try { const l = JSON.parse(localStorage.getItem(CLE_ATTENTE) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } };
const ecrireAttente = l => { try { if (l.length) localStorage.setItem(CLE_ATTENTE, JSON.stringify(l.slice(-MAX_ATTENTE))); else localStorage.removeItem(CLE_ATTENTE); } catch (e) {} };
const garder = (methode, chemin, corps) => ecrireAttente([...lireAttente(), { methode, chemin, corps: corps ?? null, date: Date.now() }]);

/** true si le serveur n'a pas répondu (réseau coupé, délai dépassé, erreur 5xx) : on pourra réessayer.
    Un refus (4xx : déjà noté, parcours expiré, donnée invalide) est définitif. */
export const injoignable = e => !e || !e.statut || e.statut >= 500;

/** Nombre d'envois en attente (pour les tests et l'affichage). */
export const enAttente = () => lireAttente().length;

let renvoi = null;
/** Renvoie, dans l'ordre, les envois gardés. S'arrête au premier échec de réseau ; un envoi refusé est abandonné. */
export function renvoyerEnAttente(){
  if (!apiDisponible() || !lireAttente().length) return Promise.resolve(0);
  renvoi ??= (async () => {
    let envoyes = 0;
    for (let l = lireAttente(); l.length; l = lireAttente()) {
      const { methode, chemin, corps } = l[0];
      try { await appelApi(methode, chemin, corps ?? undefined); envoyes++; }
      catch (e) {
        if (injoignable(e)) break;
        console.info('Multivers Escape : envoi en attente refusé par l’API.', chemin, e.message);
      }
      ecrireAttente(lireAttente().slice(1));
    }
    return envoyes;
  })().finally(() => { renvoi = null; });
  return renvoi;
}

/**
 * Écriture qui ne doit pas se perdre (entrée dans un univers, réaction, avis, objet, fin du parcours).
 * Renvoie la réponse de l'API, ou { differe: true } si elle n'a pas répondu : l'envoi est gardé et repartira plus tard.
 * Lève une erreur (avec .statut et le message de l'API) si l'API refuse.
 */
export async function envoyer(methode, chemin, corps){
  if (lireAttente().length) await renvoyerEnAttente();
  if (lireAttente().length) { garder(methode, chemin, corps); return { differe: true }; } // garder l'ordre des envois
  try { return await appelApi(methode, chemin, corps); }
  catch (e) {
    if (!injoignable(e)) throw e;
    garder(methode, chemin, corps);
    console.info('Multivers Escape : API injoignable, envoi gardé pour plus tard.', chemin);
    return { differe: true };
  }
}
