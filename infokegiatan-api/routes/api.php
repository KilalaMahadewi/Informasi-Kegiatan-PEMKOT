<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\NotificationController;

/*
|--------------------------------------------------------------------------
| API Routes - InfoKegiatan Kota Semarang
|--------------------------------------------------------------------------
|
| Base URL: http://localhost:8000/api
|
*/

// ─── Events CRUD ─────────────────────────────────────────────
Route::get('/events/stats', [EventController::class, 'stats']);
Route::apiResource('events', EventController::class);

// ─── Event Actions ───────────────────────────────────────────
Route::put('/events/{event}/verify', [EventController::class, 'verify']);
Route::post('/events/{event}/sync-calendar', [EventController::class, 'syncCalendar']);
Route::get('/events/{event}/ics', [EventController::class, 'downloadIcs']);

// ─── Notifications ───────────────────────────────────────────
Route::get('/notifications', [NotificationController::class, 'index']);
Route::put('/notifications/{notification}/read', [NotificationController::class, 'markAsRead']);
Route::put('/notifications/read-all', [NotificationController::class, 'markAllAsRead']);
