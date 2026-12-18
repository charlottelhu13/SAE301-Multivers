/* Multivers Escape · Stranger Things — configuration
   - api : URL de l'API REST du cahier des charges (null = données locales + localStorage)
   - hall : page du hall des portails
   - pages : pages des autres univers déjà construits (l'objet-portail y mène directement)
   - normal : durée (en secondes) du Hawkins normal après une gaufre, durée maximale cumulée, et délai de retour d'une gaufre mangée */

import { apiDuJeu } from '../commun/api.js';

export const CONFIG = {
  api: apiDuJeu(),            // adresse de l'API si le parcours a été créé par le serveur (js/commun/api.js), sinon null : données locales
  hall: '../index.html',      // ex. 'index.php'
  pages: { minecraft: 'minecraft.html', mario: 'mario.html', backrooms: 'backrooms.html', 'totally-spies': 'totally-spies.html', 'rick-morty': 'rick-morty.html' },
  normal: { gaufre: 60, max: 180, retourGaufre: 180 },   // retourGaufre : une gaufre mangée réapparaît au bout de 3 min
  sons: {}
};
