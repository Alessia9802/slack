<?php

use App\Models\Channel;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (string) $user->id === (string) $id;
});

// Only members of the channel's workspace can listen to its messages.
Broadcast::channel('channel.{channel}', function ($user, Channel $channel) {
    return $channel->workspace->hasMember($user);
});
