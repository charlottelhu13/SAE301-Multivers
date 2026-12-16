/* Musique de fond originale, jouée en direct (Web Audio) : aucun air n'est repris d'un jeu.
   La mélodie est composée par l'équipe à partir d'une grille simple (La mineur, 124 BPM, ambiance espionnage),
   jouée par trois « canaux » façon console 8 bits : deux voix carrées et une basse triangle.
   Sous l'eau, le son est étouffé. */
import { prefs } from './store.js';
import { audioCtx, audioOut } from './audio.js';

const BPM = 124, E8 = 60 / BPM / 2;                 // durée d'une croche
const N = n => 440 * Math.pow(2, (n - 69) / 12);     // numéro MIDI → fréquence
// accords (fondamentale MIDI, tierce, quinte) : Lam, Fa, Do, Sol, Rém, Mi
const CH = { Am: [45, 48, 52], F: [41, 45, 48], C: [48, 52, 55], G: [43, 47, 50], Dm: [50, 53, 57], E: [40, 44, 47] };
const GRID_A = ['Am', 'Am', 'F', 'G', 'Am', 'Am', 'Dm', 'E'];
const GRID_B = ['F', 'G', 'C', 'Am', 'Dm', 'F', 'E', 'E'];
// mélodie (MIDI, 0 = silence, valeurs en croches : [note, durée]) — thème original d'espionnage, en mineur et syncopé
const MEL_A = [
  [[69, 1], [0, 1], [69, 1], [72, 1], [0, 1], [71, 1], [69, 2]],
  [[64, 1], [67, 1], [69, 2], [0, 2], [76, 2]],
  [[77, 1], [76, 1], [74, 1], [72, 1], [0, 1], [74, 1], [72, 2]],
  [[71, 2], [67, 1], [71, 1], [74, 4]],
  [[69, 1], [0, 1], [69, 1], [72, 1], [0, 1], [76, 1], [75, 1], [76, 1]],
  [[81, 3], [79, 1], [76, 4]],
  [[77, 1], [77, 1], [76, 1], [74, 1], [72, 2], [74, 2]],
  [[71, 2], [68, 2], [64, 4]]
];
const MEL_B = [
  [[72, 2], [72, 1], [74, 1], [76, 2], [77, 2]],
  [[79, 3], [77, 1], [74, 4]],
  [[76, 1], [79, 1], [84, 2], [83, 1], [79, 1], [76, 2]],
  [[81, 2], [76, 2], [72, 4]],
  [[74, 1], [77, 1], [81, 2], [79, 1], [77, 1], [74, 2]],
  [[72, 2], [77, 2], [81, 4]],
  [[80, 1], [0, 1], [80, 1], [83, 1], [0, 1], [80, 1], [76, 2]],
  [[71, 2], [74, 2], [76, 4]]
];
// forme A A B A (32 mesures, environ 74 s avant de boucler)
const FORM = [['A', 0], ['A', 1], ['B', 0], ['A', 0]];

let bus = null, lp = null, wet = null, playing = false, timer = 0, nextT = 0, step = 0, started = false;
const pulse = {};

function graph(){
  const a = audioCtx();
  if (bus) return a;
  bus = a.createGain(); bus.gain.value = 0;
  lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 16000; lp.Q.value = 0.7;
  // petite réverbération de salle (échos courts) pour les intérieurs
  const d1 = a.createDelay(1), d2 = a.createDelay(1), fb = a.createGain(), tone = a.createBiquadFilter();
  d1.delayTime.value = 0.13; d2.delayTime.value = 0.21; fb.gain.value = 0.38; tone.type = 'lowpass'; tone.frequency.value = 2600;
  wet = a.createGain(); wet.gain.value = 0;
  bus.connect(lp); lp.connect(audioOut());
  lp.connect(d1); d1.connect(tone); tone.connect(d2); d2.connect(fb); fb.connect(d1); tone.connect(wet); d2.connect(wet); wet.connect(audioOut());
  for (const duty of [0.5, 0.25]) {
    const n = 32, re = new Float32Array(n), im = new Float32Array(n);
    for (let k = 1; k < n; k++) im[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * duty);
    pulse[duty] = a.createPeriodicWave(re, im);
  }
  return a;
}

function note(kind, midi, t, dur, vol){
  if (!midi) return;
  const a = audioCtx(), o = a.createOscillator(), g = a.createGain();
  if (kind === 'tri') o.type = 'triangle'; else o.setPeriodicWave(pulse[kind]);
  o.frequency.value = N(midi);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01);
  g.gain.setValueAtTime(vol, t + dur * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + dur * 0.97);
  o.connect(g).connect(bus); o.start(t); o.stop(t + dur);
}
function hat(t, vol){
  const a = audioCtx(), len = Math.floor(a.sampleRate * 0.04), b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = b; f.type = 'highpass'; f.frequency.value = 6000; g.gain.value = vol;
  s.connect(f).connect(g).connect(bus); s.start(t);
}

/** programme une mesure entière (8 croches) */
function bar(i, t){
  const sec = FORM[Math.floor(i / 8) % FORM.length], m = i % 8, A = sec[0] === 'A';
  const chord = CH[(A ? GRID_A : GRID_B)[m]], mel = (A ? MEL_A : MEL_B)[m];
  // basse : fondamentale, quinte, octave
  [[chord[0] - 12, 0, 2], [chord[2] - 12, 2, 1], [chord[0], 3, 1], [chord[0] - 12, 4, 2], [chord[2] - 12, 6, 1], [chord[1] - 12, 7, 1]]
    .forEach(([n, at, len]) => note('tri', n, t + at * E8, len * E8, 0.2));
  // arpège discret en croches
  for (let k = 0; k < 8; k++) note(0.25, chord[[0, 1, 2, 1][k % 4]] + 12, t + k * E8, E8 * 0.9, 0.025);
  // mélodie (variante : la deuxième fois, la fin de phrase monte d'une octave)
  let at = 0;
  for (const [n, len] of mel) { note(0.5, n && sec[1] === 1 && m === 7 ? n + 12 : n, t + at * E8, len * E8, 0.045); at += len; }
  for (let k = 1; k < 8; k += 2) hat(t + k * E8, 0.03);
}

function tick(){
  const a = audioCtx();
  while (nextT < a.currentTime + 0.35) { bar(step++, nextT); nextT += 8 * E8; }
}

function startPlayback(){
  if (playing) return;
  const a = graph(); playing = true;
  nextT = a.currentTime + 0.1; step = 0;
  bus.gain.cancelScheduledValues(a.currentTime); bus.gain.setValueAtTime(bus.gain.value, a.currentTime); bus.gain.linearRampToValueAtTime(0.9, a.currentTime + 1.5);
  tick(); timer = setInterval(tick, 120);
}
function stopPlayback(){
  if (!playing) return;
  const a = audioCtx(); playing = false; clearInterval(timer);
  bus.gain.cancelScheduledValues(a.currentTime); bus.gain.setValueAtTime(bus.gain.value, a.currentTime); bus.gain.linearRampToValueAtTime(0, a.currentTime + 0.4);
}

export const musicOn = () => prefs.sound !== false && prefs.music !== false;
/** à appeler après un changement de réglage */
export function syncMusic(){ if (!started) return; musicOn() ? startPlayback() : stopPlayback(); }

/** le navigateur n'autorise le son qu'après un premier geste : on attend une touche ou un clic */
export function initMusic(){
  const go = () => { started = true; removeEventListener('keydown', go); removeEventListener('pointerdown', go); syncMusic(); };
  addEventListener('keydown', go); addEventListener('pointerdown', go);
}

/** baisse la musique un moment (fanfare, concert) */
export function duck(sec = 2.5){
  if (!playing) return;
  const a = audioCtx(), t = a.currentTime;
  bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value, t); bus.gain.linearRampToValueAtTime(0.15, t + 0.15);
  bus.gain.setValueAtTime(0.15, t + sec); bus.gain.linearRampToValueAtTime(0.9, t + sec + 1.2);
}

/** étouffée sous l'eau, réverbérée en intérieur (pas d'intérieur sur cette île) */
let under = -1, indoor = -1;
export function updateMusic(isUnder, isIndoor){
  if (!playing) return;
  const t = audioCtx().currentTime;
  if (isUnder !== under) { under = isUnder; lp.frequency.setTargetAtTime(isUnder ? 650 : 16000, t, 0.12); }
  if (isIndoor !== indoor) { indoor = isIndoor; wet.gain.setTargetAtTime(isIndoor ? 0.55 : 0, t, 0.3); }
}
