<?php

use App\Http\Controllers\Dashboard\CareerController;
use App\Http\Controllers\Dashboard\HomeController;
use App\Http\Controllers\Dashboard\ReportController;
use App\Http\Controllers\Dashboard\StaffController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::get('/', function () {
//     return Inertia::render('Welcome', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about-us', [StaffController::class, 'index'])->name('about-us');
Route::get('/contact', [ReportController::class, 'index'])->name('contact');
Route::post("/contact/send", [ReportController::class, 'send']);
Route::get('/what-we-do', fn() => Inertia::render('WhatWeDo'))->name('what-we-do');
Route::get('/career', [CareerController::class, 'index'])->name('career');
Route::get('/career/{id}', [CareerController::class, 'preview'])->name('career.preview');
Route::post('/career/apply/{id}', [CareerController::class, 'apply'])->name('career.apply');
Route::get('/test', [CareerController::class, 'test'])->name('test');

// Route::get('/test', fn() => Inertia::render('Test'))->name('test');

require __DIR__ . '/auth.php';
