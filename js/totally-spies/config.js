/* Multivers Escape · Totally Spies — configuration
   - api : URL de l'API REST du cahier des charges (null = données locales + localStorage)
   - hall : page du hall des portails
   - pages : pages des autres univers déjà construits (l'objet-portail y mène directement)
   - mission : nombre de sbires en ville avant l'ouverture du pont, points de vie du joueur */

import { apiDuJeu } from '../commun/api.js';

export const CONFIG = {
  api: apiDuJeu(),            // adresse de l'API si le parcours a été créé par le serveur (js/commun/api.js), sinon null : données locales
  hall: '../index.html',      // ex. 'index.php'
  pages: { minecraft: 'minecraft.html', mario: 'mario.html', 'stranger-things': 'stranger-things.html', backrooms: 'backrooms.html', 'rick-morty': 'rick-morty.html' },
  mission: { pv: 5 },
  sons: {}
};
