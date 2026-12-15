/* Skin du personnage, commun à tout le multivers : couleur, corps, sac à dos, chapeau.
   Le choix est gardé dans le localStorage (clé multivers-skin). Le modèle 3D est construit par perso.js. */

const KEY = 'multivers-skin';

export const COULEURS_PERSO = [
  { id: 'creme', nom: 'Crème', hex: '#f7f3ea' }, { id: 'ciel', nom: 'Ciel', hex: '#a9dcff' },
  { id: 'menthe', nom: 'Menthe', hex: '#aee8c6' }, { id: 'rose', nom: 'Rose', hex: '#ffc8da' },
  { id: 'citron', nom: 'Citron', hex: '#ffeb94' }, { id: 'lavande', nom: 'Lavande', hex: '#d2c2ff' },
  { id: 'corail', nom: 'Corail', hex: '#ffab8f' }, { id: 'ardoise', nom: 'Ardoise', hex: '#9aa3b5' }
];
export const CORPS = [{ id: 'capsule', nom: 'Classique' }, { id: 'rond', nom: 'Tout rond' }, { id: 'grand', nom: 'Grand' }, { id: 'cube', nom: 'Cubique' }];
export const SACS = [{ id: 'classique', nom: 'Classique' }, { id: 'explorateur', nom: 'Explorateur' }, { id: 'fusee', nom: 'Fusée' }, { id: 'aucun', nom: 'Aucun' }];
export const CHAPEAUX = [
  { id: 'pousse', nom: 'Pousse' }, { id: 'aucun', nom: 'Aucun' }, { id: 'casquette', nom: 'Casquette' }, { id: 'bonnet', nom: 'Bonnet' },
  { id: 'haut-de-forme', nom: 'Haut-de-forme' }, { id: 'couronne', nom: 'Couronne' }, { id: 'paille', nom: 'Paille' }
];
export const SKIN_DEFAUT = { couleur: 'creme', corps: 'capsule', sac: 'classique', chapeau: 'pousse' };

const ok = (liste, id, def) => liste.some(o => o.id === id) ? id : def;
export function lireSkin(){
  let s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { s = {}; }
  return {
    couleur: ok(COULEURS_PERSO, s.couleur, 'creme'), corps: ok(CORPS, s.corps, 'capsule'),
    sac: ok(SACS, s.sac, 'classique'), chapeau: ok(CHAPEAUX, s.chapeau, 'pousse')
  };
}
export function ecrireSkin(s){
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  dispatchEvent(new CustomEvent('multivers:skin', { detail: s }));
}
// ce que porte le personnage, prêt pour perso.js
export function tenue(s = lireSkin()){
  return { couleur: (COULEURS_PERSO.find(c => c.id === s.couleur) || COULEURS_PERSO[0]).hex, corps: s.corps, sac: s.sac, chapeau: s.chapeau, echarpe: '#22b5ff' };
}

// icône du bouton : la tête de notre personnage
export const iconeSkin = (size = 34) => `<svg viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true">
  <path d="M20 8c-1-3 0-5 2-6" fill="none" stroke="#4fae3e" stroke-width="2" stroke-linecap="round"/>
  <path d="M22 3c4-2 8-1 10 1-3 2-7 3-10-1z" fill="#6cc24a"/>
  <path d="M6 31c4 5 24 5 28 0v4c-4 4-24 4-28 0z" fill="#22b5ff"/>
  <circle cx="20" cy="20" r="13" fill="#f7f3ea" stroke="#d9d2c3" stroke-width="1"/>
  <ellipse cx="15.5" cy="19.5" rx="1.9" ry="2.7" fill="#17202c"/><ellipse cx="24.5" cy="19.5" rx="1.9" ry="2.7" fill="#17202c"/>
  <circle cx="16.2" cy="18.4" r=".7" fill="#fff"/><circle cx="25.2" cy="18.4" r=".7" fill="#fff"/>
  <ellipse cx="12" cy="23.5" rx="2.2" ry="1.2" fill="#ffb3c3"/><ellipse cx="28" cy="23.5" rx="2.2" ry="1.2" fill="#ffb3c3"/>
</svg>`;

/* ---------- panneau (la mise en forme vient du CSS de chaque page : classes sk-…) ---------- */
export function rendreSkins(el){
  const s = lireSkin();
  const choix = (titre, liste, cle, rendu) => `<div class="sk-ligne" role="group" aria-label="${titre}"><span class="sk-titre">${titre}</span><div class="sk-choix">${liste.map(o => {
    const on = s[cle] === o.id;
    return `<button type="button" class="sk-btn${rendu ? ' sk-pastille' : ''}" data-cle="${cle}" data-val="${o.id}" aria-pressed="${on}" ${rendu ? `aria-label="${o.nom}" title="${o.nom}" style="--p:${o.hex}"` : ''}>${rendu ? '' : o.nom}</button>`;
  }).join('')}</div></div>`;
  el.innerHTML = `${choix('Couleur', COULEURS_PERSO, 'couleur', true)}${choix('Corps', CORPS, 'corps')}${choix('Sac à dos', SACS, 'sac')}${choix('Chapeau', CHAPEAUX, 'chapeau')}`;
  el.onclick = e => {
    const b = e.target.closest('button[data-cle]'); if (!b || !el.contains(b)) return;
    const cur = lireSkin(); cur[b.dataset.cle] = b.dataset.val; ecrireSkin(cur);
    const pad = b.classList.contains('pad-sel'); rendreSkins(el);
    const n = el.querySelector(`[data-cle="${b.dataset.cle}"][data-val="${b.dataset.val}"]`);
    if (n) { n.focus({ preventScroll: true }); if (pad) n.classList.add('pad-sel'); }
  };
}
