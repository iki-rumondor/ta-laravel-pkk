<?php

use App\Enums\PokjaTypeEnum;
use App\Enums\RoleEnum;
use App\Models\Shop;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

function createShopWithKader(array $shopOverrides = []): array
{
    $kader = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kader Uji',
        'username' => 'kader_' . Str::random(6),
        'password' => Hash::make('password'),
        'role' => RoleEnum::KADER,
        'is_kader' => true,
        'is_seller' => true,
    ]);

    $shop = Shop::create(array_merge([
        'uuid' => (string) Str::uuid(),
        'user_id' => $kader->id,
        'name' => 'Toko UP2K Uji',
        'owner_name' => $kader->name,
        'pokja_category' => PokjaTypeEnum::POKJA_2,
        'address' => 'Desa Gorontalo',
        'phone_number' => '081234567890',
        'is_verified' => true,
        'is_online' => true,
        'last_active_at' => null,
    ], $shopOverrides));

    return [$kader, $shop];
}

test('shop without last_active_at is considered offline', function () {
    [, $shop] = createShopWithKader([
        'is_online' => true,
        'last_active_at' => null,
    ]);

    expect($shop->isOnline())->toBeFalse()
        ->and($shop->is_currently_online)->toBeFalse();
});

test('shop is online when active within 15 minutes and offline after 15 minutes', function () {
    [, $activeShop] = createShopWithKader([
        'is_online' => true,
        'last_active_at' => now()->subMinutes(5),
    ]);

    [, $expiredShop] = createShopWithKader([
        'is_online' => true,
        'last_active_at' => now()->subMinutes(16),
    ]);

    expect($activeShop->isOnline())->toBeTrue()
        ->and($activeShop->is_currently_online)->toBeTrue()
        ->and($expiredShop->isOnline())->toBeFalse()
        ->and($expiredShop->is_currently_online)->toBeFalse();
});

test('kader middleware updates last_active_at when visiting store page', function () {
    [$kader, $shop] = createShopWithKader([
        'is_online' => true,
        'last_active_at' => now()->subMinutes(20),
    ]);

    expect($shop->is_currently_online)->toBeFalse();

    $this->actingAs($kader)->get(route('kader.dashboard'))->assertStatus(200);

    $shop->refresh();

    expect($shop->last_active_at)->not->toBeNull()
        ->and($shop->is_currently_online)->toBeTrue();
});

test('toggle online respects explicit is_online payload on expired shop', function () {
    [$kader, $shop] = createShopWithKader([
        'is_online' => true,
        'last_active_at' => now()->subMinutes(20),
    ]);

    $this->actingAs($kader)
        ->post(route('kader.toggle-online'), ['is_online' => true])
        ->assertRedirect();

    $shop->refresh();

    expect($shop->is_online)->toBeTrue()
        ->and($shop->is_currently_online)->toBeTrue();
});

test('admin kaders page receives is_currently_online reflecting inactivity timeout', function () {
    $admin = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Admin Test',
        'username' => 'admin_' . Str::random(6),
        'password' => Hash::make('password'),
        'role' => RoleEnum::ADMIN,
        'is_admin' => true,
    ]);

    createShopWithKader([
        'is_online' => true,
        'last_active_at' => now()->subMinutes(20),
    ]);

    $response = $this->actingAs($admin)->get(route('admin.kaders.index'));

    $response->assertStatus(200)
        ->assertInertia(fn ($page) => $page
            ->component('Admin/Kaders/Index')
            ->where('kaders.data.0.shop.is_online', true)
            ->where('kaders.data.0.shop.is_currently_online', false)
        );
});
