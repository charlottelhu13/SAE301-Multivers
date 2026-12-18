/* API REST du cahier des charges (partie 6).
   Si CONFIG.api est renseigné, les appels partent vers le serveur PHP ; sinon tout est calculé en local
   avec les mêmes règles de gestion, à partir de data/mario.json. Si l'API ne répond pas, les lectures reprennent
   les données locales et les envois sont gardés puis renvoyés plus tard (envoyer(), js/commun/api.js). */
import { CONFIG } from '../config.js';
import { appelApi, envoyer, renvoyerEnAttente } from '../../commun/api.js';
import { DATA } from '../data.js';
import { SLUG } from './state.js';
import { parcours, uni } from './store.js';

// fetch en async/await, délai limité, code HTTP dans l'erreur ; les envois gardés partent d'abord (js/commun/api.js)
async function call(method, path, body){ await renvoyerEnAttente(); return appelApi(method, path, body); }
const tryApi = async (fn, fallback) => { if (CONFIG.api) { try { return await fn(); } catch (e) { console.warn(e); } } return fallback(); };

/** RG09 + RG10 : anecdotes communes et conditionnelles (univers d'entrée), filtrées par densité, triées par priorité, 3 ou 5 au maximum */
export function filtrerAnecdotes(list){
  const ok = list.filter(a => a.actif && (!a.univers_entree || a.univers_entree === parcours.entree) && (parcours.densite === 'riche' || a.densite === 'essentiel'));
  ok.sort((a, b) => a.priorite - b.priorite);
  return ok.slice(0, parcours.densite === 'riche' ? 5 : 3);
}

/** RG04 à RG08 en local (démarrage à froid : liens suivis moins de 20 fois, seul le poids admin compte).
    Mode guidé : 1 univers proposé ; mode exploration : 2 au choix. */
export function calculerSuivants(n){
  const liens = DATA.liens[SLUG] || {};
  return Object.entries(liens)
    .filter(([s]) => !parcours.visites.includes(s) && s !== parcours.entree && s !== SLUG)
    .sort((a, b) => b[1] - a[1]).slice(0, n)
    .map(([s, w]) => ({ slug: s, nom: uni(s).nom, couleur: uni(s).couleur, score: w }));
}

export const Api = {
  /** GET /univers/{slug}/scene?parcours={id} */
  scene: () => tryApi(() => call('GET', `/univers/${SLUG}/scene?parcours=${encodeURIComponent(parcours.id)}`).then(sc => ({ points: DATA.points, anecdotes: sc.anecdotes })),
    () => ({ points: DATA.points, anecdotes: filtrerAnecdotes(DATA.anecdotes) })),
  /** POST /parcours/{id}/univers */
  entrer: () => tryApi(() => envoyer('POST', `/parcours/${parcours.id}/univers`, { slug: SLUG, depuis: new URLSearchParams(location.search).get('retour') }), () => null),
  /** POST /anecdotes/{id}/reaction */
  reaction: (id, r) => tryApi(() => envoyer('POST', `/anecdotes/${id}/reaction`, { reaction: r }), () => null),
  /** POST /univers/{slug}/avis (RG11 à RG13 : une note par univers et par parcours, publiée après modération) */
  avis: (note, texte, pseudo) => CONFIG.api ? envoyer('POST', `/univers/${SLUG}/avis`, { note, texte, pseudo }) : Promise.resolve({ statut: 'en_attente' }),
  listeAvis: () => tryApi(() => call('GET', `/univers/${SLUG}/avis`), () => []),
  /** GET /parcours/{id}/suivant */
  suivant: () => tryApi(() => call('GET', `/parcours/${parcours.id}/suivant?depuis=${SLUG}`), () => calculerSuivants(parcours.mode === 'exploration' ? 2 : 1))
};
