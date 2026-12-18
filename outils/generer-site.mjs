/* Multivers Escape · regénère js/commun/site.js à partir de data/*.json
   (liste des univers, toutes les anecdotes du site, lunes et pouvoirs de Mario).
   Ce fichier sert à la page « Anecdotes » et à la page « Progression » des réglages, et aux panneaux du hall.
   Usage : npm run site   (ou node outils/generer-site.mjs) */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Toujours depuis la racine du projet, d'où que la commande soit lancée (npm run …, node outils/…).
process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const ORDRE = ['minecraft', 'mario', 'rick-morty', 'backrooms', 'stranger-things', 'totally-spies'];
const AUTEURS = { minecraft: 'Emrys', mario: 'Charlotte', 'rick-morty': 'Gérald', backrooms: 'Thomas', 'stranger-things': 'Timéo', 'totally-spies': 'Adélie' };
const UNIVERS = [], ANECDOTES = {};
let LUNES = [], POUVOIRS = [];
for (const slug of ORDRE) {
  const d = JSON.parse(readFileSync(`data/${slug}.json`, 'utf8'));
  const u = d.univers || {};
  UNIVERS.push({ slug, nom: u.nom, sous: u.sous || '', couleur: u.couleur, auteur: AUTEURS[slug], titre: d.scene.titre, description: d.scene.description });
  const lieu = Object.fromEntries((d.points || []).map(p => [p.id, p.libelle]));
  ANECDOTES[slug] = d.anecdotes.map(a => ({ id: a.id, lieu: lieu[a.point] || '', titre: a.titre, contenu: a.contenu, consigne: a.consigne || null, type: a.type,
    d: a.donnees_interaction || null, sources: a.sources || [], densite: a.densite, priorite: a.priorite ?? 9, entree: a.univers_entree || null, actif: a.actif !== false }));
  if (slug === 'mario') { LUNES = d.lunes.map(l => ({ id: l.id, nom: l.nom, fait: l.fait || null })); POUVOIRS = d.pouvoirs.map(p => ({ id: p.id, nom: p.nom })); }
}
const js = `/* Généré par generer-site.mjs à partir de data/*.json : ne pas modifier à la main. */
export const UNIVERS = ${JSON.stringify(UNIVERS)};
export const ANECDOTES = ${JSON.stringify(ANECDOTES)};
export const LUNES = ${JSON.stringify(LUNES)};
export const POUVOIRS = ${JSON.stringify(POUVOIRS)};
`;
writeFileSync('js/commun/site.js', js);
console.log('js/commun/site.js', js.length, 'octets');
