<?php

namespace App\Services;

use App\Models\Product;
use App\Models\ProductTransaction;
use App\Models\User;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;

class RecommendationService
{
    /**
     * Bobot Fitur Vector Space Model
     */
    private const WEIGHT_CATEGORY = 0.35;
    private const WEIGHT_POKJA = 0.25;
    private const WEIGHT_PRICE = 0.20;
    private const WEIGHT_TEXT = 0.20;

    /**
     * Mengambil Top-N produk serupa dengan target produk menggunakan Cosine Similarity.
     */

    public function getSimilarProducts(Product $targetProduct, int $limit = 10): Collection
    {
        $cacheKey = "recommendation_similar_{$targetProduct->id}_limit_{$limit}";

        $cachedScores = Cache::remember($cacheKey, 3600, function () use ($targetProduct, $limit) {
            $candidates = Product::query()
                ->with(['shop', 'category'])
                ->where('id', '!=', $targetProduct->id)
                ->where('stock', '>', 0)
                ->get();

            if ($candidates->isEmpty()) {
                return [];
            }

            $targetProduct->loadMissing(['shop', 'category']);

            $scored = $candidates->map(function (Product $candidate) use ($targetProduct) {
                $score = $this->calculateSimilarityScore($targetProduct, $candidate);
                return [
                    'id' => $candidate->id,
                    'score' => round($score, 4),
                    'percentage' => (int) round($score * 100),
                    'is_popular' => false,
                ];
            });

            return $scored
                ->sortByDesc('score')
                ->take($limit)
                ->values()
                ->toArray();
        });

        if (empty($cachedScores)) {
            return collect();
        }

        return $this->hydrateProductsFromCacheScores($cachedScores);
    }

    /**
     * Mengambil Top-N rekomendasi personal Warga berbasis Max-Similarity & Frekuensi Transaksi.
     */
    public function getUserPersonalizedRecommendations(User $user, int $limit = 10): Collection
    {
        $cacheKey = "recommendation_user_{$user->id}_limit_{$limit}";

        $cachedScores = Cache::remember($cacheKey, 3600, function () use ($user, $limit) {
            // Frekuensi transaksi per produk yang dibeli user
            $freqMap = ProductTransaction::query()
                ->where('user_id', $user->id)
                ->selectRaw('product_id, COUNT(*) as freq')
                ->groupBy('product_id')
                ->pluck('freq', 'product_id')
                ->toArray();

            $purchasedProductIds = array_keys($freqMap);

            // Fallback untuk Warga Baru: Tampilkan Produk Terlaris Desa
            if (empty($purchasedProductIds)) {
                $popularIds = ProductTransaction::query()
                    ->selectRaw('product_id, SUM(quantity) as total_qty')
                    ->groupBy('product_id')
                    ->orderByDesc('total_qty')
                    ->pluck('product_id')
                    ->toArray();

                $activePopularIds = Product::query()
                    ->whereIn('id', $popularIds)
                    ->where('stock', '>', 0)
                    ->take($limit)
                    ->pluck('id')
                    ->toArray();

                if (empty($activePopularIds)) {
                    $activePopularIds = Product::query()
                        ->where('stock', '>', 0)
                        ->latest()
                        ->take($limit)
                        ->pluck('id')
                        ->toArray();
                }

                return array_map(fn ($id) => [
                    'id' => $id,
                    'score' => 1.0000,
                    'percentage' => null,
                    'is_popular' => true,
                ], $activePopularIds);
            }

            // 1. Produk yang Pernah Dibeli (Score = 1.0 / 100% Relevan - Repeat Order)
            $userProducts = Product::query()
                ->with(['shop', 'category'])
                ->whereIn('id', $purchasedProductIds)
                ->where('stock', '>', 0)
                ->get();

            $purchasedScores = $userProducts->map(function (Product $p) {
                return [
                    'id' => $p->id,
                    'score' => 1.0000,
                    'percentage' => 100,
                    'is_popular' => false,
                ];
            });

            // 2. Produk Kandidat Lainnya (Dihitung dengan Max-Similarity & Frekuensi Weighting)
            $candidates = Product::query()
                ->with(['shop', 'category'])
                ->whereNotIn('id', $purchasedProductIds)
                ->where('stock', '>', 0)
                ->get();

            $candidateScores = $candidates->map(function (Product $candidate) use ($userProducts, $freqMap) {
                $maxScore = 0.0;

                foreach ($userProducts as $userProduct) {
                    $baseSim = $this->calculateSimilarityScore($userProduct, $candidate);
                    $freq = $freqMap[$userProduct->id] ?? 1;
                    $freqWeight = 1.0 + (0.1 * min(4, $freq - 1)); // Max 1.4x pembobotan frekuensi
                    $weightedSim = min(1.0, $baseSim * $freqWeight);

                    if ($weightedSim > $maxScore) {
                        $maxScore = $weightedSim;
                    }
                }

                return [
                    'id' => $candidate->id,
                    'score' => round($maxScore, 4),
                    'percentage' => (int) round($maxScore * 100),
                    'is_popular' => false,
                ];
            });

            return $purchasedScores
                ->concat($candidateScores)
                ->sortByDesc('score')
                ->take($limit)
                ->values()
                ->toArray();
        });

        if (empty($cachedScores)) {
            return collect();
        }

        return $this->hydrateProductsFromCacheScores($cachedScores);
    }

    /**
     * Menghitung Skor Kemiripan Cosine Similarity antara Produk A dan Produk B.
     */
    public function calculateSimilarityScore(Product $p1, Product $p2): float
    {
        // 1. Category Match (f1)
        $f1 = ($p1->category_id && $p1->category_id === $p2->category_id) ? 1.0 : 0.0;

        // 2. Pokja Category Match (f2)
        $pokja1 = $p1->shop?->pokja_category;
        $pokja2 = $p2->shop?->pokja_category;
        $val1 = $pokja1 instanceof \BackedEnum ? $pokja1->value : (string) $pokja1;
        $val2 = $pokja2 instanceof \BackedEnum ? $pokja2->value : (string) $pokja2;
        $f2 = ($val1 !== '' && $val1 === $val2) ? 1.0 : 0.0;

        // 3. Relative Exponential Price Decay (f3)
        $maxPrice = max((float) $p1->price, (float) $p2->price);
        if ($maxPrice > 0) {
            $priceRatio = abs((float) $p1->price - (float) $p2->price) / $maxPrice;
            $f3 = exp(-2.0 * $priceRatio); // Exponential Decay Function
        } else {
            $f3 = 1.0;
        }

        // 4. Text Token Similarity (f4) via Dice Coefficient dengan Indonesian Stopword Filter
        $tokens1 = $this->tokenizeText(($p1->name ?? '') . ' ' . ($p1->description ?? ''));
        $tokens2 = $this->tokenizeText(($p2->name ?? '') . ' ' . ($p2->description ?? ''));
        $f4 = $this->calculateDiceCoefficient($tokens1, $tokens2);

        $vectorDot = (self::WEIGHT_CATEGORY * $f1)
            + (self::WEIGHT_POKJA * $f2)
            + (self::WEIGHT_PRICE * $f3)
            + (self::WEIGHT_TEXT * $f4);

        return min(1.0, max(0.0, $vectorDot));
    }

    /**
     * Memproses pembersihan seluruh cache rekomendasi.
     */
    public function clearCache(): void
    {
        Cache::flush();
    }

    /**
     * Hydrate Eloquent Product models dari cached scores array.
     */
    private function hydrateProductsFromCacheScores(array $cachedScores): Collection
    {
        $productIds = array_column($cachedScores, 'id');
        $scoreMap = array_column($cachedScores, null, 'id');

        $products = Product::query()
            ->with(['shop', 'category'])
            ->whereIn('id', $productIds)
            ->get();

        return $products->map(function (Product $product) use ($scoreMap) {
            $item = $scoreMap[$product->id] ?? null;
            $product->similarity_score = $item['score'] ?? 0.0;
            $product->similarity_percentage = $item['percentage'] ?? null;
            $product->is_popular = $item['is_popular'] ?? false;
            return $product;
        })->sortByDesc('similarity_score')->values();
    }

    /**
     * Tokenisasi teks menjadi array kata unik.
     */
    private function tokenizeText(string $text): array
    {
        $cleanText = strtolower(preg_replace('/[^\w\s]/u', ' ', $text));
        $words = array_filter(explode(' ', $cleanText), fn ($w) => strlen(trim($w)) > 2);
        return array_values(array_unique($words));
    }


    /**
     * Menghitung Dice Similarity Coefficient antar token kata.
     */
    private function calculateDiceCoefficient(array $tokens1, array $tokens2): float
    {
        if (empty($tokens1) && empty($tokens2)) {
            return 1.0;
        }
        if (empty($tokens1) || empty($tokens2)) {
            return 0.0;
        }

        $intersection = count(array_intersect($tokens1, $tokens2));
        $total = count($tokens1) + count($tokens2);

        return (2.0 * $intersection) / $total;
    }
}
