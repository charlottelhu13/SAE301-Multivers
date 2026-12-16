/* Configuration de l'univers Totally Spies
   api   : null = données locales (data/totally-spies.json). Pour brancher l'API PHP du cahier des charges, mettre par ex. '/api'.
   hall  : page de l'île principale (hall des portails).
   pages : pages des autres univers déjà terminés, par slug. Vide pour l'instant :
           l'objet-portail ramène donc toujours à l'île principale. Exemple plus tard : { minecraft: 'minecraft.html' } */
export const CONFIG = {
  api: null,
  hall: 'index.html',
  pages: {}
};
