<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

// Route::get('/', function () {
//     return Inertia::render('welcome', [
//         'canRegister' => Features::enabled(Features::registration()),
//     ]);
// })->name('home');

Route::get('/', function () {
    return Inertia::render('customer/landing_page', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/unit', function () {
    return Inertia::render('customer/unit', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/testimoni', function () {
    return Inertia::render('customer/testimoni', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/contact', function () {
    return Inertia::render('customer/contact', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';