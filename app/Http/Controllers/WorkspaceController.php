<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Workspace;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class WorkspaceController extends Controller
{
    /**
     * Entry point after login: jump to the first workspace, or offer to create one.
     */
    public function index(Request $request): Response|RedirectResponse
    {
        $workspace = $request->user()->workspaces()->oldest('workspace_user.created_at')->first();

        if ($workspace) {
            return redirect()->route('workspaces.show', $workspace);
        }

        return Inertia::render('workspaces/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate(['name' => ['required', 'string', 'max:80']]);

        $workspace = Workspace::createFor($request->user(), $data['name']);

        return redirect()->route('workspaces.show', $workspace);
    }

    public function show(Request $request, Workspace $workspace): RedirectResponse
    {
        abort_unless($workspace->hasMember($request->user()), 403);

        $channel = $workspace->channels()->orderByRaw("name = 'general' desc")->orderBy('name')->firstOrFail();

        return redirect()->route('channels.show', [$workspace, $channel]);
    }

    /**
     * Add an existing user (by email) to the workspace.
     */
    public function addMember(Request $request, Workspace $workspace): RedirectResponse
    {
        abort_unless($workspace->hasMember($request->user()), 403);

        $data = $request->validate(['email' => ['required', 'email', 'exists:users,email']], [
            'email.exists' => 'Nessun utente registrato con questa email.',
        ]);

        $user = User::where('email', $data['email'])->firstOrFail();
        $workspace->members()->syncWithoutDetaching([$user->id => ['role' => 'member']]);

        return back();
    }
}
