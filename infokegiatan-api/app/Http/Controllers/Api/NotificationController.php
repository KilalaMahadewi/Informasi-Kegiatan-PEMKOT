<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class NotificationController extends Controller
{
    /**
     * GET /api/notifications?role=walikota
     */
    public function index(Request $request): JsonResponse
    {
        $query = Notification::with('event')->latest();

        if ($request->has('role')) {
            $query->forRole($request->role);
        }

        if ($request->boolean('unread')) {
            $query->unread();
        }

        $notifications = $query->get();

        return response()->json([
            'success' => true,
            'data' => $notifications,
            'unread_count' => Notification::forRole($request->role ?? '')->unread()->count(),
        ]);
    }

    /**
     * PUT /api/notifications/{id}/read
     */
    public function markAsRead(Notification $notification): JsonResponse
    {
        $notification->update(['is_read' => true]);

        return response()->json([
            'success' => true,
            'message' => 'Notifikasi telah dibaca.',
        ]);
    }

    /**
     * PUT /api/notifications/read-all?role=walikota
     */
    public function markAllAsRead(Request $request): JsonResponse
    {
        Notification::forRole($request->role ?? '')->unread()->update(['is_read' => true]);

        return response()->json([
            'success' => true,
            'message' => 'Semua notifikasi telah dibaca.',
        ]);
    }
}
