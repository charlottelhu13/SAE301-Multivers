<?php /* Tableau de bord (A7) : tuiles, graphiques en barres et tableaux, remplis par js/admin/tableau-de-bord.js. */ ?>
<template id="tpl-tableau-de-bord">
  <section class="vue" aria-labelledby="titre-tableau">
    <header class="vue-entete">
      <div>
        <h1 id="titre-tableau">Tableau de bord</h1>
        <p class="aide">Statistiques anonymes des parcours (aucune donnée personnelle). Mise à jour : <span data-champ="maj"></span></p>
      </div>
      <button class="btn fantome" type="button" data-action="actualiser">Actualiser</button>
    </header>
    <div class="tuiles" data-zone="tuiles"></div>
    <div class="grille-graphiques" data-zone="graphiques"></div>
    <div class="grille-tableaux" data-zone="tableaux"></div>
  </section>
</template>

<template id="tpl-tuile">
  <a class="tuile verre">
    <span class="tuile-libelle" data-champ="libelle"></span>
    <span class="tuile-valeur" data-champ="valeur"></span>
    <span class="tuile-detail" data-champ="detail"></span>
  </a>
</template>

<!-- Barres horizontales : une seule série, une seule teinte ; la couleur du portail n'est qu'une pastille à côté du nom. -->
<template id="tpl-graphique-barres">
  <section class="carte verre graphique">
    <h2 data-champ="titre"></h2>
    <p class="aide" data-champ="aide"></p>
    <ol class="barres" data-zone="barres"></ol>
    <p class="vide" data-zone="vide" hidden>Pas encore de données.</p>
    <details class="vue-tableau">
      <summary>Voir en tableau</summary>
      <table><thead><tr><th scope="col" data-champ="colonne"></th><th scope="col" class="num">Nombre</th><th scope="col" class="num">Part</th></tr></thead><tbody data-zone="lignes"></tbody></table>
    </details>
  </section>
</template>

<template id="tpl-barre">
  <li class="barre">
    <span class="barre-nom"><i class="pastille-couleur" aria-hidden="true"></i><span data-champ="nom"></span></span>
    <span class="barre-piste"><span class="barre-plein"></span></span>
    <span class="barre-nombre" data-champ="texte"></span>
  </li>
</template>

<!-- Colonnes : parcours commencés par jour (14 derniers jours) -->
<template id="tpl-graphique-colonnes">
  <section class="carte verre graphique graphique-large">
    <h2 data-champ="titre"></h2>
    <p class="aide" data-champ="aide"></p>
    <div class="colonnes-cadre">
      <span class="colonnes-max" data-champ="max"></span>
      <ol class="colonnes" data-zone="colonnes"></ol>
    </div>
    <details class="vue-tableau">
      <summary>Voir en tableau</summary>
      <table><thead><tr><th scope="col">Jour</th><th scope="col" class="num">Parcours</th></tr></thead><tbody data-zone="lignes"></tbody></table>
    </details>
  </section>
</template>

<template id="tpl-colonne">
  <li class="colonne"><span class="colonne-plein"></span><span class="colonne-jour" data-champ="jour"></span></li>
</template>

<template id="tpl-ligne-simple">
  <tr><th scope="row" data-champ="nom"></th><td class="num" data-champ="nombre"></td><td class="num" data-champ="part"></td></tr>
</template>

<template id="tpl-tableau-univers">
  <section class="carte verre tableau-large">
    <h2>Par univers</h2>
    <p class="aide">Entrées (RG02), visites, notes des avis non refusés, réactions aux anecdotes (F6).</p>
    <div class="defilement">
      <table>
        <thead><tr>
          <th scope="col">Univers</th><th scope="col" class="num">Entrées</th><th scope="col" class="num">Visites</th>
          <th scope="col" class="num">Notes</th><th scope="col" class="num">Moyenne</th>
          <th scope="col" class="num">Nul</th><th scope="col" class="num">Bien</th><th scope="col" class="num">Incroyable</th>
        </tr></thead>
        <tbody data-zone="lignes"></tbody>
      </table>
    </div>
  </section>
</template>

<template id="tpl-ligne-stats-univers">
  <tr>
    <th scope="row"><i class="pastille-couleur" aria-hidden="true"></i><span data-champ="nom"></span><small class="inactif" data-si="inactif"> (inactif)</small></th>
    <td class="num" data-champ="entrees_texte"></td><td class="num" data-champ="visites"></td><td class="num" data-champ="notes"></td>
    <td class="num" data-champ="note_moyenne" data-format="note"></td>
    <td class="num" data-champ="r_nul"></td><td class="num" data-champ="r_bien"></td><td class="num" data-champ="r_incroyable"></td>
  </tr>
</template>

<template id="tpl-tableau-liste">
  <section class="carte verre">
    <h2 data-champ="titre"></h2>
    <p class="aide" data-champ="aide"></p>
    <ol class="liste-classement" data-zone="lignes"></ol>
    <p class="vide" data-zone="vide" hidden>Pas encore de données.</p>
  </section>
</template>

<template id="tpl-element-classement">
  <li><span class="classement-nom" data-champ="nom"></span><span class="classement-detail" data-champ="detail"></span><b class="classement-nombre" data-champ="nombre"></b></li>
</template>
