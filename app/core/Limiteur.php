<?php
declare(strict_types=1);

namespace App\Core;

/**
 * Limite les tentatives de connexion admin : 5 échecs par quart d'heure et par adresse IP (configuration securite.*),
 * puis l'API répond 429 jusqu'à la fin du quart d'heure. Les échecs sont notés dans un petit fichier par adresse,
 * dans le dossier temporaire du serveur (aucune table de plus ; l'adresse IP n'est gardée que sous forme hachée).
 */
final class Limiteur
{
    public function __construct(private string $cle, private ?string $dossier = null)
    {
        $this->dossier ??= sys_get_temp_dir() . '/multivers-escape-tentatives';
    }

    private function fichier(): string
    {
        return $this->dossier . '/' . hash('sha256', $this->cle) . '.json';
    }

    /** Dates des échecs encore dans la fenêtre. */
    private function echecs(): array
    {
        $fenetre = (int) Config::get('securite.tentatives_fenetre', 900);
        $liste = is_file($this->fichier()) ? json_decode((string) file_get_contents($this->fichier()), true) : [];
        return array_values(array_filter(is_array($liste) ? $liste : [], fn ($t) => is_int($t) && $t > time() - $fenetre));
    }

    /** Secondes à attendre avant de pouvoir réessayer (0 = permis). */
    public function attente(): int
    {
        $echecs = $this->echecs();
        if (count($echecs) < (int) Config::get('securite.tentatives_max', 5)) {
            return 0;
        }
        return max(1, min($echecs) + (int) Config::get('securite.tentatives_fenetre', 900) - time());
    }

    public function noterEchec(): void
    {
        if (!is_dir($this->dossier)) {
            @mkdir($this->dossier, 0700, true);
        }
        $echecs = $this->echecs();
        $echecs[] = time();
        @file_put_contents($this->fichier(), json_encode($echecs), LOCK_EX);
    }

    public function effacer(): void
    {
        if (is_file($this->fichier())) {
            @unlink($this->fichier());
        }
    }
}
