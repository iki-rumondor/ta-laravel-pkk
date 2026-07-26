<?php

namespace App\Models;

use App\Enums\PokjaTypeEnum;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Shop extends Model
{
    use HasFactory, HasUuid;

    protected $fillable = [
        'user_id',
        'name',
        'owner_name',
        'pokja_category',
        'address',
        'phone_number',
        'shop_image',
        'is_verified',
        'is_online',
        'last_active_at',
    ];

    protected function casts(): array
    {
        return [
            'is_verified' => 'boolean',
            'is_online' => 'boolean',
            'last_active_at' => 'datetime',
            'pokja_category' => PokjaTypeEnum::class,
        ];
    }

    protected $appends = ['is_currently_online'];

    public function getIsCurrentlyOnlineAttribute(): bool
    {
        return $this->isOnline();
    }

    public function isOnline(): bool
    {
        if (!$this->is_online) {
            return false;
        }
        if (!$this->last_active_at) {
            return true;
        }
        return $this->last_active_at->gt(now()->subMinutes(15));
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }
}
