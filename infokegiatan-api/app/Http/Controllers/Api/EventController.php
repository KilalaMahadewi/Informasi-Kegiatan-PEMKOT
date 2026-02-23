<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Notification;
use App\Models\CalendarSyncLog;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class EventController extends Controller
{
    /**
     * GET /api/events
     * List events with filters
     */
    public function index(Request $request): JsonResponse
    {
        $query = Event::query();

        // Filter by role
        if ($request->has('role')) {
            $query->forRole($request->role);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Filter by category
        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        // Filter by priority
        if ($request->has('priority')) {
            $query->where('priority_level', $request->priority);
        }

        // Filter by OPD
        if ($request->has('opd')) {
            $query->where('opd', 'LIKE', '%' . $request->opd . '%');
        }

        // Search by title
        if ($request->has('search')) {
            $query->where('title', 'LIKE', '%' . $request->search . '%');
        }

        // Filter by date range
        if ($request->has('date_from')) {
            $query->whereDate('date', '>=', $request->date_from);
        }
        if ($request->has('date_to')) {
            $query->whereDate('date', '<=', $request->date_to);
        }

        // Today only
        if ($request->boolean('today')) {
            $query->today();
        }

        // Tomorrow only
        if ($request->boolean('tomorrow')) {
            $query->tomorrow();
        }

        // Upcoming
        if ($request->boolean('upcoming')) {
            $query->upcoming();
        }

        // Strategic only
        if ($request->boolean('strategic')) {
            $query->strategic();
        }

        $events = $query->orderBy('date', 'asc')->orderBy('time', 'asc')->get();

        return response()->json([
            'success' => true,
            'data' => $events,
            'count' => $events->count(),
        ]);
    }

    /**
     * POST /api/events
     * Create new event
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'date' => 'required|date',
            'time' => 'nullable|string|max:20',
            'location' => 'nullable|string|max:255',
            'lat' => 'nullable|numeric',
            'lng' => 'nullable|numeric',
            'category' => 'nullable|string|max:50',
            'image' => 'nullable|string|max:255',
            'target_role' => 'in:public,walikota,sekda',
            'priority_level' => 'in:umum,penting,strategis',
            'send_notification' => 'boolean',
            'sync_calendar' => 'boolean',
            'status' => 'in:pending,verified',
            'opd' => 'nullable|string|max:255',
            'is_official' => 'boolean',
        ]);

        $event = Event::create($validated);

        // Event-driven logic: auto-trigger notifications for executive targets
        $this->triggerEventDrivenLogic($event);

        return response()->json([
            'success' => true,
            'message' => 'Kegiatan berhasil dibuat.',
            'data' => $event,
        ], 201);
    }

    /**
     * GET /api/events/{id}
     * Show single event
     */
    public function show(Event $event): JsonResponse
    {
        $event->load(['notifications', 'calendarSyncLogs']);

        return response()->json([
            'success' => true,
            'data' => $event,
        ]);
    }

    /**
     * PUT /api/events/{id}
     * Update event
     */
    public function update(Request $request, Event $event): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'date' => 'sometimes|required|date',
            'time' => 'nullable|string|max:20',
            'location' => 'nullable|string|max:255',
            'lat' => 'nullable|numeric',
            'lng' => 'nullable|numeric',
            'category' => 'nullable|string|max:50',
            'image' => 'nullable|string|max:255',
            'target_role' => 'in:public,walikota,sekda',
            'priority_level' => 'in:umum,penting,strategis',
            'send_notification' => 'boolean',
            'sync_calendar' => 'boolean',
            'status' => 'in:pending,verified',
            'opd' => 'nullable|string|max:255',
            'is_official' => 'boolean',
        ]);

        $event->update($validated);

        // Re-trigger event-driven logic after update
        $this->triggerEventDrivenLogic($event);

        return response()->json([
            'success' => true,
            'message' => 'Kegiatan berhasil diperbarui.',
            'data' => $event->fresh(),
        ]);
    }

    /**
     * DELETE /api/events/{id}
     * Delete event
     */
    public function destroy(Event $event): JsonResponse
    {
        $event->delete();

        return response()->json([
            'success' => true,
            'message' => 'Kegiatan berhasil dihapus.',
        ]);
    }

    /**
     * PUT /api/events/{id}/verify
     * Verify an event
     */
    public function verify(Event $event): JsonResponse
    {
        $event->update(['status' => 'verified']);

        // Trigger notifications upon verification
        $this->triggerEventDrivenLogic($event);

        return response()->json([
            'success' => true,
            'message' => 'Kegiatan berhasil diverifikasi.',
            'data' => $event->fresh(),
        ]);
    }

    /**
     * POST /api/events/{id}/sync-calendar
     * Sync event to calendar
     */
    public function syncCalendar(Request $request, Event $event): JsonResponse
    {
        $request->validate([
            'synced_to' => 'required|string|max:50',
        ]);

        $log = CalendarSyncLog::create([
            'event_id' => $event->id,
            'synced_to' => $request->synced_to,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Kalender berhasil disinkronisasi.',
            'data' => $log,
        ]);
    }

    /**
     * GET /api/events/stats
     * Get event statistics for dashboard
     */
    public function stats(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => [
                'total' => Event::count(),
                'verified' => Event::verified()->count(),
                'pending' => Event::pending()->count(),
                'strategic' => Event::strategic()->count(),
                'today' => Event::today()->count(),
                'tomorrow' => Event::tomorrow()->count(),
                'notifications_sent' => Notification::count(),
                'calendar_synced' => CalendarSyncLog::count(),
            ],
        ]);
    }

    /**
     * GET /api/events/{id}/ics
     * Download ICS calendar file
     */
    public function downloadIcs(Event $event): \Illuminate\Http\Response
    {
        $dtStart = $event->date->format('Ymd');
        $time = str_replace([':', '.'], '', $event->time ?? '08:00');
        $dtStart .= 'T' . str_pad($time, 6, '0') . 'Z';

        $dtEnd = $event->date->format('Ymd') . 'T' . str_pad(((int) substr($time, 0, 2) + 2) . substr($time, 2), 6, '0') . 'Z';

        $ics = "BEGIN:VCALENDAR\r\n";
        $ics .= "VERSION:2.0\r\n";
        $ics .= "PRODID:-//InfoKegiatan//Kota Semarang//ID\r\n";
        $ics .= "BEGIN:VEVENT\r\n";
        $ics .= "UID:" . uniqid('infokegiatan-') . "\r\n";
        $ics .= "DTSTART:{$dtStart}\r\n";
        $ics .= "DTEND:{$dtEnd}\r\n";
        $ics .= "SUMMARY:{$event->title}\r\n";
        $ics .= "DESCRIPTION:{$event->description}\r\n";
        $ics .= "LOCATION:{$event->location}\r\n";
        $ics .= "END:VEVENT\r\n";
        $ics .= "END:VCALENDAR\r\n";

        return response($ics, 200, [
            'Content-Type' => 'text/calendar; charset=utf-8',
            'Content-Disposition' => 'attachment; filename="' . str_replace(' ', '_', $event->title) . '.ics"',
        ]);
    }

    /**
     * Event-Driven Logic: Auto-trigger notifications & calendar sync
     */
    private function triggerEventDrivenLogic(Event $event): void
    {
        if (!$event->shouldNotifyExecutive()) {
            return;
        }

        // Auto-enable notification & calendar sync for strategic executive events
        if (!$event->send_notification || !$event->sync_calendar) {
            $event->update([
                'send_notification' => true,
                'sync_calendar' => true,
            ]);
        }

        // Only create notification for verified events
        if ($event->status !== 'verified') {
            return;
        }

        // Create notification for the target role
        Notification::updateOrCreate(
            [
                'event_id' => $event->id,
                'user_role' => $event->target_role,
                'type' => $event->priority_level === 'strategis' ? 'urgent' : 'reminder',
            ],
            [
                'message' => "[{$event->priority_level}] {$event->title} - {$event->date->format('d M Y')} {$event->time} di {$event->location}",
                'is_read' => false,
            ]
        );

        // Auto-create calendar sync log
        CalendarSyncLog::firstOrCreate([
            'event_id' => $event->id,
            'synced_to' => $event->target_role,
        ]);
    }
}
