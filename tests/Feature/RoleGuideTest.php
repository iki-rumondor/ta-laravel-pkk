<?php

use App\Enums\RoleEnum;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;

function makeUserWithRole(RoleEnum $role): User {
    return User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'User ' . $role->value,
        'username' => 'user_' . $role->value . '_' . Str::random(5),
        'password' => Hash::make('password'),
        'role' => $role,
        'is_admin' => $role === RoleEnum::ADMIN,
    ]);
}

test('guest is redirected to login when accessing guide routes', function () {
    $this->get(route('warga.guide'))->assertRedirect(route('login'));
    $this->get(route('kader.guide'))->assertRedirect(route('login'));
    $this->get(route('admin.guide'))->assertRedirect(route('login'));
});

test('warga can access warga guide page', function () {
    $warga = makeUserWithRole(RoleEnum::WARGA);

    $response = $this->actingAs($warga)->get(route('warga.guide'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('Warga/Guide/Index')
    );
});

test('kader can access kader guide page', function () {
    $kader = makeUserWithRole(RoleEnum::KADER);

    $response = $this->actingAs($kader)->get(route('kader.guide'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('Kader/Guide/Index')
    );
});

test('admin can access admin guide page', function () {
    $admin = makeUserWithRole(RoleEnum::ADMIN);

    $response = $this->actingAs($admin)->get(route('admin.guide'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('Admin/Guide/Index')
    );
});
