/* Multivers Escape · Rick & Morty — sons synthétisés (Web Audio, aucun fichier audio, aucune musique de la série)
   Bourdonnement des néons, souffle du vide, réacteur de la soucoupe, décollage, portail vert, molettes,
   circuit rétabli, bottes magnétiques, petits miaulements des chats flottants, vent de 35-C.
   « Sons d'ambiance » (réglage à part) coupe seulement les boucles de fond ; « Sons coupés » coupe tout (sortie commune). */
import { Sons } from '../commun/sons.js';

export function creerSonsRM(){
  let ctx = null, bus = null, busAmb = null, bruitBuf = null, neon = null, vide = null, vent = null, moteur = null, ambOn = true;
  const pret = () => { if (!ctx) { ctx = Sons.ensure(); if (!ctx) return false; bus = ctx.createGain(); bus.gain.value = 0.9; bus.connect(Sons.sortie()); busAmb = ctx.createGain(); busAmb.gain.value = ambOn ? 1 : 0; busAmb.connect(bus); } return ctx.state === 'running'; };
  const bruit = () => { if (bruitBuf) return bruitBuf; const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return (bruitBuf = b); };
  const env = (g, t, a, v, r) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + r); };
  function souffle(t, f0, f1, d, v, q = 1, sortie = bus){ const s = ctx.createBufferSource(); s.buffer = bruit(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q; bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + d); const g = ctx.createGain(); env(g, t, 0.02, v, d); s.connect(bp).connect(g).connect(sortie); s.start(t); s.stop(t + d + 0.1); }
  function note(t, f, d, v, type = 'square', f1 = null){ const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + d); env(g, t, 0.008, v, d); o.connect(g).connect(bus); o.start(t); o.stop(t + d + 0.05); }
  // boucle continue : bruit filtré ou oscillateurs, volume réglable (setTargetAtTime)
  function boucleBruit(type, f, q){ const s = ctx.createBufferSource(); s.buffer = bruit(); s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = 0; s.connect(fl).connect(g).connect(busAmb); s.start(); return { g, fl }; }
  const S = {
    setAmbiance(on){ ambOn = on; if (busAmb) busAmb.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.1); },
    // fond du garage : néons qui grésillent (50 Hz) et souffle grave du vide ; v = 0..1
    garage(vNeon, vVide){ if (!pret()) return;
      if (!neon) { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), hp = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 100; o2.type = 'square'; o2.frequency.value = 50; hp.type = 'bandpass'; hp.frequency.value = 220; hp.Q.value = 2; g.gain.value = 0; o.connect(hp); o2.connect(hp); hp.connect(g).connect(busAmb); o.start(); o2.start(); neon = { g }; }
      if (!vide) vide = boucleBruit('lowpass', 160, 0.7);
      const t = ctx.currentTime; neon.g.gain.setTargetAtTime(0.012 * vNeon, t, 0.3); vide.g.gain.setTargetAtTime(0.05 * vVide, t, 0.6); },
    // vent chaud de 35-C
    vent(v){ if (!pret()) return; if (!vent) { vent = boucleBruit('bandpass', 500, 0.6); const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.13; lg.gain.value = 250; lfo.connect(lg).connect(vent.fl.frequency); lfo.start(); }
      vent.g.gain.setTargetAtTime(0.045 * v, ctx.currentTime, 0.6); },
    // réacteur de la soucoupe : v de 0 à 1 (0 = coupé)
    moteur(v){ if (!pret()) return; if (!moteur) { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter(); o.type = 'sawtooth'; o2.type = 'triangle'; lp.type = 'lowpass'; lp.frequency.value = 500; g.gain.value = 0; o.connect(lp); o2.connect(lp); lp.connect(g).connect(bus); o.start(); o2.start(); moteur = { o, o2, g, lp }; }
      const t = ctx.currentTime; moteur.g.gain.setTargetAtTime(v > 0 ? 0.03 + v * 0.05 : 0, t, 0.15); moteur.o.frequency.setTargetAtTime(55 + v * 90, t, 0.2); moteur.o2.frequency.setTargetAtTime(110 + v * 260, t, 0.2); moteur.lp.frequency.setTargetAtTime(400 + v * 1400, t, 0.2); },
    decollage(){ if (!pret()) return; const t = ctx.currentTime; souffle(t, 200, 2400, 1.4, 0.22, 0.8); note(t, 90, 1.2, 0.08, 'sawtooth', 320); },
    // portail vert : glissando qui tourbillonne
    portail(){ if (!pret()) return; const t = ctx.currentTime; for (let i = 0; i < 6; i++) note(t + i * 0.06, 300 + i * 120, 0.5, 0.035, 'sine', 1400 + i * 200); souffle(t, 3000, 400, 0.9, 0.18, 2); },
    atterrissage(){ if (!pret()) return; const t = ctx.currentTime; souffle(t, 1600, 200, 0.9, 0.18, 0.7); note(t + 0.7, 70, 0.25, 0.2, 'sine', 40); },
    porte(){ if (!pret()) return; const t = ctx.currentTime; note(t, 180, 0.12, 0.1, 'square', 120); souffle(t, 900, 300, 0.2, 0.1, 2); },
    clic(){ if (!pret()) return; const t = ctx.currentTime; note(t, 1900, 0.025, 0.06, 'square'); note(t + 0.04, 1400, 0.03, 0.05, 'square'); },
    molette(on){ if (!pret()) return; const t = ctx.currentTime; for (let i = 0; i < 3; i++) note(t + i * 0.035, 2200 - i * 200, 0.02, 0.05, 'square'); note(t + 0.12, on ? 880 : 330, 0.12, 0.06, 'triangle'); },
    circuit(){ if (!pret()) return; const t = ctx.currentTime; [523, 659, 784, 1046, 1318].forEach((f, i) => note(t + i * 0.08, f, 0.22, 0.06, 'triangle')); souffle(t + 0.4, 5000, 2000, 0.4, 0.06, 1); },
    voyants(){ if (!pret()) return; const t = ctx.currentTime; for (let i = 0; i < 5; i++) note(t + i * 0.1, 700 + i * 140, 0.06, 0.05, 'square'); },
    erreur(){ if (!pret()) return; const t = ctx.currentTime; note(t, 220, 0.18, 0.08, 'square'); note(t + 0.2, 180, 0.22, 0.08, 'square'); },
    bottes(){ if (!pret()) return; const t = ctx.currentTime; note(t, 120, 0.2, 0.2, 'sine', 60); note(t + 0.15, 600, 0.3, 0.05, 'sine', 1800); souffle(t + 0.15, 2000, 6000, 0.3, 0.06, 2); },
    // pas magnétiques sur la paroi
    pas(){ if (!pret()) return; const t = ctx.currentTime; note(t, 140, 0.06, 0.08, 'square', 90); note(t, 2400, 0.03, 0.02, 'sine'); },
    miaou(){ if (!pret()) return; const t = ctx.currentTime, h = 0.85 + Math.random() * 0.3, o = ctx.createOscillator(), g = ctx.createGain(), bp = ctx.createBiquadFilter(); o.type = 'sawtooth'; bp.type = 'bandpass'; bp.Q.value = 3;
      o.frequency.setValueAtTime(420 * h, t); o.frequency.linearRampToValueAtTime(760 * h, t + 0.18); o.frequency.linearRampToValueAtTime(380 * h, t + 0.55);
      bp.frequency.setValueAtTime(900, t); bp.frequency.linearRampToValueAtTime(1800, t + 0.2); bp.frequency.linearRampToValueAtTime(700, t + 0.55);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6); o.connect(bp).connect(g).connect(bus); o.start(t); o.stop(t + 0.65); },
    fruit(){ if (!pret()) return; const t = ctx.currentTime; note(t, 300, 0.2, 0.1, 'sine', 160); souffle(t, 800, 300, 0.25, 0.1, 1.5); },
    objet(){ if (!pret()) return; const t = ctx.currentTime; [659, 988, 1318].forEach((f, i) => note(t + i * 0.09, f, 0.2, 0.06, 'triangle')); }
  };
  return S;
}
