/* Modération des avis (A6, RG11) : GET /api/admin/avis, puis PATCH (valider, refuser avec motif, corriger) ou DELETE. */
import { api } from './api.js';
import { cloner, colorer, remplir, zone } from './gabarits.js';
import { universListe } from './options.js';
import { annoncer, confirmer, fermer, lireFormulaire, montrerErreur, ouvrir, remplirFormulaire, verifier } from './ui.js';

let statut = 'en_attente';
let univers = '';

export async function afficherAvis(main) {
  const section = cloner('tpl-section-avis');
  const liste = zone(section, 'avis');
  const vide = zone(section, 'vide');
  const filtre = section.querySelector('[data-action="filtrer"]');
  const statuts = zone(section, 'statuts');
  const puces = [...statuts.querySelectorAll('[data-statut]')];
  const couleurs = {};
  let avis = [];

  for (const u of await universListe()) {
    couleurs[u.slug] = u.couleur;
    filtre.append(Object.assign(document.createElement('option'), { value: u.slug, textContent: u.nom }));
  }
  filtre.value = univers;

  async function charger() {
    const reponse = await api('GET', `/admin/avis?statut=${statut}${univers ? `&univers=${encodeURIComponent(univers)}` : ''}`);
    avis = reponse.avis;
    remplir(statuts, reponse.compteurs);
    for (const p of puces) p.setAttribute('aria-pressed', String(p.dataset.statut === statut));
    liste.replaceChildren(...avis.map((a, i) => carte(a, i)));
    vide.hidden = avis.length > 0;
    document.dispatchEvent(new CustomEvent('admin:avis', { detail: reponse.compteurs }));
  }

  function carte(a, i) {
    const fragment = remplir(cloner('tpl-avis'), {
      ...a,
      etoiles: '★'.repeat(a.note) + '☆'.repeat(5 - a.note),
      sans_texte: !a.texte,
      pseudo_texte: a.pseudo ? `par ${a.pseudo}` : 'anonyme',
      modere: a.admin_id !== null && a.statut !== 'en_attente',
      refuse: a.statut === 'refuse',
    });
    const article = fragment.firstElementChild;
    article.dataset.index = String(i);
    article.querySelector('.etoiles').setAttribute('role', 'img');
    article.querySelector('.etoiles').setAttribute('aria-label', `Note : ${a.note} sur 5`);
    article.querySelector('[data-champ="texte"]').hidden = !a.texte;
    article.querySelector('[data-action="valider"]').hidden = a.statut === 'valide';
    article.querySelector('[data-action="refuser"]').hidden = a.statut === 'refuse';
    colorer(article, couleurs[a.univers]);
    return fragment;
  }

  async function modifier(a, corps, message) {
    await api('PATCH', `/admin/avis/${a.id}`, corps);
    annoncer(message);
    await charger();
  }

  function formulaire(gabarit, donnees, action) {
    const form = remplir(cloner(gabarit), donnees).firstElementChild;
    remplirFormulaire(form, donnees);
    ouvrir(form);
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!verifier(form)) return;
      try {
        await action(lireFormulaire(form));
        fermer();
      } catch (erreur) {
        montrerErreur(form, erreur);
      }
    });
  }

  liste.addEventListener('click', async e => {
    const bouton = e.target.closest('[data-action]');
    if (!bouton) return;
    const a = avis[Number(bouton.closest('.avis').dataset.index)];
    try {
      switch (bouton.dataset.action) {
        case 'valider':
          await modifier(a, { statut: 'valide' }, `Avis validé : il est maintenant visible dans le jeu (${a.univers_nom}).`);
          break;
        case 'refuser':
          formulaire('tpl-form-refus', { extrait: a.texte ? `« ${a.texte.slice(0, 140)}${a.texte.length > 140 ? '…' : ''} »` : `Note ${a.note}/5 sans texte.`, motif_refus: a.motif_refus ?? '' },
            corps => modifier(a, { statut: 'refuse', motif_refus: corps.motif_refus }, 'Avis refusé : il ne sera pas affiché.'));
          break;
        case 'corriger':
          formulaire('tpl-form-avis', { pseudo: a.pseudo ?? '', texte: a.texte ?? '' },
            corps => modifier(a, corps, 'Avis corrigé.'));
          break;
        case 'supprimer':
          if (await confirmer({ titre: 'Supprimer cet avis ?', message: 'L’avis et sa note seront effacés définitivement.', detail: 'Pour simplement le cacher, refuse-le : la note restera dans l’historique.' })) {
            await api('DELETE', `/admin/avis/${a.id}`);
            annoncer('Avis supprimé.');
            await charger();
          }
          break;
      }
    } catch (erreur) {
      annoncer(erreur.message, 'erreur');
    }
  });

  statuts.addEventListener('click', e => {
    const puce = e.target.closest('[data-statut]');
    if (!puce) return;
    statut = puce.dataset.statut;
    charger().catch(err => annoncer(err.message, 'erreur'));
  });
  filtre.addEventListener('change', () => { univers = filtre.value; charger().catch(err => annoncer(err.message, 'erreur')); });

  main.replaceChildren(section);
  await charger();
  return 'Avis';
}
