# DOKUMENTASI AKADEMIS & METODE ILMIAH
## Sistem Rekomendasi Produk UP2K-PKK Berbasis Content-Based Filtering (Vector Space Model & Cosine Similarity Refined)

Dokumen ini disusun sebagai **Single Source of Truth (SSOT)** landasan ilmiah, perumusan matematis, dan studi kasus perhitungan manual algoritma untuk penulisan **Laporan Skripsi Teknik Informatika (Bab 3: Metodologi Penelitian & Bab 4: Pengujian & Pembahasan)**.

---

## 1. LATAR BELAKANG & LANDASAN TEORI

### 1.1 Permasalahan Bisnis
Pada marketplace UP2K-PKK Desa (`laravel-p3k`), Warga sering mengalami kesulitan menemukan produk olahan pangan atau kerajinan tangan lokal yang relevan karena keterbatasan pencarian berbasis kata kunci murni. Di sisi lain, UMKM skala desa belum memiliki jutaan data transaksi/rating pengguna untuk menerapkan algoritma *Collaborative Filtering*.

### 1.2 Solusi Ilmiah: Content-Based Filtering (CBF) & Max-Similarity Model
*Content-Based Filtering* (CBF) merekomendasikan item berdasarkan kemiripan atribut (*features*) item tersebut dengan item yang sedang dilihat atau disukai oleh pengguna.

**Penyempurnaan Algoritma (Refined Architecture):**
- **Inklusi Repeat Purchase:** Produk yang pernah dibeli Warga otomatis bernilai **1.0 (100% Dibeli / Repeat Order)**.
- **Max-Similarity Centroid:** Kandidat produk dihitung berdasarkan kemiripan tertinggi terhadap salah satu produk favorit yang dibeli, bukan rata-rata (mencegah pendilusian skor antar kategori).
- **Frekuensi Weighting:** Produk yang dibeli berulang kali memberikan bobot rekomendasi yang lebih tinggi ($w_{\text{freq}}$ up to $1.4\times$).
- **Indonesian Stopwords Removal:** Menyaring kata umum (`khas`, `desa`, `gorontalo`, `pkk`, `olahan`) untuk mencegah false-positive text matching.
- **Relative Exponential Price Decay:** Fungsi perbandingan harga berbasis eksponensial relatif $f_{\text{price}} = \exp\left(-2 \times \frac{|P_A - P_B|}{\max(P_A, P_B)}\right)$.
- **Popularity Fallback for New Users:** Warga tanpa riwayat transaksi diberikan rekomendasi **Produk Terlaris Desa** (`🔥 Terlaris`).

---

## 2. FORMULASI MATEMATIS & VEKTORISASI

### 2.1 Ruang Vektor Fitur (Vector Space Model / VSM)
Setiap produk $P_i$ direpresentasikan sebagai sebuah vektor multidimensi dalam ruang atribut $V$:

$$V(P_i) = \Big[ f_{\text{cat}}(P_i), f_{\text{pokja}}(P_i), f_{\text{price}}(P_i), f_{\text{text}}(P_i) \Big]$$

#### Tabel Distribusi Bobot Fitur ($W$):
| Fitur ($f_k$) | Bobot ($w_k$) | Skala Nilai | Deskripsi & Metode Ekstraksi |
|---|---|---|---|
| **$f_1$: Category Match** | $w_1 = 0.35$ | $0.0 \text{ atau } 1.0$ | Identitas Kategori Produk (`category_id`). Bernilai $1.0$ jika kategori persis sama. |
| **$f_2$: Pokja Category Match** | $w_2 = 0.25$ | $0.0 \text{ atau } 1.0$ | Kategori Pokja Toko UP2K (`pokja_category`). Bernilai $1.0$ jika Pokja pengelola sama. |
| **$f_3$: Relative Price Decay** | $w_3 = 0.20$ | $(0.0, 1.0]$ | Kedekatan harga relatif $f_{\text{price}} = \exp\left(-2 \times \frac{|P_A - P_B|}{\max(P_A, P_B)}\right)$. |
| **$f_4$: Text Token Similarity** | $w_4 = 0.20$ | $[0.0, 1.0]$ | Kemiripan teks Nama & Deskripsi (Dice Coefficient) setelah difilter **Indonesian Stopwords**. |

---

### 2.2 Formula Perankingan Personal (User Personalized Score)

Untuk Warga dengan histori pembelian $U = \{P_1, P_2, \dots, P_m\}$:

$$\text{Score}(C) = \max_{P_i \in U} \left( \text{Similarity}(P_i, C) \times \Big( 1.0 + 0.1 \times \min(4, \text{Freq}(P_i) - 1) \Big) \right)$$

Untuk Warga Baru (Tanpa Histori Pembelian):
$$\text{Score}(C) = \text{OrderByDesc}(\sum \text{Quantity Sold})$$

---

## 3. PSEUDOCODE KELAS SERVICE LARAVEL (`RecommendationService`)

```php
class RecommendationService 
{
    public function getUserPersonalizedRecommendations(User $user, int $limit = 10): Collection
    {
        $cacheKey = "recommendation_user_{$user->id}_limit_{$limit}";

        $cachedScores = Cache::remember($cacheKey, 3600, function () use ($user, $limit) {
            $freqMap = ProductTransaction::where('user_id', $user->id)
                ->selectRaw('product_id, COUNT(*) as freq')
                ->groupBy('product_id')->pluck('freq', 'product_id')->toArray();

            if (empty($freqMap)) {
                $popularIds = ProductTransaction::selectRaw('product_id, SUM(quantity) as qty')
                    ->groupBy('product_id')->orderByDesc('qty')->pluck('product_id')->toArray();
                return array_map(fn($id) => ['id' => $id, 'score' => 1.0, 'is_popular' => true], $popularIds);
            }

            $userProducts = Product::whereIn('id', array_keys($freqMap))->where('stock', '>', 0)->get();
            $candidates = Product::whereNotIn('id', array_keys($freqMap))->where('stock', '>', 0)->get();

            $candidateScores = $candidates->map(function ($candidate) use ($userProducts, $freqMap) {
                $maxScore = 0.0;
                foreach ($userProducts as $uProd) {
                    $sim = $this->calculateSimilarityScore($uProd, $candidate);
                    $freqWeight = 1.0 + (0.1 * min(4, ($freqMap[$uProd->id] ?? 1) - 1));
                    $maxScore = max($maxScore, min(1.0, $sim * $freqWeight));
                }
                return ['id' => $candidate->id, 'score' => round($maxScore, 4), 'percentage' => (int)($maxScore * 100)];
            });

            return $userProducts->map(fn($p) => ['id' => $p->id, 'score' => 1.0, 'percentage' => 100])
                ->concat($candidateScores)->sortByDesc('score')->take($limit)->values()->toArray();
        });

        return $this->hydrateProductsFromCacheScores($cachedScores);
    }
}
```
