<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PkkActivityAttendance extends Model
{
    use HasFactory, HasUuid;

    protected $fillable = [
        'activity_id',
        'user_id',
        'attendance_image',
        'is_accept',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'is_accept' => 'boolean',
        ];
    }

    public function activity(): BelongsTo
    {
        return $this->belongsTo(PkkActivity::class, 'activity_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
