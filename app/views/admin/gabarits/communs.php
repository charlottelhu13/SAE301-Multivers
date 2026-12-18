<?php /* Gabarits HTML communs (AJAX niveau 3) : copiés par js/admin/gabarits.js puis remplis avec textContent (pas d'injection). */ ?>
<template id="tpl-chargement">
  <p class="chargement"><span class="roue" aria-hidden="true"></span> Chargement…</p>
</template>

<template id="tpl-erreur">
  <div class="carte verre erreur-bloc" role="alert">
    <h2>Impossible de charger cette section</h2>
    <p data-champ="message"></p>
    <button class="btn" type="button" data-action="reessayer">Réessayer</button>
  </div>
</template>

<template id="tpl-annonce">
  <p class="annonce"><span data-champ="message"></span></p>
</template>

<template id="tpl-confirmation">
  <form method="dialog" class="fenetre-contenu">
    <h2 id="fenetre-titre" data-champ="titre"></h2>
    <p data-champ="message"></p>
    <p class="aide" data-champ="detail"></p>
    <div class="boutons">
      <button class="btn fantome" value="non">Annuler</button>
      <button class="btn danger" value="oui" data-champ="bouton"></button>
    </div>
  </form>
</template>

<template id="tpl-actions">
  <td class="actions">
    <button class="btn petit" type="button" data-action="modifier">Modifier</button>
    <button class="btn petit danger" type="button" data-action="supprimer">Supprimer</button>
  </td>
</template>
