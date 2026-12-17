/* Multivers Escape · Totally Spies — données de l'univers
   Charge data/totally-spies.json (anecdotes, points d'intérêt, liens vers les autres univers, objets, sources).
   Mêmes données que sql/totally-spies-donnees-test.sql : quand CONFIG.api est branché, elles viennent de l'API. */

export const DATA = await fetch(new URL('../../data/totally-spies.json', import.meta.url)).then(r => { if (!r.ok) throw new Error('data/totally-spies.json introuvable'); return r.json(); });
