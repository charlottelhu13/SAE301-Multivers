/* Multivers Escape · Stranger Things — bruitages synthétisés (Web Audio, aucun fichier)
   Tonnerre, grognement et sifflement des Rôdeurs, gaufre, frayeur, bascule entre les mondes, sonnette de vélo,
   nappe grave du Monde à l'envers et grillons du Hawkins normal. Passent par la sortie commune (bouton Sons des réglages). */
import { Sons } from '../commun/sons.js';

let nappe = null;
const bruitTampon = c => Sons.bruit || (Sons.ensure(), Sons.bruit);
function env(c, g, t0, a, d, v){ g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d); }
function panneur(c, pan){ const p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); if (p.pan) p.pan.value = Math.max(-1, Math.min(1, pan || 0)); p.connect(Sons.sortie()); return p; }

export const SonsST = {
  joue(nom, o = {}){
    if (!Sons.actif) return; const c = Sons.ensure(); if (!c || c.state !== 'running') return;
    const t0 = c.currentTime, vol = o.vol ?? 1, sortie = panneur(c, o.pan);
    const bruit = (dur, f, q, v, type = 'lowpass') => { const s = c.createBufferSource(); s.buffer = bruitTampon(c); const fi = c.createBiquadFilter(); fi.type = type; fi.frequency.value = f; fi.Q.value = q; const g = c.createGain(); env(c, g, t0, 0.02, dur, v * vol); s.connect(fi).connect(g).connect(sortie); s.start(t0, Math.random()); s.stop(t0 + dur + 0.1); return { s, fi, g }; };
    const osc = (type, f, dur, v, f2) => { const o2 = c.createOscillator(), g = c.createGain(); o2.type = type; o2.frequency.setValueAtTime(f, t0); if (f2) o2.frequency.exponentialRampToValueAtTime(f2, t0 + dur); env(c, g, t0, 0.01, dur, v * vol); o2.connect(g).connect(sortie); o2.start(t0); o2.stop(t0 + dur + 0.1); return o2; };
    switch (nom) {
      case 'tonnerre': { const b = bruit(3.2, 380, 0.6, 0.9); b.fi.frequency.exponentialRampToValueAtTime(70, t0 + 3); bruit(0.5, 1800, 0.4, 0.3); break; }
      case 'grognement': { const o2 = osc('sawtooth', 62, 1.4, 0.16, 44); const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 23; lg.gain.value = 14; lfo.connect(lg).connect(o2.frequency); lfo.start(t0); lfo.stop(t0 + 1.5); bruit(1.2, 500, 3, 0.18, 'bandpass'); break; }
      case 'sifflement': { const b = bruit(0.9, 3200, 1.5, 0.22, 'bandpass'); b.fi.frequency.exponentialRampToValueAtTime(900, t0 + 0.9); osc('square', 220, 0.5, 0.04, 90); break; }
      case 'gaufre': { [784, 988, 1175, 1568].forEach((f, i) => { const o2 = c.createOscillator(), g = c.createGain(); o2.type = 'triangle'; o2.frequency.value = f; env(c, g, t0 + i * 0.08, 0.01, 0.5, 0.18 * vol); o2.connect(g).connect(sortie); o2.start(t0 + i * 0.08); o2.stop(t0 + i * 0.08 + 0.6); }); break; }
      case 'frayeur': { [311, 330, 466].forEach(f => osc('sawtooth', f, 0.9, 0.07, f * 0.94)); bruit(0.6, 2400, 0.8, 0.25, 'highpass'); osc('sine', 55, 1.0, 0.3, 30); break; }
      case 'bascule': { const b = bruit(1.8, 200, 2, 0.35, 'bandpass'); b.fi.frequency.exponentialRampToValueAtTime(o.versEnvers ? 120 : 4000, t0 + 1.6); osc('sine', o.versEnvers ? 220 : 110, 1.6, 0.12, o.versEnvers ? 55 : 440); break; }
      case 'sonnette': { [2400, 2400].forEach((f, i) => { const o2 = c.createOscillator(), g = c.createGain(); o2.type = 'sine'; o2.frequency.value = f; env(c, g, t0 + i * 0.12, 0.005, 0.35, 0.12 * vol); o2.connect(g).connect(sortie); o2.start(t0 + i * 0.12); o2.stop(t0 + i * 0.12 + 0.4); }); break; }
      case 'lampe': osc('square', 1800, 0.03, 0.06); break;
      case 'note': { const f = o.f || 220, o2 = c.createOscillator(), fi = c.createBiquadFilter(), g = c.createGain(); o2.type = o.forme || 'sawtooth'; o2.frequency.value = f; fi.type = 'lowpass'; fi.frequency.setValueAtTime(o.filtre || 1200, t0); fi.frequency.exponentialRampToValueAtTime(Math.max(120, (o.filtre || 1200) * 0.4), t0 + 0.25); fi.Q.value = 6; env(c, g, t0, 0.008, 0.28, 0.16 * vol); o2.connect(fi).connect(g).connect(sortie); o2.start(t0); o2.stop(t0 + 0.35); break; }
    }
  },
  // nappe continue : grave et inquiétante dans le Monde à l'envers, grillons la nuit en Hawkins normal
  ambiance(envers, nuit){
    const c = Sons.ctx; if (!c || c.state !== 'running') return;
    if (!nappe) {
      const g = c.createGain(); g.gain.value = 0; g.connect(Sons.sortie());
      const fi = c.createBiquadFilter(); fi.type = 'lowpass'; fi.frequency.value = 260; fi.Q.value = 3; fi.connect(g);
      const os = [55, 55.7, 82.4].map(f => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(fi); o.start(); return o; });
      const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 0.08; lg.gain.value = 120; lfo.connect(lg).connect(fi.frequency); lfo.start();
      const gr = c.createGain(); gr.gain.value = 0; gr.connect(Sons.sortie());
      const s = c.createBufferSource(); s.buffer = Sons.bruit; s.loop = true; const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 4600; bp.Q.value = 18; const am = c.createGain(); am.gain.value = 0;
      const tr = c.createOscillator(); tr.frequency.value = 18; const trg = c.createGain(); trg.gain.value = 0.5; tr.connect(trg).connect(am.gain); tr.start();
      s.connect(bp).connect(am).connect(gr); s.start();
      nappe = { g, gr };
    }
    const t = c.currentTime;
    nappe.g.gain.setTargetAtTime(0.07 * envers, t, 0.6);
    nappe.gr.gain.setTargetAtTime(0.05 * (1 - envers) * nuit, t, 0.6);
  }
};
