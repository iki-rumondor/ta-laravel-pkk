<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\PkkActivity;
use App\Models\Product;
use App\Services\ProductTransactionService;
use App\Services\RecommendationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class MarketplaceController extends Controller
{
    public function __construct(
        protected RecommendationService $recommendationService
    ) {}

    /**
     * Public landing page for unauthenticated visitors.
     * Authenticated users are redirected to their respective panel.
     */
    public function landing(Request $request): Response|RedirectResponse
    {
        if (Auth::check()) {
            /** @var \App\Models\User $user */
            $user = Auth::user();
            if ($user->isAdmin()) {
                return redirect()->route('admin.dashboard');
            } elseif ($user->isKader()) {
                return redirect()->route('kader.dashboard');
            }
            return redirect()->route('warga.marketplace.index');
        }

        $search = $request->query('search');
        $categorySlug = $request->query('category');

        $categories = Category::all();

        $products = Product::query()
            ->with(['shop', 'category'])
            ->where('stock', '>', 0)
            ->when($search, function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%");
            })
            ->when($categorySlug, function ($q) use ($categorySlug) {
                $q->whereHas('category', function ($catQuery) use ($categorySlug) {
                    $catQuery->where('slug', $categorySlug);
                });
            })
            ->latest()
            ->paginate(12)
            ->withQueryString();

        $activities = PkkActivity::query()
            ->with(['createdUser'])
            ->latest('start_time')
            ->take(6)
            ->get();

        return Inertia::render('Marketplace/Index', [
            'products' => $products,
            'categories' => $categories,
            'activities' => $activities,
            'filters' => [
                'search' => $search ?? '',
                'category' => $categorySlug ?? '',
            ],
        ]);
    }

    /**
     * Authenticated catalog page for logged-in users.
     */
    public function index(Request $request): Response
    {
        $search = $request->query('search');
        $categorySlug = $request->query('category');

        $categories = Category::all();

        if ($categorySlug === 'rekomendasi') {
            /** @var \App\Models\User $user */
            $user = Auth::user();
            $recommendedCollection = $this->recommendationService->getUserPersonalizedRecommendations($user, 10);

            if ($search) {
                $recommendedCollection = $recommendedCollection->filter(function ($item) use ($search) {
                    return stripos($item->name, $search) !== false || stripos($item->description ?? '', $search) !== false;
                })->values();
            }

            $products = new \Illuminate\Pagination\LengthAwarePaginator(
                $recommendedCollection,
                $recommendedCollection->count(),
                12,
                1,
                ['path' => route('warga.marketplace.index'), 'query' => $request->query()]
            );
        } else {
            $products = Product::query()
                ->with(['shop', 'category'])
                ->where('stock', '>', 0)
                ->when($search, function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%");
                })
                ->when($categorySlug, function ($q) use ($categorySlug) {
                    $q->whereHas('category', function ($catQuery) use ($categorySlug) {
                        $catQuery->where('slug', $categorySlug);
                    });
                })
                ->latest()
                ->paginate(12)
                ->withQueryString();
        }

        return Inertia::render('Marketplace/Catalog', [
            'products' => $products,
            'categories' => $categories,
            'filters' => [
                'search' => $search ?? '',
                'category' => $categorySlug ?? '',
            ],
        ]);
    }


    public function show(Product $product, ProductTransactionService $transactionService): Response
    {
        $transactionService->sweepExpiredTransactions(productId: $product->id);
        $product->refresh();
        $product->load(['shop', 'category']);

        $similarProducts = $this->recommendationService->getSimilarProducts($product, 10);

        return Inertia::render('Marketplace/Show', [
            'product' => $product,
            'similarProducts' => $similarProducts,
        ]);
    }
}

