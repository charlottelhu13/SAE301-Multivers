/*
 * Tableau de bord (A7) : GET /api/admin/stats, puis tuiles, graphiques et tableaux construits à partir des <template>.
 * Graphiques : une seule série par graphique, une seule teinte (blanc sur le verre) ; la couleur d'un portail
 * n'est qu'une pastille à côté de son nom. Chaque graphique a sa version « tableau » et une infobulle au survol.
 */
import { api } from './api.js';
import { cloner, colorer, remplir, zone } from './gabarits.js';
import { infobulles } from './ui.js';

const entier = n => Number(n ?? 0).toLocaleString('fr-FR');
const pourcent = (n, total) => (total > 0 ? Math.round((n / total) * 100) : 0);
const duree = m => (m === null ? '—' : m < 1 ? '< 1 min' : `${Math.round(m).toLocaleString('fr-FR')} min`);
const MODES = { guide: 'Guidé', exploration: 'Exploration' };
const DENSITES = { essentiel: 'Essentiel', riche: 'Riche' };
const REACTIONS = { incroyable: 'Incroyable', bien: 'Bien', nul: 'Nul' };

function tuile({ libelle, valeur, detail = '', lien = null }) {
  const fragment = remplir(cloner('tpl-tuile'), { libelle, valeur, detail });
  if (lien) fragment.firstElementChild.href = lien;
  return fragment;
}

/** Barres horizontales. elements : [{ nom, valeur, couleur? }] ; total : base des pourcentages. */
function graphiqueBarres({ titre, aide, colonne, elements, total = elements.reduce((s, e) => s + e.valeur, 0), unite = '' }) {
  const fragment = remplir(cloner('tpl-graphique-barres'), { titre, aide, colonne });
  const max = Math.max(0, ...elements.map(e => e.valeur));
  zone(fragment, 'vide').hidden = total > 0;
  zone(fragment, 'barres').hidden = total === 0;
  for (const e of elements) {
    const part = pourcent(e.valeur, total);
    const texte = `${entier(e.valeur)}${unite} · ${part} %`;
    const barre = remplir(cloner('tpl-barre'), { nom: e.nom, texte });
    const li = barre.firstElementChild;
    const plein = li.querySelector('.barre-plein');
    plein.style.setProperty('--v', max > 0 ? e.valeur / max : 0);
    plein.style.setProperty('--min', e.valeur > 0 ? '3px' : '0');
    li.dataset.infobulle = `${e.nom} : ${entier(e.valeur)}${unite} (${part} %)`;
    const pastille = li.querySelector('.pastille-couleur');
    if (e.couleur) colorer(li, e.couleur); else pastille.remove();
    zone(fragment, 'barres').append(barre);
    zone(fragment, 'lignes').append(remplir(cloner('tpl-ligne-simple'), { nom: e.nom, nombre: entier(e.valeur), part: `${part} %` }));
  }
  return fragment;
}

function graphiqueColonnes(parJour) {
  const jours = Object.entries(parJour);
  const max = Math.max(0, ...jours.map(([, n]) => n));
  const fragment = remplir(cloner('tpl-graphique-colonnes'), {
    titre: 'Parcours commencés, 14 derniers jours',
    aide: `${entier(jours.reduce((s, [, n]) => s + n, 0))} parcours sur la période.`,
    max: max > 0 ? `max. ${entier(max)} / jour` : 'aucun parcours',
  });
  for (const [jour, n] of jours) {
    const date = new Date(`${jour}T12:00:00`);
    const court = date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' });
    const long = date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    const colonne = remplir(cloner('tpl-colonne'), { jour: court });
    const li = colonne.firstElementChild;
    li.querySelector('.colonne-plein').style.setProperty('--v', max > 0 ? n / max : 0);
    li.querySelector('.colonne-plein').style.setProperty('--min', n > 0 ? '3px' : '0');
    li.dataset.infobulle = `${long} : ${entier(n)} parcours`;
    zone(fragment, 'colonnes').append(colonne);
    zone(fragment, 'lignes').append(remplir(cloner('tpl-ligne-simple'), { nom: long, nombre: entier(n), part: '' }));
  }
  for (const tr of zone(fragment, 'lignes').children) tr.lastElementChild.remove();
  return fragment;
}

function classement({ titre, aide, elements }) {
  const fragment = remplir(cloner('tpl-tableau-liste'), { titre, aide });
  zone(fragment, 'vide').hidden = elements.length > 0;
  for (const e of elements) zone(fragment, 'lignes').append(remplir(cloner('tpl-element-classement'), e));
  return fragment;
}

export async function afficherTableau(main) {
  const s = await api('GET', '/admin/stats');
  const vue = remplir(cloner('tpl-tableau-de-bord'), {
    maj: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
  });
  const p = s.parcours;
  const noms = Object.fromEntries(s.univers.map(u => [u.slug, u.nom]));

  zone(vue, 'tuiles').append(
    tuile({ libelle: 'Parcours', valeur: entier(p.total), detail: `${entier(p.en_cours)} en cours · ${entier(p.termines)} terminés · ${entier(p.expires)} expirés` }),
    tuile({ libelle: 'Taux de fin', valeur: `${p.taux_fin} %`, detail: 'des parcours clos ont été terminés' }),
    tuile({ libelle: 'Durée moyenne', valeur: duree(p.duree_moyenne_minutes), detail: 'des parcours terminés' }),
    tuile({ libelle: 'Progression moyenne', valeur: p.progression_moyenne === null ? '—' : `${p.progression_moyenne} %`, detail: 'à la fin du parcours' }),
    tuile({ libelle: 'Note moyenne', valeur: s.notes.moyenne === null ? '—' : `${s.notes.moyenne.toLocaleString('fr-FR')} / 5`, detail: `${entier(s.notes.total)} note(s), avis refusés exclus` }),
    tuile({ libelle: 'Avis en attente', valeur: entier(s.avis.en_attente), detail: `${entier(s.avis.valide)} validés · ${entier(s.avis.refuse)} refusés`, lien: '#avis' }),
    tuile({ libelle: 'Réactions', valeur: entier(s.reactions.total), detail: `${entier(s.reactions.incroyable)} « incroyable » · ${entier(s.decouvertes)} anecdotes lues` }),
    tuile({ libelle: 'Objets ramassés', valeur: entier(s.objets.ramasses), detail: 'objets du hall trouvés dans les univers' }),
  );

  const parEntrees = [...s.univers].sort((a, b) => b.entrees - a.entrees);
  zone(vue, 'graphiques').append(
    graphiqueBarres({ titre: 'Univers d’entrée', aide: 'Premier univers visité de chaque parcours (RG02).', colonne: 'Univers',
      elements: parEntrees.map(u => ({ nom: u.nom, valeur: u.entrees, couleur: u.couleur })) }),
    graphiqueBarres({ titre: 'Notes des avis', aide: `Moyenne générale : ${s.notes.moyenne === null ? '—' : `${s.notes.moyenne.toLocaleString('fr-FR')} / 5`}.`, colonne: 'Note',
      elements: ['5', '4', '3', '2', '1'].map(n => ({ nom: `${'★'.repeat(+n)}${'☆'.repeat(5 - n)} (${n})`, valeur: s.notes.repartition[n] ?? 0 })) }),
    graphiqueBarres({ titre: 'Réactions aux anecdotes', aide: 'Boutons nul / bien / incroyable (F6).', colonne: 'Réaction',
      elements: Object.entries(REACTIONS).map(([cle, nom]) => ({ nom, valeur: s.reactions[cle] ?? 0 })) }),
    graphiqueBarres({ titre: 'Mode de jeu choisi', aide: 'Guidé : 1 univers proposé ; exploration : 2 (RG05).', colonne: 'Mode',
      elements: Object.entries(MODES).map(([cle, nom]) => ({ nom, valeur: p.modes[cle] ?? 0 })) }),
    graphiqueBarres({ titre: 'Densité choisie', aide: 'Essentiel : 3 anecdotes par univers ; riche : 5 (RG10).', colonne: 'Densité',
      elements: Object.entries(DENSITES).map(([cle, nom]) => ({ nom, valeur: p.densites[cle] ?? 0 })) }),
    graphiqueBarres({ titre: 'Objets du hall trouvés', aide: 'Objets à collectionner ramassés dans les univers (inventaire).', colonne: 'Objet',
      elements: s.objets.par_objet.map(o => ({ nom: o.nom, valeur: o.ramasses })), total: s.objets.par_objet.reduce((t, o) => t + o.ramasses, 0) }),
    graphiqueColonnes(p.par_jour),
  );

  const tableau = cloner('tpl-tableau-univers');
  for (const u of s.univers) {
    const ligne = remplir(cloner('tpl-ligne-stats-univers'), {
      ...u, inactif: !u.actif, entrees_texte: `${entier(u.entrees)} (${u.part_entrees} %)`,
      r_nul: entier(u.reactions.nul), r_bien: entier(u.reactions.bien), r_incroyable: entier(u.reactions.incroyable),
    });
    colorer(ligne, u.couleur);
    zone(tableau, 'lignes').append(ligne);
  }
  zone(vue, 'tableaux').append(
    tableau,
    classement({ titre: 'Passages les plus suivis', aide: 'Univers → univers suivant, tous parcours confondus (matrice des flux, RG05).',
      elements: s.flux.map(f => ({ nom: `${noms[f.source] ?? f.source} → ${noms[f.cible] ?? f.cible}`, detail: '', nombre: entier(f.passages) })) }),
    classement({ titre: 'Anecdotes préférées', aide: 'Les plus souvent jugées « incroyable ».',
      elements: s.anecdotes_preferees.map(a => ({ nom: a.titre, detail: `${noms[a.univers] ?? a.univers} · ${a.code}`, nombre: entier(a.incroyable) })) }),
  );

  infobulles(zone(vue, 'graphiques'));
  vue.querySelector('[data-action="actualiser"]').addEventListener('click', () => afficherTableau(main));
  main.replaceChildren(vue);
  return 'Tableau de bord';
}
