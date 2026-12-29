<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Symfony\Component\HttpFoundation\Response;

class CheckHostingExpiration
{
    /**
     * Handle an incoming request.
     * Hosting expiration is automatically disabled in local/testing environments
     * or when HOSTING_EXPIRATION_DATE is left empty.
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Bypass in testing environment
        if (app()->environment('testing')) {
            return $next($request);
        }

        $isExpired = false;
        $dateStr = config('app.hosting_expiration_date');

        // Only enforce expiration outside local environment when a date is explicitly configured
        if (!app()->environment('local') && filled($dateStr)) {
            $expirationDate = Carbon::parse($dateStr)->endOfDay();
            $isExpired = now()->greaterThan($expirationDate);
        }

        // If user tries to access /perpanjang-hosting while hosting is NOT expired, redirect to home
        if ($request->is('perpanjang-hosting') || $request->routeIs('hosting.expired')) {
            if (!$isExpired) {
                return redirect()->route('home');
            }
            return $next($request);
        }

        // If hosting IS expired, force redirect all other pages to /perpanjang-hosting
        if ($isExpired) {
            return redirect()->route('hosting.expired');
        }

        return $next($request);
    }
}
