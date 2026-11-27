<?php

namespace App\Http\Controllers;

use App\Models\Channel;
use App\Models\Workspace;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ChannelController extends Controller
{
    public function show(Request $request, Workspace $workspace, Channel $channel): Response
    {
        $user = $request->user();
        abort_unless($workspace->hasMember($user), 403);

        $messages = $channel->messages()
            ->with('user:id,name')
            ->latest('id')
            ->limit(100)
            ->get()
            ->reverse()
            ->values()
            ->map->toChatArray();

        return Inertia::render('channels/show', [
            'workspace' => $workspace->only('id', 'name', 'slug'),
            'workspaces' => $user->workspaces()->orderBy('name')->get(['workspaces.id', 'name', 'slug']),
            'channels' => $workspace->channels()->orderBy('name')->get(['id', 'name', 'description']),
            'members' => $workspace->members()->orderBy('name')->get(['users.id', 'name', 'email']),
            'channel' => $channel->only('id', 'name', 'description'),
            'messages' => $messages,
        ]);
    }

    public function store(Request $request, Workspace $workspace): RedirectResponse
    {
        abort_unless($workspace->hasMember($request->user()), 403);

        $request->merge(['name' => Str::slug((string) $request->input('name'))]);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:80', Rule::unique('channels')->where('workspace_id', $workspace->id)],
            'description' => ['nullable', 'string', 'max:250'],
        ], ['name.unique' => 'Esiste già un canale con questo nome.']);

        $channel = $workspace->channels()->create($data + ['created_by' => $request->user()->id]);

        return redirect()->route('channels.show', [$workspace, $channel]);
    }
}
