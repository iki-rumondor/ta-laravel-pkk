<?php

namespace App\Observers;

use App\Models\Shop;
use Illuminate\Support\Facades\Storage;

class ShopObserver
{
    public function deleted(Shop $shop): void
    {
        if ($shop->shop_image && Storage::disk('public')->exists($shop->shop_image)) {
            Storage::disk('public')->delete($shop->shop_image);
        }
        if ($shop->identity_image && Storage::disk('public')->exists($shop->identity_image)) {
            Storage::disk('public')->delete($shop->identity_image);
        }
        if ($shop->qris_image && Storage::disk('public')->exists($shop->qris_image)) {
            Storage::disk('public')->delete($shop->qris_image);
        }
    }
}
