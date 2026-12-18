<?php
/** Formulaire de connexion (A1). @var string $racine  @var ?string $erreur */
use App\Core\Vue;
?>
<main class="page-connexion">
  <form class="carte-connexion verre" id="form-connexion" novalidate>
    <span class="logo" aria-hidden="true"></span>
    <h1>Espace admin</h1>
    <p class="sous-titre">Multivers Escape · back-office</p>
    <label for="identifiant">Identifiant</label>
    <input id="identifiant" name="identifiant" autocomplete="username" required autofocus>
    <label for="mot_de_passe">Mot de passe</label>
    <div class="mdp">
      <input id="mot_de_passe" name="mot_de_passe" type="password" autocomplete="current-password" required>
      <button type="button" class="voir" aria-pressed="false" aria-controls="mot_de_passe">Afficher</button>
    </div>
    <p class="message" id="message" role="alert"><?= $erreur !== null ? Vue::e($erreur) : '' ?></p>
    <button class="btn large" type="submit">Se connecter</button>
    <a class="retour" href="<?= Vue::e($racine) ?>index.html">← Retour au hall</a>
  </form>
</main>
