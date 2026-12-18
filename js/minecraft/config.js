/* Multivers Escape · Minecraft — configuration
   - api : URL de l'API REST du cahier des charges (null = données locales + localStorage)
   - hall : page du hall des portails
   - pages : pages des autres univers, quand elles existeront
   - sons : facultatif, vos propres fichiers audio (sinon les cris sont synthétisés par le code) */

import { apiDuJeu } from '../commun/api.js';

export const CONFIG = {
  api: apiDuJeu(),            // adresse de l'API si le parcours a été créé par le serveur (js/commun/api.js), sinon null : données locales
  hall: '../index.html',      // ex. 'index.php'
  pages: { mario: 'mario.html', 'stranger-things': 'stranger-things.html', backrooms: 'backrooms.html', 'totally-spies': 'totally-spies.html', 'rick-morty': 'rick-morty.html' },   // univers déjà construits : l'objet-portail y mène directement
  sons: {},                // ex. { mouton: ['sons/mouton1.ogg', 'sons/mouton2.ogg'], vache: 'sons/vache.ogg', cochon: 'sons/cochon.ogg' }
};
