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

beforeEach(function () {
    $this->admin = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Admin Desa',
        'username' => 'admindesa_cancel',
        'password' => Hash::make('password'),
        'role' => RoleEnum::ADMIN,
    ]);

    $this->warga = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Warga Test',
        'username' => 'wargatest_cancel',
        'password' => Hash::make('password'),
        'role' => RoleEnum::WARGA,
    ]);

    $this->kader = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kader Seller',
        'username' => 'kaderseller_cancel',
        'password' => Hash::make('password'),
        'role' => RoleEnum::KADER,
    ]);

    $this->shop = Shop::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $this->kader->id,
        'name' => 'Toko UP2K Cancel',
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
        'slug' => 'makanan-ringan-cancel',
    ]);

    $this->product = Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $this->shop->id,
        'category_id' => $this->category->id,
        'name' => 'Keripik Pisang',
        'price' => 20000,
        'stock' => 30,
        'unit' => 'bungkus',
        'image' => 'keripik.jpg',
    ]);
});

test('admin can cancel paid_to_admin order, restore stock, and move status to refund_pending', function () {
    $service = app(ProductTransactionService::class);
    $transaction = $service->createTransaction($this->warga, $this->product, 4);
    $service->confirmSellerStock($transaction);
    $service->submitWargaPayment($transaction, 'proofs/struk.jpg');
    $service->verifyAdminPayment($transaction);

    expect($transaction->fresh()->status)->toBe(TransactionStatusEnum::PAID_TO_ADMIN);
    expect($this->product->fresh()->stock)->toBe(26);

    $reason = 'Penjual tidak mengirimkan pesanan dalam waktu yang wajar.';

    $response = $this->actingAs($this->admin)
        ->post(route('admin.orders.cancel', $transaction->uuid), [
            'admin_notes' => $reason,
        ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    $freshTx = $transaction->fresh();
    expect($freshTx->status)->toBe(TransactionStatusEnum::REFUND_PENDING);
    expect($freshTx->admin_notes)->toBe($reason);
    expect($freshTx->refund_requested_at)->not->toBeNull();
    expect($freshTx->expires_at)->toBeNull();
    expect($this->product->fresh()->stock)->toBe(30);
});

test('admin cannot cancel order that is not in paid_to_admin status', function () {
    $service = app(ProductTransactionService::class);
    $transaction = $service->createTransaction($this->warga, $this->product, 2);

    expect($transaction->fresh()->status)->toBe(TransactionStatusEnum::PENDING_SELLER_CONFIRMATION);
    expect($this->product->fresh()->stock)->toBe(28);

    $response = $this->actingAs($this->admin)
        ->post(route('admin.orders.cancel', $transaction->uuid), [
            'admin_notes' => 'Tidak valid',
        ]);

    $response->assertRedirect();
    $response->assertSessionHas('error');

    expect($transaction->fresh()->status)->toBe(TransactionStatusEnum::PENDING_SELLER_CONFIRMATION);
    expect($this->product->fresh()->stock)->toBe(28);
});

test('non-admin user cannot access admin cancel order endpoint', function () {
    $service = app(ProductTransactionService::class);
    $transaction = $service->createTransaction($this->warga, $this->product, 1);
    $service->confirmSellerStock($transaction);
    $service->submitWargaPayment($transaction, 'proofs/struk.jpg');
    $service->verifyAdminPayment($transaction);

    $this->actingAs($this->warga)
        ->post(route('admin.orders.cancel', $transaction->uuid))
        ->assertRedirect(route('warga.marketplace.index'));

    $this->actingAs($this->kader)
        ->postJson(route('admin.orders.cancel', $transaction->uuid))
        ->assertForbidden();

    expect($transaction->fresh()->status)->toBe(TransactionStatusEnum::PAID_TO_ADMIN);
});

test('admin transactions index includes ready_delivery filter and count', function () {
    $service = app(ProductTransactionService::class);

    $txReady = $service->createTransaction($this->warga, $this->product, 1);
    $service->confirmSellerStock($txReady);
    $service->submitWargaPayment($txReady, 'proofs/struk1.jpg');
    $service->verifyAdminPayment($txReady);

    $txPending = $service->createTransaction($this->warga, $this->product, 1);

    $response = $this->actingAs($this->admin)
        ->get(route('admin.transactions.index', ['tab' => 'ready_delivery']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('Admin/Transactions/Index')
        ->where('currentTab', 'ready_delivery')
        ->where('counts.ready_delivery', 1)
        ->has('transactions.data', 1)
        ->where('transactions.data.0.uuid', $txReady->uuid)
    );
});
