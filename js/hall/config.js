/* Multivers Escape · Hall — configuration
   Liste des univers et redirections. C'est le seul fichier à modifier pour brancher les pages PHP / l'API. */

export const UNIVERS = [
  { slug:'minecraft',       nom:'Minecraft',       sous:'Monde en blocs',           couleur:'#5DBB46' },
  { slug:'mario',           nom:'Mario',           sous:'Royaume des plateformes',  couleur:'#E52521' },
  { slug:'rick-morty',      nom:'Rick & Morty',    sous:'Garage interdimensionnel', couleur:'#97CE4C' },
  { slug:'backrooms',       nom:'Backrooms',       sous:'Niveau 0',                 couleur:'#E5D27A' },
  { slug:'stranger-things', nom:'Stranger Things', sous:'Hawkins, 1983',            couleur:'#FF8A3D' },
  { slug:'totally-spies',   nom:'Totally Spies',   sous:'QG du WOOHP',              couleur:'#FF4FB4' },
];
// redirection:true => le portail charge la page de l'univers (ex. univers.php?slug=mario)
// Événements window : "multivers:portail" { slug, nom, mode, densite } et "multivers:reglages" { mode, densite, ambiance }.
// L'état courant est aussi lisible dans window.MULTIVERS (pour POST /api/parcours et /api/parcours/{id}/univers).
export const CONFIG = {
  api: null,               // ex. '/api' : fin de parcours envoyée à POST /parcours/{id}/terminer, comparaison via GET /stats/entrees
  redirection: false, url: (slug, mode = 'guide', densite = 'essentiel') => `univers.php?slug=${encodeURIComponent(slug)}&mode=${mode}&densite=${densite}`,
  pages: { minecraft: 'minecraft.html', mario: 'mario.html', 'stranger-things': 'stranger-things.html', backrooms: 'backrooms.html', 'totally-spies': 'totally-spies.html', 'rick-morty': 'rick-morty.html' }   // univers déjà construits : le portail y mène directement
};
