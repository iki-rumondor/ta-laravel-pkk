<?php

use App\Enums\RoleEnum;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductTransaction;
use App\Models\Shop;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

test('kader can soft delete product without deleting historical product transactions', function () {
    $kader = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kader Mawar',
        'username' => 'kadermawar' . rand(100, 999),
        'password' => Hash::make('password123'),
        'role' => RoleEnum::KADER->value,
    ]);

    $shop = Shop::create([
        'user_id' => $kader->id,
        'owner_name' => 'Kader Mawar',
        'name' => 'Toko UP2K Mawar',
        'address' => 'Dusun 1 Desa Gorontalo',
        'phone_number' => '081234567890',
        'is_online' => true,
    ]);

    $category = Category::create([
        'name' => 'Makanan Olahan',
        'slug' => 'makanan-olahan',
    ]);

    $product = Product::create([
        'shop_id' => $shop->id,
        'category_id' => $category->id,
        'name' => 'Kue Karang Subur',
        'price' => 15000,
        'stock' => 10,
        'unit' => 'pack',
    ]);

    $buyer = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Warga Pembeli',
        'username' => 'wargabuyer' . rand(100, 999),
        'password' => Hash::make('password123'),
        'role' => RoleEnum::WARGA->value,
    ]);

    $transaction = ProductTransaction::create([
        'user_id' => $buyer->id,
        'product_id' => $product->id,
        'quantity' => 2,
        'unit_price' => 15000,
        'total_revenue' => 30000,
        'status' => 'completed',
    ]);

    // Soft delete the product via Kader route
    $response = $this->actingAs($kader)->delete(route('kader.products.destroy', $product->uuid));
    $response->assertRedirect(route('kader.products.index'));

    // Assert product is soft deleted
    $this->assertSoftDeleted('products', ['id' => $product->id]);

    // Assert historical transaction still exists
    $this->assertDatabaseHas('product_transactions', ['id' => $transaction->id]);

    // Assert transaction can still access soft-deleted product
    $freshTransaction = ProductTransaction::with('product')->find($transaction->id);
    expect($freshTransaction->product)->not->toBeNull();
    expect($freshTransaction->product->name)->toBe('Kue Karang Subur');
});
