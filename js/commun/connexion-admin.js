/* Multivers Escape · page « Connexion » des réglages (dernier onglet, hall et six univers) : accès au back-office.
   - pas encore connecté : identifiant + mot de passe → POST /api/admin/connexion, puis lien vers l'espace admin ;
   - déjà connecté (GET /api/admin/moi) : ouvrir l'espace admin ou se déconnecter ;
   - site ouvert sans serveur PHP (double-clic) : la page explique qu'il faut MAMP, XAMPP ou WAMP.
   L'espace admin s'ouvre dans un nouvel onglet du navigateur : la partie en cours n'est pas quittée.
   Ces appels n'utilisent pas le disjoncteur du jeu (api.js) : ils ne changent rien au parcours. */
import { adresseApi, apiDisponible, fetchApi } from './api.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Adresse de l'espace admin : le dossier admin/ à côté de api/. */
export const adresseAdmin = () => adresseApi().replace(/api$/, 'admin/');

let jeton = null; // jeton CSRF de la session admin, pour la déconnexion

async function appel(methode, chemin, corps){
  const entetes = { Accept: 'application/json' };
  if (corps !== undefined) entetes['Content-Type'] = 'application/json';
  if (jeton && methode !== 'GET') entetes['X-CSRF-Token'] = jeton;
  const ctl = new AbortController(), minuteur = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetchApi(chemin, { method: methode, headers: entetes, credentials: 'include', signal: ctl.signal,
      body: corps === undefined ? undefined : JSON.stringify(corps) });
    const json = (r.headers.get('content-type') || '').includes('json');
    if (r.status !== 204 && !json) throw Object.assign(new Error(explication(r.status)), { statut: r.status, html: true });
    const donnees = r.status === 204 ? null : await r.json().catch(() => null);
    if (!r.ok) throw Object.assign(new Error(donnees?.erreur?.message || `Erreur ${r.status}`), { statut: r.status });
    return donnees;
  } catch (e) {
    if (!e.statut) e.statut = 0;
    throw e;
  } finally { clearTimeout(minuteur); }
}

/** Le serveur a répondu autre chose que le JSON de l'API : quoi vérifier sur l'hébergement. */
function explication(statut){
  if (statut === 404) return 'L’API est introuvable (erreur 404) : vérifie que le dossier api/ est bien en ligne.';
  if (statut >= 500) return `Le serveur PHP a planté (erreur ${statut}) : vérifie la version de PHP (8.1 ou plus) et app/config/config.local.php.`;
  return `Le serveur a renvoyé une page au lieu des données (code ${statut}) : l’hébergeur bloque peut-être les appels à l’API.`;
}

const INTRO = '<h3>Espace administrateur</h3><p>Réservé à l’équipe du site : tableau de bord, univers, scènes, anecdotes, liens et modération des avis.</p>';
const SANS_SERVEUR = '<p>L’espace administrateur a besoin du serveur PHP et de la base MySQL (MAMP, XAMPP ou WAMP).</p><p>Ouvre le site par son adresse http://localhost/… plutôt qu’en double-cliquant sur le fichier.</p>';
const INJOIGNABLE = '<p>Le serveur ne répond pas pour le moment. Vérifie que PHP et MySQL sont lancés, puis rouvre cet onglet.</p>';

function lienAdmin(S){
  return `<a class="${S.btn} cx-ouvrir" href="${esc(adresseAdmin())}" target="_blank" rel="noopener">Ouvrir l’espace admin</a>`;
}

function connecte(el, S, admin, message = ''){
  el.innerHTML = `${INTRO}${message ? `<p class="cx-ok" role="status">${esc(message)}</p>` : ''}<p>Connecté en tant que <b>${esc(admin.identifiant)}</b>.</p>
    <div class="${S.row} cx-boutons" role="group" aria-label="Espace administrateur">${lienAdmin(S)}<button type="button" class="${S.btn}" data-cx="sortir">Se déconnecter</button></div>
    <p class="cx-note">L’espace admin s’ouvre dans un nouvel onglet : ta partie reste ouverte ici.</p>`;
  el.querySelector('[data-cx="sortir"]').addEventListener('click', async e => {
    e.currentTarget.disabled = true;
    try { await appel('POST', '/admin/deconnexion'); } catch (err) { /* session déjà fermée */ }
    jeton = null;
    formulaire(el, S, 'Tu es déconnecté.');
  });
}

function formulaire(el, S, info = ''){
  el.innerHTML = `${INTRO}${info ? `<p class="cx-ok" role="status">${esc(info)}</p>` : ''}
    <form class="cx-form" novalidate>
      <label for="cxId">Identifiant</label><input id="cxId" name="identifiant" autocomplete="username" required>
      <label for="cxMdp">Mot de passe</label><input id="cxMdp" name="mot_de_passe" type="password" autocomplete="current-password" required>
      <p class="cx-erreur" role="alert"></p>
      <button type="submit" class="${S.btn}">Se connecter</button>
    </form>`;
  const form = el.querySelector('form'), erreur = el.querySelector('.cx-erreur'), bouton = form.querySelector('[type="submit"]');
  // les touches tapées ici ne doivent pas faire bouger le personnage ni ouvrir d'autres fenêtres
  const garder = e => { if (e.key !== 'Escape' && e.key !== 'Tab') e.stopPropagation(); };
  form.addEventListener('keydown', garder);
  form.addEventListener('keyup', garder);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const identifiant = form.identifiant.value.trim(), mdp = form.mot_de_passe.value;
    if (!identifiant || !mdp) { erreur.textContent = 'Indique ton identifiant et ton mot de passe.'; (identifiant ? form.mot_de_passe : form.identifiant).focus(); return; }
    bouton.disabled = true; erreur.textContent = '';
    try {
      const r = await appel('POST', '/admin/connexion', { identifiant, mot_de_passe: mdp });
      jeton = r.csrf;
      connecte(el, S, r.admin, 'Connexion réussie.');
      el.querySelector('.cx-ouvrir').focus();
    } catch (err) {
      erreur.textContent = err.statut === 0 ? 'Le serveur ne répond pas : vérifie que PHP et MySQL sont lancés.' : err.message;
      bouton.disabled = false; form.mot_de_passe.select();
    }
  });
}

/** Remplit la page « Connexion » ; S : classes des rangées et des boutons de la page (hall ou univers). */
export async function rendreConnexion(el, S){
  if (!apiDisponible()) { el.innerHTML = INTRO + SANS_SERVEUR; return; }
  if (el.querySelector('form, .cx-boutons')) return; // déjà affichée : on garde ce qui est tapé
  el.innerHTML = INTRO + '<p>…</p>';
  try {
    const moi = await appel('GET', '/admin/moi');
    jeton = moi.csrf;
    connecte(el, S, moi.admin);
  } catch (e) {
    if (e.statut === 401) formulaire(el, S);
    else el.innerHTML = INTRO + (e.statut === 0 ? INJOIGNABLE : `<p>${esc(e.message)}</p>`);
  }
}
