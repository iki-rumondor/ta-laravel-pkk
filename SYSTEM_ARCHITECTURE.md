# SYSTEM ARCHITECTURE & AI AGENT KNOWLEDGE BASE
> **Aplikasi Sistem Informasi PKK Desa & Marketplace UP2K-PKK Desa Gorontalo**  
> *Dokumen ini adalah Single Source of Truth (SSOT) arsitektur sistem untuk dibaca oleh AI Agent & Developer.*

---

## 1. IKHTISAR TEKNOLOGI & STACK SISTEM

- **Framework Backend:** Laravel 11.x (PHP 8.2+)
- **Framework Frontend:** React 18+ via Inertia.js (Monolith SPA Protocol)
- **Styling & UI:** Tailwind CSS v4 (Gusto Design System: `#0000ee` Primary, `#313131` High-contrast text, `#d9d9d9` Border)
- **Icons:** `lucide-react`
- **Database Utama:** SQLite / MySQL (`DB_CONNECTION=sqlite`, database default: `laravel_p3k_db`)
- **Fitur PWA:** Service Worker PWA native support (`vite-plugin-pwa`) dengan prompt instalasi
- **Pewaktu & Background:** Single Source of Truth DB Column `$table->timestamp('expires_at')`
- **Pengujian Backend:** Pest PHP (`vendor/bin/pest`)
- **Kompilasi Frontend:** Vite (`npm run build`)

---

## 2. ATURAN HAK AKSES & PERAN (ROLES & PERMISSIONS)

Aplikasi memiliki 3 peran (*roles*) utama dalam tabel `users`:

### 👑 A. `admin` (Admin PKK Desa)
- Memiliki akses penuh ke Admin Panel (`/admin/*`).
- **Fitur Utama:**
  - Overview metrics & statistik keuangan Rekber desa.
  - Manajemen Rekber Transaksi (`/admin/transactions`): Verifikasi bukti bayar Warga, cairkan dana ke Kader (`disbursement_proof`), dan proses refund ke Warga (`refund_proof`).
  - Manajemen Kader PKK (`/admin/kaders`): Tambah/Edit/Hapus Kader, atur Pokja PKK, atur nama Toko UP2K Kader.
  - Manajemen Agenda 10 Program Pokok PKK (`/admin/activities`): Buat agenda, atur presensi barcode/lokasi, verifikasi kehadiran Kader.
  - Pusat Notifikasi Admin (`/admin/notifications`).

### 🛍️ B. `kader` (Kader PKK Desa / Penjual Toko UP2K)
- Ditugaskan pada Pokja PKK (`pokja_1`, `pokja_2`, `pokja_3`, `pokja_4`, `umum`).
- **Otomatisasi Toko UP2K:** Seluruh Kader **otomatis** dibuatkan `Shop` terverifikasi (`is_verified = true`) via method `User::getOrCreateShop()`. Tidak ada form registrasi manual toko lagi.
- **Fitur Utama:**
  - Beranda Kader (`/kader/dashboard`): Metric jualan, toggle Online/Offline toko, dan **fitur unggah foto sampul toko UP2K** (`shop_image`).
  - Manajemen Produk (`/kader/products`): Tambah/edit/hapus produk olahan UP2K (makanan/kerajinan).
  - Orderan Masuk (`/kader/orders`): Memproses pesanan dari Warga. Memiliki **SLA 2 Jam** untuk mengantarkan barang + wajib unggah foto serah terima (`delivery_proof` - Wajah Warga & Produk).
  - Agenda & Presensi PKK (`/kader/activities`): Melihat jadwal kegiatan 10 Program Pokok PKK & melakukan klaim presensi kehadiran.

### 👤 C. `warga` (Warga Desa / Pembeli)
- Pengguna publik desa.
- **Fitur Utama:**
  - Katalog UP2K (`/warga/marketplace`): Browsing produk olahan pangan dan kerajinan tangan Kader PKK Desa.
  - Transaksi & Checkout (`/warga/orders`): Membeli produk dengan **sistem Rekber Admin Desa**. Warga memiliki **timer 15 menit** (`expires_at`) untuk mengunggah bukti struk bayar (`proof_file`).
  - Pusat Notifikasi Warga (`/notifications`).

---

## 3. STRUKTUR DATABASE & ALUR STATUS TRANSAKSI

### 📊 Model Utama:
1. **`User`**: Data pengguna, role (`admin`, `kader`, `warga`), nomor WhatsApp, alamat.
2. **`Shop`**: Toko UP2K milik Kader. Memiliki atribut `shop_image`, `is_online`, `is_verified`, `pokja_category` (`PokjaTypeEnum`). *Catatan: `identity_image` (KTP) dan `qris_image` telah dihapus dari tabel ini karena QRIS sepenuhnya milik Admin Desa.*
3. **`Product`**: Produk olahan UP2K milik `Shop`.
4. **`Category`**: Kategori produk UP2K (Kuliner, Kerajinan, dll).
5. **`ProductTransaction`**: Transaksi Rekber UP2K.
6. **`PkkActivity`**: Agenda kegiatan 10 Program Pokok PKK. Column tanggal: `start_time` & `end_time`.
7. **`PkkActivityAttendance`**: Log presensi kehadiran Kader di acara PKK.
8. **`Citizen`**: Master data kependudukan desa.

### 🔄 Enum Single Source of Truth:

#### 1. `PokjaTypeEnum` (`app/Enums/PokjaTypeEnum.php`)
- `POKJA_1 = 'pokja_1'` (Penghayatan Pancasila & Gotong Royong)
- `POKJA_2 = 'pokja_2'` (Pendidikan, Keterampilan & UP2K)
- `POKJA_3 = 'pokja_3'` (Pangan, Sandang, TOKO/Rumah Tangga)
- `POKJA_4 = 'pokja_4'` (Kesehatan, Lingkungan Hidup & Perencanaan)
- `UMUM = 'umum'` (Kegiatan / Penugasan Umum)

#### 2. `TransactionStatusEnum` (`app/Enums/TransactionStatusEnum.php`)
- **`pending_payment`**: Warga melakukan checkout. Timer 15 menit berjalan (`expires_at`).
- **`payment_submitted`**: Warga telah mengunggah struk bayar (`proof_file`). Menunggu verifikasi Admin.
- **`payment_verified`**: Admin memverifikasi pembayaran. Kader memiliki SLA 2 jam untuk mengantarkan produk.
- **`delivered`**: Kader telah mengantarkan produk & mengunggah foto serah terima (`delivery_proof`).
- **`completed`**: Admin mendistribusikan/mencairkan uang kas ke Kader Toko UP2K & mengunggah struk cair (`disbursement_proof`).
- **`refunded`**: Admin mengembalikan uang ke Warga (`refund_proof`) jika pesanan batal/SLA timeout.
- **`cancelled` / `expired`**: Pesanan dibatalkan atau timer 15 menit pembayaran habis.

---

## 📁 4. MANAJEMEN STORAGE & SKRIP PEMBERSIH

Seluruh berkas unggahan disimpan di disk `public` (`storage/app/public/`):

| Subfolder Storage | Isi & Pengunggah |
|---|---|
| `products/` | Foto produk olahan UP2K (diunggah Kader) |
| `event_proofs/` | Struk transfer pembayaran Warga ke Kas Rekber (diunggah Warga) |
| `delivery_proofs/` | Foto serah terima produk & wajah penerima (diunggah Kader) |
| `disbursement_proofs/` | Struk transfer pencairan uang kas ke Kader (diunggah Admin) |
| `refund_proofs/` | Struk transfer pengembalian uang kas ke Warga (diunggah Admin) |
| `shops/` | Foto sampul toko UP2K Kader (`shop_image`) |
| `activities/` | Foto sampul/banner agenda kegiatan 10 Program Pokok PKK |
| `attendances/` | Foto swafoto/lokasi presensi kehadiran Kader |

### 🧹 Peranti Pembersih Storage:
- **Artisan Command:** `php artisan storage:clean`
- **Pembersihan + Reset Database:** `php artisan storage:clean --seed`
- **Windows Batch Script:** Double-click `clear-storage.bat` di root folder.

---

## 🎨 5. PANDUAN NATIVE DESIGN & ANTI-SLOP RULES

Seluruh komponen UI wajib mematuhi aturan berikut ([.agents/skills/AGENTS.md](file:///d:/Freenlance/p3k-aulia/laravel-p3k/AGENTS.md)):

1. **Warna Aksen:** `#0000ee` (Primary Accent), background bersih netral (`#ffffff` / `#f8fafc`). Dilarang keras memakai gradasi warna mencolok / neon blobs (*AI-purple slop*).
2. **Badge Policy:** Badges **HANYA** boleh digunakan untuk menampilkan status enum yang valid (`Badge status="completed"`). Dilarang memakai badge acak sebagai dekorasi.
3. **Pusat Notifikasi:** Akses notifikasi disajikan via **Ikon Lonceng Saja (`Bell`)** di header atas tanpa teks label.
4. **Ukuran Modal Dialog:** Modal form manajemen Kader dan data kompleks diatur ke **`maxWidth="max-w-4xl"`** (896px) dengan tata letak 2-kolom grid.
5. **Standar Touch Target:** Minimal 44px touch target untuk kompatibilitas PWA Mobile HP.
6. **Penanganan Tanggal:** Gunakan helper `formatDate()` yang aman dari `NaN` untuk mencegah teks `"Invalid Date"`.

---

## 🚀 6. PERINTAH VERIFIKASI & PENGUJIAN UTAMA

Setiap kali melakukan perubahan backend/frontend, jalankan perintah verifikasi berikut:

```bash
# 1. Eksekusi Pengujian Automated Backend
vendor/bin/pest

# 2. Kompilasi Frontend & PWA
npm run build

# 3. Reset Database & Seeder
php artisan migrate:fresh --seed

# 4. Pembersihan Storage & Log
php artisan storage:clean --seed
```

---
*Dokumen ini dibuat dan diperbarui otomatis pada 25 Juli 2026.*
