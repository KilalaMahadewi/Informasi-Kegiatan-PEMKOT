<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CalendarSyncLog extends Model
{
    protected $fillable = [
        'event_id',
        'synced_to',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
