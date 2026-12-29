<?php

use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\AdminDashboardController;

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\GuideController;
use App\Http\Controllers\MarketplaceController;
use App\Http\Controllers\PkkActivityController;
use App\Http\Controllers\ProductTransactionController;
use App\Http\Controllers\ShopController;
use App\Http\Middleware\EnsureIsAdmin;
use App\Http\Middleware\EnsureIsKader;
use App\Http\Middleware\EnsureIsWarga;
use Illuminate\Support\Facades\Route;

// Public landing page for guests & visitors (Marketplace & Blog Kegiatan PKK)
Route::get('/', [MarketplaceController::class, 'landing'])->name('home');
Route::get('/kegiatan/{pkkActivity:uuid}', [PkkActivityController::class, 'publicShow'])->name('public.activities.show');

// Dynamic Storage Server (Fallback untuk Shared Hosting tanpa Symlink / tanpa folder public)
Route::get('/storage/{path}', function (string $path) {
    $cleanPath = ltrim($path, '/');
    $filePath = storage_path('app/public/' . $cleanPath);
    if (!file_exists($filePath) || !is_file($filePath)) {
        abort(404);
    }
    return response()->file($filePath, [
        'Cache-Control' => 'public, max-age=31536000',
    ]);
})->where('path', '.*')->name('storage.serve');
// Custom Hosting Expired Notice Page (Static Notice)
Route::get('/perpanjang-hosting', function () {
    $dateStr = config('app.hosting_expiration_date');
    $formattedDate = filled($dateStr)
        ? \Illuminate\Support\Carbon::parse($dateStr)->locale('id')->isoFormat('D MMMM YYYY')
        : '-';

    return Inertia\Inertia::render('HostingExpired', [
        'expirationDate' => $formattedDate,
    ]);
})->name('hosting.expired');

// Auth routes (guest only)
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store']);
    Route::get('/register', [RegisterController::class, 'create'])->name('register');
    Route::post('/register', [RegisterController::class, 'store']);
    Route::post('/register/quick-demo', [RegisterController::class, 'quickDemo'])->name('register.quick-demo');
});

use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ProfileController;

Route::middleware('auth')->group(function () {
    // Logout, Profile, & Notification routes accessible by any authenticated role
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');
    Route::get('/profile', [ProfileController::class, 'show'])->name('profile.show');
    Route::post('/profile/password', [ProfileController::class, 'updatePassword'])->name('profile.password.update');
    Route::get('/notifications', [NotificationController::class, 'index'])->name('notifications.index');

    // ═════════════════════════════════════════════════════════════
    // 1. ADMIN ROLE ROUTES (/admin/*) — EnsureIsAdmin
    // ═════════════════════════════════════════════════════════════
    Route::prefix('admin')->name('admin.')->middleware(EnsureIsAdmin::class)->group(function () {
        Route::get('/guide', [AdminDashboardController::class, 'guideIndex'])->name('guide');
        Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
        Route::get('/notifications', [NotificationController::class, 'adminNotificationsIndex'])->name('notifications.index');
        
        // Admin Rekber Transactions Management
        Route::get('/transactions', [AdminDashboardController::class, 'transactionsIndex'])->name('transactions.index');
        Route::delete('/transactions/{transaction:uuid}', [ProductTransactionController::class, 'destroy'])->name('transactions.destroy');
        Route::post('/transactions/bulk-destroy', [ProductTransactionController::class, 'bulkDestroy'])->name('transactions.bulk-destroy');
        
        // Admin Kader PKK Management
        Route::get('/kaders', [AdminDashboardController::class, 'kadersIndex'])->name('kaders.index');
        Route::post('/kaders', [AdminDashboardController::class, 'kaderStore'])->name('kaders.store');
        Route::put('/kaders/{kader:uuid}', [AdminDashboardController::class, 'kaderUpdate'])->name('kaders.update');
        Route::delete('/kaders/{kader:uuid}', [AdminDashboardController::class, 'kaderDestroy'])->name('kaders.destroy');

        Route::get('/shops', [AdminDashboardController::class, 'shopsIndex'])->name('shops.index');
        Route::post('/shops/{shop}/verify', [AdminDashboardController::class, 'verifyShop'])->name('shops.verify');

        // Admin Category Management
        Route::get('/categories', [CategoryController::class, 'index'])->name('categories.index');
        Route::post('/categories', [CategoryController::class, 'store'])->name('categories.store');
        Route::put('/categories/{category:uuid}', [CategoryController::class, 'update'])->name('categories.update');
        Route::delete('/categories/{category:uuid}', [CategoryController::class, 'destroy'])->name('categories.destroy');

        // Admin Activity Management (Input Agenda Kegiatan & Verification)
        Route::get('/activities', [AdminDashboardController::class, 'activitiesIndex'])->name('activities.index');
        Route::get('/activities/create', [AdminDashboardController::class, 'activityCreate'])->name('activities.create');
        Route::post('/activities', [AdminDashboardController::class, 'activityStore'])->name('activities.store');
        Route::get('/activities/{pkkActivity:uuid}', [AdminDashboardController::class, 'activityShow'])->name('activities.show');
        Route::post('/activity-attendances/{attendance}/approve', [AdminDashboardController::class, 'approveAttendance'])->name('activities.approve-attendance');

        // Admin PDF Report Generation
        Route::get('/reports', [\App\Http\Controllers\AdminReportController::class, 'index'])->name('reports.index');
        Route::get('/reports/activity-attendance/pdf', [\App\Http\Controllers\AdminReportController::class, 'activityAttendancePdf'])->name('reports.activity-attendance.pdf');
        Route::get('/reports/sales-summary/pdf', [\App\Http\Controllers\AdminReportController::class, 'salesSummaryPdf'])->name('reports.sales-summary.pdf');
        Route::get('/reports/kaders/pdf', [\App\Http\Controllers\AdminReportController::class, 'kadersPdf'])->name('reports.kaders.pdf');
        Route::get('/reports/products/pdf', [\App\Http\Controllers\AdminReportController::class, 'productsPdf'])->name('reports.products.pdf');
    });




    // ═════════════════════════════════════════════════════════════
    // 2. WARGA / BUYER ROLE ROUTES (/warga/*) — EnsureIsWarga
    // ═════════════════════════════════════════════════════════════
    Route::prefix('warga')->name('warga.')->middleware(EnsureIsWarga::class)->group(function () {
        Route::get('/guide', [GuideController::class, 'wargaIndex'])->name('guide');
        Route::get('/marketplace', [MarketplaceController::class, 'index'])->name('marketplace.index');
        Route::get('/marketplace/products/{product}', [MarketplaceController::class, 'show'])->name('marketplace.show');
        Route::get('/marketplace/checkout/{product}', [ProductTransactionController::class, 'checkout'])->name('marketplace.checkout');
        Route::post('/marketplace/transactions', [ProductTransactionController::class, 'store'])->name('transactions.store');
        
        Route::get('/orders', [ProductTransactionController::class, 'index'])->name('orders.index');
        Route::get('/orders/{transaction:uuid}', [ProductTransactionController::class, 'show'])->name('orders.show');
        Route::post('/orders/{transaction:uuid}/proof', [ProductTransactionController::class, 'uploadProof'])->name('orders.upload-proof');
        Route::post('/orders/{transaction:uuid}/confirm-received', [ProductTransactionController::class, 'confirmReceived'])->name('orders.confirm-received');
        Route::post('/orders/{transaction:uuid}/cancel', [ProductTransactionController::class, 'cancel'])->name('orders.cancel');
    });

    // ═════════════════════════════════════════════════════════════
    // 3. KADER ROLE ROUTES (/kader/*) — EnsureIsKader
    // ═════════════════════════════════════════════════════════════
    Route::prefix('kader')->name('kader.')->middleware(EnsureIsKader::class)->group(function () {
        Route::get('/guide', [GuideController::class, 'kaderIndex'])->name('guide');
        
        // Agenda Kegiatan PKK & Presensi Kader
        Route::get('/activities', [PkkActivityController::class, 'index'])->name('activities.index');
        Route::get('/activities/create', [PkkActivityController::class, 'create'])->name('activities.create');
        Route::post('/activities', [PkkActivityController::class, 'store'])->name('activities.store');
        Route::get('/activities/{pkkActivity}', [PkkActivityController::class, 'show'])->name('activities.show');
        Route::get('/activities/{pkkActivity}/attend', [PkkActivityController::class, 'attendForm'])->name('activities.attend-form');
        Route::post('/activities/{pkkActivity}/attend', [PkkActivityController::class, 'attend'])->name('activities.attend');

        // Usaha UP2K Toko Kader
        Route::get('/dashboard', [ShopController::class, 'sellerDashboard'])->name('dashboard');
        Route::post('/toggle-online', [ShopController::class, 'toggleOnline'])->name('toggle-online');
        Route::post('/shop/image', [ShopController::class, 'updateShopImage'])->name('shop.update-image');
        Route::get('/register-shop', [ShopController::class, 'registerForm'])->name('register-shop');
        Route::post('/register-shop', [ShopController::class, 'store'])->name('store-shop');

        // Produk Jualan Toko Kader
        Route::get('/products', [ShopController::class, 'productsIndex'])->name('products.index');
        Route::get('/products/create', [ShopController::class, 'productCreate'])->name('products.create');
        Route::post('/products', [ShopController::class, 'storeProduct'])->name('products.store');
        Route::get('/products/{product:uuid}/edit', [ShopController::class, 'productEdit'])->name('products.edit');
        Route::post('/products/{product:uuid}', [ShopController::class, 'updateProduct'])->name('products.update');
        Route::delete('/products/{product:uuid}', [ShopController::class, 'destroyProduct'])->name('products.destroy');

        // Orderan Masuk Toko Kader & Processing Actions
        Route::get('/orders', [ShopController::class, 'ordersIndex'])->name('orders.index');
        Route::get('/orders/{transaction:uuid}', [ProductTransactionController::class, 'show'])->name('orders.show');
        Route::post('/orders/{transaction:uuid}/seller-confirm', [ProductTransactionController::class, 'sellerConfirmStock'])->name('orders.seller-confirm');
        Route::post('/orders/{transaction:uuid}/confirm-delivery', [ProductTransactionController::class, 'confirmDelivery'])->name('orders.confirm-delivery');
    });

    // ═════════════════════════════════════════════════════════════
    // 4. SHARED ACTION ENDPOINTS (Admin Rekber Processing)
    // ═════════════════════════════════════════════════════════════
    Route::middleware(EnsureIsAdmin::class)->group(function () {
        Route::post('/admin/orders/{transaction:uuid}/verify-payment', [ProductTransactionController::class, 'verifyAdminPayment'])->name('admin.orders.verify-payment');
        Route::post('/admin/orders/{transaction:uuid}/disburse', [ProductTransactionController::class, 'disburseToSeller'])->name('admin.orders.disburse');
        Route::post('/admin/orders/{transaction:uuid}/refund', [ProductTransactionController::class, 'refundToBuyer'])->name('admin.orders.refund');
        Route::post('/admin/orders/{transaction:uuid}/cancel', [ProductTransactionController::class, 'adminCancel'])->name('admin.orders.cancel');
    });
});
