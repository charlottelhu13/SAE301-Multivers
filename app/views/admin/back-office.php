<?php
/** Back-office (A2 à A7) : la barre et les onglets ; chaque section est remplie par js/admin/. @var App\Models\Admin $admin  @var string $racine */
use App\Core\Vue;
?>
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="entete-admin verre">
  <a class="marque" href="#tableau"><span class="logo" aria-hidden="true"></span><span><b>Multivers Escape</b><small>Espace admin</small></span></a>
  <nav class="onglets" aria-label="Sections du back-office">
    <a href="#tableau">Tableau de bord</a>
    <a href="#univers">Univers</a>
    <a href="#scenes">Scènes</a>
    <a href="#points">Points</a>
    <a href="#anecdotes">Anecdotes</a>
    <a href="#liens">Liens</a>
    <a href="#avis">Avis <span class="pastille" id="avis-attente" hidden></span></a>
  </nav>
  <div class="compte">
    <span class="qui">Connecté : <b><?= Vue::e($admin->getIdentifiant()) ?></b><small id="minuteur"></small></span>
    <a class="btn fantome petit" href="<?= Vue::e($racine) ?>index.html">Retour au hall</a>
    <button class="btn petit" type="button" id="deconnexion">Se déconnecter</button>
  </div>
</header>
<main id="contenu" tabindex="-1" aria-live="polite"></main>
<div class="annonces" id="annonces" role="status" aria-live="polite"></div>
<dialog id="fenetre" class="verre" aria-labelledby="fenetre-titre"></dialog>
<div class="infobulle" id="infobulle" role="tooltip" hidden></div>

<?php
// Gabarits HTML (AJAX niveau 3) : le HTML est ici, dans la vue ; le JavaScript les copie et les remplit avec le JSON de l'API.
foreach (['communs', 'tableau-de-bord', 'crud', 'avis'] as $gabarit) {
    require __DIR__ . "/gabarits/$gabarit.php";
}
?>
