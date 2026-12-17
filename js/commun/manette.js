/* Manette (PlayStation ou Xbox), commune à tout le multivers :
   lecture des boutons à chaque image, et navigation dans les fenêtres avec la croix directionnelle.
   Boutons (disposition standard) : ✕/A 0 · ○/B 1 · □/X 2 · △/Y 3 · L1 4 · R2 7 · Share/Vue 8 · Options/Menu 9 · L3 10 · croix 12 à 15 · pavé tactile 17 */

export const BTN = { CROIX: 0, ROND: 1, CARRE: 2, TRIANGLE: 3, L1: 4, R1: 5, L2: 6, R2: 7, SHARE: 8, OPTIONS: 9, L3: 10, R3: 11, HAUT: 12, BAS: 13, GAUCHE: 14, DROITE: 15, PS: 16, PAVE: 17 }; // PAVE : clic du pavé tactile (manettes PlayStation)
export const dz = v => Math.abs(v) < 0.18 ? 0 : (v - Math.sign(v) * 0.18) / 0.82;

// symboles affichés dans l'interface (manette PlayStation)
export const G = {
  croix: '<span class="pb pb-croix" title="Croix">✕</span>', rond: '<span class="pb pb-rond" title="Rond">○</span>',
  carre: '<span class="pb pb-carre" title="Carré">□</span>', triangle: '<span class="pb pb-tri" title="Triangle">△</span>',
  options: '<span class="k">Options</span>', haut: '<span class="k">↑</span>', bas: '<span class="k">↓</span>', gauche: '<span class="k">←</span>', droite: '<span class="k">→</span>'
};

export function creerManette(surActivite){
  let prev = [], now = [];
  const rep = { dir: null, t: 0 };
  const m = {
    pad: null,
    lire(){
      const ps = navigator.getGamepads ? navigator.getGamepads() : [];
      let p = null; for (const x of ps) if (x && x.connected) { p = x; break; }
      m.pad = p;
      if (!p) { prev = []; now = []; return null; }
      prev = now; now = p.buttons.map(b => !!(b && (b.pressed || b.value > 0.5)));
      if (surActivite && (now.some((v, i) => v && !prev[i]) || p.axes.some(a => Math.abs(a) > 0.6))) surActivite();
      return p;
    },
    appui: i => !!now[i] && !prev[i],
    tenu: i => !!now[i],
    axe: i => m.pad ? dz(m.pad.axes[i] || 0) : 0,
    // direction pour les menus (croix ou stick gauche), répétée si on garde appuyé
    direction(dt){
      if (!m.pad) return null;
      const ax = m.pad.axes[0] || 0, ay = m.pad.axes[1] || 0;
      const d = now[BTN.HAUT] ? 'haut' : now[BTN.BAS] ? 'bas' : now[BTN.GAUCHE] ? 'gauche' : now[BTN.DROITE] ? 'droite'
        : ay < -0.6 ? 'haut' : ay > 0.6 ? 'bas' : ax < -0.6 ? 'gauche' : ax > 0.6 ? 'droite' : null;
      if (rep.bloque) { if (!d) rep.bloque = false; return null; } // la touche qui a ouvert la fenêtre ne compte pas
      if (!d) { rep.dir = null; return null; }
      if (d !== rep.dir) { rep.dir = d; rep.t = 0.42; return d; }
      rep.t -= dt; if (rep.t <= 0) { rep.t = 0.13; return d; }
      return null;
    },
    bloquer(){ rep.bloque = true; rep.dir = null; }
  };
  return m;
}

/* ---------- navigation dans les fenêtres ---------- */
const FOCUS = 'button:not([disabled]), a[href], input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled]), [tabindex="0"]';
const visible = el => { if (el.closest('[hidden]')) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
export const focusables = racine => [...racine.querySelectorAll(FOCUS)].filter(visible);

export function focaliser(el){
  if (!el) return;
  document.querySelectorAll('.pad-sel').forEach(x => x.classList.remove('pad-sel'));
  el.classList.add('pad-sel');
  try { el.focus({ preventScroll: true, focusVisible: true }); } catch (e) { el.focus(); }
  el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
// la souris ou le clavier reprennent la main : on retire la surbrillance manette
for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => document.querySelectorAll('.pad-sel').forEach(x => x.classList.remove('pad-sel')), true);

// zone qui défile (fenêtre ou panneau) autour de l'élément sélectionné
function defilant(el, racine){
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    if (n !== el && /(auto|scroll)/.test(getComputedStyle(n).overflowY) && n.scrollHeight > n.clientHeight + 2) return n;
    if (n === racine) break;
  }
  return null;
}
// élément le plus proche dans la direction demandée (lignes de boutons, grilles, listes)
export function naviguer(racine, dir){
  const L = focusables(racine); if (!L.length) return;
  const cur = document.activeElement;
  if (!L.includes(cur)) { focaliser(L.find(x => !x.matches('[data-close], .x')) || L[0]); return; }
  const r0 = cur.getBoundingClientRect(), cx = r0.left + r0.width / 2, cy = r0.top + r0.height / 2;
  const vert = dir === 'haut' || dir === 'bas', sg = dir === 'bas' || dir === 'droite' ? 1 : -1;
  const cand = [];
  for (const el of L) {
    if (el === cur) continue;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const p = (vert ? y - cy : x - cx) * sg, s = Math.abs(vert ? x - cx : y - cy);
    if (p <= 6) continue;
    const meme = vert ? true : r.top < r0.bottom - 4 && r.bottom > r0.top + 4; // même ligne pour gauche / droite
    if (!meme) continue;
    cand.push({ el, p, s });
  }
  let cible = null;
  if (cand.length) {
    const pMin = Math.min(...cand.map(c => c.p));
    const rang = cand.filter(c => c.p <= pMin + 14); // la ligne la plus proche, puis le plus aligné
    rang.sort((a, b) => a.s - b.s || a.p - b.p);
    cible = rang[0];
  }
  if (vert) { // long texte sans bouton : on fait défiler la fenêtre par étapes au lieu de sauter
    const sc = defilant(cur, racine);
    if (sc) {
      const rs = sc.getBoundingClientRect(), pas = Math.max(80, sc.clientHeight * 0.6);
      const peut = sg > 0 ? sc.scrollTop + sc.clientHeight < sc.scrollHeight - 2 : sc.scrollTop > 2;
      const rc = cible && cible.el.getBoundingClientRect();
      const horsVue = rc && (sg > 0 ? rc.bottom > rs.bottom : rc.top < rs.top);
      if (peut && (!cible || (horsVue && cible.p > pas))) { sc.scrollBy({ top: sg * pas, behavior: 'smooth' }); return; }
    }
    if (!cible) { focaliser(sg > 0 ? L[0] : L[L.length - 1]); return; } // on boucle en haut / en bas
  }
  if (cible) focaliser(cible.el);
}

// ✕ : appuie sur l'élément sélectionné (ou sélectionne le premier)
export function activer(racine){
  const a = document.activeElement;
  if (a && racine.contains(a) && a.matches(FOCUS) && visible(a)) { a.click(); return; }
  focaliser(focusables(racine)[0]);
}

// déplace un curseur : k = fraction de la course (1 = toute la course en une seconde) ; prévient la page (événements input et change)
function glisser(el, k){
  const min = +(el.min || 0), max = +(el.max || 100), pas = +(el.step) || 1;
  el._acc = Math.max(min, Math.min(max, (el._acc ?? +el.value) + k * (max - min) * 0.9));
  const v = Math.round(el._acc / pas) * pas;
  if (v !== +el.value) { el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
}
// à appeler à chaque image quand une fenêtre est ouverte : { el, fermer, premier }
let dernier = null;
export function piloterMenu(m, menu, dt, modeManette){
  if (!menu) { dernier = null; return; }
  if (menu.el !== dernier) {
    dernier = menu.el; m.bloquer();
    const L = focusables(menu.el); // premier bouton utile (pas la croix de fermeture)
    if (modeManette && !L.includes(document.activeElement)) focaliser((menu.premier && menu.el.querySelector(menu.premier)) || L.find(x => !x.matches('[data-close], .x')) || L[0]);
  }
  const d = m.direction(dt);
  // curseur (barre à faire glisser, ex. « avant / après ») : gauche / droite (croix ou stick) le déplace,
  // en continu tant qu'on garde appuyé ; haut / bas passent à l'élément suivant
  const a = document.activeElement, curseur = a && a.matches && a.matches('input[type="range"]') && menu.el.contains(a) ? a : null;
  // curseur à crans (attribut data-crans, ex. l'autoradio) : un cran par appui, répété si l'on garde appuyé
  const crans = curseur && curseur.dataset.crans !== undefined;
  if (crans) {
    const sens = d === 'droite' || m.appui(BTN.R1) ? 1 : d === 'gauche' || m.appui(BTN.L1) ? -1 : 0;
    if (sens) { const min = +(curseur.min || 0), max = +(curseur.max || 100), pas = +(curseur.step) || 1, v = Math.max(min, Math.min(max, +curseur.value + sens * pas));
      if (v !== +curseur.value) { curseur.value = String(v); curseur.dispatchEvent(new Event('input', { bubbles: true })); curseur.dispatchEvent(new Event('change', { bubbles: true })); } }
    if (d === 'haut' || d === 'bas') naviguer(menu.el, d);
  } else if (curseur) {
    const v = (m.tenu(BTN.DROITE) ? 1 : 0) - (m.tenu(BTN.GAUCHE) ? 1 : 0) + m.axe(0) + (m.tenu(BTN.R1) ? 1 : 0) - (m.tenu(BTN.L1) ? 1 : 0);
    if (Math.abs(v) > 0.05) glisser(curseur, Math.max(-1, Math.min(1, v)) * dt);
    else curseur._acc = null;
    if (d === 'haut' || d === 'bas') naviguer(menu.el, d);
  } else if (d) naviguer(menu.el, d);
  if (m.appui(BTN.CROIX)) { if (crans) naviguer(menu.el, 'bas'); else if (curseur) glisser(curseur, (+curseur.value >= +(curseur.max || 100) ? -1 : 1) * 10); else activer(menu.el); }
  if (m.appui(BTN.ROND) && menu.fermer) menu.fermer();
}
