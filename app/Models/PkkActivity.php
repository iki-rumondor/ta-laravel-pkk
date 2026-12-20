<?php

namespace App\Models;

use App\Enums\PokjaTypeEnum;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class PkkActivity extends Model
{
    use HasFactory, HasUuid;

    protected $fillable = [
        'pokja_type',
        'title',
        'description',
        'location',
        'dusun_rt_rw',
        'cover_image',
        'start_time',
        'end_time',
        'created_user_id',
    ];

    protected $appends = [
        'is_not_started',
        'is_expired',
        'is_attendance_open',
    ];

    protected function casts(): array
    {
        return [
            'start_time' => 'datetime',
            'end_time' => 'datetime',
            'pokja_type' => PokjaTypeEnum::class,
        ];
    }

    public function getIsNotStartedAttribute(): bool
    {
        return (bool) ($this->start_time && now()->lessThan($this->start_time));
    }

    public function getIsExpiredAttribute(): bool
    {
        return (bool) ($this->end_time && now()->greaterThan($this->end_time));
    }

    public function getIsAttendanceOpenAttribute(): bool
    {
        return (bool) (
            $this->start_time
            && $this->end_time
            && now()->greaterThanOrEqualTo($this->start_time)
            && now()->lessThanOrEqualTo($this->end_time)
        );
    }

    public function createdUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_user_id');
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(PkkActivityAttendance::class, 'activity_id');
    }
}

