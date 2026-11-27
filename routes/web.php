<?php

use App\Http\Controllers\ChannelController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\WorkspaceController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', [WorkspaceController::class, 'index'])->name('dashboard');

    Route::post('workspaces', [WorkspaceController::class, 'store'])->name('workspaces.store');
    Route::get('w/{workspace}', [WorkspaceController::class, 'show'])->name('workspaces.show');
    Route::post('w/{workspace}/members', [WorkspaceController::class, 'addMember'])->name('workspaces.members.store');

    Route::scopeBindings()->group(function () {
        Route::post('w/{workspace}/channels', [ChannelController::class, 'store'])->name('channels.store');
        Route::get('w/{workspace}/c/{channel}', [ChannelController::class, 'show'])->name('channels.show');
        Route::post('w/{workspace}/c/{channel}/messages', [MessageController::class, 'store'])->name('messages.store');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
