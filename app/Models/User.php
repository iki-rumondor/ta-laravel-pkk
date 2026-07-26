<?php

namespace App\Models;

use App\Enums\PokjaTypeEnum;
use App\Enums\RoleEnum;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasUuid;

    protected $fillable = [
        'name',
        'username',
        'password',
        'role',
        'active',
        'phone_number',
        'address',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'active' => 'boolean',
            'role' => RoleEnum::class,
        ];
    }

    public function citizen(): HasOne
    {
        return $this->hasOne(Citizen::class);
    }

    public function shop(): HasOne
    {
        return $this->hasOne(Shop::class);
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(PkkActivityAttendance::class);
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(ProductTransaction::class);
    }

    public function isAdmin(): bool
    {
        return $this->role === RoleEnum::ADMIN;
    }

    public function isKader(): bool
    {
        return $this->role === RoleEnum::KADER;
    }

    public function isWarga(): bool
    {
        return $this->role === RoleEnum::WARGA;
    }

    // Alias helper for Kader who operates a shop (All Kaders automatically have verified shop access)
    public function isSeller(): bool
    {
        return $this->isKader();
    }

    /**
     * Auto-get or create a verified Shop for any Kader user.
     */
    public function getOrCreateShop(): ?Shop
    {
        if (!$this->isKader()) {
            return null;
        }

        if ($this->shop) {
            if (!$this->shop->is_verified) {
                $this->shop->update(['is_verified' => true]);
            }
            return $this->shop;
        }

        return Shop::create([
            'user_id' => $this->id,
            'name' => 'Toko UP2K - ' . $this->name,
            'owner_name' => $this->name,
            'pokja_category' => PokjaTypeEnum::POKJA_2->value,
            'address' => $this->address ?? 'Desa Gorontalo',
            'phone_number' => $this->phone_number ?? '081234567890',
            'shop_image' => null,
            'is_verified' => true,
            'is_online' => true,
        ]);
    }
}
