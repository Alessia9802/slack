<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Message extends Model
{
    /** @use HasFactory<\Database\Factories\MessageFactory> */
    use HasFactory;

    protected $fillable = ['channel_id', 'user_id', 'body'];

    public function channel(): BelongsTo
    {
        return $this->belongsTo(Channel::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Shape sent to the frontend (Inertia props and broadcasts).
     *
     * @return array<string, mixed>
     */
    public function toChatArray(): array
    {
        return [
            'id' => $this->id,
            'channel_id' => $this->channel_id,
            'body' => $this->body,
            'created_at' => $this->created_at?->toIso8601String(),
            'user' => ['id' => $this->user->id, 'name' => $this->user->name],
        ];
    }
}
