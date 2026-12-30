<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/ticket', [\App\Http\Controllers\TicketController::class, 'store'])->name('ticket.store');
