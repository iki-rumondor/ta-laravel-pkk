<?php

use App\Enums\PokjaTypeEnum;
use App\Enums\RoleEnum;
use App\Enums\TransactionStatusEnum;
use App\Models\Category;
use App\Models\Product;
use App\Models\Shop;
use App\Models\User;
use App\Services\ProductTransactionService;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

test('stock is decremented on transaction creation and restored on cancellation', function () {
    $warga = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Warga Test',
        'username' => 'wargatest',
        'password' => Hash::make('password'),
        'role' => RoleEnum::WARGA,
    ]);

    $kader = User::create(['uuid' => (string) Str::uuid(), 'name' => 'Kader Seller', 'username' => 'kaderseller', 'password' => Hash::make('pass'), 'role' => RoleEnum::KADER]);
    $shop = Shop::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $kader->id,
        'name' => 'Toko UP2K',
        'owner_name' => 'Owner',
        'pokja_category' => PokjaTypeEnum::POKJA_2,
        'address' => 'Dusun 1',
        'phone_number' => '0812',
        'shop_image' => 'a.jpg',
        'identity_image' => 'b.jpg',
        'qris_image' => 'c.jpg',
        'is_verified' => true,
    ]);

    $category = Category::create(['uuid' => (string) Str::uuid(), 'name' => 'Makanan', 'slug' => 'makanan']);

    $product = Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $shop->id,
        'category_id' => $category->id,
        'name' => 'Kue Tradisional',
        'price' => 10000,
        'stock' => 20,
        'unit' => 'pcs',
        'image' => 'kue.jpg',
    ]);

    $service = new ProductTransactionService();

    // 1. Create Transaction (buy 5)
    $transaction = $service->createTransaction($warga, $product, 5);

    expect($product->fresh()->stock)->toBe(15);
    expect($transaction->status)->toBe(TransactionStatusEnum::PENDING_SELLER_CONFIRMATION);

    // 2. Cancel Transaction -> Stock should revert to 20
    $service->cancelOrder($transaction, TransactionStatusEnum::CANCELLED);

    expect($product->fresh()->stock)->toBe(20);
});
