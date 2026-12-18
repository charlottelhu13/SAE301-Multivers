/* Client de l'API du back-office : fetch en async/await, JSON, cookie de session, jeton CSRF sur chaque modification. */
const meta = nom => document.querySelector(`meta[name="${nom}"]`)?.content ?? null;

/** Adresse de l'API, écrite par admin/index.php (ex. /sae301/api). */
export const BASE = meta('multivers-api') ?? '../api';
let jetonCsrf = meta('multivers-csrf');

/** Erreur renvoyée par l'API : statut HTTP, message lisible, et champ fautif s'il y en a un (422). */
export class ErreurApi extends Error {
  constructor(statut, message, champ = null) {
    super(message);
    this.statut = statut;
    this.champ = champ;
  }
}

/* Hébergeur qui ignore api/.htaccess : /api/admin/moi y répond 404 en page HTML ; on essaie /api/index.php/admin/moi,
   puis /api/index.php?route=/admin/moi. La forme qui marche est gardée pour la visite (la même que pour le jeu). */
const FORMES = ['', '/index.php', '/index.php?route='];
let forme = (() => { try { return Math.max(0, FORMES.indexOf(sessionStorage.getItem('multivers-api-forme') ?? '')); } catch { return 0; } })();
function url(chemin) {
  const f = FORMES[forme];
  if (!f.endsWith('=')) return BASE + f + chemin;
  const [route, requete] = chemin.split('?');
  return BASE + f + encodeURIComponent(route) + (requete ? `&${requete}` : '');
}

export async function api(methode, chemin, corps) {
  const entetes = { Accept: 'application/json' };
  if (corps !== undefined) entetes['Content-Type'] = 'application/json';
  if (methode !== 'GET' && jetonCsrf) entetes['X-CSRF-Token'] = jetonCsrf;
  let reponse;
  try {
    for (;;) {
      reponse = await fetch(url(chemin), {
        method: methode, headers: entetes, credentials: 'same-origin', cache: 'no-store',
        body: corps === undefined ? undefined : JSON.stringify(corps),
      });
      const html = reponse.status === 404 && !(reponse.headers.get('content-type') ?? '').includes('json');
      if (!html || forme >= FORMES.length - 1) break;
      forme++;
      try { sessionStorage.setItem('multivers-api-forme', FORMES[forme]); } catch { /* stockage indisponible */ }
    }
  } catch {
    throw new ErreurApi(0, 'Serveur injoignable : vérifie que le serveur PHP (MAMP, XAMPP…) est lancé.');
  }
  const json = (reponse.headers.get('content-type') ?? '').includes('json');
  if (reponse.status !== 204 && !json) throw new ErreurApi(reponse.status, explication(reponse.status));
  const donnees = reponse.status === 204 ? null : await reponse.json().catch(() => null);
  if (!reponse.ok) {
    // Session terminée (1 h sans activité, ou déconnexion dans un autre onglet) : retour au formulaire de connexion.
    if (reponse.status === 401 && !chemin.startsWith('/admin/connexion')) {
      setTimeout(() => location.reload(), 1500);
    }
    throw new ErreurApi(reponse.status, donnees?.erreur?.message ?? `Erreur ${reponse.status}`, donnees?.erreur?.champ ?? null);
  }
  document.dispatchEvent(new CustomEvent('admin:activite'));
  return donnees;
}

/** Le serveur a répondu autre chose que le JSON de l'API : on dit quoi vérifier sur l'hébergement. */
export function explication(statut) {
  if (statut === 404) return 'L’API est introuvable (erreur 404) : vérifie que le dossier api/ est bien en ligne, à côté de admin/.';
  if (statut >= 500) return `Le serveur PHP a planté (erreur ${statut}) : vérifie la version de PHP (8.1 ou plus) et app/config/config.local.php ; le détail est dans le journal d’erreurs de l’hébergeur.`;
  return `Le serveur a renvoyé une page au lieu des données (code ${statut}) : l’hébergeur bloque peut-être les appels à l’API (protection anti-robots). Voir « Mise en ligne » dans le README.`;
}

export const definirJeton = jeton => { jetonCsrf = jeton; };
