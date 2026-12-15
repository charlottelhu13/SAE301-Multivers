/* Multivers Escape · bruitages communs (Web Audio API, aucun fichier audio)
   - Minecraft : cris du mouton, de la vache et du cochon, bourdonnement du portail du Nether, grondement du Nether
   - Hall et toutes les scènes : pêche (lancer, plouf, touche, prise) et objet ramassé
   Pour utiliser vos propres enregistrements, renseignez CONFIG.sons dans le config.js de la page. */

const AC = window.AudioContext || window.webkitAudioContext;
const rnd = (a, b) => a + Math.random() * (b - a);

export const Sons = {
  actif: true,
  ctx: null,
  master: null,
  fichiers: {},
  tampons: {},
  bruit: null,
  amb: null,

  init(fichiers = {}, actif = true){
    this.fichiers = fichiers; this.actif = actif;
    // le navigateur n'autorise le son qu'après un geste : on (ré)active au premier clic ou à la première touche
    const deverrouiller = () => this.ensure();
    addEventListener('pointerdown', deverrouiller, { passive: true });
    addEventListener('keydown', deverrouiller);
  },

  ensure(){
    if (!AC) return null;
    if (!this.ctx) {
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = this.actif ? 0.9 : 0; this.master.connect(this.ctx.destination);
      const n = this.ctx.sampleRate * 2, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      this.bruit = b;
      this.chargerFichiers();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },

  pret(){ return !!(this.ctx && this.ctx.state === 'running'); },
  sortie(){ this.ensure(); return this.master; },

  setActif(v){
    this.actif = v;
    if (this.master) this.master.gain.setTargetAtTime(v ? 0.9 : 0, this.ctx.currentTime, 0.05);
  },

  async chargerFichiers(){
    for (const [nom, src] of Object.entries(this.fichiers || {})) {
      const liste = (Array.isArray(src) ? src : [src]).filter(Boolean);
      if (!liste.length) continue;
      try {
        this.tampons[nom] = await Promise.all(liste.map(async u => this.ctx.decodeAudioData(await (await fetch(u)).arrayBuffer())));
      } catch (e) { console.warn('Son introuvable pour', nom, e); }
    }
  },

  // joue un cri : vol 0..1 (selon la distance), pan -1 (gauche) .. 1 (droite)
  joue(nom, { vol = 1, pan = 0 } = {}){
    if (!this.actif || !this.pret() || vol <= 0.01) return;
    const c = this.ctx, g = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : null;
    g.gain.value = vol;
    if (p) { p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p).connect(this.master); } else g.connect(this.master);
    const t = this.tampons[nom];
    if (t && t.length) { const s = c.createBufferSource(); s.buffer = t[Math.floor(Math.random() * t.length)]; s.playbackRate.value = rnd(0.92, 1.08); s.connect(g); s.start(); return; }
    (SYNTH[nom] || (() => {}))(c, g, this.bruit);
    setTimeout(() => { try { g.disconnect(); p && p.disconnect(); } catch (e) {} }, 4000);
  },

  // bourdonnement continu du portail : niveau 0..1 recalculé à chaque image
  portail(niveau, pan = 0){
    if (!this.pret()) return;
    if (!this.amb) this.amb = ambiancePortail(this.ctx, this.master, this.bruit);
    const t = this.ctx.currentTime;
    this.amb.gain.gain.setTargetAtTime(this.actif ? niveau : 0, t, 0.15);
    if (this.amb.pan) this.amb.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, pan)), t, 0.1);
  },

  // grondement sourd du Nether (Minecraft) : niveau 0..1, coupé hors du Nether
  nether(niveau){
    if (!this.pret()) return;
    if (!this.ambN) { if (niveau <= 0) return; this.ambN = ambianceNether(this.ctx, this.master, this.bruit); }
    this.ambN.gain.gain.setTargetAtTime(this.actif ? niveau : 0, this.ctx.currentTime, 0.6);
  },
};

/* ---------- briques ---------- */
function osc(c, type, f){ const o = c.createOscillator(); o.type = type; o.frequency.value = f; return o; }
function filt(c, type, f, q = 1, gain){ const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; if (gain !== undefined) b.gain.value = gain; return b; }
function gain(c, v){ const g = c.createGain(); g.gain.value = v; return g; }
function lfo(c, f, depth, target){ const o = osc(c, 'sine', f), g = gain(c, depth); o.connect(g).connect(target); return o; }
function env(g, t, a, hold, r, peak = 1){
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + r);
}
function noiseSrc(c, buf){ const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.loopStart = Math.random(); return s; }

/* ---------- recettes ---------- */
const SYNTH = {
  // « bêêê » : voix nasale, chevrotement rapide (trémolo ~28 Hz) et deux formants
  mouton(c, out, buf){
    const t = c.currentTime + 0.01, d = rnd(0.62, 0.85), f0 = 310 * rnd(0.88, 1.15);
    const o = osc(c, 'sawtooth', f0), o2 = osc(c, 'square', f0 * 1.003);
    o.frequency.setValueAtTime(f0 * 0.88, t); o.frequency.linearRampToValueAtTime(f0 * 1.06, t + 0.08); o.frequency.linearRampToValueAtTime(f0 * 0.98, t + d * 0.55); o.frequency.linearRampToValueAtTime(f0 * 0.84, t + d);
    o2.frequency.setValueAtTime(f0 * 0.88, t); o2.frequency.linearRampToValueAtTime(f0 * 1.06, t + 0.08); o2.frequency.linearRampToValueAtTime(f0 * 0.98, t + d * 0.55); o2.frequency.linearRampToValueAtTime(f0 * 0.84, t + d);
    const vib = [lfo(c, 6, f0 * 0.018, o.frequency), lfo(c, 6, f0 * 0.018, o2.frequency)];
    const src = gain(c, 0.6), s2 = gain(c, 0.25); o.connect(src); o2.connect(s2).connect(src);
    const trem = gain(c, 0.55), tl = lfo(c, rnd(25, 31), 0.45, trem.gain); src.connect(trem);
    const onset = filt(c, 'lowpass', 500, 0.7); onset.frequency.setValueAtTime(450, t); onset.frequency.exponentialRampToValueAtTime(4200, t + 0.09);
    const f1 = filt(c, 'bandpass', 820, 4), f2 = filt(c, 'bandpass', 2350, 7), f3 = filt(c, 'peaking', 1350, 2, 6), mix = gain(c, 1);
    trem.connect(onset); onset.connect(f1).connect(gain(c, 3.2)).connect(mix); onset.connect(f2).connect(gain(c, 2.0)).connect(mix); onset.connect(f3).connect(gain(c, 0.1)).connect(mix);
    const e = gain(c, 0); env(e, t, 0.05, d - 0.3, 0.25, 0.6); mix.connect(filt(c, 'lowpass', 3400, 0.7)).connect(e).connect(out);
    const n = noiseSrc(c, buf), nb = filt(c, 'bandpass', 3000, 1.2), ne = gain(c, 0); env(ne, t, 0.04, d - 0.3, 0.2, 0.05); n.connect(nb).connect(ne).connect(out);
    for (const s of [o, o2, n, tl, ...vib]) { s.start(t); s.stop(t + d + 0.1); }
  },

  // « meuh » grave : bouche fermée puis ouverte (filtre qui s'ouvre), hauteur qui monte puis retombe
  vache(c, out){
    const t = c.currentTime + 0.01, d = rnd(1.15, 1.5), f0 = 104 * rnd(0.9, 1.12);
    const o = osc(c, 'sawtooth', f0), o2 = osc(c, 'sawtooth', f0); o2.detune.value = 9;
    for (const x of [o, o2]) { x.frequency.setValueAtTime(f0 * 0.82, t); x.frequency.linearRampToValueAtTime(f0 * 1.12, t + d * 0.35); x.frequency.linearRampToValueAtTime(f0 * 1.0, t + d * 0.75); x.frequency.linearRampToValueAtTime(f0 * 0.8, t + d); }
    const vib = [lfo(c, 4.6, f0 * 0.014, o.frequency), lfo(c, 4.6, f0 * 0.014, o2.frequency)];
    const src = gain(c, 0.5); o.connect(src); o2.connect(src);
    const lp = filt(c, 'lowpass', 260, 7); lp.frequency.setValueAtTime(240, t); lp.frequency.exponentialRampToValueAtTime(950, t + d * 0.32); lp.frequency.exponentialRampToValueAtTime(720, t + d * 0.8); lp.frequency.exponentialRampToValueAtTime(280, t + d);
    const fm = filt(c, 'bandpass', 640, 3), mix = gain(c, 1);
    src.connect(lp).connect(mix); src.connect(fm).connect(gain(c, 0.9)).connect(mix);
    const e = gain(c, 0); env(e, t, 0.16, d - 0.5, 0.34, 0.85); mix.connect(e).connect(out);
    for (const s of [o, o2, ...vib]) { s.start(t); s.stop(t + d + 0.1); }
  },

  // « groin groin » : une ou deux notes courtes et rauques (modulation ~70 Hz) avec un souffle nasal
  cochon(c, out, buf){
    const t = c.currentTime + 0.01, n = Math.random() < 0.6 ? 2 : 1;
    const grogne = (t0, f0, d) => {
      const o = osc(c, 'sawtooth', f0); o.frequency.setValueAtTime(f0 * 1.15, t0); o.frequency.exponentialRampToValueAtTime(f0 * 0.68, t0 + d);
      const am = gain(c, 0.5), l = lfo(c, rnd(62, 78), 0.5, am.gain); o.connect(am);
      const f1 = filt(c, 'bandpass', 950, 3), f2 = filt(c, 'bandpass', 2500, 5), mix = gain(c, 1);
      am.connect(f1).connect(gain(c, 2.6)).connect(mix); am.connect(f2).connect(gain(c, 1.2)).connect(mix);
      const ns = noiseSrc(c, buf), nb = filt(c, 'bandpass', 1200, 2), ng = gain(c, 0.35); ns.connect(nb).connect(ng).connect(mix);
      const e = gain(c, 0); e.gain.setValueAtTime(0.0001, t0); e.gain.linearRampToValueAtTime(0.75, t0 + 0.014); e.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      mix.connect(filt(c, 'lowpass', 3800, 0.7)).connect(e).connect(out);
      for (const s of [o, l, ns]) { s.start(t0); s.stop(t0 + d + 0.05); }
    };
    const f0 = 200 * rnd(0.9, 1.12);
    grogne(t, f0, rnd(0.14, 0.19));
    if (n === 2) grogne(t + rnd(0.19, 0.25), f0 * 0.9, rnd(0.17, 0.23));
  },

  // pêche : la ligne siffle en partant
  lancer(c, out, buf){
    const t = c.currentTime + 0.01, ns = noiseSrc(c, buf), bp = filt(c, 'bandpass', 900, 3);
    bp.frequency.setValueAtTime(2400, t); bp.frequency.exponentialRampToValueAtTime(500, t + 0.45);
    const e = gain(c, 0); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(0.35, t + 0.05); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    ns.connect(bp).connect(e).connect(out); ns.start(t); ns.stop(t + 0.55);
  },
  // le bouchon tombe dans l'eau
  plouf(c, out, buf){
    const t = c.currentTime + 0.01, ns = noiseSrc(c, buf), lp = filt(c, 'lowpass', 1800, 0.8);
    lp.frequency.setValueAtTime(2600, t); lp.frequency.exponentialRampToValueAtTime(300, t + 0.35);
    const e = gain(c, 0); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(0.6, t + 0.012); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    ns.connect(lp).connect(e).connect(out);
    const o = osc(c, 'sine', 420); o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(180, t + 0.12);
    const oe = gain(c, 0); oe.gain.setValueAtTime(0.0001, t); oe.gain.linearRampToValueAtTime(0.25, t + 0.01); oe.gain.exponentialRampToValueAtTime(0.0001, t + 0.15); o.connect(oe).connect(out);
    for (const s of [ns, o]) { s.start(t); s.stop(t + 0.45); }
  },
  // ça mord : deux petits « bloup » rapides
  touche(c, out){
    const t = c.currentTime + 0.01;
    for (const [d, f] of [[0, 300], [0.11, 360]]) { const o = osc(c, 'sine', f), e = gain(c, 0); o.frequency.setValueAtTime(f * 1.6, t + d); o.frequency.exponentialRampToValueAtTime(f, t + d + 0.08);
      e.gain.setValueAtTime(0.0001, t + d); e.gain.linearRampToValueAtTime(0.4, t + d + 0.01); e.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.12); o.connect(e).connect(out); o.start(t + d); o.stop(t + d + 0.15); }
  },
  // prise ou objet ramassé : petit arpège joyeux
  prise(c, out){
    const t = c.currentTime + 0.01;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => { const o = osc(c, 'triangle', f), o2 = osc(c, 'sine', f * 2), e = gain(c, 0), d = i * 0.085;
      e.gain.setValueAtTime(0.0001, t + d); e.gain.linearRampToValueAtTime(0.22, t + d + 0.012); e.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.35);
      o.connect(e); o2.connect(gain(c, 0.25)).connect(e); e.connect(out); for (const s of [o, o2]) { s.start(t + d); s.stop(t + d + 0.4); } });
  },
  // passage dans le portail : souffle qui monte pendant 3 s
  portail_entree(c, out, buf){
    const t = c.currentTime + 0.01, d = 3.2;
    const ns = noiseSrc(c, buf), bp = filt(c, 'bandpass', 200, 4); bp.frequency.setValueAtTime(180, t); bp.frequency.exponentialRampToValueAtTime(2800, t + d);
    const o = osc(c, 'sine', 110); o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(420, t + d);
    const e = gain(c, 0); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(0.5, t + d * 0.8); e.gain.exponentialRampToValueAtTime(0.0001, t + d);
    ns.connect(bp).connect(gain(c, 2.2)).connect(e); o.connect(gain(c, 0.25)).connect(e); e.connect(out);
    for (const s of [ns, o]) { s.start(t); s.stop(t + d + 0.1); }
  },
};

function ambianceNether(c, master, buf){
  const g = gain(c, 0); g.connect(master);
  const ns = noiseSrc(c, buf), lp = filt(c, 'lowpass', 140, 0.8), ng = gain(c, 1.6); ns.connect(lp).connect(ng).connect(g);
  const souffle = gain(c, 0.6), ls = lfo(c, 0.07, 0.4, souffle.gain); ng.disconnect(); ng.connect(souffle).connect(g);
  const l1 = lfo(c, 0.05, 50, lp.frequency);
  const h1 = osc(c, 'sine', 41), h2 = osc(c, 'sine', 43.3), h3 = osc(c, 'triangle', 82.5);
  h1.connect(gain(c, 0.16)).connect(g); h2.connect(gain(c, 0.14)).connect(g); h3.connect(gain(c, 0.025)).connect(g);
  for (const s of [ns, ls, l1, h1, h2, h3]) s.start();
  return { gain: g };
}

function ambiancePortail(c, master, buf){
  const g = gain(c, 0), p = c.createStereoPanner ? c.createStereoPanner() : null;
  if (p) g.connect(p).connect(master); else g.connect(master);
  const ns = noiseSrc(c, buf), bp = filt(c, 'bandpass', 620, 2.6);
  const l1 = lfo(c, 0.19, 360, bp.frequency), l2 = lfo(c, 0.43, 140, bp.frequency);
  const ng = gain(c, 0.9); ns.connect(bp).connect(ng).connect(g);
  const wob = gain(c, 0.7), lw = lfo(c, 0.8, 0.3, wob.gain); ng.disconnect(); ng.connect(wob).connect(g);
  const h1 = osc(c, 'sine', 58), h2 = osc(c, 'sine', 61.5), h3 = osc(c, 'triangle', 116);
  h1.connect(gain(c, 0.22)).connect(g); h2.connect(gain(c, 0.2)).connect(g); h3.connect(gain(c, 0.05)).connect(g);
  for (const s of [ns, l1, l2, lw, h1, h2, h3]) s.start();
  return { gain: g, pan: p };
}
