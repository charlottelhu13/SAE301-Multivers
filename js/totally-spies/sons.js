/* Multivers Escape · Totally Spies — sons synthétisés (Web Audio, aucun fichier audio, aucune musique de la série)
   Coups et impacts, combos, gadgets, tube d'aspiration, ascenseur, moteur et klaxon, vagues et mouettes,
   petites voix « blablabla » des personnages, alerte et petite fanfare de mission (mélodies inventées).
   Tout passe par la sortie commune (js/commun/sons.js) : le réglage « Sons coupés » s'applique ici aussi. */
import { Sons } from '../commun/sons.js';

export function creerSonsTS(){
  let ctx = null, bus = null, bruitBuf = null, moteur = null, vagues = null, musiqueT = null;
  const pret = () => { if (!ctx) { ctx = Sons.ensure(); if (!ctx) return false; bus = ctx.createGain(); bus.gain.value = 0.9; bus.connect(Sons.sortie()); } return ctx.state === 'running'; };
  const bruit = () => { if (bruitBuf) return bruitBuf; const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return (bruitBuf = b); };
  const env = (g, t, a, v, r) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + r); };
  function souffle(t, f0, f1, d, v, q = 1){ const s = ctx.createBufferSource(); s.buffer = bruit(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q; bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + d); const g = ctx.createGain(); env(g, t, d * 0.25, v, d * 0.75); s.connect(bp).connect(g).connect(bus); s.start(t, Math.random()); s.stop(t + d + 0.05); }
  function note(t, f, d, v, type = 'square', f1 = null){ const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + d); env(g, t, 0.008, v, d); o.connect(g).connect(bus); o.start(t); o.stop(t + d + 0.05); }
  const S = {
    coup(f = 1){ if (!pret()) return; souffle(ctx.currentTime, 1800 * f, 500, 0.16, 0.18, 0.8); },
    impact(f = 1){ if (!pret()) return; const t = ctx.currentTime; note(t, 160 * f, 0.14, 0.32, 'sine', 50); souffle(t, 2500, 900, 0.09, 0.22, 0.6); },
    combo(){ if (!pret()) return; const t = ctx.currentTime; [523, 659, 784, 1046].forEach((f, i) => note(t + i * 0.05, f, 0.12, 0.08, 'square')); },
    ko(){ if (!pret()) return; const t = ctx.currentTime; note(t, 520, 0.5, 0.12, 'triangle', 90); },
    bloque(){ if (!pret()) return; const t = ctx.currentTime; note(t, 1500, 0.12, 0.12, 'triangle', 1100); note(t, 2300, 0.08, 0.06, 'sine'); },
    alerte(){ if (!pret()) return; const t = ctx.currentTime; note(t, 880, 0.08, 0.07, 'square'); note(t + 0.1, 1175, 0.1, 0.07, 'square'); },
    touche(){ if (!pret()) return; const t = ctx.currentTime; note(t, 300, 0.25, 0.2, 'sawtooth', 120); souffle(t, 900, 300, 0.2, 0.15); },
    laser(){ if (!pret()) return; const t = ctx.currentTime; note(t, 2400, 0.25, 0.1, 'sawtooth', 300); },
    grappin(){ if (!pret()) return; const t = ctx.currentTime; souffle(t, 600, 4000, 0.45, 0.16, 3); note(t, 300, 0.4, 0.05, 'square', 1200); },
    jet(){ if (!pret()) return; souffle(ctx.currentTime, 400, 1800, 0.3, 0.2, 0.7); },
    parfum(){ if (!pret()) return; souffle(ctx.currentTime, 5000, 3000, 0.6, 0.2, 0.5); },
    lunettes(on){ if (!pret()) return; const t = ctx.currentTime; note(t, on ? 880 : 660, 0.08, 0.06, 'sine'); note(t + 0.08, on ? 1320 : 440, 0.1, 0.06, 'sine'); },
    tube(){ if (!pret()) return; const t = ctx.currentTime; souffle(t, 200, 3000, 1.2, 0.3, 1.5); note(t, 180, 1.2, 0.06, 'sine', 1400); },
    ascenseur(){ if (!pret()) return; const t = ctx.currentTime; note(t, 1046, 0.6, 0.12, 'sine'); note(t + 0.18, 784, 0.8, 0.1, 'sine'); },
    piece(){ if (!pret()) return; const t = ctx.currentTime; note(t, 988, 0.08, 0.1, 'square'); note(t + 0.08, 1319, 0.35, 0.1, 'square'); },
    gadget(){ if (!pret()) return; const t = ctx.currentTime; [784, 988, 1175, 1568].forEach((f, i) => note(t + i * 0.07, f, 0.14, 0.07, 'triangle')); },
    choc(f = 1){ if (!pret()) return; const t = ctx.currentTime; note(t, 90, 0.3, 0.35 * f, 'sine', 40); souffle(t, 1500, 300, 0.25, 0.25 * f, 0.5); },
    klaxon(){ if (!pret()) return; const t = ctx.currentTime; note(t, 392, 0.35, 0.09, 'square'); note(t, 494, 0.35, 0.07, 'square'); },
    clic(){ if (!pret()) return; note(ctx.currentTime, 1800, 0.03, 0.05, 'square'); },
    porte(){ if (!pret()) return; souffle(ctx.currentTime, 300, 120, 0.5, 0.12, 1); },
    // alerte de mission : sirène inventée
    mission(){ if (!pret()) return; const t = ctx.currentTime; for (let i = 0; i < 3; i++) { note(t + i * 0.36, 660, 0.17, 0.08, 'square'); note(t + i * 0.36 + 0.18, 880, 0.17, 0.08, 'square'); } },
    // petite fanfare de victoire (mélodie inventée)
    victoire(){ if (!pret()) return; const t = ctx.currentTime; [[523, 0], [659, 0.12], [784, 0.24], [1046, 0.4], [988, 0.62], [1046, 0.74]].forEach(([f, d]) => { note(t + d, f, 0.2, 0.09, 'square'); note(t + d, f / 2, 0.2, 0.05, 'triangle'); }); },
    // voix des personnages : syllabes « bla » à hauteur propre à chacun
    voix(h = 1, n = 6){ if (!pret()) return; const t = ctx.currentTime; for (let i = 0; i < n; i++) { const f = (220 + Math.random() * 120) * h; note(t + i * 0.085, f, 0.06, 0.05, 'triangle', f * (0.8 + Math.random() * 0.4)); } },
    // moteur continu de la décapotable : v de 0 à 1 (0 = coupé)
    moteur(v){ if (!pret()) return; if (!moteur) { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter(); o.type = 'sawtooth'; o2.type = 'square'; lp.type = 'lowpass'; lp.frequency.value = 700; g.gain.value = 0; o.connect(lp); o2.connect(lp); lp.connect(g).connect(bus); o.start(); o2.start(); moteur = { o, o2, g }; }
      const t = ctx.currentTime; moteur.g.gain.setTargetAtTime(v > 0 ? 0.05 + v * 0.05 : 0, t, 0.1); moteur.o.frequency.setTargetAtTime(48 + v * 120, t, 0.1); moteur.o2.frequency.setTargetAtTime(24 + v * 60, t, 0.1); },
    // vagues et mouettes : niveau 0 à 1 selon la distance à la plage
    vagues(v){ if (!pret()) return; if (!vagues) { const s = ctx.createBufferSource(); s.buffer = bruit(); s.loop = true; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600; const g = ctx.createGain(); g.gain.value = 0; const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.12; lg.gain.value = 0.02; lfo.connect(lg).connect(g.gain); s.connect(lp).connect(g).connect(bus); s.start(); lfo.start(); vagues = { g }; }
      vagues.g.gain.setTargetAtTime(0.04 * v, ctx.currentTime, 0.5); },
    mouette(){ if (!pret()) return; const t = ctx.currentTime; for (let i = 0; i < 3; i++) note(t + i * 0.16, 1800 + Math.random() * 300, 0.12, 0.03, 'sine', 1200); },
    plouf(){ if (!pret()) return; const t = ctx.currentTime; souffle(t, 1200, 200, 0.5, 0.22, 0.7); note(t, 400, 0.2, 0.06, 'sine', 150); },
    flash(){ if (!pret()) return; const t = ctx.currentTime; note(t, 2600, 0.05, 0.06, 'square'); souffle(t + 0.05, 4000, 1500, 0.3, 0.12, 1); },
    aboie(){ if (!pret()) return; const t = ctx.currentTime; for (let i = 0; i < 2; i++) { note(t + i * 0.18, 520, 0.09, 0.08, 'sawtooth', 300); souffle(t + i * 0.18, 900, 500, 0.08, 0.06, 2); } },
    // juke-box : boucle pop inventée (basse, accords, petite mélodie) ; renvoie vrai si la musique joue
    musique(){ if (!pret()) return false;
      if (musiqueT) { clearInterval(musiqueT); musiqueT = null; return false; }
      const accords = [[261.6, 329.6, 392], [220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7]], melo = [659, 784, 880, 784, 659, 587, 523, 587, 659, 659, 784, 988, 880, 784, 659, 784];
      let pas = 0; const tic = () => { const t = ctx.currentTime + 0.05, a = accords[Math.floor(pas / 8) % 4];
        note(t, a[0] / 2, 0.22, 0.07, 'triangle'); if (pas % 2 === 0) a.forEach(f => note(t, f, 0.16, 0.018, 'square'));
        if (pas % 2 === 1) note(t, melo[(pas >> 1) % 16], 0.2, 0.035, 'square'); if (pas % 4 === 0) souffle(t, 8000, 5000, 0.05, 0.05, 1); pas++; };
      tic(); musiqueT = setInterval(tic, 170); return true; }
  };
  return S;
}
