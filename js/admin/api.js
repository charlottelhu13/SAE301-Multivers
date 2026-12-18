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

export async function api(methode, chemin, corps) {
  const entetes = { Accept: 'application/json' };
  if (corps !== undefined) entetes['Content-Type'] = 'application/json';
  if (methode !== 'GET' && jetonCsrf) entetes['X-CSRF-Token'] = jetonCsrf;
  let reponse;
  try {
    reponse = await fetch(BASE + chemin, {
      method: methode, headers: entetes, credentials: 'same-origin', cache: 'no-store',
      body: corps === undefined ? undefined : JSON.stringify(corps),
    });
  } catch {
    throw new ErreurApi(0, 'Serveur injoignable : vérifie que le serveur PHP (MAMP, XAMPP…) est lancé.');
  }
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

export const definirJeton = jeton => { jetonCsrf = jeton; };
