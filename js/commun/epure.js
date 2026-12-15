/* Multivers Escape · vue épurée, commune aux univers (bouton œil, touche V, R3 sur la manette)
   Cache le titre, les boutons et l'encadré des touches : il ne reste que la carte et les compteurs.
   Le choix est gardé dans les préférences partagées (clé multivers-hall, champ epure).
   Ce qui est caché est décrit dans le CSS de chaque page (body.epure …). */

export const OEIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="o-ouvert" d="M1.5 12s3.8-7 10.5-7 10.5 7 10.5 7-3.8 7-10.5 7S1.5 12 1.5 12z"/><circle class="o-ouvert" cx="12" cy="12" r="3.4"/><path class="o-barre" d="M3 3l18 18"/></svg>';

export function creerVueEpuree({ bouton, option = null, prefs, sauver, toast = null, apres = null }){
  let actif = !!prefs.epure;
  function maj(){
    document.body.classList.toggle('epure', actif);
    bouton.setAttribute('aria-pressed', String(actif));
    bouton.setAttribute('aria-label', actif ? 'Afficher toute l’interface' : 'Vue épurée : ne garder que la carte et les compteurs');
    bouton.title = (actif ? 'Afficher toute l’interface' : 'Vue épurée') + ' (V)';
    if (option) option.checked = actif;
  }
  function basculer(v){
    actif = v ?? !actif; prefs.epure = actif; sauver(); maj();
    if (toast) toast(actif ? 'Vue épurée : touche V, R3 ou bouton œil pour tout réafficher.' : 'Interface complète.', 2600);
  }
  bouton.innerHTML = OEIL;
  bouton.addEventListener('click', () => { basculer(); if (apres) apres(); });
  if (option) option.addEventListener('change', e => basculer(e.target.checked));
  maj();
  return { basculer, get actif(){ return actif; } };
}
