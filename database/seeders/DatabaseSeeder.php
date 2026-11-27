<?php

namespace Database\Seeders;

use App\Models\Channel;
use App\Models\User;
use App\Models\Workspace;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Demo data: two users (password "password") sharing the "Demo Team" workspace.
     */
    public function run(): void
    {
        $test = User::factory()->create(['name' => 'Test User', 'email' => 'test@example.com']);
        $mario = User::factory()->create(['name' => 'Mario Rossi', 'email' => 'mario@example.com']);

        $workspace = Workspace::createFor($test, 'Demo Team');
        $workspace->members()->attach($mario->id, ['role' => 'member']);

        $general = $workspace->channels()->where('name', 'general')->first();
        $workspace->channels()->create(['name' => 'random', 'description' => 'Chiacchiere e cose divertenti', 'created_by' => $test->id]);

        $general->messages()->create(['user_id' => $test->id, 'body' => 'Benvenuti nel workspace! 👋']);
        $general->messages()->create(['user_id' => $mario->id, 'body' => 'Ciao a tutti!']);
        $this->conversation($general, $test, $mario);
    }

    /**
     * A short demo conversation (also used for the README screenshot).
     */
    public function conversation(Channel $channel, User $test, User $mario): void
    {
        $lines = [
            [$mario, 'Ho caricato la nuova versione della home page, ditemi cosa ne pensate 🙌'],
            [$test, 'Bellissima! Il nuovo logo funziona molto bene anche in dark mode.'],
            [$test, "Due cose da sistemare:\n• il testo del pulsante su mobile\n• le immagini della sezione team"],
            [$mario, 'Ricevuto, ci penso io entro oggi pomeriggio 👍'],
        ];

        foreach ($lines as [$user, $body]) {
            $channel->messages()->create(['user_id' => $user->id, 'body' => $body]);
        }
    }
}
