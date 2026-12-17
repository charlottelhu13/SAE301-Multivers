/* Multivers Escape · traduction de l'interface en anglais (réglage « Langue », commun à toutes les pages)
   Le site est écrit en français. En anglais, chaque texte affiché (texte, aria-label, title, placeholder…) est
   cherché dans le dictionnaire de langue-en.js : phrases exactes d'abord, puis motifs avec des parties variables
   (nombres, noms d'univers…). Les textes ajoutés ensuite par le jeu (messages, fenêtres) sont traduits à la volée.
   Retour au français : on remet les textes d'origine. L'attribut lang de la page suit la langue (lecteurs d'écran).
   Ce qui est dessiné dans la 3D (panneaux, écrans, étiquettes) et la carte PNG de fin restent en français. */
import { EN, MOTIFS } from './langue-en.js';

let langue = 'fr', obs = null;
const ATTRS = ['aria-label', 'title', 'placeholder', 'alt', 'aria-valuetext', 'data-bulle'];
const traduits = new Set();               // nœuds et éléments modifiés (pour revenir au français)
const origine = new WeakMap(), pose = new WeakMap();
const norm = s => s.replace(/\s+/g, ' ').trim();
const SAUTER = 'script,style,textarea,code,[translate="no"],.notranslate';
const FRANCAIS = /[àâçéèêîïôûùœ]|\b(le|la|les|des|du|une|et|pour|est|sur|dans|avec|au|aux|à|pas)\b/i;
const marques = new Set();                 // éléments laissés en français, marqués lang="fr"

// traduction d'une phrase (null si inconnue)
export function tr(fr){
  if (fr == null) return null;
  const n = norm(String(fr)); if (!n) return null;
  if (Object.prototype.hasOwnProperty.call(EN, n)) return EN[n];
  for (const [re, rep] of MOTIFS) {
    const m = n.match(re); if (!m) continue;
    return typeof rep === 'function' ? rep(m, tr) : rep.replace(/\$(\d)/g, (_, i) => { const g = m[+i] ?? ''; const t = tr(g); return t ?? g; });
  }
  return null;
}
export const t = fr => langue === 'en' ? (tr(fr) ?? fr) : fr;
export const langueActive = () => langue;

function texte(node){
  const cur = node.data;
  if (pose.get(node) === cur) return;
  const p = node.parentElement; if (!p || p.closest(SAUTER)) return;
  const n = norm(cur); if (!n || !/[A-Za-zÀ-ÿ]/.test(n)) return;
  const r = tr(n);
  if (r == null) { if (langue === 'en' && FRANCAIS.test(n) && !p.hasAttribute('lang')) { p.setAttribute('lang', 'fr'); marques.add(p); } return; }  // reste en français (titres de sources…) : lu en français par les lecteurs d'écran
  if (r === n) return;
  const lead = cur.match(/^\s*/)[0], trail = cur.match(/\s*$/)[0], nv = lead + r + trail;
  origine.set(node, cur); pose.set(node, nv); traduits.add(node); node.data = nv;
}
function attribut(el, a){
  const v = el.getAttribute(a); if (!v) return;
  const o = origine.get(el) || {};
  if (o['@' + a] === v) return;                      // déjà notre traduction
  const r = tr(v); if (r == null || r === v) return;
  o[a] = v; o['@' + a] = r; origine.set(el, o); traduits.add(el); el.setAttribute(a, r);
}
function parcourir(racine){
  if (racine.nodeType === 3) { texte(racine); return; }
  if (racine.nodeType !== 1 || racine.closest?.(SAUTER)) return;
  for (const a of ATTRS) if (racine.hasAttribute?.(a)) attribut(racine, a);
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.nodeType === 3) texte(n); else for (const a of ATTRS) if (n.hasAttribute(a)) attribut(n, a); }
}
function retablir(){
  for (const n of traduits) {
    if (n.nodeType === 3) { if (n.data === pose.get(n)) n.data = origine.get(n); pose.delete(n); }
    else { const o = origine.get(n) || {}; for (const a of ATTRS) if (o[a] != null && n.getAttribute(a) === o['@' + a]) n.setAttribute(a, o[a]); origine.delete(n); }
  }
  traduits.clear();
  for (const el of marques) el.removeAttribute('lang');
  marques.clear();
}
let titreFr = null;
export function choisirLangue(l){
  langue = l === 'en' ? 'en' : 'fr';
  document.documentElement.lang = langue;
  if (titreFr === null) titreFr = document.title;
  if (langue === 'en') {
    parcourir(document.body); document.title = tr(titreFr) ?? titreFr;
    if (!obs) obs = new MutationObserver(muts => { if (langue !== 'en') return; for (const m of muts) {
      if (m.type === 'characterData') texte(m.target);
      else if (m.type === 'attributes') attribut(m.target, m.attributeName);
      else for (const n of m.addedNodes) parcourir(n);
    } });
    obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  } else { if (obs) obs.disconnect(); retablir(); document.title = titreFr; }
  for (const b of document.querySelectorAll('[data-langue]')) b.setAttribute('aria-pressed', String(b.dataset.langue === langue));
}
