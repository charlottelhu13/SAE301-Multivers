/*
 * CRUD des univers, scènes, points, anecdotes et liens (A2 à A5), un seul module pour les cinq :
 * la section vient de tpl-section-crud, chaque ligne de tpl-ligne-<ressource>, chaque formulaire de tpl-form-<ressource>.
 */
import { api } from './api.js';
import { cloner, colorer, remplir, zone } from './gabarits.js';
import { remplirListes, universListe, viderOptions } from './options.js';
import { annoncer, confirmer, fermer, lireFormulaire, montrerErreur, ouvrir, remplirFormulaire, verifier } from './ui.js';

const RESSOURCES = {
  univers: {
    titre: 'Univers', un: 'l’univers', nouveau: 'Nouvel univers', chemin: '/admin/univers', filtre: false,
    aide: 'Les portails du hall. Décocher « Actif » retire un univers du hall et de l’aiguillage sans rien effacer (RG08).',
    nom: d => d.nom,
    suppression: 'Ses scènes, points, anecdotes, objets et liens seront supprimés aussi. Impossible si un lien actif y mène (RG16) ou si des visiteurs l’ont déjà visité : désactive-le plutôt.',
    defauts: liste => ({ ordre_portail: Math.min(255, Math.max(0, ...liste.map(u => u.ordre_portail)) + 1), actif: true, couleur: '#7fd0ff' }),
  },
  scenes: {
    titre: 'Scènes', un: 'la scène', nouveau: 'Nouvelle scène', chemin: '/admin/scenes', filtre: true,
    aide: 'Les lieux de chaque univers ; les points interactifs y sont placés.',
    nom: d => d.titre,
    suppression: 'Ses points interactifs et leurs anecdotes seront supprimés aussi.',
  },
  points: {
    titre: 'Points interactifs', un: 'le point', nouveau: 'Nouveau point', chemin: '/admin/points', filtre: true,
    aide: 'Les endroits cliquables d’une scène : une anecdote s’accroche à un point.',
    nom: d => d.libelle,
    ligne: d => ({ position: `${d.pos_x.toLocaleString('fr-FR')} ; ${d.pos_y.toLocaleString('fr-FR')}` }),
    suppression: 'Ses anecdotes seront supprimées aussi.',
  },
  anecdotes: {
    titre: 'Anecdotes', un: 'l’anecdote', nouveau: 'Nouvelle anecdote', chemin: '/admin/anecdotes', filtre: true,
    aide: 'Le jeu en montre 3 (essentiel) ou 5 (riche) par univers, par priorité ; une anecdote peut être réservée à une entrée (RG09, RG10).',
    nom: d => d.titre,
    ligne: d => ({ reactions_texte: `nul ${d.reactions.nul} · bien ${d.reactions.bien} · incroyable ${d.reactions.incroyable}` }),
    suppression: 'Les réactions des visiteurs à cette anecdote seront supprimées aussi. Pour la retirer du jeu sans perdre ses statistiques, décoche plutôt « Active ».',
  },
  liens: {
    titre: 'Liens entre univers', un: 'le lien', nouveau: 'Nouveau lien', chemin: '/admin/liens', filtre: false,
    aide: 'L’objet-portail d’un univers mène au suivant. Le poids admin compte dans le score d’aiguillage (RG05) ; les passages sont les visites réelles.',
    nom: d => `${d.source} → ${d.cible}`,
    cle: d => `${d.source}/${d.cible}`,
    suppression: 'L’aiguillage ne proposera plus ce passage.',
  },
};

/** Filtre « Univers » de chaque ressource, gardé quand on change d'onglet. */
const filtres = {};
const sansAccents = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export async function afficherCrud(main, cle) {
  const def = RESSOURCES[cle];
  const section = remplir(cloner('tpl-section-crud'), { titre: def.titre, aide: def.aide, filtre: def.filtre });
  const tbody = zone(section, 'lignes');
  const vide = zone(section, 'vide');
  const compteur = section.querySelector('[data-champ="compteur"]');
  const recherche = section.querySelector('[data-action="rechercher"]');
  const filtre = section.querySelector('[data-action="filtrer"]');
  let liste = [];

  // En-têtes du tableau : lus dans le gabarit de ligne (data-titre), plus la colonne des boutons
  for (const td of cloner(`tpl-ligne-${cle}`).querySelectorAll('td[data-titre]')) {
    const th = Object.assign(document.createElement('th'), { scope: 'col', textContent: td.dataset.titre, className: td.className });
    zone(section, 'entetes').append(th);
  }
  const thActions = Object.assign(document.createElement('th'), { scope: 'col', className: 'actions' });
  thActions.append(Object.assign(document.createElement('span'), { className: 'visuellement-cache', textContent: 'Actions' }));
  zone(section, 'entetes').append(thActions);

  if (def.filtre) {
    for (const u of await universListe()) filtre.append(Object.assign(document.createElement('option'), { value: u.slug, textContent: u.nom }));
    filtre.value = filtres[cle] ?? '';
    filtre.addEventListener('change', () => { filtres[cle] = filtre.value; charger(); });
  }

  function afficherLignes() {
    const mots = sansAccents(recherche.value.trim());
    let visibles = 0;
    for (const tr of tbody.rows) {
      tr.hidden = mots !== '' && !sansAccents(tr.textContent).includes(mots);
      if (!tr.hidden) visibles++;
    }
    vide.hidden = visibles > 0;
    compteur.textContent = `${visibles} / ${liste.length} élément(s)`;
  }

  async function charger() {
    const parametre = def.filtre && filtres[cle] ? `?univers=${encodeURIComponent(filtres[cle])}` : '';
    liste = await api('GET', def.chemin + parametre);
    const couleurs = Object.fromEntries((await universListe()).map(u => [u.slug, u.couleur]));
    tbody.replaceChildren(...liste.map((d, i) => {
      const ligne = remplir(cloner(`tpl-ligne-${cle}`), { ...d, ...(def.ligne?.(d) ?? {}) });
      const tr = ligne.firstElementChild;
      tr.dataset.index = String(i);
      tr.append(cloner('tpl-actions'));
      colorer(tr, d.couleur ?? couleurs[d.univers]);
      for (const bouton of tr.querySelectorAll('.actions .btn')) bouton.setAttribute('aria-label', `${bouton.textContent} ${def.un} « ${def.nom(d)} »`);
      return tr;
    }));
    afficherLignes();
  }

  async function formulaire(donnees = null) {
    const form = remplir(cloner(`tpl-form-${cle}`), { titre: donnees ? `Modifier ${def.un} « ${def.nom(donnees)} »` : def.nouveau }).firstElementChild;
    await remplirListes(form);
    remplirFormulaire(form, donnees ?? { ...(def.defauts?.(liste) ?? {}), ...(await preselection()) });
    if (donnees) for (const el of form.querySelectorAll('[data-cle]')) el.disabled = true; // la clé d'un lien ne change pas
    ouvrir(form);
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!verifier(form)) return;
      const bouton = form.querySelector('[type="submit"]');
      bouton.disabled = true;
      try {
        const corps = lireFormulaire(form);
        const enregistre = donnees
          ? await api('PATCH', `${def.chemin}/${def.cle?.(donnees) ?? donnees.id}`, corps)
          : await api('POST', def.chemin, corps);
        fermer();
        viderOptions();
        annoncer(`${def.nom({ ...donnees, ...enregistre })} : enregistré.`);
        await charger();
      } catch (erreur) {
        montrerErreur(form, erreur);
      } finally {
        bouton.disabled = false;
      }
    });
  }

  /** Nouvel élément : l'univers du filtre est déjà choisi dans le formulaire (scènes). */
  async function preselection() {
    const u = filtres[cle] ? (await universListe()).find(x => x.slug === filtres[cle]) : null;
    return u ? { univers_id: u.id } : {};
  }

  async function supprimer(d) {
    const ok = await confirmer({ titre: `Supprimer ${def.un} « ${def.nom(d)} » ?`, message: 'Cette suppression est définitive.', detail: def.suppression });
    if (!ok) return;
    try {
      await api('DELETE', `${def.chemin}/${def.cle?.(d) ?? d.id}`);
      viderOptions();
      annoncer(`${def.nom(d)} : supprimé.`);
      await charger();
    } catch (erreur) {
      annoncer(erreur.message, 'erreur');
    }
  }

  section.querySelector('[data-action="ajouter"]').addEventListener('click', () => formulaire());
  recherche.addEventListener('input', afficherLignes);
  tbody.addEventListener('click', e => {
    const bouton = e.target.closest('[data-action]');
    if (!bouton) return;
    const d = liste[Number(bouton.closest('tr').dataset.index)];
    if (bouton.dataset.action === 'modifier') formulaire(d).catch(err => annoncer(err.message, 'erreur'));
    if (bouton.dataset.action === 'supprimer') supprimer(d);
  });

  await charger();
  main.replaceChildren(section);
  return def.titre;
}
