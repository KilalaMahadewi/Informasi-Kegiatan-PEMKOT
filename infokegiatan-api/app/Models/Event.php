<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'date',
        'time',
        'location',
        'lat',
        'lng',
        'category',
        'image',
        'target_role',
        'priority_level',
        'send_notification',
        'sync_calendar',
        'status',
        'opd',
        'is_official',
    ];

    protected $casts = [
        'date' => 'date',
        'lat' => 'decimal:8',
        'lng' => 'decimal:8',
        'send_notification' => 'boolean',
        'sync_calendar' => 'boolean',
        'is_official' => 'boolean',
    ];

    // Relationships
    public function notifications()
    {
        return $this->hasMany(Notification::class);
    }

    public function calendarSyncLogs()
    {
        return $this->hasMany(CalendarSyncLog::class);
    }

    // Scopes
    public function scopeVerified($query)
    {
        return $query->where('status', 'verified');
    }

    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    public function scopeForRole($query, $role)
    {
        if ($role === 'public') {
            return $query->where('target_role', 'public');
        }
        return $query->whereIn('target_role', ['public', $role]);
    }

    public function scopeStrategic($query)
    {
        return $query->where('priority_level', 'strategis');
    }

    public function scopeToday($query)
    {
        return $query->whereDate('date', today());
    }

    public function scopeTomorrow($query)
    {
        return $query->whereDate('date', today()->addDay());
    }

    public function scopeUpcoming($query)
    {
        return $query->where('date', '>=', today())->orderBy('date');
    }

    /**
     * Check if this event should trigger proactive notifications
     */
    public function shouldNotifyExecutive(): bool
    {
        return in_array($this->target_role, ['walikota', 'sekda'])
            && in_array($this->priority_level, ['strategis', 'penting']);
    }
}
