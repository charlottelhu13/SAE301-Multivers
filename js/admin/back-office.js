/*
 * Back-office (A1 à A7) : navigation par onglets (#tableau, #univers…), session de 1 h, déconnexion.
 * Chaque section charge ses données en AJAX (fetch, async/await) et les affiche avec les <template> de la vue PHP.
 */
import { api } from './api.js';
import { afficherAvis } from './avis.js';
import { afficherCrud } from './crud.js';
import { cloner, remplir } from './gabarits.js';
import { afficherTableau } from './tableau-de-bord.js';
import { annoncer } from './ui.js';

const main = document.getElementById('contenu');
const VUES = {
  tableau: afficherTableau,
  univers: m => afficherCrud(m, 'univers'),
  scenes: m => afficherCrud(m, 'scenes'),
  points: m => afficherCrud(m, 'points'),
  anecdotes: m => afficherCrud(m, 'anecdotes'),
  liens: m => afficherCrud(m, 'liens'),
  avis: afficherAvis,
};
let premiere = true;

async function afficher() {
  const cle = VUES[location.hash.slice(1)] ? location.hash.slice(1) : 'tableau';
  for (const a of document.querySelectorAll('.onglets a')) {
    if (a.hash === `#${cle}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  main.replaceChildren(cloner('tpl-chargement'));
  try {
    const titre = await VUES[cle](main);
    document.title = `${titre} · Multivers Escape, espace admin`;
  } catch (erreur) {
    const bloc = remplir(cloner('tpl-erreur'), { message: erreur.message });
    bloc.querySelector('[data-action="reessayer"]').addEventListener('click', afficher);
    main.replaceChildren(bloc);
  }
  if (!premiere) main.focus({ preventScroll: false });
  premiere = false;
}

/* ---------- avis en attente : pastille sur l'onglet ---------- */
const pastille = document.getElementById('avis-attente');
function majPastille(compteurs) {
  pastille.textContent = String(compteurs.en_attente);
  pastille.hidden = compteurs.en_attente === 0;
  pastille.setAttribute('aria-label', `${compteurs.en_attente} en attente`);
}
document.addEventListener('admin:avis', e => majPastille(e.detail));

/* ---------- session : 1 h sans activité (RG15), chaque appel à l'API la prolonge ---------- */
const minuteur = document.getElementById('minuteur');
let fin = Date.now() + 3600 * 1000;
function majMinuteur() {
  const reste = Math.max(0, Math.round((fin - Date.now()) / 60000));
  minuteur.textContent = `session : encore ${reste} min`;
  minuteur.classList.toggle('bientot', reste <= 5);
  if (Date.now() >= fin) location.reload();
}
document.addEventListener('admin:activite', () => { fin = Date.now() + 3600 * 1000; majMinuteur(); });
setInterval(majMinuteur, 30000);

document.getElementById('deconnexion').addEventListener('click', async e => {
  e.currentTarget.disabled = true;
  try {
    await api('POST', '/admin/deconnexion');
  } catch (erreur) {
    annoncer(erreur.message, 'erreur');
  }
  location.reload();
});

try {
  if (JSON.parse(localStorage.getItem('multivers-hall') ?? 'null')?.contraste) document.body.classList.add('contraste');
} catch { /* stockage indisponible */ }

window.addEventListener('hashchange', afficher);
afficher();
api('GET', '/admin/moi').then(moi => { fin = Date.now() + moi.expire_dans * 1000; majMinuteur(); }).catch(() => {});
api('GET', '/admin/avis?statut=en_attente').then(r => majPastille(r.compteurs)).catch(() => {});
