/* Multivers Escape · Rick & Morty — configuration
   - api : URL de l'API REST du cahier des charges (null = données locales + localStorage)
   - hall : page du hall des portails
   - pages : pages des autres univers déjà construits (l'objet-portail y mène directement)
   - sons : fichiers audio facultatifs (vide = sons synthétisés) */

export const CONFIG = {
  api: null,               // ex. '/api'
  hall: 'index.html',      // ex. 'index.php'
  pages: { minecraft: 'minecraft.html', mario: 'mario.html', 'stranger-things': 'stranger-things.html', backrooms: 'backrooms.html', 'totally-spies': 'totally-spies.html' },
  sons: {}
};
