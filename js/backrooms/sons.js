/* Multivers Escape · Backrooms — sons synthétisés (Web Audio, aucun fichier audio)
   Pas de musique : seulement le bourdonnement des néons, le grésillement de celui qui clignote,
   le clic de l'interrupteur, le silence… puis des pas au loin quand tout est éteint.
   Tout passe par la sortie commune (js/commun/sons.js) : le réglage « Sons coupés » s'applique ici aussi. */
import { Sons } from '../commun/sons.js';

export function creerSonsBackrooms(){
  let ctx = null, sortie = null, bus = null, bourdon = null, bruitBuf = null;
  const pret = () => { if (!ctx) { ctx = Sons.ensure(); if (!ctx) return false; sortie = Sons.sortie(); bus = ctx.createGain(); bus.gain.value = 1; bus.connect(sortie); } return ctx.state !== 'closed'; };
  const bruit = () => { if (bruitBuf) return bruitBuf; const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return (bruitBuf = b); };

  /* bourdonnement continu : 120 Hz et ses harmoniques (ballast magnétique) + souffle aigu */
  function demarrerBourdon(){
    if (bourdon || !pret()) return;
    const g = ctx.createGain(); g.gain.value = 0; g.connect(bus);
    const osc = [];
    for (const [f, v, type] of [[120, 0.5, 'sine'], [240, 0.22, 'sine'], [360, 0.1, 'triangle'], [480, 0.05, 'sine'], [120, 0.035, 'square']]) {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = type; o.frequency.value = f + (Math.random() - 0.5) * 0.3; og.gain.value = v;
      if (type === 'square') { const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 0.8; o.connect(bp).connect(og); } else o.connect(og);
      og.connect(g); o.start(); osc.push(o);
    }
    // souffle très léger (le « hum-buzz »), modulé lentement
    const n = ctx.createBufferSource(); n.buffer = bruit(); n.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 4200; hp.Q.value = 1.2;
    const ng = ctx.createGain(); ng.gain.value = 0.012; n.connect(hp).connect(ng).connect(g); n.start();
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.13; lg.gain.value = 0.06; lfo.connect(lg).connect(g.gain); lfo.start();
    bourdon = { g, osc, n, lfo, niveau: 0 };
  }
  // niveau : 0 (silence) à 1 (sous une dalle) ; coupure : arrêt sec (interrupteur)
  function bourdonNiveau(v, sec = false){
    if (!bourdon) demarrerBourdon(); if (!bourdon) return;
    const t = ctx.currentTime, cible = 0.055 * v;
    if (Math.abs(cible - bourdon.niveau) < 0.0005 && !sec) return;
    bourdon.niveau = cible; bourdon.g.gain.cancelScheduledValues(t);
    if (sec) bourdon.g.gain.setValueAtTime(cible, t + 0.005); else bourdon.g.gain.setTargetAtTime(cible, t, 0.25);
  }

  /* grésillement du néon qui clignote : craquements brefs, panoramique selon sa position */
  function gresille(force = 1, pan = 0){
    if (!pret()) return;
    const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = bruit(); s.playbackRate.value = 0.7 + Math.random() * 0.6;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800 + Math.random() * 2500; bp.Q.value = 2;
    const g = ctx.createGain(), p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan));
    const d = 0.03 + Math.random() * 0.09; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.11 * force, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(bp).connect(g).connect(p).connect(bus); s.start(t, Math.random()); s.stop(t + d + 0.02);
    // petit « tink » du starter
    if (Math.random() < 0.35) { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = 3200 + Math.random() * 900; og.gain.setValueAtTime(0.02 * force, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.05); o.connect(og).connect(p); o.start(t); o.stop(t + 0.06); }
  }

  /* interrupteur : clic sec et relais qui claque */
  function clic(on){
    if (!pret()) return;
    const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = bruit();
    const bp = ctx.createBiquadFilter(); bp.type = 'highpass'; bp.frequency.value = 2500; const g = ctx.createGain();
    g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.025); s.connect(bp).connect(g).connect(bus); s.start(t); s.stop(t + 0.04);
    const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'square'; o.frequency.setValueAtTime(on ? 90 : 70, t + 0.02); o.frequency.exponentialRampToValueAtTime(35, t + 0.12);
    og.gain.setValueAtTime(0.0001, t + 0.02); og.gain.exponentialRampToValueAtTime(0.12, t + 0.03); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400; o.connect(lp).connect(og).connect(bus); o.start(t + 0.02); o.stop(t + 0.2);
  }
  /* rallumage : les tubes « toquent » avant de s'allumer */
  function rallumage(){ if (!pret()) return; for (let k = 0; k < 4; k++) setTimeout(() => gresille(0.7, (Math.random() - 0.5) * 1.4), 60 + k * (90 + Math.random() * 120)); }

  /* un pas sur la moquette : choc sourd + froissement ; distance (m) et angle (rad, 0 = devant) */
  function pas(distance = 20, angle = 0, force = 1){
    if (!pret()) return;
    const t = ctx.currentTime, att = Math.min(1, 6 / Math.max(1, distance)) * force, p = ctx.createStereoPanner(); p.pan.value = Math.max(-0.95, Math.min(0.95, Math.sin(angle)));
    const lp0 = ctx.createBiquadFilter(); lp0.type = 'lowpass'; lp0.frequency.value = Math.max(260, 2200 - distance * 70); lp0.connect(p); p.connect(bus);
    const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(95 + Math.random() * 20, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.11);
    og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.32 * att, t + 0.008); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.14); o.connect(og).connect(lp0); o.start(t); o.stop(t + 0.16);
    const s = ctx.createBufferSource(); s.buffer = bruit(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900 + Math.random() * 400; bp.Q.value = 0.9;
    const sg = ctx.createGain(); sg.gain.setValueAtTime(0.0001, t + 0.01); sg.gain.exponentialRampToValueAtTime(0.09 * att, t + 0.03); sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    s.connect(bp).connect(sg).connect(lp0); s.start(t + 0.01, Math.random()); s.stop(t + 0.14);
  }

  /* bourdonnement de démonstration pour l'anecdote (100 Hz ou 120 Hz, avec harmoniques pour les petits haut-parleurs) */
  let demo = null;
  function ton(hz, duree = 2.2){
    if (!pret()) return; arreterTon();
    const t = ctx.currentTime, g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.08); g.gain.setValueAtTime(0.16, t + duree - 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    g.connect(sortie);
    const osc = [[1, 0.55], [2, 0.3], [3, 0.16], [4, 0.08], [5, 0.04]].map(([k, v]) => { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = hz * k; og.gain.value = v; o.connect(og).connect(g); o.start(t); o.stop(t + duree + 0.05); return o; });
    demo = { osc, g };
  }
  function arreterTon(){ if (!demo) return; for (const o of demo.osc) try { o.stop(); } catch (e) {} demo = null; }

  return { demarrerBourdon, bourdonNiveau, gresille, clic, rallumage, pas, ton, arreterTon, pret };
}
