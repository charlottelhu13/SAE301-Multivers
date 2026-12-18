/* Multivers Escape · outils communs à toutes les pages (hall et univers)
   - bouton « Retourner à l'île principale » (logo d'île à côté de l'œil, caché en vue épurée, aussi dans les réglages)
   - barre de progression de 0 à 100 % (univers : tout ce qu'il y a à faire ici ; hall : tout le multivers)
   - réglages en quatre pages : Réglages · Progression (liste de tout ce qu'il y a à faire et à récolter)
     · Anecdotes (toutes les anecdotes du site, floutées jusqu'à confirmation) · Mentions légales (js/commun/mentions.js)
     · Connexion (accès à l'espace administrateur, js/commun/connexion-admin.js)
   - option « Contraste élevé » (textes et boutons très lisibles, classe contraste sur body, styles dans css/commun.css)
   - langue : français ou anglais (js/commun/langue.js)
   - touches affichées : clavier dès qu'on joue au clavier, manette dès qu'on touche la manette
   - le parcours reste « vivant » tant qu'une page est ouverte (sinon il expire après 30 min sans sauvegarde)
   Ce qui compte pour la progression est décrit dans elements() ci-dessous (lu dans le navigateur : parcours,
   inventaire, statistiques et progression de Mario), donc le hall peut aussi calculer celle de chaque univers. */
import { UNIVERS, ANECDOTES, LUNES, POUVOIRS } from './site.js';
import { OBJETS, lire as lireInventaire } from './inventaire.js';
import { lireStats } from './stats.js';
import { choisirLangue, langueActive } from './langue.js';
import { rendreMentions } from './mentions.js';
import { rendreConnexion } from './connexion-admin.js';
import { installerTactile } from './tactile.js';
import { apiDisponible, envoyer, idServeur, renvoyerEnAttente } from './api.js';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lireJSON = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
const NOM = Object.fromEntries(UNIVERS.map(u => [u.slug, u.nom])), COUL = Object.fromEntries(UNIVERS.map(u => [u.slug, u.couleur]));
const GADGETS_TS = [['lunettes', 'Lunettes à rayons X'], ['grappin', 'Sèche-cheveux grappin'], ['bottes', 'Bottes à réaction'], ['laser', 'Rouge à lèvres laser'], ['parfum', 'Parfum endormant']];
const PASSAGES_TS = [['casier', 'Casier n° 7'], ['photo', 'Cabine photo'], ['canape', 'Canapé rond'], ['jacuzzi', 'Jacuzzi en cœur']];
const SERVICES_TS = [['chien', 'Retrouver Biscuit, le chien'], ['glace', 'Apporter une glace à Jade'], ['lunettes', 'Rapporter les lunettes de Malik']];
const BALISES_MARIO = [['arrivee', 'La place de l’arrivée'], ['fontaine', 'La fontaine'], ['chateau', 'Devant le château'], ['toit', 'Sur le toit du château'], ['plage', 'La plage']];
export const ILE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20c1.6 1 3.2 1 4.8 0s3.2-1 4.8 0 3.2 1 4.8 0 3.2-1 4.8 0"/><path d="M4.5 17.2c2.2-2.3 4.8-3.4 7.6-3.4s5.4 1.1 7.4 3.4"/><path d="M12.6 14.2c.2-3.4-.4-6.2-1.6-8.4"/><path d="M11 5.8c-1.8-1.6-4.3-1.7-6.2-.6 2-.1 3.9.6 5.2 2"/><path d="M11 5.8c.6-2 2.6-3.3 4.8-3.2-1.5.7-2.6 1.9-3.1 3.4"/><path d="M11.2 6c2.2-.6 4.6.2 5.9 2-1.8-.6-3.8-.6-5.4.2"/><path d="M10.6 6.2c-1.9.3-3.4 1.9-3.8 3.9 1-1.4 2.4-2.4 4-2.7"/></svg>';

/* ---------- ce qui compte pour la progression ---------- */
const parcoursStocke = () => lireJSON('multivers-parcours') || { decouvertes: [], visites: [], densite: 'essentiel', entree: null };
// RG09 + RG10 : mêmes anecdotes que dans la scène (densité choisie, anecdotes conditionnelles de l'univers d'entrée)
export function anecdotesActives(slug, p){
  const ok = (ANECDOTES[slug] || []).filter(a => a.actif && (!a.entree || a.entree === p.entree) && (p.densite === 'riche' || a.densite === 'essentiel'));
  ok.sort((a, b) => a.priorite - b.priorite);
  return ok.slice(0, p.densite === 'riche' ? 5 : 3);
}
export function elements(slug, p = parcoursStocke()){
  const L = [], st = lireStats(), inv = lireInventaire(), dec = p.decouvertes || [];
  const add = (groupe, libelle, fait) => L.push({ groupe, libelle, fait: !!fait });
  for (const o of OBJETS.filter(o => o.lieu === slug)) add('Objet à collectionner', 'Objet caché : ' + o.nom, inv.objets[o.id]);
  if (slug === 'hall') { add('Activités', 'Pêcher un poisson dans l’étang', st.peche > 0); return L; }
  for (const a of anecdotesActives(slug, p)) add('Anecdotes', a.lieu ? 'Anecdote : ' + a.lieu : 'Anecdote', dec.includes(a.id));
  add('Objet-portail', 'Trouver l’objet-portail', (p.portails || []).includes(slug));
  if (slug === 'minecraft') { add('Activités', 'Passer dans le Nether', st.nether > 0); add('Activités', 'Miner un minerai', st.minerais > 0); }
  if (slug === 'stranger-things') { add('Activités', 'Manger une gaufre', st.gaufres > 0); add('Activités', 'Faire un tour de vélo', st.velo > 0); }
  if (slug === 'mario') {
    const m = lireJSON('multivers-mario'), ok = m && m.parcours === p.id ? m : { lunes: [], pouvoirs: [], balises: [] };
    for (const l of LUNES) add('Lunes', 'Lune : ' + l.nom, (ok.lunes || []).includes(l.id));
    for (const w of POUVOIRS) add('Pouvoirs', 'Pouvoir : ' + w.nom, (ok.pouvoirs || []).includes(w.id));
    for (const [id, nom] of BALISES_MARIO) add('Balises de voyage', 'Balise : ' + nom, (ok.balises || []).includes(id));
  }
  if (slug === 'totally-spies') {
    const ts = p.ts || {}, sv = ts.services || {};
    add('QG secret', 'Découvrir le QG secret', ts.qg);
    for (const [id, nom] of PASSAGES_TS) add('QG secret', 'Passage secret : ' + nom, (ts.passages || []).includes(id));
    for (const [id, nom] of GADGETS_TS) add('Gadgets', 'Gadget : ' + nom, (ts.gadgets || []).includes(id));
    for (const [id, nom] of SERVICES_TS) add('Petits services', nom, sv[id] === 'fini');
    add('Mission', 'Arrêter la Docteure Paillettes (mission)', (ts.missions || 0) > 0);
  }
  if (slug === 'rick-morty') {
    const rm = p.rm && p.rm.parcours === p.id ? p.rm : {};
    add('Soucoupe', 'Rétablir le circuit de la batterie', rm.batterie); add('Soucoupe', 'Voyager jusqu’à la dimension 35-C', rm.vu35); add('Dimension 35-C', 'Enfiler les bottes', rm.bottes);
    if (p.densite === 'riche') { add('Point privé', 'Trouver les coordonnées du Point privé', rm.coords); add('Point privé', 'Voyager jusqu’au Point privé', rm.vuPrive); }
  }
  return L;
}
export const pourcent = L => L.length ? Math.round(L.filter(x => x.fait).length / L.length * 100) : 0;
export function toutLeMultivers(p = parcoursStocke()){
  const res = UNIVERS.map(u => ({ slug: u.slug, nom: u.nom, couleur: u.couleur, L: elements(u.slug, p) }));
  res.unshift({ slug: 'hall', nom: 'Île principale (hall)', couleur: '#7fd0ff', L: elements('hall', p) });
  const tous = res.flatMap(r => r.L);
  return { univers: res, pct: pourcent(tous), fait: tous.filter(x => x.fait).length, total: tous.length };
}

/* ---------- installation dans une page ---------- */
export function installerExtras(o){
  const slug = o.slug, hall = slug === 'hall';
  const S = hall ? { row: 'row', btn: 'chip', big: 'btn big', ghost: 'btn ghost big' } : { row: 'setrow', btn: 'brb', big: 'brb big', ghost: 'brb big' };
  // boutons ajoutés ici : même style que ceux de la page (brb, btn, mcb… : on copie le bouton « Terminer le parcours » des réglages)
  const modele = !hall && document.querySelector('#setFin');
  if (modele && modele.className) { const base = modele.className.split(/\s+/)[0]; S.btn = modele.className; S.x = base; S.big = S.ghost = base + ' big'; }
  const store = o.store, sauver = o.saveStore;
  installerTactile({ slug }); // téléphone et tablette : menu, mode paysage, actions tactiles (rien sur ordinateur)
  const lireP = () => (o.parcours ? o.parcours() : null) || parcoursStocke();

  /* Page d'univers : l'entrée est enregistrée dans le parcours de la base (POST /api/parcours/{id}/univers, RG02).
     « retour » dans l'adresse = univers d'où l'on vient par l'objet-portail ; sans lui, on arrive du hall.
     Revenir dans un univers déjà visité depuis l'île est permis : l'API l'accepte sans le compter. */
  // Envois gardés pendant une coupure de l'API (réactions, avis, objets…) : ils repartent à chaque page.
  renvoyerEnAttente().catch(() => {});
  if (!hall && apiDisponible()) {
    const p = lireP();
    if (idServeur(p.id)) envoyer('POST', `/parcours/${p.id}/univers`, { slug, depuis: new URLSearchParams(location.search).get('retour') || null })
      .catch(e => console.info('Multivers Escape : entrée refusée par l’API.', e.message));
  }

  /* langue (avant le reste : les textes ajoutés ensuite sont traduits au fil de l'eau) */
  if (store.langue === 'en') choisirLangue('en');

  /* contraste élevé : choix gardé dans les préférences partagées (champ contraste) ;
     tant que le joueur n'a rien choisi, on suit le réglage du système (prefers-contrast: more) */
  const contrasteSysteme = () => !!(window.matchMedia && matchMedia('(prefers-contrast: more)').matches);
  const contrasteActif = () => store.contraste ?? contrasteSysteme();
  const appliquerContraste = () => document.body.classList.toggle('contraste', contrasteActif());
  appliquerContraste();

  /* le parcours reste actif tant que la page est ouverte */
  setInterval(() => { if (document.hidden) return; if (o.saveParcours) o.saveParcours(); else { const p = lireJSON('multivers-parcours'); if (p && p.statut !== 'termine') { p.maj = Date.now(); try { localStorage.setItem('multivers-parcours', JSON.stringify(p)); } catch (e) {} } } }, 60000);

  /* touches affichées : clavier quand on tape au clavier ou qu'on joue à la souris, manette dès qu'on s'en sert */
  const ctl = c => { const b = document.querySelector(`[data-ctl="${c}"]`); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); };
  addEventListener('keydown', e => { if (e.isTrusted && !['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) ctl('clavier'); }, true);
  addEventListener('pointerdown', e => { if (e.isTrusted && e.pointerType === 'mouse' && e.target.tagName === 'CANVAS') ctl('clavier'); }, true);
  addEventListener('gamepadconnected', () => ctl('manette'));

  /* objet-portail trouvé : la fenêtre de l'objet-portail s'est ouverte au moins une fois */
  const wPortal = $('#wPortal');
  if (wPortal && !hall) new MutationObserver(() => { if (wPortal.hidden) return; const p = lireP(); p.portails ||= []; if (!p.portails.includes(slug)) { p.portails.push(slug); o.saveParcours && o.saveParcours(); maj(); } }).observe(wPortal, { attributes: true, attributeFilter: ['hidden'] });

  /* barre de progression */
  const barre = document.createElement('div');
  barre.className = 'pbar'; barre.setAttribute('role', 'progressbar'); barre.setAttribute('aria-valuemin', '0'); barre.setAttribute('aria-valuemax', '100');
  barre.setAttribute('aria-label', hall ? 'Progression dans tout le multivers' : 'Progression dans cet univers');
  barre.innerHTML = `<span class="pbar-t">${hall ? 'Multivers' : 'Progression'}</span><span class="pbar-l"><i></i></span><b class="pbar-v">0 %</b>`;
  if (hall) $('#brandSub')?.after(barre); else $('#prog')?.append(barre);

  /* bouton « Retourner à l'île principale » et sa fenêtre de confirmation */
  if (!hall) {
    const vue = $('#btnVue'), b = document.createElement('button');
    b.type = 'button'; b.id = 'btnIle'; b.className = (vue ? vue.className.replace(/\boeil\b/, '') : 'brb') + ' oeil ile';
    b.setAttribute('aria-label', 'Retourner à l’île principale'); b.innerHTML = ILE_SVG + '<span class="bulle" aria-hidden="true">Retourner à l’île principale</span>';
    if (vue) vue.after(b); else $('#tools')?.prepend(b);
    b.addEventListener('click', ouvrirIle);
    const w = document.createElement('div'); w.className = 'win'; w.id = 'wIle'; w.hidden = true;
    w.innerHTML = `<section class="panel ile-panel" role="dialog" aria-modal="true" aria-labelledby="ileT" aria-describedby="ileTxt">
      <button class="${S.x || S.btn} x" data-close aria-label="Fermer">✕</button>
      <h2 id="ileT" tabindex="-1">Retourner à l’île principale&nbsp;?</h2>
      <p id="ileTxt">Tu reviens au hall des portails. Tout ce que tu as trouvé ici est gardé : tu pourras revenir dans cet univers par son portail.</p>
      <div class="fin-actions"><button class="${S.big}" id="ileOui">Oui, retourner à l’île</button><button class="${S.big}" data-close id="ileNon">Rester ici</button></div></section>`;
    document.body.append(w);
    w.addEventListener('click', e => { if (e.target === w || e.target.closest('[data-close]')) o.fermer(); });
    w.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = [...w.querySelectorAll('button')]; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); } });
    $('#ileOui').addEventListener('click', () => { o.fermer(true); if (o.partir) o.partir(); else { const p = lireP(); location.href = `${o.hall}?retour=${slug}&mode=${p.mode || 'guide'}&densite=${p.densite || 'essentiel'}`; } });
  }
  function ouvrirIle(){ o.ouvrir('#wIle'); }

  /* réglages en cinq pages : Réglages · Progression · Anecdotes · Mentions légales · Connexion (espace admin) */
  const box = hall ? $('#settings') : $('#wSet .panel');
  let montrerPage = () => {};
  if (box) {
    const h2 = box.querySelector('h2'), fermer = box.querySelector(':scope > .x'), fermerBas = box.querySelector('#setClose');
    const pR = document.createElement('div'), pP = document.createElement('div'), pA = document.createElement('div'), pM = document.createElement('div'), pC = document.createElement('div');
    [...box.children].forEach(c => { if (c !== h2 && c !== fermer && c !== fermerBas) pR.append(c); });
    const tabs = document.createElement('div'); tabs.className = 'onglets'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Pages des réglages');
    const NOMS_P = ['Réglages', 'Progression', 'Anecdotes', 'Mentions légales', 'Connexion'], pages = [pR, pP, pA, pM, pC], N = pages.length;
    pages.forEach((pg, i) => { pg.id = 'page' + 'RPAMC'[i]; pg.className = 'onglet-page'; pg.setAttribute('role', 'tabpanel'); pg.setAttribute('aria-labelledby', 'ong' + 'RPAMC'[i]); pg.hidden = i > 0; pg.tabIndex = -1;
      const t = document.createElement('button'); t.type = 'button'; t.id = 'ong' + 'RPAMC'[i]; t.className = 'onglet'; t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', pg.id); t.setAttribute('aria-selected', String(i === 0)); t.tabIndex = i ? -1 : 0; t.textContent = NOMS_P[i];
      t.addEventListener('click', () => montrerPage(i)); tabs.append(t); });
    tabs.addEventListener('keydown', e => { const i = pages.findIndex(p => !p.hidden), k = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 0, ArrowUp: 0 }[e.key];
      if (k) { montrerPage((i + k + N) % N, true); e.preventDefault(); e.stopPropagation(); } else if (e.key === 'Home' || e.key === 'End') { montrerPage(e.key === 'Home' ? 0 : N - 1, true); e.preventDefault(); e.stopPropagation(); } });
    h2.after(tabs); tabs.after(pR, pP, pA, pM, pC); if (fermerBas) box.append(fermerBas);
    montrerPage = (i, focus) => { pages.forEach((pg, k) => { pg.hidden = k !== i; const t = tabs.children[k]; t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      if (i === 1) rendreProgression(pP); if (i === 2) rendreAnecdotes(pA); if (i === 3) rendreMentions(pM); if (i === 4) rendreConnexion(pC, S); if (focus) tabs.children[i].focus(); };
    // langue, en tête des réglages
    const lg = document.createElement('div'); lg.className = S.row + ' langue'; lg.setAttribute('role', 'group'); lg.setAttribute('aria-label', 'Langue · Language');
    lg.innerHTML = `<span>Langue · Language</span><button type="button" class="${S.btn}" data-langue="fr" lang="fr" aria-pressed="true">Français</button><button type="button" class="${S.btn}" data-langue="en" lang="en" aria-pressed="false">English</button>`;
    pR.prepend(lg);
    lg.querySelectorAll('[data-langue]').forEach(b => b.addEventListener('click', () => { store.langue = b.dataset.langue; sauver(); choisirLangue(store.langue); }));
    lg.querySelectorAll('[data-langue]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.langue === langueActive())));
    // hall : choix de la langue dès l'écran d'accueil (avant d'avoir accès aux réglages)
    const st = hall && $('#start');
    if (st) { const m = document.createElement('div'); m.className = 'langue-start'; m.setAttribute('role', 'group'); m.setAttribute('aria-label', 'Langue · Language');
      m.innerHTML = '<button type="button" data-langue="fr" lang="fr" aria-label="Français" aria-pressed="true">FR</button><button type="button" data-langue="en" lang="en" aria-label="English" aria-pressed="false">EN</button>';
      st.prepend(m);
      m.querySelectorAll('[data-langue]').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.langue === langueActive())); b.addEventListener('click', () => { store.langue = b.dataset.langue; sauver(); choisirLangue(store.langue); }); }); }
    // retour à l'île, dans les réglages aussi (accessible à la manette par Options)
    if (!hall) { const r = document.createElement('div'); r.className = S.row; r.setAttribute('role', 'group'); r.setAttribute('aria-label', 'Île principale');
      r.innerHTML = `<span>Île</span><button type="button" class="${S.btn}" id="setIle">${ILE_SVG.replace('<svg ', '<svg class="ic" ')}Retourner à l’île principale</button>`; lg.after(r); r.querySelector('#setIle').addEventListener('click', ouvrirIle); }
    // contraste élevé : avec les autres cases d'accessibilité (réduire les animations…), sinon sous la langue
    const lc = document.createElement('label'); lc.className = 'chk'; lc.innerHTML = '<input type="checkbox" id="optContraste"> Contraste élevé (textes et boutons très lisibles)';
    const cases = pR.querySelectorAll(':scope > label.chk'); if (cases.length) cases[cases.length - 1].after(lc); else (pR.querySelector('#setIle')?.closest('[role="group"]') || lg).after(lc);
    const cc = lc.querySelector('input'); cc.checked = contrasteActif();
    cc.addEventListener('change', () => { store.contraste = cc.checked; sauver(); appliquerContraste(); });
    // mentions légales : aussi un bouton sur la première page (en plus de l'onglet)
    const ml = document.createElement('div'); ml.className = S.row; ml.setAttribute('role', 'group'); ml.setAttribute('aria-label', 'Informations');
    ml.innerHTML = `<span>Infos</span><button type="button" class="${S.btn}" id="setMentions">Mentions légales</button>`;
    const fin = pR.querySelector('#setFin')?.closest('[role="group"], .row, .setrow'); if (fin) fin.after(ml); else pR.append(ml);
    ml.querySelector('#setMentions').addEventListener('click', () => montrerPage(3, true));
    // chaque ouverture des réglages repart de la première page, anecdotes floutées
    const fen = hall ? box : box.closest('.win');
    new MutationObserver(() => { if (fen.hidden) { montrerPage(0); flou = true; } }).observe(fen, { attributes: true, attributeFilter: ['hidden'] });
  }

  /* page Progression */
  const ligneUnivers = r => { const p = pourcent(r.L), n = r.L.filter(x => x.fait).length;
    return `<li class="pg-u"><span class="pg-sw" style="background:${r.couleur}"></span><span class="pg-nom">${esc(r.nom)}</span><span class="pbar-l" aria-hidden="true"><i style="width:${p}%"></i></span><b>${p} %</b><span class="sr">${n} sur ${r.L.length}</span></li>`; };
  function rendreProgression(el){
    const p = lireP(), glob = toutLeMultivers(p);
    let h = '';
    if (!hall) {
      const L = elements(slug, p), pc = pourcent(L), grp = [...new Set(L.map(x => x.groupe))];
      h += `<h3>${esc(NOM[slug] || '')} : ${pc} %</h3><p class="small">${L.filter(x => x.fait).length} sur ${L.length} : tout ce qu’il y a à faire et à récolter dans cet univers.</p>`;
      for (const g of grp) h += `<h4>${esc(g)}</h4><ul class="pg-liste">${L.filter(x => x.groupe === g).map(x => `<li class="${x.fait ? 'ok' : ''}"><span class="pg-c" aria-hidden="true">${x.fait ? '✓' : ''}</span><span class="sr">${x.fait ? 'Fait : ' : 'À faire : '}</span>${esc(x.libelle)}</li>`).join('')}</ul>`;
    } else {
      const L = elements('hall', p);
      h += `<h3>Tout le multivers : ${glob.pct} %</h3><p class="small">${glob.fait} sur ${glob.total} : anecdotes, objets-portails, objets à collectionner et défis de chaque univers.</p>`;
      h += `<h4>Sur l’île</h4><ul class="pg-liste">${L.map(x => `<li class="${x.fait ? 'ok' : ''}"><span class="pg-c" aria-hidden="true">${x.fait ? '✓' : ''}</span><span class="sr">${x.fait ? 'Fait : ' : 'À faire : '}</span>${esc(x.libelle)}</li>`).join('')}</ul>`;
    }
    h += `<h4>${hall ? 'Univers par univers' : 'Tout le multivers : ' + glob.pct + ' %'}</h4><ul class="pg-univers">${glob.univers.map(ligneUnivers).join('')}</ul>`;
    el.innerHTML = h;
  }

  /* page Anecdotes : toutes les anecdotes du site, floutées tant qu'on n'a pas confirmé */
  let flou = true;
  function rendreAnecdotes(el){
    const dec = new Set(lireP().decouvertes || []);
    const fiche = (a, u) => {
      const d = a.d || {};
      let corps = `<p>${esc(a.contenu)}</p>`;
      if (a.type === 'quiz' && d.question) corps = `<p><strong>Question :</strong> ${esc(d.question)}</p><p><strong>Réponse :</strong> ${esc((d.choix || [])[d.bonne] ?? '')}</p>` + corps;
      if (d.schema) corps = `<p class="an-schema">${d.schema.map(esc).join(' → ')}</p>` + corps;
      return `<article class="an-fiche"><h4>${esc(a.titre)}${dec.has(a.id) ? ' <span class="an-ok">découverte</span>' : ''}</h4>
        <p class="an-lieu">${esc(NOM[u])}${a.lieu ? ' · ' + esc(a.lieu) : ''}${a.entree ? ' · seulement si l’on est entré par ' + esc(NOM[a.entree] || a.entree) : ''}${a.densite === 'riche' ? ' · avec « Beaucoup d’anecdotes »' : ''}</p>
        ${corps}<ul class="an-src">${a.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul></article>`;
    };
    let liste = UNIVERS.map(u => `<section class="an-u" style="--c:${u.couleur}"><h3>${esc(u.nom)}</h3>${(ANECDOTES[u.slug] || []).map(a => fiche(a, u.slug)).join('')}${u.slug === 'mario' ? `<h3>Mario : les faits des lunes</h3>${LUNES.filter(l => l.fait).map(l => `<article class="an-fiche"><h4>${esc(l.fait.titre)}</h4><p class="an-lieu">Mario · ${esc(l.nom)}</p><p>${esc(l.fait.texte)}</p><ul class="an-src">${(l.fait.sources || []).map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul></article>`).join('')}` : ''}</section>`).join('');
    const total = Object.values(ANECDOTES).reduce((n, l) => n + l.length, 0) + LUNES.filter(l => l.fait).length;
    el.innerHTML = `<p class="small">${total} anecdotes dans tout le site, avec leurs sources. Celles que tu as déjà découvertes sont marquées.</p>
      <div class="flou-zone${flou ? ' flou' : ''}"><div class="flou-contenu"${flou ? ' inert aria-hidden="true"' : ''}>${liste}</div>
      ${flou ? `<div class="flou-voile"><p>Les anecdotes sont faites pour être trouvées en explorant.</p><button type="button" class="${S.big}" id="anVoir">Êtes-vous sûr de voir les anecdotes et de ne pas les chercher ?</button></div>` : `<p><button type="button" class="${S.btn}" id="anCacher">Flouter à nouveau</button></p>`}</div>`;
    el.querySelector('#anVoir')?.addEventListener('click', () => { flou = false; rendreAnecdotes(el); el.querySelector('.an-u h3')?.setAttribute('tabindex', '-1'); el.querySelector('.an-u h3')?.focus(); });
    el.querySelector('#anCacher')?.addEventListener('click', () => { flou = true; rendreAnecdotes(el); el.querySelector('#anVoir')?.focus(); });
  }

  /* mise à jour de la barre (toutes les secondes : inventaire, anecdotes, défis…) */
  let dernier = -1;
  function maj(){
    const p = lireP(), L = hall ? null : elements(slug, p), r = hall ? toutLeMultivers(p) : { pct: pourcent(L), fait: L.filter(x => x.fait).length, total: L.length };
    if (r.pct === dernier && barre.dataset.n === String(r.fait)) return; dernier = r.pct; barre.dataset.n = r.fait;
    barre.setAttribute('aria-valuenow', String(r.pct)); barre.setAttribute('aria-valuetext', `${r.pct} % (${r.fait} sur ${r.total})`);
    barre.querySelector('i').style.width = r.pct + '%'; barre.querySelector('.pbar-v').textContent = r.pct + ' %';
    barre.title = `${r.fait} sur ${r.total} : détail dans Réglages, page Progression`;
  }
  maj(); setInterval(maj, 1000);
  return { maj, ouvrirIle, montrerPage: i => montrerPage(i), contraste: v => { store.contraste = v; sauver(); appliquerContraste(); } };
}
