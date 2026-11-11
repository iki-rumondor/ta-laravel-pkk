<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class EnsureIsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        if (!$user || !$user->isAdmin()) {
            if ($request->expectsJson()) {
                abort(403, 'Akses khusus Admin Desa.');
            }
            return redirect()->route('warga.marketplace.index')->with('error', 'Akses khusus Admin Desa.');
        }

        return $next($request);
    }
}
