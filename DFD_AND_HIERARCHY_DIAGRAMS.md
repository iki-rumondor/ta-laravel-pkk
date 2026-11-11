# DOKUMENTASI DIAGRAM HIERARKI, DFD LEVEL 0, DAN DFD LEVEL 1
> **Sistem Informasi Manajemen PKK Desa dan Marketplace UP2K-PKK Desa Gorontalo**

Dokumen ini berisi rancangan analisis dan desain sistem (*Systems Analysis and Design*) formal untuk **Sistem Informasi PKK Desa & Marketplace UP2K**, yang berfokus **murni pada proses bisnis operasional** (tanpa mekanisme teknikal web seperti login, logout, atau session).

Rancangan terdiri dari:
1. **Diagram Hierarki Fungsi (*Functional Hierarchy Diagram / FHD / HIPO Chart*)**
2. **Diagram Alur Data Level 0 (*Data Flow Diagram / DFD Level 0*)**
3. **Diagram Alur Data Level 1 (*Data Flow Diagram / DFD Level 1*)** untuk tiap proses bisnis

---

## 1. DIAGRAM HIERARKI FUNGSI (FUNCTIONAL HIERARCHY DIAGRAM - FHD)

Diagram Hierarki Fungsi menggambarkan struktur dekomposisi fungsional proses bisnis dari sistem utama (*root*) hingga ke sub-proses operasional:

```mermaid
graph TD
    classDef root fill:#0000ee,stroke:#0000aa,stroke-width:2.5px,color:#ffffff,font-weight:bold;
    classDef sub1 fill:#ffffff,stroke:#000000,stroke-width:1.5px,color:#000000,font-weight:bold;
    classDef sub2 fill:#f8fafc,stroke:#313131,stroke-width:1px,color:#313131;

    ROOT["0. SI-PKK Desa & Marketplace UP2K"]:::root

    %% Main Business Subsystems
    SYS1["1.0 Manajemen Kegiatan & Presensi PKK"]:::sub1
    SYS2["2.0 Manajemen Toko & Produk UP2K"]:::sub1
    SYS3["3.0 Manajemen Transaksi Rekber UP2K"]:::sub1
    SYS4["4.0 Manajemen Pelaporan Resmi PKK"]:::sub1

    ROOT --> SYS1
    ROOT --> SYS2
    ROOT --> SYS3
    ROOT --> SYS4

    %% Sub-processes 1.0
    SYS1 --> F11["1.1 Penjadwalan Agenda Kegiatan PKK"]:::sub2
    SYS1 --> F12["1.2 Pengisian Presensi Kehadiran Kader"]:::sub2
    SYS1 --> F13["1.3 Verifikasi Presensi Kegiatan"]:::sub2

    %% Sub-processes 2.0
    SYS2 --> F21["2.1 Pengelolaan Profil & Status Toko UP2K"]:::sub2
    SYS2 --> F22["2.2 Pengelolaan Katalog & Stok Produk"]:::sub2
    SYS2 --> F23["2.3 Penelusuran & Rekomendasi Produk"]:::sub2

    %% Sub-processes 3.0 (Alur Rekber & Keuangan Lengkap)
    SYS3 --> F31["3.1 Pemesanan Produk (PO / Checkout)"]:::sub2
    SYS3 --> F32["3.2 Konfirmasi Ketersediaan Stok"]:::sub2
    SYS3 --> F33["3.3 Pembayaran & Verifikasi Rekber Kas Desa"]:::sub2
    SYS3 --> F34["3.4 Pengantaran & Bukti Serah Terima"]:::sub2
    SYS3 --> F35["3.5 Pencairan Dana Kas ke Penjual"]:::sub2
    SYS3 --> F36["3.6 Pengembalian Dana Kas ke Pembeli (Refund)"]:::sub2

    %% Sub-processes 4.0
    SYS4 --> F41["4.1 Pelaporan Presensi Kegiatan PKK"]:::sub2
    SYS4 --> F42["4.2 Pelaporan Omset Penjualan UP2K"]:::sub2
    SYS4 --> F43["4.3 Pelaporan Pendataan Kader & Toko"]:::sub2
    SYS4 --> F44["4.4 Pelaporan Inventaris Katalog Produk"]:::sub2
```

---

## 2. DIAGRAM ALUR DATA LEVEL 0 (DATA FLOW DIAGRAM - DFD LEVEL 0)

DFD Level 0 menghubungkan 3 Entitas Eksternal (*Admin PKK Desa, Kader PKK / Penjual UP2K, Warga / Pembeli*) dengan 4 Proses Bisnis Utama dan 5 Data Store (*Tabel Database*):

```mermaid
graph TD
    classDef process fill:#ffffff,stroke:#000000,stroke-width:2px,color:#000000,font-weight:bold;
    classDef actor fill:#ffffff,stroke:#000000,stroke-width:1.5px,color:#000000,font-weight:bold;
    classDef store fill:#f1f5f9,stroke:#000000,stroke-width:1px,color:#000000;

    %% External Entities
    ADMIN["Admin PKK Desa"]:::actor
    KADER["Kader PKK (Penjual UP2K)"]:::actor
    WARGA["Warga (Pembeli)"]:::actor

    %% Processes
    P1(("1.0 Manajemen Kegiatan<br/>& Presensi PKK")):::process
    P2(("2.0 Manajemen Toko<br/>& Produk UP2K")):::process
    P3(("3.0 Manajemen Transaksi<br/>Rekber UP2K")):::process
    P4(("4.0 Manajemen Pelaporan<br/>Resmi PKK")):::process

    %% Data Stores
    D1[("D1: Data Kegiatan PKK")]:::store
    D2[("D2: Data Presensi Kegiatan")]:::store
    D3[("D3: Data Toko & Kader UP2K")]:::store
    D4[("D4: Data Produk & Kategori")]:::store
    D5[("D5: Data Transaksi Rekber")]:::store

    %% Interconnections Process <-> Data Store
    P1 <--> D1
    P1 <--> D2
    P2 <--> D3
    P2 <--> D4
    P3 <--> D4
    P3 <--> D5
    P4 <-- D1
    P4 <-- D2
    P4 <-- D3
    P4 <-- D4
    P4 <-- D5

    %% Data Flows: Process 1.0
    ADMIN -- "Data Agenda & Verifikasi Presensi" --> P1
    P1 -- "Info Jadwal & Status Kehadiran" --> KADER
    KADER -- "Data Presensi (Swafoto/Lokasi)" --> P1

    %% Data Flows: Process 2.0
    ADMIN -- "Kategori Produk & Verifikasi Toko" --> P2
    KADER -- "Profil Toko & Data Produk" --> P2
    P2 -- "Katalog Produk & Rekomendasi" --> WARGA

    %% Data Flows: Process 3.0 (Rekber Kas Desa)
    WARGA -- "Order PO, Struk Bayar, & Konfirmasi/Batal" --> P3
    P3 -- "Status Pesanan & Dana Refund (Admin bayar ke Pembeli)" --> WARGA
    P3 -- "Alert Order & Dana Penjualan (Admin bayar ke Penjual)" --> KADER
    KADER -- "Konfirmasi Stok & Foto Serah Terima" --> P3
    ADMIN -- "Verifikasi Bayar, Struk Cair ke Penjual, & Struk Refund" --> P3

    %% Data Flows: Process 4.0
    ADMIN -- "Filter Periode & Jenis Laporan" --> P4
    P4 -- "Dokumen PDF Laporan Resmi" --> ADMIN
```

### Kamus Data Store (Database Tables):
- **D1: Data Kegiatan PKK** (Tabel `pkk_activities`) — Menyimpan agenda 10 Program Pokok PKK desa.
- **D2: Data Presensi Kegiatan** (Tabel `pkk_activity_attendances`) — Menyimpan log kehadiran & bukti swafoto Kader.
- **D3: Data Toko & Kader UP2K** (Tabel `users` & `shops`) — Menyimpan profil kader dan toko UP2K (`shop_image`, `is_online`, `pokja_category`).
- **D4: Data Produk & Kategori** (Tabel `products` & `categories`) — Menyimpan katalog produk olahan UP2K dan taksonomi kategori.
- **D5: Data Transaksi Rekber** (Tabel `product_transactions`) — Menyimpan alur transaksi PO, batas timer, bukti bayar kas, bukti serah terima, dan bukti struk pencairan/refund.

---

## 3. DIAGRAM ALUR DATA LEVEL 1 (DATA FLOW DIAGRAM - DFD LEVEL 1)

### 3.1 DFD Level 1: Proses 1.0 (Manajemen Kegiatan & Presensi PKK)
- `1.1 Penjadwalan Agenda Kegiatan PKK`: Admin menginput jadwal agenda, lokasi, dan banner kegiatan -> disimpan ke D1.
- `1.2 Pengisian Presensi Kehadiran Kader`: Kader menerima jadwal aktif dan mengunggah swafoto presensi -> disimpan ke D2 (`is_accept: false`).
- `1.3 Verifikasi Presensi Kegiatan`: Admin memverifikasi kehadiran -> update status D2 (`is_accept: true`) -> notifikasi ke Kader.

### 3.2 DFD Level 1: Proses 2.0 (Manajemen Toko & Produk UP2K)
- `2.1 Pengelolaan Profil & Status Toko UP2K`: Kader mengatur foto sampul & toggle Online/Offline toko (D3); Admin mengelola kategori produk (D4).
- `2.2 Pengelolaan Katalog & Stok Produk`: Kader menambah, memperbarui stok/harga, dan menghapus produk UP2K (D4).
- `2.3 Penelusuran & Rekomendasi Produk`: Warga menelusuri katalog berdasarkan kategori/pencarian dan menerima rekomendasi Content-Based Filtering.

### 3.3 DFD Level 1: Proses 3.0 (Manajemen Transaksi Rekber UP2K)
Menguraikan siklus lengkap transaksi dari pemesanan hingga penyelesaian kas (baik pencairan dana ke penjual maupun pengembalian dana ke pembeli):

1. **3.1 Pemesanan Produk (PO / Checkout)**:
   - Warga melakukan checkout pesanan (kuantitas & alamat pengiriman).
   - Sistem memotong stok sementara di **D4: Data Produk** (`decrement`).
   - Sistem membuat baris transaksi di **D5: Data Transaksi Rekber** dengan status `pending_seller_confirmation` dan timer konfirmasi 10 menit.
2. **3.2 Konfirmasi Ketersediaan Stok**:
   - Penjual (Kader) menerima alert pesanan dan mengonfirmasi ketersediaan stok produk dalam batas waktu 10 menit.
   - Status di **D5** diperbarui menjadi `seller_confirmed` dan timer 10 menit diaktifkan untuk pembayaran warga.
3. **3.3 Pembayaran & Verifikasi Rekber Kas Desa**:
   - Warga mentransfer dana ke rekening/kas Rekber Desa dan mengunggah struk transfer (`proof_file`).
   - Status di **D5** menjadi `payment_submitted`.
   - Admin memeriksa mutasi kas desa dan memverifikasi pembayaran. Status di **D5** diperbarui menjadi `paid_to_admin` dan SLA pengantaran 2 jam dimulai.
4. **3.4 Pengantaran & Bukti Serah Terima Barang**:
   - Penjual mengantar barang ke alamat Warga dalam batas SLA 2 jam.
   - Penjual mengunggah foto serah terima produk & wajah penerima (`delivery_proof`). Status di **D5** otomatis berubah menjadi `delivered`.
5. **3.5 Pencairan Dana Kas ke Penjual (*Disbursement* - Transaksi Berhasil)**:
   - Warga mengonfirmasi penerimaan barang.
   - Admin mentransfer uang hasil penjualan ke rekening/dompet Kader Toko UP2K dan mengunggah bukti struk transfer (`disbursement_proof`).
   - Status transaksi di **D5** diperbarui menjadi `completed`. Kader menerima notifikasi pencairan dana.
6. **3.6 Pengembalian Dana Kas ke Pembeli (*Refund* - Transaksi Batal/Timeout)**:
   - Jika pesanan dibatalkan oleh Warga atau terjadi timeout batas SLA pengantaran, pesanan masuk ke status `refund_pending`.
   - Stok produk dikembalikan ke **D4: Data Produk** (`increment`).
   - Admin mentransfer kembali uang kas ke rekening Warga (Pembeli) dan mengunggah bukti struk transfer pengembalian (`refund_proof`).
   - Status transaksi di **D5** diperbarui menjadi `refunded_to_buyer`. Warga menerima uang pengembalian beserta struk transfer bukti refund.

### 3.4 DFD Level 1: Proses 4.0 (Manajemen Pelaporan Resmi PKK)
- `4.1 Pelaporan Presensi Kegiatan PKK`: Rekapitulasi log kehadiran kader ke dokumen PDF resmi (*DomPDF*).
- `4.2 Pelaporan Omset Penjualan UP2K`: Rekapitulasi perputaran omset toko binaan UP2K desa ke dokumen PDF resmi.
- `4.3 Pelaporan Pendataan Kader & Toko`: Rekapitulasi data anggota kader dan toko binaan Pokja ke dokumen PDF resmi.
- `4.4 Pelaporan Inventaris Katalog Produk`: Rekapitulasi inventaris katalog produk olahan desa ke dokumen PDF resmi.

---
*Dokumen ini merupakan spesifikasi analisis proses bisnis resmi untuk [diagram-pkk.json](file:///d:/Freenlance/p3k-aulia/laravel-p3k/diagram-pkk.json) pada Sistem Informasi PKK Desa & Marketplace UP2K.*
