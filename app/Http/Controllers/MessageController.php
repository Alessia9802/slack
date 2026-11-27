<?php

namespace App\Http\Controllers;

use App\Events\MessageSent;
use App\Models\Channel;
use App\Models\Workspace;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function store(Request $request, Workspace $workspace, Channel $channel): RedirectResponse
    {
        abort_unless($workspace->hasMember($request->user()), 403);

        $data = $request->validate(['body' => ['required', 'string', 'max:4000']]);

        $message = $channel->messages()->create([
            'user_id' => $request->user()->id,
            'body' => trim($data['body']),
        ]);

        // If the websocket server is down the message is still saved; it just won't be pushed live.
        rescue(fn () => broadcast(new MessageSent($message)), report: true);

        return back();
    }
}
