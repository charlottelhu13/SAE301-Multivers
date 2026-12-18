<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\Database;
use App\Core\HttpException;
use App\Core\Response;
use App\Models\Anecdote;
use App\Models\Decouverte;

/**
 * POST /api/anecdotes/{id}/reaction : { "reaction": "nul" | "bien" | "incroyable" } (F6).
 * {id} : identifiant de la base (12) ou code du jeu (mc-ghast). "reaction": null enregistre une lecture sans réaction.
 * L'anecdote doit être proposée au visiteur (RG09) et son univers visité pendant le parcours.
 * Une réaction par anecdote et par parcours : un nouveau clic la remplace.
 */
final class AnecdoteController extends Controller
{
    use AvecParcours;

    public function reagir(array $parametres): Response
    {
        $parcours = $this->parcoursCourant();
        $anecdote = $this->ouErreur404(Anecdote::trouverParIdOuCode((string) $parametres['id']), 'Anecdote introuvable.');
        $corps = $this->corps();
        if (!array_key_exists('reaction', $corps)) {
            throw new HttpException(422, 'Champs manquants : reaction.', ['champs' => ['reaction']]);
        }
        if (!$anecdote->estVisiblePour($parcours->getUniversEntreeId())) {
            throw new HttpException(422, 'Cette anecdote n’est pas proposée dans ton parcours (RG09).');
        }
        $universId = (int) $anecdote->point()?->scene()?->getUniversId();
        if (!$parcours->aVisite($universId)) {
            throw new HttpException(422, 'Entre d’abord dans l’univers de cette anecdote.');
        }

        $decouverte = Decouverte::trouver((int) $parcours->getId(), (int) $anecdote->getId())
            ?? (new Decouverte())->setParcoursId((int) $parcours->getId())->setAnecdoteId((int) $anecdote->getId());
        $nouvelle = $decouverte->estNouveau();
        $decouverte->remplir($corps, ['reaction'])->enregistrer();
        $parcours->toucher();

        // Réactions de tous les visiteurs à cette anecdote (anonymes, RG17)
        $totaux = ['nul' => 0, 'bien' => 0, 'incroyable' => 0];
        foreach (Database::getInstance()->lireTout('SELECT reaction, COUNT(*) AS n FROM decouverte WHERE anecdote_id = ? AND reaction IS NOT NULL GROUP BY reaction', [$anecdote->getId()]) as $l) {
            $totaux[$l['reaction']] = (int) $l['n'];
        }
        return $this->avecJeton($this->json([
            'anecdote'    => $anecdote->getCode(),
            'reaction'    => $decouverte->getReaction(),
            'nouvelle'    => $nouvelle,
            'decouvertes' => Decouverte::compter(['parcours_id' => $parcours->getId()]),
            'totaux'      => $totaux,
        ], $nouvelle ? 201 : 200), $parcours);
    }
}
