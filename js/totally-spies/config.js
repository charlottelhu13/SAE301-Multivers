/* Multivers Escape · Totally Spies — configuration
   - api : URL de l'API REST du cahier des charges (null = données locales + localStorage)
   - hall : page du hall des portails
   - pages : pages des autres univers déjà construits (l'objet-portail y mène directement)
   - mission : nombre de sbires en ville avant l'ouverture du pont, points de vie du joueur */

export const CONFIG = {
  api: null,               // ex. '/api'
  hall: 'index.html',      // ex. 'index.php'
  pages: { minecraft: 'minecraft.html', mario: 'mario.html', 'stranger-things': 'stranger-things.html', backrooms: 'backrooms.html', 'rick-morty': 'rick-morty.html' },
  mission: { pv: 5 },
  sons: {}
};
