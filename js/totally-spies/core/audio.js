/* Bruitages synthétisés en direct (Web Audio). Aucun son n'est repris d'un jeu :
   ce sont des sons originaux (sinus, carrés, bruit) composés pour cette scène. */
import { prefs } from './store.js';

let ctx = null, master = null, voices = [];
function AC(){
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination); }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
export const audioCtx = () => AC();
export const audioOut = () => { AC(); return master; };
function tone(type, f0, f1, t, dur, vol, dest = master){
  const a = AC(), o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.02); voices.push(o); o.onended = () => { voices = voices.filter(v => v !== o); };
}
let noiseBuf = null;
function noise(t, dur, vol, freq = 1200){
  const a = AC();
  if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate * 0.6, a.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + dur + 0.02);
}

/** Bruitage court. kind : coin, bonk, break, jump, jump2, dash, pound, bounce, power, moon, glide, warp, step, stomp, hurt, flag, fanfare, firework… */
export function sfx(kind){
  if (!prefs.sound) return;
  const t = AC().currentTime + 0.01;
  switch (kind) {
    case 'coin': tone('sine', 880, 880, t, 0.09, 0.22); tone('sine', 1760, 1760, t + 0.07, 0.22, 0.18); break;
    case 'bonk': tone('triangle', 180, 90, t, 0.12, 0.35); break;
    case 'break': noise(t, 0.25, 0.5, 900); tone('square', 220, 70, t, 0.18, 0.12); break;
    case 'jump': tone('sine', 330, 620, t, 0.14, 0.14); break;
    case 'jump2': tone('sine', 440, 990, t, 0.16, 0.16); tone('sine', 660, 1320, t + 0.03, 0.12, 0.08); break;
    case 'dash': noise(t, 0.22, 0.35, 2400); tone('sawtooth', 300, 600, t, 0.12, 0.05); break;
    case 'pound': tone('sine', 520, 260, t, 0.18, 0.12); break;
    case 'impact': noise(t, 0.3, 0.6, 300); tone('sine', 110, 45, t, 0.3, 0.5); break;
    case 'bounce': tone('sine', 200, 700, t, 0.22, 0.3); tone('triangle', 400, 1100, t + 0.02, 0.18, 0.1); break;
    case 'glide': noise(t, 0.4, 0.12, 600); break;
    case 'step': noise(t, 0.05, 0.05, 1800); break;
    case 'power': [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone('triangle', f, f, t + i * 0.07, 0.25, 0.16)); break;
    case 'moon': [392, 523.25, 659.25, 783.99, 1046.5, 1567.98].forEach((f, i) => { tone('sine', f, f, t + i * 0.09, 0.5, 0.18); tone('triangle', f * 2, f * 2, t + i * 0.09, 0.3, 0.05); }); break;
    case 'appear': [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => tone('sine', f, f, t + i * 0.06, 0.3, 0.12)); break;
    case 'ripple': [523.25, 622.25, 739.99, 880].forEach((f, i) => tone('sine', f, f * 1.01, t + i * 0.05, 0.6, 0.08)); tone('triangle', 260, 520, t, 0.5, 0.06); break;
    case 'splash': noise(t, 0.35, 0.45, 1500); noise(t + 0.05, 0.25, 0.2, 3500); break;
    case 'swim': noise(t, 0.18, 0.18, 900); tone('sine', 300, 420, t, 0.12, 0.05); break;
    case 'geyser': noise(t, 0.6, 0.5, 2200); tone('sine', 180, 900, t, 0.5, 0.2); break;
    case 'stomp': tone('square', 300, 120, t, 0.12, 0.08); tone('sine', 520, 1040, t + 0.06, 0.14, 0.14); noise(t, 0.08, 0.15, 900); break;
    case 'hurt': tone('square', 420, 160, t, 0.22, 0.07); tone('sine', 260, 130, t, 0.25, 0.18); break;
    case 'flag': [392, 493.88, 587.33, 783.99].forEach((f, i) => tone('triangle', f, f, t + i * 0.08, 0.3, 0.16)); break;
    case 'fanfare': [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) => { tone('triangle', f, f, t + i * 0.13, i === 6 ? 0.9 : 0.25, 0.16); tone('sine', f / 2, f / 2, t + i * 0.13, 0.3, 0.1); }); break;
    case 'firework': noise(t, 0.5, 0.35, 700); tone('sine', 900, 300, t, 0.4, 0.05); break;
    case 'warp': tone('sine', 200, 1600, t, 1.1, 0.2); noise(t, 1.2, 0.15, 3000); break;
  }
}

/* ---------- anecdote sonore : les canaux d'une console de 1985 (formes d'onde reconstituées) ---------- */
function pulseWave(a, duty){ const N = 48, re = new Float32Array(N), im = new Float32Array(N); for (let n = 1; n < N; n++) im[n] = 2 / (n * Math.PI) * Math.sin(n * Math.PI * duty); return a.createPeriodicWave(re, im); }
function voice(ch, f, t, dur, vol){
  const a = AC();
  if (ch.type === 'noise') { noise(t, dur, vol * 3, 2500); return; }
  const o = a.createOscillator(), g = a.createGain();
  if (ch.type === 'pulse') o.setPeriodicWave(pulseWave(a, ch.duty)); else o.type = 'triangle';
  o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(vol, t + dur * 0.8); g.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.02); voices.push(o);
}
const ARP = [523.25, 659.25, 783.99, 1046.5];
/** joue un canal seul : petit arpège original */
export function playChannel(ch){
  const t = AC().currentTime + 0.03;
  ARP.forEach((f, i) => voice(ch, ch.type === 'triangle' ? f / 2 : f, t + i * 0.16, ch.type === 'noise' ? 0.07 : 0.15, ch.type === 'triangle' ? 0.3 : 0.08));
}
/** joue tous les canaux ensemble : petit motif original à quatre voix */
export function playAll(chs){
  const t = AC().currentTime + 0.03, mel = [659.25, 783.99, 880, 783.99, 659.25, 587.33, 523.25, 587.33], bass = [130.81, 130.81, 174.61, 174.61, 196, 196, 130.81, 130.81];
  const p1 = chs.find(c => c.type === 'pulse' && c.duty === 0.5) || chs[0], p2 = chs.find(c => c.type === 'pulse' && c.duty === 0.25) || p1;
  const tri = chs.find(c => c.type === 'triangle'), nz = chs.find(c => c.type === 'noise');
  mel.forEach((f, i) => { voice(p1, f, t + i * 0.2, 0.18, 0.07); voice(p2, f * 0.75, t + i * 0.2, 0.18, 0.04); if (tri) voice(tri, bass[i], t + i * 0.2, 0.2, 0.28); if (nz && i % 2) voice(nz, 0, t + i * 0.2, 0.05, 0.1); });
}
export function stopNotes(){ voices.forEach(o => { try { o.stop(); } catch (e) { /* déjà arrêté */ } }); voices = []; }
