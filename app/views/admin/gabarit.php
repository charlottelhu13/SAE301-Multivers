<?php
/**
 * Gabarit commun des pages du back-office (style du hall : ciel, verre, Fredoka, boutons blancs arrondis).
 * @var string $racine dossier du site (ex. /sae301/)   @var string $titre   @var ?string $csrf
 * @var string $script module de js/admin/ à charger   @var string $contenu HTML de la vue (déjà échappé)
 */
use App\Core\Vue;
?>
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title><?= Vue::e($titre) ?> · Multivers Escape, espace admin</title>
<meta name="multivers-api" content="<?= Vue::e($racine) ?>api">
<?php if ($csrf !== null): ?>
<meta name="multivers-csrf" content="<?= Vue::e($csrf) ?>">
<?php endif ?>
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= Vue::e($racine) ?>css/admin.css">
</head>
<body>
<?= $contenu ?>
<script type="module" src="<?= Vue::e($racine) ?>js/admin/<?= Vue::e($script) ?>.js"></script>
</body>
</html>
