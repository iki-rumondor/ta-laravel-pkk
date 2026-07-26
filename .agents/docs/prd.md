# Product Requirement Document (PRD)
## Refactor Sistem Informasi PKK Desa & Marketplace UP2K-PKK (Core Scope & Public Activity Blog)

---

### 1. Document Overview
- **Project Name:** Refactor Sistem Informasi PKK Desa & Marketplace UP2K-PKK
- **Target Scope:** Platform Digital Terpadu 1 Desa / Kelurahan (3 Roles: Admin, Kader, Warga)
- **Tech Stack:** 
  - **Backend:** Laravel 12 (PHP 8.3+), Eloquent ORM, MySQL
  - **Frontend:** Inertia.js (React 18/19), Shadcn UI, Tailwind CSS v4, Vite 8
  - **Mobile/Web Access:** Progressive Web App (PWA) dengan Service Workers & Manifest
  - **Testing:** Pest PHP
  - **Deployment Strategy:** Shared Hosting Optimized (Client-Side Rendering / Static Bundle Build)
- **Target Location:** `.agents/docs/prd.md`
- **Status:** Approved / Active (Updated Core Scope)

---

### 2. Business Objective & Executive Summary
Sistem Informasi PKK Desa adalah platform digital terpadu untuk memberdayakan gerakan **PKK (Pemberdayaan dan Kesejahteraan Keluarga)** dan mempublikasikan kegiatan pemberdayaan warga desa serta produk UMKM olahan lokal.

Platform ini berfokus pada dua modul utama:
1. **Public Activity Blog & Journaling Kegiatan PKK Desa:**
   - Pencatatan agenda kegiatan 10 Program Pokok PKK (Pokja I s.d. Pokja IV, Posyandu, Dasa Wisma).
   - Kegiatan yang diinput oleh Admin PKK Desa dipublikasikan secara otomatis sebagai **Blog / Artikel Informasi** di Landing Page Publik (`/`).
   - Presensi kehadiran kader PKK berbasis unggah foto bukti presensi yang diverifikasi oleh Admin.
2. **Marketplace UP2K-PKK Desa (Pemasaran & Manajemen Transaksi):**
   - Wadah pemasaran produk **UP2K-PKK (Usaha Peningkatan Pendapatan Keluarga)** yang dikelola oleh Kader PKK.
   - Pendaftaran toko UP2K oleh Kader PKK diverifikasi oleh Admin PKK Desa.
   - Manajemen pemesanan produk oleh Warga Desa (User Normal) mencakup checkout, unggah bukti bayar, konfirmasi penerimaan, dan riwayat pesanan.

---

### 3. User Roles & Permission Matrix (3 Role Sederhana)

| Role | Kode Role | Deskripsi & Hak Akses |
| :--- | :--- | :--- |
| **Admin PKK Desa** | `admin` | **Pengurus Utama PKK / Admin Desa:**<br>1. Menginput & mengelola agenda kegiatan PKK (Pokja I-IV) yang tampil sebagai **Blog Informasi Publik** di Landing Page.<br>2. Meninjau dan memverifikasi presensi/absensi foto kader PKK.<br>3. Meninjau dan memverifikasi permohonan pendaftaran toko UP2K yang diajukan oleh Kader PKK. |
| **Kader PKK** | `kader` | **Kader / Anggota PKK Desa:**<br>1. Mengakses agenda kegiatan PKK dan melakukan presensi foto kehadiran.<br>2. **Memasarkan produk (Opsional):** Jika berminat, Kader dapat mendaftarkan toko UP2K-PKK, mengunggah katalog produk olahan lokal, serta mengelola pesanan masuk dari warga desa (proses & upload bukti pengiriman). |
| **Warga Desa** | `warga` | **User Normal / Pembeli (Warga Desa):**<br>1. Mengakses katalog produk UP2K dan blog kegiatan PKK.<br>2. Membeli produk UP2K, mengunggah bukti pembayaran QRIS/Transfer, dan mengonfirmasi penerimaan barang.<br>3. Khusus digunakan untuk manajemen transaksi pemesanan pribadi. |

---

### 4. Core Business Domains & Functional Requirements

#### 4.1 Modul Blog Kegiatan PKK & Absensi Kader
1. **Input Agenda & Blog Publik (Admin):**
   - Admin PKK menginput kegiatan PKK dengan judul, deskripsi/artikel blog, Pokja (Pokja I - IV / Umum), lokasi/dusun, waktu pelaksanaan, dan foto/gambar sampul kegiatan.
   - Seluruh kegiatan yang dipublikasikan akan tampil di **Public Landing Page (`/`)** sebagai **Blog Kegiatan PKK Desa**.
2. **Presensi Absensi Kader (Kader):**
   - Kader PKK melihat agenda kegiatan dan mengirimkan presensi kehadiran via PWA camera capture (foto kehadiran & catatan).
   - Admin meninjau presensi kader dan memberikan persetujuan (`is_accept`).

#### 4.2 Modul Marketplace UP2K-PKK & Manajemen Pemesanan
1. **Pendaftaran Toko UP2K oleh Kader (Kader & Admin):**
   - Kader PKK yang ingin memasarkan produknya dapat mengajukan pembuatan toko UP2K dengan mengisi nama toko, alamat, foto toko, KTP, dan QRIS pembayaran.
   - Admin PKK melakukan verifikasi toko (`is_verified`).
2. **Katalog Produk Olahan Lokal (Kader):**
   - Kader yang tokonya telah diverifikasi dapat mengelola produk (tambah/edit/hapus produk: nama, deskripsi, harga, stok, satuan, foto).
3. **Alur Transaksi & Manajemen Pemesanan (Warga & Kader):**
   - Warga Desa (User Normal) memilih produk, menentukan jumlah, dan melakukan checkout.
   - **Transaction States (Enum):**
     - `PENDING`: Pesanan dibuat, menunggu bukti pembayaran dari Warga.
     - `PAYMENT_SUBMITTED`: Warga mengunggah foto bukti bayar (`proof_file`).
     - `PROCESSING`: Kader (Penjual) memverifikasi pembayaran & menyiapkan pesanan.
     - `DELIVERED`: Kader mengunggah foto bukti pengiriman (`delivery_proof`).
     - `COMPLETED`: Warga mengonfirmasi penerimaan barang.
     - `CANCELLED`: Pesanan dibatalkan (stok dikembalikan).

---

### 5. Simplified Data Architecture & Relational Schema Plan

1. **`users`**: `id`, `uuid`, `name`, `username`, `password`, `active`, `role` (enum: `admin`, `kader`, `warga`), `timestamps`.
2. **`shops`**: `id`, `uuid`, `user_id` (FK to `users` with role `kader`), `name`, `owner_name`, `pokja_category`, `address`, `phone_number`, `shop_image`, `identity_image`, `qris_image`, `is_verified`, `timestamps`.
3. **`categories`**: `id`, `uuid`, `name`, `slug`, `timestamps`.
4. **`products`**: `id`, `uuid`, `shop_id` (FK), `category_id` (FK), `name`, `description`, `price`, `stock`, `unit`, `image`, `timestamps`.
5. **`pkk_activities`**: `id`, `uuid`, `pokja_type` (enum: `pokja_1`, `pokja_2`, `pokja_3`, `pokja_4`, `umum`), `title`, `description`, `location`, `dusun_rt_rw`, `cover_image`, `start_time` (datetime), `end_time` (datetime), `created_user_id` (FK), `timestamps`.
6. **`pkk_activity_attendances`**: `id`, `uuid`, `activity_id` (FK), `user_id` (FK), `attendance_image`, `is_accept` (boolean), `notes`, `timestamps`.
7. **`product_transactions`**: `id`, `uuid`, `user_id` (FK to `users` with role `warga`), `product_id` (FK), `quantity`, `unit_price`, `total_revenue`, `status` (enum: `TransactionStatusEnum`), `proof_file`, `delivery_proof`, `delivered_at`, `timestamps`.
8. **`citizens`**: `id`, `uuid`, `user_id` (FK), `name`, `nik` (unique), `dusun`, `rt_rw`, `address`, `phone_number`, `timestamps`.

*(Catatan: Tabel `event_supply_orders` dan kolom `is_available_for_event_supply`, `budget_allocation`, `is_disbursed`, `disbursed_at` ditiadakan untuk penyederhanaan core system).*

---

### 6. Non-Functional Requirements & Deployment
1. **Shared Hosting Optimization (CSR Mode):** Inertia.js React CSR tanpa Node.js SSR daemon.
2. **PWA & Offline Capability:** Instant camera capture PWA untuk presensi kader & bukti bayar.
3. **Security & Policies:** Strict Laravel Authorization Policies (`ShopPolicy`, `PkkActivityPolicy`, `ProductTransactionPolicy`).
4. **Testing Standards:** Feature Tests via Pest PHP (`vendor/bin/pest`).
