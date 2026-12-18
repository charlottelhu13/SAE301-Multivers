/* Multivers Escape · Rick & Morty — configuration
   - api : URL de l'API REST du cahier des charges (null = données locales + localStorage)
   - hall : page du hall des portails
   - pages : pages des autres univers déjà construits (l'objet-portail y mène directement)
   - sons : fichiers audio facultatifs (vide = sons synthétisés)
   - radio : morceau et statique de l'autoradio (mode « Beaucoup d'anecdotes ») */

import { apiDuJeu } from '../commun/api.js';

export const CONFIG = {
  api: apiDuJeu(),            // adresse de l'API si le parcours a été créé par le serveur (js/commun/api.js), sinon null : données locales
  hall: '../index.html',      // ex. 'index.php'
  pages: { minecraft: 'minecraft.html', mario: 'mario.html', 'stranger-things': 'stranger-things.html', backrooms: 'backrooms.html', 'totally-spies': 'totally-spies.html' },
  sons: {},
  // autoradio du cockpit (mode « Beaucoup d'anecdotes ») : chemins des deux pistes, chargées à la première ouverture.
  // musique : le morceau Snake Jazz (à ne distribuer qu'avec l'autorisation requise ; sans fichier, la radio reste jouable)
  // statique : boucle courte de bruit radio (remplaçable par un enregistrement réel, par ex. un fichier CC0 de Freesound)
  radio: { musique: '../audio/rick-morty/snake-jazz.mp3', statique: '../audio/rick-morty/statique-radio.mp3' }
};
