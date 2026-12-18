/* Configuration de l'univers Mario
   api   : null = données locales (data/mario.json). Pour brancher l'API PHP du cahier des charges, mettre par ex. '/api'.
   hall  : page de l'île principale (hall des portails).
   pages : pages des autres univers déjà terminés, par slug. L'objet-portail y mène directement ;
           pour un univers absent de la liste, il ramène à l'île principale. */
import { apiDuJeu } from '../commun/api.js';

export const CONFIG = {
  api: apiDuJeu(),            // adresse de l'API si le parcours a été créé par le serveur (js/commun/api.js), sinon null : données locales
  hall: '../index.html',
  pages: { minecraft: 'minecraft.html', 'stranger-things': 'stranger-things.html', backrooms: 'backrooms.html', 'totally-spies': 'totally-spies.html', 'rick-morty': 'rick-morty.html' }
};
