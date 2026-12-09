<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\StoreShopRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Category;
use App\Models\Product;
use App\Models\Shop;
use App\Models\User;
use App\Services\FileStorageService;
use App\Services\ProductTransactionService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class ShopController extends Controller
{
    public function sellerDashboard(): Response
    {
        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();
        $user->load('shop.products');

        $productsCount = $shop ? $shop->products()->count() : 0;
        $completedOrdersCount = $shop ? \App\Models\ProductTransaction::whereHas('product', function ($q) use ($shop) {
            $q->where('shop_id', $shop->id);
        })->where('status', \App\Enums\TransactionStatusEnum::COMPLETED->value)->count() : 0;
        $totalActivitiesCount = \App\Models\PkkActivity::count();

        return Inertia::render('Seller/Dashboard', [
            'shop' => $shop,
            'metrics' => [
                'productsCount' => $productsCount,
                'completedOrdersCount' => $completedOrdersCount,
                'totalActivitiesCount' => $totalActivitiesCount,
            ],
        ]);
    }

    public function ordersIndex(Request $request, ProductTransactionService $service): Response|RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();

        if ($shop) {
            $service->sweepExpiredTransactions(shopId: $shop->id);
        }

        $transactions = \App\Models\ProductTransaction::query()
            ->with(['product.shop', 'user'])
            ->whereHas('product', function ($pQuery) use ($shop) {
                $pQuery->where('shop_id', $shop->id);
            })
            ->latest()
            ->paginate(10);

        return Inertia::render('Seller/Orders/Index', [
            'transactions' => $transactions,
            'shop' => $shop,
        ]);
    }

    public function toggleOnline(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();

        $newStatus = $request->has('is_online')
            ? $request->boolean('is_online')
            : !$shop->isOnline();

        $shop->update([
            'is_online' => $newStatus,
            'last_active_at' => $newStatus ? now() : $shop->last_active_at,
        ]);

        $statusText = $newStatus ? 'ONLINE (Siap Terima Pesanan)' : 'OFFLINE (Tutup Sementara)';
        return back()->with('success', "Status toko berhasil diubah menjadi {$statusText}.");
    }

    public function updateShopImage(Request $request, FileStorageService $storage): RedirectResponse
    {
        $request->validate([
            'shop_image' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
        ]);

        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();

        $imagePath = $storage->upload($request->file('shop_image'), 'shops');
        $shop->update([
            'shop_image' => $imagePath,
        ]);

        return back()->with('success', 'Foto Sampul Toko UP2K berhasil diperbarui!');
    }

    public function registerForm(): RedirectResponse
    {
        // No manual registration needed — all Kader automatically have shop access
        return redirect()->route('kader.products.index');
    }

    public function store(StoreShopRequest $request, FileStorageService $storage): RedirectResponse
    {
        // No manual registration needed — all Kader automatically have shop access
        return redirect()->route('kader.products.index');
    }

    public function productsIndex(): Response|RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();

        $products = Product::query()
            ->with(['category', 'shop'])
            ->where('shop_id', $shop->id)
            ->latest()
            ->paginate(10);

        return Inertia::render('Seller/Products/Index', [
            'products' => $products,
        ]);
    }

    public function productCreate(): Response|RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();

        return Inertia::render('Seller/Products/Form', [
            'categories' => Category::all(),
        ]);
    }

    public function storeProduct(StoreProductRequest $request, FileStorageService $storage): RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();

        $validated = $request->validated();

        $imagePath = $storage->upload($request->file('image'), 'products');

        Product::create([
            'shop_id' => $shop->id,
            'category_id' => $validated['category_id'],
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'price' => $validated['price'],
            'stock' => $validated['stock'],
            'unit' => $validated['unit'],
            'image' => $imagePath,
        ]);

        return redirect()->route('kader.products.index')->with('success', 'Produk UP2K berhasil ditambahkan.');
    }

    public function productEdit(Product $product): Response|RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();

        if ($product->shop_id !== $shop->id) {
            abort(403, 'Anda tidak memiliki hak untuk mengedit produk ini.');
        }

        return Inertia::render('Seller/Products/Form', [
            'product' => $product,
            'categories' => Category::all(),
        ]);
    }

    public function updateProduct(UpdateProductRequest $request, Product $product, FileStorageService $storage): RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();

        if ($product->shop_id !== $shop->id) {
            abort(403, 'Anda tidak memiliki hak untuk memperbarui produk ini.');
        }

        $validated = $request->validated();

        if ($request->hasFile('image')) {
            $validated['image'] = $storage->upload($request->file('image'), 'products');
        } else {
            unset($validated['image']);
        }

        $product->update($validated);

        return redirect()->route('kader.products.index')->with('success', 'Produk UP2K berhasil diperbarui.');
    }

    public function destroyProduct(Product $product): RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $shop = $user->getOrCreateShop();

        if ($product->shop_id !== $shop->id) {
            abort(403, 'Anda tidak memiliki hak untuk menghapus produk ini.');
        }

        $product->delete();

        return redirect()->route('kader.products.index')->with('success', 'Produk UP2K berhasil dihapus.');
    }
}
