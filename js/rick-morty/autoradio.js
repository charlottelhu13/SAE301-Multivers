/* Multivers Escape · Rick & Morty — l'autoradio du cockpit (mode « Beaucoup d'anecdotes »)
   Un curseur à 13 crans, de 104,8 à 106,0 MHz par pas de 0,1. Chaque cran a son pourcentage de statique.
   - Profil propre au parcours : la fréquence optimale tombe dans les crans centraux (105,2 à 105,6 MHz) et les
     pourcentages varient un peu autour d'elle. Il est tiré de l'identifiant du parcours et rangé dans parcours.rm.radio :
     il ne change ni à la fermeture du panneau, ni au rechargement. Il offre toujours un cran à 5 % ou moins.
   - Le bouton « Découvrir l'anecdote » n'apparaît que si la statique affichée est strictement sous 10 % ;
     à 10 %, il reste verrouillé ; si l'on quitte le bon cran avant d'ouvrir la fiche, il disparaît.
     Après la première lecture, la fiche reste consultable depuis l'autoradio.
   - Son : deux pistes indépendantes, la musique et une boucle de statique, chargées à la première ouverture
     (seulement si les sons sont activés), mélangées selon le pourcentage, avec de courts fondus, et arrêtées
     à la fermeture. Sans fichier ou sans son, l'affichage et le déblocage fonctionnent pareil. */

export const CRANS = 13, F0 = 104.8, SEUIL = 10;
export const frequence = i => (F0 + i * 0.1).toFixed(1).replace('.', ',');
export const lisible = p => p < SEUIL;                     // strictement sous 10 %
export const etatSignal = p => p < SEUIL ? 'Signal lisible' : p === SEUIL ? 'Seuil atteint : il faut passer sous 10 %' : 'Signal brouillé';

// profil d'un parcours (déterministe : même identifiant, même profil)
export function creerProfil(graine){
  let h = 2166136261; for (const c of String(graine)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  let a = h >>> 0; const r = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const opt = 4 + Math.floor(r() * 5);                    // crans 4 à 8 : 105,2 à 105,6 MHz
  const BASE = [3, 8, 13, 21, 31, 45, 61, 74, 84, 90, 94, 96, 97], JEU = [2, 2, 3, 4, 5, 6, 6, 5, 4, 3, 2, 1, 1];
  const p = [];
  for (let i = 0; i < CRANS; i++) { const d = Math.abs(i - opt); p.push(Math.max(1, Math.min(99, Math.round(BASE[d] + (r() * 2 - 1) * JEU[d])))); }
  p[opt] = Math.min(p[opt], 5);                            // au moins un cran nettement sous 10 %
  for (let i = 0; i < CRANS; i++) if (i !== opt) p[i] = Math.max(p[i], p[opt] + 2);   // l'optimum reste le meilleur
  const depart = opt <= 6 ? CRANS - 1 : 0;                 // on démarre à l'autre bout, très brouillé
  return { graine: String(graine), opt, p, depart };
}

export function creerAutoradio({ RM, sauver, sonActif, reduire, config, ouvrirFenetre, decouvrir, dejaLu, annoncer, ecran }){
  const $ = s => document.querySelector(s);
  if (!RM.radio || RM.radio.graine !== String(RM.parcours) || !Array.isArray(RM.radio.p) || RM.radio.p.length !== CRANS) { RM.radio = { ...creerProfil(RM.parcours), cran: null }; sauver(); }
  const R = RM.radio;
  const el = { cur: $('#raCurseur'), pct: $('#raPct'), etat: $('#raEtat'), mhz: $('#raMhz'), onde: $('#raOnde'), bas: $('#raBas'), go: $('#raGo'), relire: $('#raRelire'), crans: $('#raCrans'), vive: $('#raVive'), boite: $('#raBoite') };
  el.cur.min = '0'; el.cur.max = String(CRANS - 1); el.cur.step = '1'; el.cur.dataset.crans = '';
  el.crans.innerHTML = Array.from({ length: CRANS }, (_, i) => `<button type="button" tabindex="-1" aria-hidden="true" data-i="${i}" title="${frequence(i)} MHz"></button>`).join('');
  el.crans.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { regler(+b.dataset.i); el.cur.focus(); }));

  let ouvert = false, dernierLisible = null, animT = 0;
  function regler(i, silencieux){
    i = Math.max(0, Math.min(CRANS - 1, i | 0)); R.cran = i; el.cur.value = String(i); sauver();
    const p = R.p[i], ok = lisible(p);
    el.pct.textContent = p + ' %'; el.etat.textContent = etatSignal(p); el.mhz.textContent = frequence(i) + ' MHz';
    el.cur.setAttribute('aria-valuetext', `${frequence(i)} MHz, statique ${p} %, ${etatSignal(p).toLowerCase()}`);
    el.boite.classList.toggle('ok', ok); el.boite.classList.toggle('seuil', p === SEUIL);
    el.crans.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k <= i)); el.cur.style.setProperty('--pc', (i / (CRANS - 1) * 100) + '%');
    el.go.hidden = !ok; el.bas.hidden = ok;                // le bouton n'existe que sous 10 % ; à 10 %, verrouillé
    el.relire.hidden = !dejaLu();
    if (!silencieux && dernierLisible !== null && ok !== dernierLisible) el.vive.textContent = ok ? `Statique ${p} % : signal lisible, l’anecdote est débloquée.` : `Statique ${p} % : signal perdu, l’anecdote est de nouveau verrouillée.`;
    dernierLisible = ok;
    ecran(frequence(i), ok);
    mixer(p);
    dessinerOnde(true);
  }
  el.cur.addEventListener('input', () => regler(+el.cur.value));
  el.go.addEventListener('click', () => { if (!lisible(R.p[R.cran])) return; decouvrir(); });
  el.relire.addEventListener('click', () => decouvrir(true));

  /* ---------- onde : barres animées, irrégulières et ambrées quand c'est brouillé ---------- */
  function dessinerOnde(force){
    const cv = el.onde, x = cv.getContext('2d'), W = cv.width, H = cv.height, p = R.p[R.cran ?? R.depart] / 100, ok = p * 100 < SEUIL, t = reduire() ? 0 : performance.now() / 1000;
    if (!force && reduire()) return;
    x.clearRect(0, 0, W, H); x.strokeStyle = 'rgba(132,215,234,.35)'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, H / 2); x.lineTo(W, H / 2); x.stroke();
    const n = 36, pas = W / n;
    for (let k = 0; k < n; k++) {
      const reg = (Math.sin(k * 1.7 + t * 4) * 0.5 + 0.5) * 0.6 + (k % 4 === 0 ? 0.4 : 0.1), bruit = Math.abs(Math.sin(k * 12.9898 + Math.floor(t * 9) * 78.233) * 43758.5453 % 1);
      const hgt = Math.max(0.08, reg * (1 - p) + bruit * p) * (H * 0.42);
      x.fillStyle = ok ? '#84D7EA' : p * 100 === SEUIL ? '#e8c46a' : '#d9a55a'; const bx = k * pas + pas / 2 - 2;
      x.beginPath(); x.roundRect ? x.roundRect(bx, H / 2 - hgt, 4, hgt * 2, 2) : x.rect(bx, H / 2 - hgt, 4, hgt * 2); x.fill(); }
  }
  function tick(dt){ if (!ouvert) return; animT -= dt; if (animT > 0) return; animT = 1 / 12; dessinerOnde(); fondusElements(); }

  /* ---------- audio : deux pistes en boucle, chargées à la demande ---------- */
  let ctx = null, pistes = null, chargement = null, joue = false;
  const VOL = { musique: 0, statique: 0 };
  const mix = p => { const k = p / 100; return { musique: Math.pow(1 - k, 1.6) * 0.85, statique: 0.06 + Math.pow(k, 0.75) * 0.6 }; };
  async function piste(url){
    if (!url) return null;
    try {   // Web Audio (boucle sans couture) quand la page est servie en http(s)
      if (location.protocol === 'file:') throw new Error('file');
      const r = await fetch(url); if (!r.ok) throw new Error('absent');
      const buf = await ctx.decodeAudioData(await r.arrayBuffer());
      const g = ctx.createGain(); g.gain.value = 0; g.connect(ctx.destination);
      return { buf, g, src: null };
    } catch (e) {   // repli : élément <audio> (ouverture par double-clic), volume lissé à la main
      if (e && e.message === 'absent') return null;
      const a = new Audio(); a.src = url; a.loop = true; a.preload = 'auto'; a.volume = 0;
      const ok = await new Promise(res => { a.addEventListener('canplaythrough', () => res(true), { once: true }); a.addEventListener('error', () => res(false), { once: true }); setTimeout(() => res(a.readyState >= 2), 4000); });
      return ok ? { el: a, cible: 0 } : null;
    }
  }
  function charger(){
    if (!chargement) chargement = (async () => {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; }
      if (!ctx) return (pistes = {});
      const [m, s] = await Promise.all([piste(config.musique), piste(config.statique)]);
      return (pistes = { musique: m, statique: s });
    })();
    return chargement;
  }
  function demarrer(){
    if (!pistes || joue) return; joue = true; if (ctx.state === 'suspended') ctx.resume();
    for (const [nom, pi] of Object.entries(pistes)) { if (!pi) continue;
      if (pi.buf) { const s = ctx.createBufferSource(); s.buffer = pi.buf; s.loop = true; s.connect(pi.g); s.start(0, nom === 'musique' ? 0 : Math.random() * pi.buf.duration); pi.src = s; }
      else { pi.el.currentTime = nom === 'musique' ? 0 : Math.random() * (pi.el.duration || 1); pi.el.play().catch(() => {}); } }
    mixer(R.p[R.cran]);
  }
  function mixer(p){
    if (!pistes || !joue) return; const v = mix(p);
    for (const [nom, pi] of Object.entries(pistes)) { if (!pi) continue; VOL[nom] = v[nom];
      if (pi.g) pi.g.gain.setTargetAtTime(v[nom], ctx.currentTime, 0.06); else pi.cible = v[nom]; }
  }
  function fondusElements(){ if (!pistes) return; for (const pi of Object.values(pistes)) if (pi && pi.el) pi.el.volume = Math.max(0, Math.min(1, pi.el.volume + (pi.cible - pi.el.volume) * 0.35)); }
  let arretT = null;
  function arreter(){
    if (!pistes || !joue) return; joue = false;
    for (const pi of Object.values(pistes)) { if (!pi) continue; if (pi.g) pi.g.gain.setTargetAtTime(0, ctx.currentTime, 0.05); else pi.cible = 0; }
    clearTimeout(arretT);
    arretT = setTimeout(() => { if (joue) return; for (const pi of Object.values(pistes)) { if (!pi) continue; if (pi.src) { try { pi.src.stop(); } catch (e) {} pi.src.disconnect(); pi.src = null; } if (pi.el) { pi.el.pause(); pi.el.volume = 0; } }
      if (ctx && ctx.state === 'running') ctx.suspend(); }, 260);
    // fondu manuel des éléments <audio> pendant l'arrêt
    const t0 = performance.now(); const f = () => { fondusElements(); if (performance.now() - t0 < 250) requestAnimationFrame(f); }; f();
  }
  async function sons(){
    if (!ouvert) return;
    if (!sonActif()) { arreter(); return; }
    await charger(); if (ouvert && sonActif()) demarrer();
  }

  return {
    ouvrir(){
      ouvert = true; dernierLisible = null;
      regler(dejaLu() && R.cran !== null ? R.cran : R.depart, true);   // première écoute : un cran très brouillé
      ouvrirFenetre(); setTimeout(() => el.cur.focus(), 30);
      annoncer(`Autoradio. ${frequence(R.cran)} MHz, statique ${R.p[R.cran]} %. Règle la fréquence avec les flèches pour passer sous 10 %.`);
      sons();
    },
    fermer(){ ouvert = false; arreter(); },
    majSon(){ sons(); },
    tick,
    get ouvert(){ return ouvert; },
    // pour les tests : profil et réglage
    profil: () => ({ ...R, p: [...R.p] }), regler
  };
}
