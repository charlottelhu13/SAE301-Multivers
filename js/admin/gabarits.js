/*
 * Gabarits HTML (AJAX niveau 3) : le HTML répété est écrit dans la vue PHP, dans des balises <template>.
 * Ici on les copie et on remplit chaque élément marqué data-champ="cle" avec la donnée de l'API, par textContent :
 * un texte venu d'un visiteur (avis, pseudo) ne peut jamais devenir du HTML ou du script.
 *   data-champ="nom"            → textContent = donnees.nom
 *   data-format="note"          → mis en forme avant (FORMATS ci-dessous), la valeur brute va dans data-valeur
 *   data-si="cle"               → élément masqué si donnees.cle est faux
 *   data-zone="lignes"          → endroit où le JS ajoute des éléments
 */
const nombre = (v, chiffres = 1) => Number(v).toLocaleString('fr-FR', { minimumFractionDigits: chiffres, maximumFractionDigits: chiffres });

export const FORMATS = {
  note: v => (v === null || v === undefined ? '—' : nombre(v, 1)),
  poids: v => nombre(v, 2),
  actif: v => (v ? 'Actif' : 'Inactif'),
  court: v => { const t = String(v ?? ''); return t.length > 90 ? `${t.slice(0, 88)}…` : t; },
  entree: v => v ?? 'toutes',
  statut: v => ({ en_attente: 'En attente', valide: 'Validé', refuse: 'Refusé' })[v] ?? v,
  date: v => (v ? new Date(String(v).replace(' ', 'T')).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }) : ''),
};

export function cloner(id) {
  const gabarit = document.getElementById(id);
  if (!(gabarit instanceof HTMLTemplateElement)) throw new Error(`Gabarit introuvable : ${id}`);
  return gabarit.content.cloneNode(true);
}

export function remplir(racine, donnees) {
  for (const el of racine.querySelectorAll('[data-champ]')) {
    const cle = el.dataset.champ;
    if (!(cle in donnees)) continue;
    const valeur = donnees[cle];
    const format = FORMATS[el.dataset.format];
    el.textContent = format ? format(valeur) : (valeur ?? '');
    if (el.dataset.format) el.dataset.valeur = String(valeur);
    else if (el.classList.contains('etat')) el.dataset.valeur = String(valeur);
  }
  for (const el of racine.querySelectorAll('[data-si]')) el.hidden = !donnees[el.dataset.si];
  return racine;
}

export const zone = (racine, nom) => racine.querySelector(`[data-zone="${nom}"]`);

/** Couleur d'un univers sur ses pastilles (variable CSS --c, sans style écrit dans le HTML). */
export function colorer(racine, couleur) {
  for (const el of racine.querySelectorAll('.pastille-couleur')) el.style.setProperty('--c', couleur || '#ffffff');
}
