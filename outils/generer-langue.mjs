// Multivers Escape · génère js/commun/langue-en.js (dictionnaire français → anglais)
// Sources : data/en/interface.json (textes de l'interface, { "phrase FR": "phrase EN" }, {0} {1}… = parties variables),
//           data/en/anecdotes-*.json, data/en/lunes.json, data/en/pouvoirs.json (traductions rangées par identifiant),
//           data/<univers>.json (textes français d'origine).
// Usage : npm run langue   (ou node outils/generer-langue.mjs), à relancer après chaque modification d'un texte ou d'un fichier data/
import fs from 'fs';
import { fileURLToPath } from 'node:url';

// Toujours depuis la racine du projet, d'où que la commande soit lancée (npm run …, node outils/…).
process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const lire = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const norm = s => String(s).replace(/\s+/g, ' ').trim();
const EN = {};
const ajouter = (fr, en) => { if (typeof fr !== 'string' || typeof en !== 'string') return; fr = norm(fr); en = norm(en); if (fr && en && fr !== en) EN[fr] = en; };

// 1. textes de l'interface (+ parties variables {n} → motifs)
const motifs = [];
for (const [fr, en] of Object.entries(lire('data/en/interface.json'))) {
  if (!/\{\d\}/.test(fr)) { ajouter(fr, en); continue; }
  const fixe = fr.replace(/\{\d\}/g, '');
  if ((fixe.match(/[A-Za-zÀ-ÿ]/g) || []).length < 3) continue;           // trop peu de texte fixe
  const re = '^' + fr.split(/(\{\d\})/).map(p => /^\{\d\}$/.test(p) ? '(.+?)' : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$';
  motifs.push([re, en.replace(/\{(\d)\}/g, (_, i) => '$' + (+i + 1)), fixe.length]);
}
motifs.sort((a, b) => b[2] - a[2]);

// 2. anecdotes, lunes et pouvoirs (par identifiant)
const anecEN = Object.assign({}, ...fs.readdirSync('data/en').filter(f => f.startsWith('anecdotes-')).map(f => lire('data/en/' + f)));
const parallele = (fr, en) => {                    // même structure : on associe les chaînes au même endroit
  if (typeof fr === 'string') return ajouter(fr, en);
  if (Array.isArray(fr) && Array.isArray(en)) return fr.forEach((x, i) => parallele(x, en[i]));
  if (fr && en && typeof fr === 'object' && typeof en === 'object') for (const k of Object.keys(en)) parallele(fr[k], en[k]);
};
let manquants = [];
for (const f of fs.readdirSync('data').filter(f => f.endsWith('.json'))) {
  const d = lire('data/' + f);
  for (const a of d.anecdotes || []) {
    const e = anecEN[a.id]; if (!e) { manquants.push(a.id); continue; }
    ajouter(a.titre, e.t); ajouter(a.contenu, e.c); ajouter(a.consigne, e.k); parallele(a.donnees_interaction, e.d);
  }
  if (d.lunes) { const L = lire('data/en/lunes.json');
    for (const l of d.lunes) { const e = L[l.id]; if (!e) { manquants.push(l.id); continue; }
      ajouter(l.nom, e.n); ajouter(l.indice, e.i); ajouter(l.fait?.titre, e.ft); ajouter(l.fait?.texte, e.fx); } }
  if (d.pouvoirs) { const P = lire('data/en/pouvoirs.json');
    for (const p of d.pouvoirs) { const e = P[p.id]; if (!e) { manquants.push(p.id); continue; }
      ajouter(p.nom, e.n); ajouter(p.description, e.x); ajouter(p.touches, e.k); } }
}

// 3. écriture : dictionnaire exact + motifs, puis motifs génériques (découpage « A : B », « A · B », phrases)
const code = `/* Fichier généré par generer-langue.mjs : ne pas modifier à la main (modifier data/en/ puis relancer). */
export const EN = ${JSON.stringify(EN)};
const tt = (tr, s) => tr(s) ?? s;
const decouper = (sep, joint) => (m, tr) => { const p = m[0].split(sep); const t = p.map(x => tr(x)); return t.some(x => x != null) ? p.map((x, i) => t[i] ?? x).join(joint) : null; };
export const MOTIFS = [
${motifs.map(([re, en]) => `  [/${re.replace(/\//g, '\\/')}/, ${JSON.stringify(en)}]`).join(',\n')},
  [/^(\\d+) sur (\\d+)$/, '$1 of $2'],
  [/^(\\d{1,2}) (JANV\\.|FÉVR\\.|MARS|AVR\\.|MAI|JUIN|JUIL\\.|AOÛT|SEPT\\.|OCT\\.|NOV\\.|DÉC\\.) (\\d{4})$/, m => m[1] + ' ' + ({ 'JANV.': 'JAN', 'FÉVR.': 'FEB', MARS: 'MAR', 'AVR.': 'APR', MAI: 'MAY', JUIN: 'JUN', 'JUIL.': 'JUL', 'AOÛT': 'AUG', 'SEPT.': 'SEP', 'OCT.': 'OCT', 'NOV.': 'NOV', 'DÉC.': 'DEC' })[m[2]] + ' ' + m[3]],
  [/^(\\d+) \\/ (\\d+)$/, '$1 / $2'],
  [/^.+ · .+$/, decouper(' · ', ' · ')],
  [/^(.+?) : (.+)$/, (m, tr) => { const a = tr(m[1] + ' :'), b = tr(m[2]); return a != null || b != null ? (a ?? tt(tr, m[1])).replace(/:$/, '') + ': ' + (b ?? m[2]) : null; }],
  [/^.+[.!?…] .+$/, decouper(/(?<=[.!?…]) /, ' ')],
];
`;
fs.writeFileSync('js/commun/langue-en.js', code);
console.log(`langue-en.js : ${Object.keys(EN).length} phrases, ${motifs.length} motifs` + (manquants.length ? ` · sans traduction : ${manquants.join(', ')}` : ''));
