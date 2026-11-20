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
        'username' => 'admindesa_exp',
        'password' => Hash::make('password'),
        'role' => RoleEnum::ADMIN,
    ]);

    $this->warga = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Warga Test',
        'username' => 'wargatest_exp',
        'password' => Hash::make('password'),
        'role' => RoleEnum::WARGA,
    ]);

    $this->otherWarga = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Warga Lain',
        'username' => 'wargalain_exp',
        'password' => Hash::make('password'),
        'role' => RoleEnum::WARGA,
    ]);

    $this->kader = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kader Seller',
        'username' => 'kaderseller_exp',
        'password' => Hash::make('password'),
        'role' => RoleEnum::KADER,
    ]);

    $this->shop = Shop::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $this->kader->id,
        'name' => 'Toko UP2K Exp',
        'owner_name' => 'Ibu Kader',
        'pokja_category' => PokjaTypeEnum::POKJA_2,
        'address' => 'RT 01 RW 02',
        'phone_number' => '081234567890',
        'shop_image' => 'shop.jpg',
        'is_verified' => true,
    ]);

    $this->category = Category::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kuliner Exp',
        'slug' => 'kuliner-exp',
    ]);

    $this->product = Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $this->shop->id,
        'category_id' => $this->category->id,
        'name' => 'Kue Tradisional Exp',
        'price' => 15000,
        'stock' => 20,
        'unit' => 'pcs',
        'image' => 'kue.jpg',
    ]);
});

afterEach(function () {
    $this->travelBack();
});

function fakePngUpload(string $name = 'struk.png'): UploadedFile
{
    $pngBinary = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');

    return UploadedFile::fake()->createWithContent($name, $pngBinary);
}

test('expires_at is persisted and updated across transaction lifecycle stages', function () {
    $service = app(ProductTransactionService::class);

    $tx = $service->createTransaction($this->warga, $this->product, 2);
    expect($tx->fresh()->expires_at)->not->toBeNull();
    expect($tx->fresh()->expires_at->greaterThan(now()->addMinutes(9)))->toBeTrue();

    $service->confirmSellerStock($tx);
    expect($tx->fresh()->status)->toBe(TransactionStatusEnum::SELLER_CONFIRMED);
    expect($tx->fresh()->expires_at)->not->toBeNull();
    expect($tx->fresh()->expires_at->greaterThan(now()->addMinutes(9)))->toBeTrue();

    $service->submitWargaPayment($tx, 'event_proofs/struk.png');
    expect($tx->fresh()->status)->toBe(TransactionStatusEnum::PAYMENT_SUBMITTED);
    expect($tx->fresh()->expires_at)->toBeNull();

    $service->verifyAdminPayment($tx);
    expect($tx->fresh()->status)->toBe(TransactionStatusEnum::PAID_TO_ADMIN);
    expect($tx->fresh()->expires_at)->not->toBeNull();
    expect($tx->fresh()->expires_at->greaterThan(now()->addMinutes(110)))->toBeTrue();

    $service->confirmSellerDelivery($tx, 'delivery_proofs/delivery.png');
    expect($tx->fresh()->status)->toBe(TransactionStatusEnum::DELIVERED);
    expect($tx->fresh()->expires_at)->toBeNull();
});

test('pending_seller_confirmation auto-expires after 10 minutes across order, list, and notification routes without double restoring stock', function (string $roleAttr, string $routeName, bool $withUuid) {
    $service = app(ProductTransactionService::class);
    $tx = $service->createTransaction($this->warga, $this->product, 4);

    expect($this->product->fresh()->stock)->toBe(16);
    expect($tx->fresh()->expires_at)->not->toBeNull();

    $this->travel(10)->minutes();

    $url = $withUuid ? route($routeName, $tx->uuid) : route($routeName);
    $actor = $this->{$roleAttr};

    $this->actingAs($actor)->get($url)->assertOk();

    $freshTx = $tx->fresh();
    expect($freshTx->status)->toBe(TransactionStatusEnum::CANCELLED_TIMEOUT);
    expect($freshTx->expires_at)->toBeNull();
    expect($this->product->fresh()->stock)->toBe(20);

    // Repeated visits or timeout checks must not restore stock again
    $this->actingAs($actor)->get($url)->assertOk();
    $service->check10MinTimeouts($freshTx);
    expect($this->product->fresh()->stock)->toBe(20);
})->with([
    'warga order show' => ['warga', 'warga.orders.show', true],
    'warga orders index' => ['warga', 'warga.orders.index', false],
    'kader orders index' => ['kader', 'kader.orders.index', false],
    'admin transactions index' => ['admin', 'admin.transactions.index', false],
    'warga notifications index' => ['warga', 'notifications.index', false],
    'admin notifications index' => ['admin', 'admin.notifications.index', false],
]);

test('seller_confirmed auto-expires after 10 minutes and restores stock once', function () {
    $service = app(ProductTransactionService::class);
    $tx = $service->createTransaction($this->warga, $this->product, 3);
    $service->confirmSellerStock($tx);

    expect($this->product->fresh()->stock)->toBe(17);
    expect($tx->fresh()->status)->toBe(TransactionStatusEnum::SELLER_CONFIRMED);
    expect($tx->fresh()->expires_at)->not->toBeNull();

    $this->travel(10)->minutes();

    $this->actingAs($this->warga)
        ->get(route('warga.orders.show', $tx->uuid))
        ->assertOk();

    $freshTx = $tx->fresh();
    expect($freshTx->status)->toBe(TransactionStatusEnum::CANCELLED_TIMEOUT);
    expect($freshTx->expires_at)->toBeNull();
    expect($this->product->fresh()->stock)->toBe(20);
});

test('paid_to_admin auto-expires after 2 hours into refund_pending and refundToWarga does not double-restore stock', function () {
    $service = app(ProductTransactionService::class);
    $tx = $service->createTransaction($this->warga, $this->product, 5);
    $service->confirmSellerStock($tx);
    $service->submitWargaPayment($tx, 'event_proofs/struk.png');
    $service->verifyAdminPayment($tx);

    expect($this->product->fresh()->stock)->toBe(15);
    expect($tx->fresh()->status)->toBe(TransactionStatusEnum::PAID_TO_ADMIN);
    expect($tx->fresh()->expires_at)->not->toBeNull();

    $this->travel(2)->hours();

    $this->actingAs($this->admin)
        ->get(route('admin.transactions.index'))
        ->assertOk();

    $freshTx = $tx->fresh();
    expect($freshTx->status)->toBe(TransactionStatusEnum::REFUND_PENDING);
    expect($freshTx->refund_requested_at)->not->toBeNull();
    expect($freshTx->expires_at)->toBeNull();
    expect($this->product->fresh()->stock)->toBe(20);

    // Admin subsequently completes the refund; stock must remain 20
    $service->refundToWarga($freshTx, 'refund_proofs/refund.png', 'SLA pengantaran terlewati');
    expect($freshTx->fresh()->status)->toBe(TransactionStatusEnum::REFUNDED_TO_BUYER);
    expect($this->product->fresh()->stock)->toBe(20);
});

test('expired seller confirmation action is rejected and cancels transaction', function () {
    $service = app(ProductTransactionService::class);
    $tx = $service->createTransaction($this->warga, $this->product, 2);

    $this->travel(10)->minutes();

    $response = $this->actingAs($this->kader)
        ->post(route('kader.orders.seller-confirm', $tx->uuid));

    $response->assertRedirect();
    $response->assertSessionHas('error');

    expect($tx->fresh()->status)->toBe(TransactionStatusEnum::CANCELLED_TIMEOUT);
    expect($tx->fresh()->expires_at)->toBeNull();
    expect($this->product->fresh()->stock)->toBe(20);
});

test('expired warga uploadProof action is rejected without leaving orphaned file in storage', function () {
    $service = app(ProductTransactionService::class);
    $tx = $service->createTransaction($this->warga, $this->product, 2);
    $service->confirmSellerStock($tx);

    $this->travel(10)->minutes();

    $response = $this->actingAs($this->warga)
        ->post(route('warga.orders.upload-proof', $tx->uuid), [
            'proof_file' => fakePngUpload('struk.png'),
        ]);

    $response->assertRedirect();
    $response->assertSessionHas('error');

    $freshTx = $tx->fresh();
    expect($freshTx->status)->toBe(TransactionStatusEnum::CANCELLED_TIMEOUT);
    expect($freshTx->proof_file)->toBeNull();
    expect($freshTx->expires_at)->toBeNull();
    expect($this->product->fresh()->stock)->toBe(20);
    expect(Storage::disk('public')->allFiles('event_proofs'))->toBeEmpty();
});

test('expired kader confirmDelivery action is rejected without leaving orphaned file in storage', function () {
    $service = app(ProductTransactionService::class);
    $tx = $service->createTransaction($this->warga, $this->product, 2);
    $service->confirmSellerStock($tx);
    $service->submitWargaPayment($tx, 'event_proofs/struk.png');
    $service->verifyAdminPayment($tx);

    $this->travel(2)->hours();

    $response = $this->actingAs($this->kader)
        ->post(route('kader.orders.confirm-delivery', $tx->uuid), [
            'delivery_proof' => fakePngUpload('serah_terima.png'),
        ]);

    $response->assertRedirect();
    $response->assertSessionHas('error');

    $freshTx = $tx->fresh();
    expect($freshTx->status)->toBe(TransactionStatusEnum::REFUND_PENDING);
    expect($freshTx->delivery_proof)->toBeNull();
    expect($freshTx->expires_at)->toBeNull();
    expect($this->product->fresh()->stock)->toBe(20);
    expect(Storage::disk('public')->allFiles('delivery_proofs'))->toBeEmpty();
});

test('legacy rows with null expires_at expire via timestamp fallback while non-timed statuses never expire', function () {
    $service = app(ProductTransactionService::class);

    // Simulate legacy rows created before expires_at was fillable
    $legacyExpired = ProductTransaction::create([
        'user_id' => $this->warga->id,
        'product_id' => $this->product->id,
        'quantity' => 3,
        'unit_price' => 15000,
        'total_revenue' => 45000,
        'status' => TransactionStatusEnum::PENDING_SELLER_CONFIRMATION,
    ]);
    $legacyExpired->forceFill(['expires_at' => null])->save();
    ProductTransaction::where('id', $legacyExpired->id)->update([
        'created_at' => now()->subMinutes(15),
        'updated_at' => now()->subMinutes(15),
    ]);
    $this->product->decrement('stock', 3);

    $nonTimedTx = ProductTransaction::create([
        'user_id' => $this->warga->id,
        'product_id' => $this->product->id,
        'quantity' => 2,
        'unit_price' => 15000,
        'total_revenue' => 30000,
        'status' => TransactionStatusEnum::PAYMENT_SUBMITTED,
        'proof_file' => 'event_proofs/submitted.png',
    ]);
    ProductTransaction::where('id', $nonTimedTx->id)->update([
        'created_at' => now()->subDays(2),
        'updated_at' => now()->subDays(2),
    ]);
    $this->product->decrement('stock', 2);

    expect($this->product->fresh()->stock)->toBe(15);

    $swept = $service->sweepExpiredTransactions();
    expect($swept)->toBe(1);

    expect($legacyExpired->fresh()->status)->toBe(TransactionStatusEnum::CANCELLED_TIMEOUT);
    expect($nonTimedTx->fresh()->status)->toBe(TransactionStatusEnum::PAYMENT_SUBMITTED);
    expect($this->product->fresh()->stock)->toBe(18);
});

test('stock locked by expired order is released so another buyer can checkout', function () {
    $this->product->update(['stock' => 5]);
    $service = app(ProductTransactionService::class);

    // First buyer locks all 5 remaining units
    $expiredOrder = $service->createTransaction($this->warga, $this->product, 5);
    expect($this->product->fresh()->stock)->toBe(0);

    $this->travel(10)->minutes();

    // Another buyer checks out 3 units via HTTP POST; expired order must release stock first
    $response = $this->actingAs($this->otherWarga)
        ->post(route('warga.transactions.store'), [
            'product_id' => $this->product->id,
            'quantity' => 3,
        ]);

    $response->assertRedirect();
    $response->assertSessionHasNoErrors();

    expect($expiredOrder->fresh()->status)->toBe(TransactionStatusEnum::CANCELLED_TIMEOUT);
    expect($this->product->fresh()->stock)->toBe(2);
});
