<?php

use App\Enums\PokjaTypeEnum;
use App\Enums\RoleEnum;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductTransaction;
use App\Models\Shop;
use App\Models\User;
use App\Services\RecommendationService;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

use Illuminate\Support\Facades\Cache;

beforeEach(function () {
    Cache::flush();
    $this->recommendationService = new RecommendationService();
});


test('it calculates cosine similarity score correctly for products with same category and pokja', function () {
    $category = Category::create(['uuid' => (string) Str::uuid(), 'name' => 'Kuliner', 'slug' => 'kuliner']);
    
    $user1 = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kader Test',
        'username' => 'kadertest1',
        'password' => Hash::make('password'),
        'role' => RoleEnum::KADER,
    ]);

    $shop1 = Shop::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $user1->id,
        'name' => 'Toko UP2K Pokja 2',
        'owner_name' => 'Kader Test',
        'pokja_category' => PokjaTypeEnum::POKJA_2,
        'address' => 'Dusun 1',
        'phone_number' => '0812345',
        'is_verified' => true,
    ]);

    $productA = Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $shop1->id,
        'category_id' => $category->id,
        'name' => 'Keripik Pisang Renyah',
        'description' => 'Keripik pisang khas desa',
        'price' => 15000,
        'stock' => 10,
        'unit' => 'bungkus',
        'image' => 'pisang.jpg',
    ]);

    $productB = Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $shop1->id,
        'category_id' => $category->id,
        'name' => 'Keripik Singkong Gurih',
        'description' => 'Keripik singkong khas desa',
        'price' => 14000,
        'stock' => 10,
        'unit' => 'bungkus',
        'image' => 'singkong.jpg',
    ]);

    $score = $this->recommendationService->calculateSimilarityScore($productA, $productB, 10000, 50000);

    expect($score)->toBeGreaterThan(0.70);
});

test('it returns similar products limited to 10 items sorted by similarity score descending', function () {
    $category1 = Category::create(['uuid' => (string) Str::uuid(), 'name' => 'Kuliner', 'slug' => 'kuliner']);
    $category2 = Category::create(['uuid' => (string) Str::uuid(), 'name' => 'Kerajinan', 'slug' => 'kerajinan']);

    $user = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kader Seller',
        'username' => 'kaderseller2',
        'password' => Hash::make('password'),
        'role' => RoleEnum::KADER,
    ]);

    $shop = Shop::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $user->id,
        'name' => 'Toko UP2K 2',
        'owner_name' => 'Kader Seller',
        'pokja_category' => PokjaTypeEnum::POKJA_2,
        'address' => 'Dusun 2',
        'phone_number' => '08123456',
        'is_verified' => true,
    ]);

    $targetProduct = Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $shop->id,
        'category_id' => $category1->id,
        'name' => 'Kue Nastar Keju',
        'price' => 25000,
        'stock' => 20,
        'unit' => 'toples',
        'image' => 'nastar.jpg',
    ]);

    // Create 12 candidate products
    for ($i = 1; $i <= 12; $i++) {
        Product::create([
            'uuid' => (string) Str::uuid(),
            'shop_id' => $shop->id,
            'category_id' => ($i <= 6) ? $category1->id : $category2->id,
            'name' => "Produk Olahan {$i}",
            'price' => 25000 + ($i * 1000),
            'stock' => 10,
            'unit' => 'pcs',
            'image' => "prod_{$i}.jpg",
        ]);
    }

    $similar = $this->recommendationService->getSimilarProducts($targetProduct, 10);

    expect($similar)->toHaveCount(10);
    expect($similar->first()->similarity_score)->toBeGreaterThanOrEqual($similar->last()->similarity_score);
});

test('it returns personalized recommendations for user based on transaction history', function () {
    $warga = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Warga Buyer',
        'username' => 'wargabuyer',
        'password' => Hash::make('password'),
        'role' => RoleEnum::WARGA,
    ]);

    $kader = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kader Seller 3',
        'username' => 'kaderseller3',
        'password' => Hash::make('password'),
        'role' => RoleEnum::KADER,
    ]);

    $shop = Shop::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $kader->id,
        'name' => 'Toko UP2K 3',
        'owner_name' => 'Kader Seller 3',
        'pokja_category' => PokjaTypeEnum::POKJA_2,
        'address' => 'Dusun 3',
        'phone_number' => '081234567',
        'is_verified' => true,
    ]);

    $category = Category::create(['uuid' => (string) Str::uuid(), 'name' => 'Olahan Sambal', 'slug' => 'olahan-sambal']);

    $purchasedProduct = Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $shop->id,
        'category_id' => $category->id,
        'name' => 'Sambal Roa Khas',
        'price' => 20000,
        'stock' => 15,
        'unit' => 'botol',
        'image' => 'roa.jpg',
    ]);

    $tx = ProductTransaction::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $warga->id,
        'product_id' => $purchasedProduct->id,
        'quantity' => 2,
        'unit_price' => 20000,
        'total_revenue' => 40000,
        'status' => \App\Enums\TransactionStatusEnum::COMPLETED->value,
    ]);

    expect(ProductTransaction::where('user_id', $warga->id)->count())->toBe(1);

    $otherProduct = Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $shop->id,
        'category_id' => $category->id,
        'name' => 'Sambal Cakalang Pedas',
        'price' => 22000,
        'stock' => 10,
        'unit' => 'botol',
        'image' => 'cakalang.jpg',
    ]);

    Cache::flush();
    $recommendations = $this->recommendationService->getUserPersonalizedRecommendations($warga, 10);

    expect($recommendations)->not->toBeEmpty();
    expect($recommendations->pluck('id')->toArray())->toContain($purchasedProduct->id);
    expect($recommendations->pluck('id')->toArray())->toContain($otherProduct->id);

    $purchasedRec = $recommendations->firstWhere('id', $purchasedProduct->id);
    expect($purchasedRec->similarity_percentage)->toBe(100);
});

test('it returns popular fallback recommendations for new user without transaction history', function () {
    $category = Category::create(['uuid' => (string) Str::uuid(), 'name' => 'Kuliner', 'slug' => 'kuliner']);
    $user = User::create(['uuid' => (string) Str::uuid(), 'name' => 'Kader Seller', 'username' => 'kaderseller4', 'password' => Hash::make('password'), 'role' => RoleEnum::KADER]);
    $shop = Shop::create(['uuid' => (string) Str::uuid(), 'user_id' => $user->id, 'name' => 'Toko UP2K 4', 'owner_name' => 'Owner', 'pokja_category' => PokjaTypeEnum::POKJA_2, 'address' => 'Dusun 4', 'phone_number' => '08123', 'is_verified' => true]);

    Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $shop->id,
        'category_id' => $category->id,
        'name' => 'Produk Populer Desa',
        'price' => 15000,
        'stock' => 10,
        'unit' => 'pcs',
        'image' => 'populer.jpg',
    ]);

    $newWarga = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Warga Baru',
        'username' => 'wargabaru',
        'password' => Hash::make('password'),
        'role' => RoleEnum::WARGA,
    ]);

    $recommendations = $this->recommendationService->getUserPersonalizedRecommendations($newWarga, 10);

    expect($recommendations)->not->toBeEmpty();
    expect($recommendations->first()->is_popular)->toBeTrue();
});








