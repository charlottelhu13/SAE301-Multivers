/* Multivers Escape · Backrooms — configuration
   - api : URL de l'API REST du cahier des charges (null = données locales + localStorage)
   - hall : page du hall des portails
   - pages : pages des autres univers déjà construits (l'objet-portail y mène directement)
   - noir : secondes dans le noir avant d'entendre des pas au loin (puis les empreintes apparaissent au rallumage) */

export const CONFIG = {
  api: null,               // ex. '/api'
  hall: 'index.html',      // ex. 'index.php'
  pages: { minecraft: 'minecraft.html', mario: 'mario.html', 'stranger-things': 'stranger-things.html' },
  noir: { pas: 5 },
  sons: {}
};
