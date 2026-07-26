<?php

namespace Database\Seeders;

use App\Enums\PokjaTypeEnum;
use App\Enums\RoleEnum;
use App\Enums\TransactionStatusEnum;
use App\Models\Category;
use App\Models\Citizen;
use App\Models\PkkActivity;
use App\Models\PkkActivityAttendance;
use App\Models\Product;
use App\Models\ProductTransaction;
use App\Models\Shop;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Ensure storage directories exist & create dummy image files for seeded test cases
        $directories = ['event_proofs', 'shops', 'products', 'attendances', 'activities'];
        foreach ($directories as $dir) {
            $path = storage_path("app/public/{$dir}");
            if (!file_exists($path)) {
                mkdir($path, 0755, true);
            }
        }

        $dummyImageContent = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');

        $sampleImages = [
            'event_proofs/sample_proof.jpg',
            'event_proofs/sample_proof2.jpg',
            'event_proofs/sample_delivery.jpg',
            'shops/sample_shop.jpg',
            'shops/sample_shop2.jpg',
            'shops/sample_ktp.jpg',
            'shops/sample_qris.jpg',
            'products/sample_binte.jpg',
            'products/sample_snack.jpg',
            'products/sample_keripik.jpg',
            'products/sample_tas.jpg',
            'attendances/sample_attendance1.jpg',
            'activities/sample_activity.jpg',
        ];

        foreach ($sampleImages as $img) {
            $fullPath = storage_path("app/public/{$img}");
            if (!file_exists($fullPath)) {
                file_put_contents($fullPath, $dummyImageContent);
            }
        }

        // ═════════════════════════════════════════════════════════════
        // 1. USERS & ROLES (3 Roles: admin, kader, warga)
        // ═════════════════════════════════════════════════════════════

        // Admin Desa & Pengurus PKK Utama
        $adminUser = User::create([
            'uuid' => (string) Str::uuid(),
            'name' => 'Admin PKK Desa',
            'username' => 'adminpkk',
            'password' => Hash::make('password123'),
            'role' => RoleEnum::ADMIN,
            'active' => true,
        ]);

        // Kader 1: Ibu Maria Utami (Kader PKK & Pemilik UP2K Mawar)
        $kaderUser1 = User::create([
            'uuid' => (string) Str::uuid(),
            'name' => 'Ibu Maria Utami (Kader Mawar)',
            'username' => 'up2kmawar',
            'password' => Hash::make('password123'),
            'role' => RoleEnum::KADER,
            'active' => true,
        ]);

        // Kader 2: Ibu Siti Aminah (Kader PKK & Pemilik UP2K Melati)
        $kaderUser2 = User::create([
            'uuid' => (string) Str::uuid(),
            'name' => 'Ibu Siti Aminah (Kader Melati)',
            'username' => 'up2kmelati',
            'password' => Hash::make('password123'),
            'role' => RoleEnum::KADER,
            'active' => true,
        ]);

        // Kader 3: Ibu Rahmawati (Kader PKK tanpa toko UP2K)
        $kaderUser3 = User::create([
            'uuid' => (string) Str::uuid(),
            'name' => 'Ibu Rahmawati (Kader Pokja IV)',
            'username' => 'kaderrahma',
            'password' => Hash::make('password123'),
            'role' => RoleEnum::KADER,
            'active' => true,
        ]);

        // Warga 1: Pembeli Terdaftar
        $wargaUser1 = User::create([
            'uuid' => (string) Str::uuid(),
            'name' => 'Bapak Ahmad Subagyo',
            'username' => 'ahmads',
            'password' => Hash::make('password123'),
            'role' => RoleEnum::WARGA,
            'active' => true,
        ]);

        // Warga 2: Pembeli Terdaftar
        $wargaUser2 = User::create([
            'uuid' => (string) Str::uuid(),
            'name' => 'Bapak Budi Santoso',
            'username' => 'budiw',
            'password' => Hash::make('password123'),
            'role' => RoleEnum::WARGA,
            'active' => true,
        ]);

        // ═════════════════════════════════════════════════════════════
        // 2. CITIZEN PROFILES
        // ═════════════════════════════════════════════════════════════

        Citizen::create([
            'uuid' => (string) Str::uuid(),
            'user_id' => $wargaUser1->id,
            'name' => 'Bapak Ahmad Subagyo',
            'nik' => '7501012304900001',
            'dusun' => 'Dusun Mawar (Dusun 1)',
            'rt_rw' => 'RT 02 / RW 01',
            'address' => 'Jl. Garuda No. 12, Desa Gorontalo',
            'phone_number' => '081298765432',
        ]);

        Citizen::create([
            'uuid' => (string) Str::uuid(),
            'user_id' => $wargaUser2->id,
            'name' => 'Bapak Budi Santoso',
            'nik' => '7501011508850002',
            'dusun' => 'Dusun Melati (Dusun 2)',
            'rt_rw' => 'RT 04 / RW 02',
            'address' => 'Jl. Merdeka No. 45, Desa Gorontalo',
            'phone_number' => '081345678901',
        ]);

        // ═════════════════════════════════════════════════════════════
        // 3. CATEGORIES
        // ═════════════════════════════════════════════════════════════

        $catKuliner = Category::create([
            'uuid' => (string) Str::uuid(),
            'name' => 'Kuliner Olahan Lokal',
            'slug' => 'kuliner-olahan-lokal',
        ]);

        $catKerajinan = Category::create([
            'uuid' => (string) Str::uuid(),
            'name' => 'Kerajinan Tangan PKK',
            'slug' => 'kerajinan-tangan-pkk',
        ]);

        $catHerbal = Category::create([
            'uuid' => (string) Str::uuid(),
            'name' => 'Minuman Herbal & Jamu',
            'slug' => 'minuman-herbal-jamu',
        ]);

        // ═════════════════════════════════════════════════════════════
        // 4. SHOPS (TOKO UP2K KADER)
        // ═════════════════════════════════════════════════════════════

        $shop1 = Shop::create([
            'uuid' => (string) Str::uuid(),
            'user_id' => $kaderUser1->id,
            'name' => 'UP2K Dasa Wisma Mawar',
            'owner_name' => 'Ibu Maria Utami',
            'pokja_category' => PokjaTypeEnum::POKJA_2,
            'address' => 'Dusun Mawar, RT 02 / RW 01',
            'phone_number' => '081234567890',
            'shop_image' => 'shops/sample_shop.jpg',
            'is_verified' => true,
        ]);

        $shop2 = Shop::create([
            'uuid' => (string) Str::uuid(),
            'user_id' => $kaderUser2->id,
            'name' => 'UP2K Dasa Wisma Melati',
            'owner_name' => 'Ibu Siti Aminah',
            'pokja_category' => PokjaTypeEnum::POKJA_3,
            'address' => 'Dusun Melati, RT 04 / RW 02',
            'phone_number' => '081234567891',
            'shop_image' => 'shops/sample_shop2.jpg',
            'is_verified' => true,
        ]);

        // ═════════════════════════════════════════════════════════════
        // 5. PRODUCTS
        // ═════════════════════════════════════════════════════════════

        $prod1 = Product::create([
            'uuid' => (string) Str::uuid(),
            'shop_id' => $shop1->id,
            'category_id' => $catKuliner->id,
            'name' => 'Nasi Binte Biluhuta Khas Gorontalo',
            'description' => 'Olahan jagung manis khas Gorontalo dengan kuah rempah dan udang segar.',
            'price' => 15000,
            'stock' => 50,
            'unit' => 'porsi',
            'image' => 'products/sample_binte.jpg',
        ]);

        $prod2 = Product::create([
            'uuid' => (string) Str::uuid(),
            'shop_id' => $shop1->id,
            'category_id' => $catKuliner->id,
            'name' => 'Snack Box Kue Tradisional (Isi 3)',
            'description' => 'Kombinasi 3 kue basah tradisional buatan kader Dasa Wisma.',
            'price' => 10000,
            'stock' => 100,
            'unit' => 'box',
            'image' => 'products/sample_snack.jpg',
        ]);

        $prod3 = Product::create([
            'uuid' => (string) Str::uuid(),
            'shop_id' => $shop2->id,
            'category_id' => $catKuliner->id,
            'name' => 'Keripik Pisang Goroho Renyah',
            'description' => 'Keripik pisang goroho goreng gurih tanpa bahan pengawet.',
            'price' => 12000,
            'stock' => 40,
            'unit' => 'bungkus',
            'image' => 'products/sample_keripik.jpg',
        ]);

        // ═════════════════════════════════════════════════════════════
        // 6. PRODUCT TRANSACTIONS
        // ═════════════════════════════════════════════════════════════

        ProductTransaction::create([
            'uuid' => (string) Str::uuid(),
            'user_id' => $wargaUser1->id,
            'product_id' => $prod1->id,
            'quantity' => 2,
            'unit_price' => $prod1->price,
            'total_revenue' => $prod1->price * 2,
            'status' => TransactionStatusEnum::PAYMENT_SUBMITTED,
            'proof_file' => 'event_proofs/sample_proof.jpg',
            'delivery_proof' => null,
            'delivered_at' => null,
        ]);

        ProductTransaction::create([
            'uuid' => (string) Str::uuid(),
            'user_id' => $wargaUser2->id,
            'product_id' => $prod2->id,
            'quantity' => 3,
            'unit_price' => $prod2->price,
            'total_revenue' => $prod2->price * 3,
            'status' => TransactionStatusEnum::COMPLETED,
            'proof_file' => 'event_proofs/sample_proof2.jpg',
            'delivery_proof' => 'event_proofs/sample_delivery.jpg',
            'delivered_at' => now()->subDay(),
        ]);

        // ═════════════════════════════════════════════════════════════
        // 7. PKK ACTIVITIES (BLOG KECATATAN & INFORMASI DESA)
        // ═════════════════════════════════════════════════════════════

        $act1 = PkkActivity::create([
            'uuid' => (string) Str::uuid(),
            'created_user_id' => $adminUser->id,
            'pokja_type' => PokjaTypeEnum::POKJA_2,
            'title' => 'Workshop Kewirausahaan UP2K & Bazar Olahan Pangan Desa',
            'description' => 'Pelatihan peningkatan mutu kemasan produk olahan pangan Dasa Wisma serta pameran produk UMKM kader PKK desa.',
            'location' => 'Balai Desa Gorontalo',
            'dusun_rt_rw' => 'Dusun Mawar, RT 01 / RW 01',
            'cover_image' => 'activities/sample_activity.jpg',
            'start_time' => now()->addDays(2)->setHour(9)->setMinute(0),
            'end_time' => now()->addDays(2)->setHour(12)->setMinute(0),
        ]);

        $act2 = PkkActivity::create([
            'uuid' => (string) Str::uuid(),
            'created_user_id' => $adminUser->id,
            'pokja_type' => PokjaTypeEnum::POKJA_4,
            'title' => 'Posyandu Balita & Lansia Serentak Dusun Melati',
            'description' => 'Pemeriksaan kesehatan gratis, penimbangan balita, dan pemberian makanan tambahan (PMT) nutrisi sehat.',
            'location' => 'Posyandu Dusun Melati',
            'dusun_rt_rw' => 'Dusun Melati, RT 03 / RW 02',
            'cover_image' => 'activities/sample_activity.jpg',
            'start_time' => now()->addDays(5)->setHour(8)->setMinute(30),
            'end_time' => now()->addDays(5)->setHour(11)->setMinute(30),
        ]);

        // ═════════════════════════════════════════════════════════════
        // 8. PKK ACTIVITY ATTENDANCES (PRESENSI KADER)
        // ═════════════════════════════════════════════════════════════

        PkkActivityAttendance::create([
            'uuid' => (string) Str::uuid(),
            'activity_id' => $act1->id,
            'user_id' => $kaderUser1->id,
            'attendance_image' => 'attendances/sample_attendance1.jpg',
            'is_accept' => true,
            'notes' => 'Hadir tepat waktu mengikuti workshop.',
        ]);

        PkkActivityAttendance::create([
            'uuid' => (string) Str::uuid(),
            'activity_id' => $act2->id,
            'user_id' => $kaderUser3->id,
            'attendance_image' => 'attendances/sample_attendance1.jpg',
            'is_accept' => false,
            'notes' => 'Hadir mendampingi kader kesehatan.',
        ]);
    }
}
