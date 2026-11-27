<?php

namespace Tests\Feature;

use App\Events\MessageSent;
use App\Models\User;
use App\Models\Workspace;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ChatTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_without_workspace_sees_create_page(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/dashboard')
            ->assertInertia(fn (Assert $page) => $page->component('workspaces/create'));
    }

    public function test_creating_a_workspace_adds_owner_and_general_channel(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->post('/workspaces', ['name' => 'Acme Team'])
            ->assertRedirect('/w/acme-team');

        $workspace = Workspace::where('slug', 'acme-team')->firstOrFail();
        $this->assertTrue($workspace->hasMember($user));
        $this->assertSame(['general'], $workspace->channels()->pluck('name')->all());

        $general = $workspace->channels()->first();
        $this->get('/w/acme-team')->assertRedirect("/w/acme-team/c/{$general->id}");
        $this->get('/dashboard')->assertRedirect('/w/acme-team');
    }

    public function test_member_can_view_channel_and_post_message(): void
    {
        Event::fake([MessageSent::class]);
        $user = User::factory()->create();
        $workspace = Workspace::createFor($user, 'Acme');
        $channel = $workspace->channels()->first();

        $this->actingAs($user)
            ->post("/w/{$workspace->slug}/c/{$channel->id}/messages", ['body' => '  Ciao a tutti!  '])
            ->assertRedirect();

        $this->assertDatabaseHas('messages', ['channel_id' => $channel->id, 'user_id' => $user->id, 'body' => 'Ciao a tutti!']);
        Event::assertDispatched(MessageSent::class);

        $this->get("/w/{$workspace->slug}/c/{$channel->id}")
            ->assertInertia(fn (Assert $page) => $page
                ->component('channels/show')
                ->where('channel.name', 'general')
                ->has('messages', 1)
                ->where('messages.0.body', 'Ciao a tutti!')
                ->where('messages.0.user.name', $user->name));
    }

    public function test_non_members_are_forbidden(): void
    {
        $workspace = Workspace::createFor(User::factory()->create(), 'Private Co');
        $channel = $workspace->channels()->first();
        $stranger = User::factory()->create();

        $this->actingAs($stranger)->get("/w/{$workspace->slug}/c/{$channel->id}")->assertForbidden();
        $this->post("/w/{$workspace->slug}/c/{$channel->id}/messages", ['body' => 'hi'])->assertForbidden();
        $this->post("/w/{$workspace->slug}/channels", ['name' => 'x'])->assertForbidden();
        $this->assertDatabaseCount('messages', 0);
    }

    public function test_channel_must_belong_to_workspace(): void
    {
        $user = User::factory()->create();
        $mine = Workspace::createFor($user, 'Mine');
        $other = Workspace::createFor(User::factory()->create(), 'Other');
        $otherChannel = $other->channels()->first();

        $this->actingAs($user)->get("/w/{$mine->slug}/c/{$otherChannel->id}")->assertNotFound();
    }

    public function test_member_can_create_channel_with_slugged_unique_name(): void
    {
        $user = User::factory()->create();
        $workspace = Workspace::createFor($user, 'Acme');

        $this->actingAs($user)->post("/w/{$workspace->slug}/channels", ['name' => 'Marketing Team'])->assertRedirect();
        $this->assertDatabaseHas('channels', ['workspace_id' => $workspace->id, 'name' => 'marketing-team']);

        $this->post("/w/{$workspace->slug}/channels", ['name' => 'marketing team'])->assertSessionHasErrors('name');
    }

    public function test_member_can_add_registered_user_by_email(): void
    {
        $user = User::factory()->create();
        $friend = User::factory()->create(['email' => 'friend@example.com']);
        $workspace = Workspace::createFor($user, 'Acme');

        $this->actingAs($user)->post("/w/{$workspace->slug}/members", ['email' => 'friend@example.com'])->assertRedirect();
        $this->assertTrue($workspace->hasMember($friend));

        $this->post("/w/{$workspace->slug}/members", ['email' => 'nobody@example.com'])->assertSessionHasErrors('email');
    }
}
