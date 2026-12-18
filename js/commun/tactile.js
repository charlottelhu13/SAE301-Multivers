/* Multivers Escape · version mobile, commune au hall et aux six univers (installée par installerExtras).
   Un seul site pour l'ordinateur et le téléphone : sur ordinateur, rien ne change. Sur un écran tactile, on ajoute :
   - la classe touch sur <body> : joystick à gauche, boutons d'action à droite (chaque page a les siens, #touch) ;
   - un bouton « Menu » à côté de la carte quand l'écran est petit : il range les boutons secondaires
     (Noter l'univers, Inventaire, Réglages, Voyage, Terminer le parcours…), pour qu'aucun bouton n'en recouvre un autre ;
   - l'écran « Tourne ton téléphone » quand on joue en portrait sur un téléphone : le jeu se met en pause derrière ;
   - les actions qui n'existaient qu'au clavier (la garde de Totally Spies, touche L maintenue).
   La mise en page des petits écrans est dans css/mobile.css, chargée en dernier par chaque page. */

/** Écran tactile (doigt) : même test que les univers, qui affichent déjà leur joystick avec. */
export const estTactile = () => matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
/** Téléphone : écran tactile dont le petit côté fait moins de 600 points (une tablette n'est pas concernée). */
export const estTelephone = () => estTactile() && Math.min(screen.width, screen.height) < 600;

const MENU_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const TELEPHONE_SVG = '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><g class="tr-tel" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"><rect x="38" y="16" width="44" height="88" rx="9"/><path d="M54 92h12"/></g><path class="tr-fleche" d="M96 40a40 40 0 0 1 4 34m0 0-9-5m9 5 5-9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ------------------------------------------------------------------ joystick */

/**
 * Joystick tactile : el est le socle (rond), bouton la pastille qui suit le doigt.
 * Renvoie { x, y, force, actif } : x et y de -1 à 1 (y vers le bas), comme les joysticks des univers.
 */
export function creerJoystick(el, bouton){
  const j = { x: 0, y: 0, force: 0, actif: false, id: null };
  const bouger = e => {
    const r = el.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    const l = Math.min(1, Math.hypot(dx, dy)), a = Math.atan2(dy, dx);
    j.x = Math.cos(a) * l; j.y = Math.sin(a) * l; j.force = l;
    const course = r.width * 0.285;
    bouton.style.transform = `translate(${j.x * course}px,${j.y * course}px)`;
  };
  const lacher = e => { if (e.pointerId !== j.id) return; j.id = null; j.actif = false; j.x = j.y = j.force = 0; bouton.style.transform = ''; };
  el.addEventListener('pointerdown', e => { j.id = e.pointerId; j.actif = true; try { el.setPointerCapture(e.pointerId); } catch (err) {} bouger(e); e.preventDefault(); });
  el.addEventListener('pointermove', e => { if (e.pointerId === j.id) bouger(e); });
  el.addEventListener('pointerup', lacher);
  el.addEventListener('pointercancel', lacher);
  return j;
}

/* ------------------------------------------------------------------ actions qui n'existaient qu'au clavier */

// Bouton maintenu = touche maintenue (keydown au contact, keyup au lâcher) : le jeu réagit comme au clavier.
const ACTIONS = {
  'totally-spies': [{ id: 'tGarde', texte: 'Garde', aria: 'Garde (maintenir pour parer)', code: 'KeyL', key: 'l', tenir: true }],
};
const touche = (type, a) => window.dispatchEvent(new KeyboardEvent(type, { code: a.code, key: a.key, bubbles: true }));

function ajouterActions(slug){
  const zone = document.getElementById('tbtn'), modele = document.getElementById('tJump');
  if (!zone || !ACTIONS[slug]) return;
  for (const a of ACTIONS[slug]) {
    if (document.getElementById(a.id)) continue;
    const b = document.createElement('button');
    if (a.tenir) b.dataset.tenir = '';
    b.type = 'button'; b.id = a.id; b.className = modele ? modele.className.replace(/\bbig\b/, '').trim() : 'btn'; b.textContent = a.texte; b.setAttribute('aria-label', a.aria);
    let tenu = false;
    const lacher = () => { if (!tenu) return; tenu = false; b.classList.remove('tenu'); touche('keyup', a); };
    b.addEventListener('pointerdown', e => { e.preventDefault(); tenu = true; b.classList.add('tenu'); touche('keydown', a); try { b.setPointerCapture(e.pointerId); } catch (err) {} });
    b.addEventListener('pointerup', lacher); b.addEventListener('pointercancel', lacher); b.addEventListener('lostpointercapture', lacher);
    zone.prepend(b);
  }
}

/* ------------------------------------------------------------------ appuyer pendant qu'un autre doigt tient le joystick */

// Un téléphone n'envoie pas de « click » quand un autre doigt est déjà posé sur l'écran (celui du joystick) :
// sans ce réglage, on ne pouvait pas sauter en avançant. Le bouton réagit donc dès que le doigt le touche,
// et le « click » que le navigateur enverrait ensuite (appui seul) est annulé, pour ne pas sauter deux fois.
// Mario n'est pas concerné : ses boutons réagissent déjà à l'appui (maintenir Saut fait sauter plus haut).
const ZONES_APPUI = '#tbtn, #gadgets, #btnLampe, #btnVhs';
function appuiImmediat(slug){
  if (slug === 'mario') return;
  for (const zone of document.querySelectorAll(ZONES_APPUI)) {
    const bouton = e => { const b = e.target.closest('button'); return b && zone.contains(b) && !b.disabled && b.dataset.tenir === undefined ? b : null; };
    zone.addEventListener('pointerdown', e => {
      const b = bouton(e); if (!b || e.pointerType === 'mouse') return;
      b.click();
      b.classList.add('tenu'); setTimeout(() => b.classList.remove('tenu'), 140);
    });
    zone.addEventListener('touchstart', e => { if (bouton(e)) e.preventDefault(); }, { passive: false });
  }
}

/* ------------------------------------------------------------------ bouton Menu (petits écrans) */

function installerMenu(hall){
  // ce que le menu range : la colonne de boutons du HUD
  const liste = hall ? document.querySelector('.hud.tools') : document.querySelector('#tools .row');
  if (!liste || document.getElementById('btnMenu')) return;
  liste.id ||= 'menuListe';
  const b = document.createElement('button');
  b.type = 'button'; b.id = 'btnMenu'; b.innerHTML = MENU_SVG + '<span class="menu-txt">Menu</span>';
  b.setAttribute('aria-label', 'Menu : avis, inventaire, réglages, fin du parcours'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', liste.id);
  const fond = document.createElement('div'); fond.id = 'menuFond'; fond.hidden = true;
  if (hall) {
    b.className = 'btn ghost menu-tactile';
    liste.prepend(b); // en tête de la colonne d'outils du hall (seul visible quand le menu est fermé)
  } else {
    const vue = document.getElementById('btnVue'), apres = document.getElementById('btnIle') || vue;
    b.className = (vue ? vue.className.replace(/\boeil\b/, '') : 'brb') + ' oeil menu-tactile';
    if (apres) apres.after(b); else document.getElementById('tools')?.prepend(b);
  }
  document.body.append(fond);
  const ouvrir = v => {
    document.body.classList.toggle('menu-ouvert', v);
    b.setAttribute('aria-expanded', String(v)); fond.hidden = !v;
    if (v) liste.querySelector('button')?.focus({ preventScroll: true });
  };
  b.addEventListener('click', () => ouvrir(!document.body.classList.contains('menu-ouvert')));
  fond.addEventListener('pointerdown', e => { e.preventDefault(); ouvrir(false); });
  // un choix dans le menu ouvre sa fenêtre : le menu se referme
  liste.addEventListener('click', e => { if (e.target.closest('button') && e.target.closest('button') !== b && document.body.classList.contains('menu-ouvert')) ouvrir(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-ouvert')) { ouvrir(false); b.focus(); } }, true);
}

/* ------------------------------------------------------------------ « Tourne ton téléphone » */

// Pendant l'écran, le jeu est en pause : les images suivantes attendent (les boucles des pages bornent le pas de temps).
const rafOrigine = window.requestAnimationFrame.bind(window);
let enPause = false;
const enAttente = [];
function pause(v){
  if (v === enPause) return;
  enPause = v;
  if (!v) for (const cb of enAttente.splice(0)) rafOrigine(cb);
}

function installerOrientation(hall){
  const el = document.createElement('div');
  el.id = 'tourner'; el.hidden = true;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'tournerT');
  const pleinEcran = document.fullscreenEnabled && screen.orientation && typeof screen.orientation.lock === 'function';
  el.innerHTML = `<div class="tourner-boite">${TELEPHONE_SVG}
    <h2 id="tournerT" tabindex="-1">Tourne ton téléphone</h2>
    <p>Le multivers se joue en mode paysage : le joystick à gauche, les boutons à droite.</p>
    <p class="tourner-aide">Si l’écran ne tourne pas, désactive le verrouillage de la rotation.</p>
    <div class="tourner-btns">${pleinEcran ? '<button type="button" data-tourner="plein">Plein écran en paysage</button>' : ''}<button type="button" data-tourner="portrait" class="tourner-lien">Continuer en portrait</button></div>
  </div>`;
  document.body.append(el);
  const portraitAccepte = () => { try { return sessionStorage.getItem('multivers-portrait') === '1'; } catch (e) { return false; } };
  const enJeu = () => !hall || !document.body.classList.contains('intro'); // hall : l'écran d'accueil marche aussi en portrait
  const portrait = matchMedia('(orientation: portrait)');
  const maj = () => {
    const montrer = estTelephone() && portrait.matches && enJeu() && !portraitAccepte();
    if (montrer === !el.hidden) return;
    el.hidden = !montrer;
    document.body.classList.toggle('tourner-ouvert', montrer);
    pause(montrer);
    if (montrer) el.querySelector('h2').focus({ preventScroll: true });
  };
  el.addEventListener('click', async e => {
    const b = e.target.closest('[data-tourner]'); if (!b) return;
    if (b.dataset.tourner === 'portrait') { try { sessionStorage.setItem('multivers-portrait', '1'); } catch (err) {} maj(); return; }
    try { await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); await screen.orientation.lock('landscape'); } catch (err) { /* refusé : le message reste */ }
  });
  portrait.addEventListener?.('change', maj);
  addEventListener('resize', maj);
  if (hall) new MutationObserver(maj).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  maj();
}

/* ------------------------------------------------------------------ messages « E ou Entrée : lire l'anecdote » */

// Sur un écran tactile, les touches du clavier citées dans le message d'action deviennent le bouton à toucher :
// « [E] ou [Entrée] lire l'anecdote » → « [Agir] lire l'anecdote ». Le reste du texte ne change pas (traduction anglaise comprise).
const CLE = '<span class="(?:k|pb)[^"]*"[^>]*>[^<]*</span>';
const GROUPE_CLES = new RegExp(`${CLE}(?:\\s*(?:ou|or)\\s*${CLE})*`);
function adapterMessages(){
  const el = document.getElementById('prompt'); if (!el) return;
  const agir = document.getElementById('tAct')?.textContent.trim() || 'Agir';
  const adapter = () => {
    if (el.querySelector('[data-agir]') || !GROUPE_CLES.test(el.innerHTML)) return;
    // « Clic » (survol des commandes de la soucoupe) devient « Toucher » ; toute autre touche devient le bouton Agir
    const mot = /<span class="k"[^>]*>\s*(Clic|Click)\s*<\/span>/.test(el.innerHTML) ? 'Toucher' : agir;
    el.innerHTML = el.innerHTML.replace(GROUPE_CLES, `<span class="k" data-agir>${mot}</span>`);
  };
  new MutationObserver(adapter).observe(el, { childList: true, subtree: true, characterData: true });
  adapter();
}

// Messages qui citent une touche du clavier : sur un écran tactile, on nomme le bouton à toucher.
// En français et en anglais (la traduction passe avant : voir le report en fin de tâche ci-dessous).
const TEXTES_TACTILES = [
  ['Touche I pour l’inventaire', 'Inventaire dans le Menu ☰'], ['Press I for the inventory', 'Inventory in the ☰ Menu'],
  ['Touche C : le caméscope.', 'Bouton VHS : le caméscope.'], ['C key: the camcorder.', 'VHS button: the camcorder.'],
  ['; F allume la lampe torche.', '; le bouton Lampe allume la lampe torche.'], ['; F turns on the flashlight.', '; the Lamp button turns on the flashlight.'],
  ['et appuie sur E pour lancer.', 'et touche Agir pour lancer.'], ['and press E to cast.', 'and tap Act to cast.'],
  ['approche-toi et appuie sur E.', 'approche-toi et touche Agir.'], ['walk up and press E.', 'walk up and tap Act.'],
  ['avec le bouton Voyage ou la touche T.', 'avec le bouton Voyage (dans le Menu ☰).'], ['with the Travel button or the T key.', 'with the Travel button (in the ☰ Menu).'],
];
function adapterTextes(){
  const zones = [document.getElementById('toast'), ...document.querySelectorAll('.win, .dialog')].filter(Boolean);
  const corriger = racine => {
    const it = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
    for (let n = it.nextNode(); n; n = it.nextNode()) {
      let t = n.nodeValue;
      for (const [avant, apres] of TEXTES_TACTILES) if (t.includes(avant)) t = t.split(avant).join(apres);
      if (t !== n.nodeValue) n.nodeValue = t;
    }
  };
  // la traduction anglaise (js/commun/langue.js) change aussi ces textes : on passe juste après elle
  const obs = new MutationObserver(muts => queueMicrotask(() => { for (const m of muts) corriger(m.target.nodeType === 3 ? m.target.parentNode : m.target); }));
  for (const z of zones) { obs.observe(z, { childList: true, subtree: true, characterData: true }); corriger(z); }
}

/* ------------------------------------------------------------------ installation */

export function installerTactile({ slug }){
  if (!estTactile()) return; // ordinateur : rien ne change
  window.requestAnimationFrame = cb => enPause ? (enAttente.push(cb), 0) : rafOrigine(cb);
  const hall = slug === 'hall';
  document.body.classList.add('touch');
  installerMenu(hall);
  ajouterActions(slug);
  appuiImmediat(slug);
  adapterMessages();
  adapterTextes();
  installerOrientation(hall);
}
