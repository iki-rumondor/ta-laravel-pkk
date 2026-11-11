<?php

use App\Enums\PokjaTypeEnum;
use App\Enums\RoleEnum;
use App\Enums\TransactionStatusEnum;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductTransaction;
use App\Models\Shop;
use App\Models\User;
use App\Services\ProductTransactionService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

beforeEach(function () {
    Storage::fake('public');

    $this->admin = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Admin Desa',
        'username' => 'admindesa',
        'password' => Hash::make('password'),
        'role' => RoleEnum::ADMIN,
    ]);

    $this->warga = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Warga Test',
        'username' => 'wargatest',
        'password' => Hash::make('password'),
        'role' => RoleEnum::WARGA,
    ]);

    $this->kader = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kader Seller',
        'username' => 'kaderseller',
        'password' => Hash::make('password'),
        'role' => RoleEnum::KADER,
    ]);

    $this->shop = Shop::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $this->kader->id,
        'name' => 'Toko UP2K PKK',
        'owner_name' => 'Ibu Kader',
        'pokja_category' => PokjaTypeEnum::POKJA_2,
        'address' => 'RT 01 RW 02',
        'phone_number' => '081234567890',
        'shop_image' => 'shop.jpg',
        'identity_image' => 'id.jpg',
        'qris_image' => 'qris.jpg',
        'is_verified' => true,
    ]);

    $this->category = Category::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Makanan Ringan',
        'slug' => 'makanan-ringan',
    ]);

    $this->product = Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $this->shop->id,
        'category_id' => $this->category->id,
        'name' => 'Keripik Tempe',
        'price' => 15000,
        'stock' => 50,
        'unit' => 'bungkus',
        'image' => 'keripik.jpg',
    ]);
});

test('admin can delete a single transaction and restore stock', function () {
    $service = app(ProductTransactionService::class);
    $transaction = $service->createTransaction($this->warga, $this->product, 5);

    expect($this->product->fresh()->stock)->toBe(45);

    $response = $this->actingAs($this->admin)
        ->delete(route('admin.transactions.destroy', $transaction->uuid), [
            'restore_stock' => true,
        ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    expect(ProductTransaction::find($transaction->id))->toBeNull();
    expect($this->product->fresh()->stock)->toBe(50);
});

test('admin can delete transaction without restoring stock if requested', function () {
    $service = app(ProductTransactionService::class);
    $transaction = $service->createTransaction($this->warga, $this->product, 5);

    expect($this->product->fresh()->stock)->toBe(45);

    $response = $this->actingAs($this->admin)
        ->delete(route('admin.transactions.destroy', $transaction->uuid), [
            'restore_stock' => false,
        ]);

    $response->assertRedirect();
    expect(ProductTransaction::find($transaction->id))->toBeNull();
    expect($this->product->fresh()->stock)->toBe(45);
});

test('deleting a transaction deletes uploaded proof files from storage', function () {
    $file = UploadedFile::fake()->create('bukti.jpg', 100, 'image/jpeg');
    $proofPath = $file->store('event_proofs', 'public');

    Storage::disk('public')->assertExists($proofPath);

    $transaction = ProductTransaction::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $this->warga->id,
        'product_id' => $this->product->id,
        'quantity' => 2,
        'unit_price' => 15000,
        'total_revenue' => 30000,
        'status' => TransactionStatusEnum::PAYMENT_SUBMITTED,
        'proof_file' => $proofPath,
    ]);

    $this->actingAs($this->admin)
        ->delete(route('admin.transactions.destroy', $transaction->uuid));

    expect(ProductTransaction::find($transaction->id))->toBeNull();
    Storage::disk('public')->assertMissing($proofPath);
});

test('non-admin user cannot delete a transaction', function () {
    $service = app(ProductTransactionService::class);
    $transaction = $service->createTransaction($this->warga, $this->product, 2);

    $response = $this->actingAs($this->warga)
        ->delete(route('admin.transactions.destroy', $transaction->uuid));

    $response->assertRedirect(route('warga.marketplace.index'));
    expect(ProductTransaction::find($transaction->id))->not->toBeNull();
});

test('admin can bulk delete multiple transactions', function () {
    $service = app(ProductTransactionService::class);
    $tx1 = $service->createTransaction($this->warga, $this->product, 3);
    $tx2 = $service->createTransaction($this->warga, $this->product, 4);

    expect($this->product->fresh()->stock)->toBe(43);

    $response = $this->actingAs($this->admin)
        ->post(route('admin.transactions.bulk-destroy'), [
            'uuids' => [$tx1->uuid, $tx2->uuid],
            'restore_stock' => true,
        ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    expect(ProductTransaction::whereIn('id', [$tx1->id, $tx2->id])->count())->toBe(0);
    expect($this->product->fresh()->stock)->toBe(50);
});
