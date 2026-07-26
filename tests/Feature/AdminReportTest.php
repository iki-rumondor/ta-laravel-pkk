<?php

use App\Models\User;
use App\Enums\RoleEnum;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function createReportAdminUser(): User {
    return User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Admin Report Test',
        'username' => 'admin_rpt_' . Str::random(5),
        'password' => Hash::make('password'),
        'role' => RoleEnum::ADMIN->value,
    ]);
}

test('admin can access report management page', function () {
    $admin = createReportAdminUser();

    $response = $this->actingAs($admin)->get(route('admin.reports.index'));

    $response->assertStatus(200);
});

test('admin can export activity attendance pdf', function () {
    $admin = createReportAdminUser();

    $response = $this->actingAs($admin)->get(route('admin.reports.activity-attendance.pdf'));

    $response->assertStatus(200);
    $response->assertHeader('content-type', 'application/pdf');
});

test('admin can export sales summary pdf', function () {
    $admin = createReportAdminUser();

    $response = $this->actingAs($admin)->get(route('admin.reports.sales-summary.pdf'));

    $response->assertStatus(200);
    $response->assertHeader('content-type', 'application/pdf');
});

test('admin can export kaders pdf', function () {
    $admin = createReportAdminUser();

    $response = $this->actingAs($admin)->get(route('admin.reports.kaders.pdf'));

    $response->assertStatus(200);
    $response->assertHeader('content-type', 'application/pdf');
});

test('admin can export products pdf', function () {
    $admin = createReportAdminUser();

    $response = $this->actingAs($admin)->get(route('admin.reports.products.pdf'));

    $response->assertStatus(200);
    $response->assertHeader('content-type', 'application/pdf');
});
