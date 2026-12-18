/* Outils d'interface du back-office : annonces, fenêtre (confirmation, formulaires), infobulles. */
import { ErreurApi } from './api.js';
import { cloner, remplir } from './gabarits.js';

/* ---------- annonces (role=status : lues par les lecteurs d'écran) ---------- */
export function annoncer(message, type = 'ok') {
  const fragment = remplir(cloner('tpl-annonce'), { message });
  const annonce = fragment.firstElementChild;
  annonce.classList.toggle('erreur', type === 'erreur');
  const zoneAnnonces = document.getElementById('annonces');
  zoneAnnonces.append(annonce);
  while (zoneAnnonces.children.length > 3) zoneAnnonces.firstElementChild.remove(); // 3 annonces au plus à l'écran
  setTimeout(() => annonce.remove(), type === 'erreur' ? 7000 : 4000);
}

/* ---------- fenêtre <dialog> ---------- */
const fenetre = () => document.getElementById('fenetre');

export function ouvrir(fragment) {
  const dialogue = fenetre();
  const racine = fragment instanceof DocumentFragment ? fragment.firstElementChild : fragment;
  // une erreur sous un champ disparaît dès qu'on corrige ce champ
  racine?.addEventListener('input', e => {
    e.target.removeAttribute?.('aria-invalid');
    const place = e.target.closest?.('.champ')?.querySelector('.erreur-champ');
    if (place) place.textContent = '';
  });
  dialogue.replaceChildren(fragment);
  dialogue.querySelector('[data-action="annuler"]')?.addEventListener('click', () => dialogue.close('non'));
  dialogue.showModal();
  dialogue.querySelector('input:not([disabled]), select:not([disabled]), textarea')?.focus();
  return dialogue;
}

export function fermer() {
  fenetre().close();
}

/** Demande de confirmation ; résout à true si l'admin confirme. */
export function confirmer({ titre, message, detail = '', bouton = 'Supprimer' }) {
  return new Promise(resoudre => {
    const dialogue = ouvrir(remplir(cloner('tpl-confirmation'), { titre, message, detail, bouton }));
    dialogue.querySelector('[value="non"]').focus();
    dialogue.addEventListener('close', () => resoudre(dialogue.returnValue === 'oui'), { once: true });
  });
}

/* ---------- formulaires ---------- */
/** Valeurs du formulaire, converties pour l'API : nombres, booléens, null pour un champ facultatif vide, JSON. */
export function lireFormulaire(form) {
  const corps = {};
  for (const el of form.elements) {
    if (!el.name || el.disabled) continue;
    const texte = typeof el.value === 'string' ? el.value.trim() : '';
    if (el.type === 'checkbox') corps[el.name] = el.checked;
    else if (el.type === 'number' || el.dataset.type === 'entier') corps[el.name] = texte === '' ? null : Number(texte);
    else if (el.dataset.type === 'json') {
      try {
        corps[el.name] = texte === '' ? null : JSON.parse(texte);
      } catch {
        throw new ErreurApi(422, 'JSON invalide : vérifie les guillemets, les virgules et les accolades.', el.name);
      }
    } else corps[el.name] = texte === '' && !el.required ? null : texte;
  }
  return corps;
}

export function remplirFormulaire(form, donnees) {
  for (const el of form.elements) {
    if (!el.name || !(el.name in donnees)) continue;
    const valeur = donnees[el.name];
    if (el.type === 'checkbox') el.checked = Boolean(valeur);
    else if (el.dataset.type === 'json') el.value = valeur === null || valeur === undefined ? '' : JSON.stringify(valeur, null, 2);
    else el.value = valeur === null || valeur === undefined ? '' : String(valeur);
  }
}

export function effacerErreurs(form) {
  for (const el of form.querySelectorAll('[aria-invalid]')) el.removeAttribute('aria-invalid');
  for (const el of form.querySelectorAll('.erreur-champ')) el.textContent = '';
  form.querySelector('.message').textContent = '';
}

function erreurSurChamp(form, nom, message) {
  const el = form.elements.namedItem(nom);
  const place = el?.closest?.('.champ')?.querySelector('.erreur-champ');
  if (!el || !place) return false;
  el.setAttribute('aria-invalid', 'true');
  place.id ||= `erreur-${nom}`;
  el.setAttribute('aria-describedby', [el.getAttribute('aria-describedby'), place.id].filter(Boolean).join(' '));
  place.textContent = message;
  return true;
}

/** Vérifie le formulaire avec les règles HTML (required, maxlength, pattern…) ; false et messages si ça ne va pas. */
export function verifier(form) {
  effacerErreurs(form);
  let premier = null;
  for (const el of form.elements) {
    if (!el.name || el.disabled || el.checkValidity()) continue;
    let message = el.validationMessage;
    if (el.validity.patternMismatch) message = 'Uniquement des minuscules, des chiffres et des tirets (ex. rick-morty).';
    erreurSurChamp(form, el.name, message);
    premier ??= el;
  }
  premier?.focus();
  return premier === null;
}

/** Affiche l'erreur de l'API sous le bon champ (422 avec « champ »), sinon en bas du formulaire. */
export function montrerErreur(form, erreur) {
  if (erreur instanceof ErreurApi && erreur.champ && erreurSurChamp(form, erreur.champ, erreur.message)) {
    form.elements.namedItem(erreur.champ)?.focus();
    return;
  }
  form.querySelector('.message').textContent = erreur.message;
}

/* ---------- infobulles des graphiques (survol) ---------- */
export function infobulles(racine) {
  const bulle = document.getElementById('infobulle');
  racine.addEventListener('pointermove', e => {
    const cible = e.target.closest('[data-infobulle]');
    if (!cible) { bulle.hidden = true; return; }
    bulle.textContent = cible.dataset.infobulle;
    bulle.hidden = false;
    const x = Math.min(e.clientX + 14, innerWidth - bulle.offsetWidth - 8);
    const y = e.clientY - bulle.offsetHeight - 12;
    bulle.style.left = `${x}px`;
    bulle.style.top = `${y < 8 ? e.clientY + 18 : y}px`;
  });
  racine.addEventListener('pointerleave', () => { bulle.hidden = true; });
}
