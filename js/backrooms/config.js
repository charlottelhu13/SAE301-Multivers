/* Multivers Escape · Backrooms — configuration
   - api : URL de l'API REST du cahier des charges (null = données locales + localStorage)
   - hall : page du hall des portails
   - pages : pages des autres univers déjà construits (l'objet-portail y mène directement)
   - noir.pas : secondes dans le noir avant d'entendre des pas au loin (puis les empreintes apparaissent au rallumage)
   - noir.cycle : toutes les combien de secondes le courant saute (il revient tout seul au bout du même temps)
   - le réglage de l'entité (vitesses, distances de vue et d'ouïe) est en haut de js/backrooms/entite.js (ENTITE) */

import { apiDuJeu } from '../commun/api.js';

export const CONFIG = {
  api: apiDuJeu(),            // adresse de l'API si le parcours a été créé par le serveur (js/commun/api.js), sinon null : données locales
  hall: '../index.html',      // ex. 'index.php'
  pages: { minecraft: 'minecraft.html', mario: 'mario.html', 'stranger-things': 'stranger-things.html', 'totally-spies': 'totally-spies.html', 'rick-morty': 'rick-morty.html' },
  noir: { pas: 5, cycle: 60 },
  sons: {}
};
