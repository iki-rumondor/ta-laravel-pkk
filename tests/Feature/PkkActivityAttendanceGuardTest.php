<?php

use App\Enums\PokjaTypeEnum;
use App\Enums\RoleEnum;
use App\Models\PkkActivity;
use App\Models\PkkActivityAttendance;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

beforeEach(function () {
    Storage::fake('public');

    $this->admin = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Admin Desa',
        'username' => 'admin_absen_test',
        'password' => Hash::make('password'),
        'role' => RoleEnum::ADMIN,
    ]);

    $this->kader = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kader Test',
        'username' => 'kader_absen_test',
        'password' => Hash::make('password'),
        'role' => RoleEnum::KADER,
    ]);
});

function createActivityForWindow(User $creator, \Carbon\CarbonInterface $startTime, \Carbon\CarbonInterface $endTime): PkkActivity
{
    return PkkActivity::create([
        'uuid' => (string) Str::uuid(),
        'pokja_type' => PokjaTypeEnum::POKJA_1,
        'title' => 'Rapat Kader PKK',
        'description' => 'Pembahasan program kerja PKK desa.',
        'location' => 'Balai Desa',
        'dusun_rt_rw' => 'Dusun 1 RT 01/01',
        'start_time' => $startTime,
        'end_time' => $endTime,
        'created_user_id' => $creator->id,
    ]);
}

function fakeAttendancePhoto(): UploadedFile
{
    $pngBinary = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');

    return UploadedFile::fake()->createWithContent('absen.png', $pngBinary);
}

test('activity status flags reflect upcoming, open, and expired time windows', function () {
    $upcoming = createActivityForWindow($this->admin, now()->addHour(), now()->addHours(3));
    expect($upcoming->is_not_started)->toBeTrue()
        ->and($upcoming->is_expired)->toBeFalse()
        ->and($upcoming->is_attendance_open)->toBeFalse();

    $ongoing = createActivityForWindow($this->admin, now()->subHour(), now()->addHours(2));
    expect($ongoing->is_not_started)->toBeFalse()
        ->and($ongoing->is_expired)->toBeFalse()
        ->and($ongoing->is_attendance_open)->toBeTrue();

    $expired = createActivityForWindow($this->admin, now()->subHours(3), now()->subHour());
    expect($expired->is_not_started)->toBeFalse()
        ->and($expired->is_expired)->toBeTrue()
        ->and($expired->is_attendance_open)->toBeFalse();
});

test('kader cannot open attendance form or submit attendance before activity start_time', function () {
    $activity = createActivityForWindow($this->admin, now()->addHours(2), now()->addHours(4));

    $this->actingAs($this->kader)
        ->get(route('kader.activities.attend-form', $activity->uuid))
        ->assertRedirect(route('kader.activities.show', $activity->uuid))
        ->assertSessionHas('error');

    $this->actingAs($this->kader)
        ->post(route('kader.activities.attend', $activity->uuid), [
            'attendance_image' => fakeAttendancePhoto(),
            'notes' => 'Hadir lebih awal',
        ])
        ->assertRedirect(route('kader.activities.show', $activity->uuid))
        ->assertSessionHas('error');

    expect(PkkActivityAttendance::where('activity_id', $activity->id)->count())->toBe(0);
    expect(Storage::disk('public')->allFiles('attendances'))->toBeEmpty();
});

test('kader cannot open attendance form or submit attendance after activity end_time', function () {
    $activity = createActivityForWindow($this->admin, now()->subHours(4), now()->subHour());

    $this->actingAs($this->kader)
        ->get(route('kader.activities.attend-form', $activity->uuid))
        ->assertRedirect(route('kader.activities.show', $activity->uuid))
        ->assertSessionHas('error');

    $this->actingAs($this->kader)
        ->post(route('kader.activities.attend', $activity->uuid), [
            'attendance_image' => fakeAttendancePhoto(),
            'notes' => 'Terlambat',
        ])
        ->assertRedirect(route('kader.activities.show', $activity->uuid))
        ->assertSessionHas('error');

    expect(PkkActivityAttendance::where('activity_id', $activity->id)->count())->toBe(0);
});

test('kader can open attendance form and submit attendance once while activity is ongoing', function () {
    $activity = createActivityForWindow($this->admin, now()->subMinutes(15), now()->addHours(2));

    $this->actingAs($this->kader)
        ->get(route('kader.activities.attend-form', $activity->uuid))
        ->assertOk();

    $this->actingAs($this->kader)
        ->post(route('kader.activities.attend', $activity->uuid), [
            'attendance_image' => fakeAttendancePhoto(),
            'notes' => 'Hadir tepat waktu',
        ])
        ->assertRedirect(route('kader.activities.show', $activity->uuid))
        ->assertSessionHas('success');

    expect(PkkActivityAttendance::where('activity_id', $activity->id)
        ->where('user_id', $this->kader->id)
        ->count())->toBe(1);

    // Duplicate submission is blocked
    $this->actingAs($this->kader)
        ->post(route('kader.activities.attend', $activity->uuid), [
            'attendance_image' => fakeAttendancePhoto(),
        ])
        ->assertRedirect(route('kader.activities.show', $activity->uuid))
        ->assertSessionHas('info');
});
