<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class UpdateShopOnlineStatus
{
    public function handle(Request $request, Closure $next): Response
    {
        if (Auth::check()) {
            $user = Auth::user();
            if ($user->isKader() && $user->shop) {
                // Throttle updates to max once every 2 minutes for DB efficiency
                $shop = $user->shop;
                if (!$shop->last_active_at || $shop->last_active_at->lt(now()->subMinutes(2))) {
                    $shop->update(['last_active_at' => now()]);
                }
            }
        }

        return $next($request);
    }
}
