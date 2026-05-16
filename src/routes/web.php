<?php

use App\Http\Controllers\Admin\LeadController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');




    Route::prefix('leads')->as('leads.')->group(function () {
        Route::get('/search', [LeadController::class, 'leadSearch'])->name('search');
        Route::post('/search/store', [LeadController::class, 'leadStore'])->name('store');
        Route::get('/list', [LeadController::class, 'list'])->name('list');
        Route::get('/{lead}', [LeadController::class, 'show'])->name('show');
        Route::delete('/{lead}', [LeadController::class, 'destroy'])->name('destroy');
    });


   
});



require __DIR__ . '/settings.php';
