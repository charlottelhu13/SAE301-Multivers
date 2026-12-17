/* Multivers Escape · Backrooms — données de l'univers
   Charge data/backrooms.json (anecdotes, points d'intérêt, liens vers les autres univers, objets, sources).
   Mêmes données que sql/backrooms-donnees-test.sql : quand CONFIG.api est branché, elles viennent de l'API. */

export const DATA = await fetch(new URL('../../data/backrooms.json', import.meta.url)).then(r => { if (!r.ok) throw new Error('data/backrooms.json introuvable'); return r.json(); });
