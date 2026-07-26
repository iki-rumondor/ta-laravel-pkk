<?php

namespace App\Http\Controllers\Auth;

use App\Enums\RoleEnum;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class RegisterController extends Controller
{
    public function create(): Response|RedirectResponse
    {
        if (Auth::check()) {
            return redirect()->route('warga.marketplace.index');
        }

        return Inertia::render('Auth/Register');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:50', 'unique:users,username'],
            'password' => ['required', 'string', 'min:6'],
            'phone_number' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:500'],
        ]);

        $user = User::create([
            'uuid' => (string) Str::uuid(),
            'name' => $validated['name'],
            'username' => strtolower($validated['username']),
            'password' => Hash::make($validated['password']),
            'role' => RoleEnum::WARGA->value,
        ]);

        Auth::login($user);

        return redirect()->route('warga.marketplace.index')->with('success', 'Akun Warga berhasil terdaftar. Selamat datang di SI PKK & UP2K!');
    }

    public function quickDemo(): RedirectResponse
    {
        $randomSuffix = rand(1000, 9999);
        $username = 'warga_test_' . $randomSuffix;
        $name = 'Warga Pembeli Test #' . $randomSuffix;

        $user = User::create([
            'uuid' => (string) Str::uuid(),
            'name' => $name,
            'username' => $username,
            'password' => Hash::make('password123'),
            'role' => RoleEnum::WARGA->value,
        ]);

        Auth::login($user);

        return redirect()->route('warga.marketplace.index')->with('success', "Akun Demo Test Dibuat Instan ({$username}). Selamat Datang!");
    }
}
