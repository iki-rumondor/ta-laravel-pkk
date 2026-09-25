# DIAGRAM KONTEKS SISTEM (CONTEXT DIAGRAM - DFD LEVEL 0)
> **Sistem Informasi Manajemen PKK Desa dan Marketplace UP2K-PKK Desa Gorontalo**

Dokumen ini menyajikan **Diagram Konteks (Context Diagram / Level 0 DFD)** berbasis standar formal laporan akademis (proses tunggal berbentuk lingkaran di pusat, entitas eksternal berbentuk persegi panjang di sekelilingnya, serta alur data berwujud poin data terstruktur).

---

## 1. VISUALISASI DIAGRAM KONTEKS FORMAL (DFD LEVEL 0)

![Diagram Konteks Sistem SI-PKK & Marketplace UP2K Desa](C:\Users\ikiru\.gemini\antigravity-ide\brain\051a93b7-2609-444a-8359-e1658defb55c\context_diagram_1785074996925.png)

```mermaid
graph TD
    classDef circleSystem fill:#ffffff,stroke:#000000,stroke-width:2.5px,color:#000000,font-weight:bold;
    classDef boxEntity fill:#ffffff,stroke:#000000,stroke-width:1.5px,color:#000000,font-weight:bold;

    %% Central Process Circle (Level 0 DFD Process)
    SYSTEM(("SI-PKK & Marketplace UP2K")):::circleSystem

    %% External Entities (Rectangles)
    ADMIN["Admin PKK Desa"]:::boxEntity
    KADER["Kader / Penjual UP2K"]:::boxEntity
    WARGA["Warga / Pembeli"]:::boxEntity
    PUBLIK["Pengunjung Publik"]:::boxEntity

    %% Data Flows: Admin PKK Desa
    ADMIN -- "- Data Kategori Produk<br/>- Data Agenda Kegiatan<br/>- Data Verifikasi Pembayaran" --> SYSTEM
    SYSTEM -- "- Data Dashboard Metrics<br/>- Laporan PDF Omset" --> ADMIN

    %% Data Flows: Kader PKK Desa
    KADER -- "- Data Profil Toko<br/>- Data Katalog Produk<br/>- Data Foto Serah Terima" --> SYSTEM
    SYSTEM -- "- Alert Orderan Masuk" --> KADER

    %% Data Flows: Warga Desa
    WARGA -- "- Data Registrasi Akun<br/>- Data Order PO Produk<br/>- Data Struk Transfer" --> SYSTEM
    SYSTEM -- "- Status Order Rekber" --> WARGA

    %% Data Flows: Pengunjung Publik
    PUBLIK -- "- Kueri Pencarian" --> SYSTEM
    SYSTEM -- "- Showcase Beranda<br/>- Artikel Warta Kegiatan" --> PUBLIK
```

---

## 2. METRIKS ALUR DATA PADA DIAGRAM KONTEKS FORMAL

Berikut adalah rincian masukan (*inbound data*) dan keluaran (*outbound data*) untuk setiap entitas eksternal (*external entity*) pada Diagram Konteks sistem:

### 1. Admin PKK Desa (Administrator & Verifikator Kas Rekber)
- **Data Masuk ke Sistem (Inbound):**
  - Data Kategori Produk (Taxonomy olahan makanan, kerajinan, dan sembako).
  - Data Penugasan Kader & Pokja (Penugasan akun kader pada Pokja I - IV).
  - Data Agenda 10 Program Pokok PKK (Penjadwalan kegiatan desa).
  - Data Verifikasi Pembayaran Rekber (Persetujuan status transaksi `payment_submitted`).
  - Data Struk Pencairan Kas & Refund (`disbursement_proof` dan `refund_proof`).
  - Data Verifikasi Presensi Kader (Persetujuan log kehadiran kader).
- **Data Keluar dari Sistem (Outbound):**
  - Data Dashboard Metrics & Keuangan (Ringkasan transaksi, omset, dan keaktifan).
  - Data Notifikasi Transaksi Pending (Alert pesanan butuh verifikasi admin).
  - Laporan PDF Presensi Kegiatan (Dokumen cetak rekapitulasi kehadiran).
  - Laporan PDF Omset Penjualan (Dokumen cetak rekapitulasi omset UP2K).
  - Laporan PDF Profil Kader (Dokumen cetak pendataan kader desa).
  - Laporan PDF Katalog Produk (Dokumen cetak inventaris usaha UP2K).

### 2. Kader PKK Desa (Penjual Toko UP2K & Pelaksana Agenda)
- **Data Masuk ke Sistem (Inbound):**
  - Data Profil & Sampul Toko UP2K (Nama toko, alamat, status Online/Offline, dan foto `shop_image`).
  - Data Katalog Produk (Penambahan, pembaruan, dan penghapusan produk dengan *Soft Delete*).
  - Data Konfirmasi Stok PO Orderan (Persetujuan ketersediaan stok pesanan warga).
  - Data Foto Serah Terima (`delivery_proof` foto serah terima produk & penerima).
  - Data Foto Presensi Kehadiran PKK (Unggahan foto lokasi/swafoto presensi).
- **Data Keluar dari Sistem (Outbound):**
  - Data Alert Orderan Masuk Warga (Notifikasi pesanan PO baru).
  - Data Struk Pencairan Uang Kas (Struk bukti transfer pencairan dari Admin).
  - Data Jadwal Agenda & Status Presensi (Informasi kegiatan & verifikasi kehadiran).
  - Data Metrik Performa Toko UP2K (Jumlah produk terdaftar & orderan selesai).

### 3. Warga Desa (Pembeli / Citizen)
- **Data Masuk ke Sistem (Inbound):**
  - Data Registrasi & Akun Warga (Username, kata sandi, WA, alamat).
  - Data Pencarian & Filter Produk (Kueri pencarian produk UMKM desa).
  - Data Pesanan Order PO Produk (Kuantitas, catatan, dan alamat pengiriman).
  - Data Struk Transfer Bayar Rekber (`proof_file` dalam batas 15 menit).
  - Data Konfirmasi Terima Barang / Batal (Pernyataan produk tiba / pembatalan).
- **Data Keluar dari Sistem (Outbound):**
  - Data Katalog Produk & Feed Rekomendasi (Daftar produk UP2K & rekomendasi cerdas).
  - Data Timeline & Status Order Rekber (Status progres pesanan PO).
  - Data Riwayat Belanja Saya & Notifikasi (Daftar riwayat transaksi & alert).

### 4. Pengunjung Publik (Guest Visitor)
- **Data Masuk ke Sistem (Inbound):**
  - Data Kueri Pencarian Berita & Katalog (Pencarian publik).
- **Data Keluar dari Sistem (Outbound):**
  - Data Showcase Beranda Marketplace (Tampilan landing page produk).
  - Data Artikel Warta Kegiatan (Dokumentasi foto dan rincian warta kegiatan PKK).

---

## 3. INTEGRASI SUBSISTEM DAN INFRASTRUKTUR DATA

```mermaid
flowchart LR
    subgraph CoreApp ["Laravel Core Application"]
        ROUTER["Router & Middleware"]
        CONTROLLERS["Controllers & Services"]
        ELOQUENT["Eloquent ORM Models"]
    end

    subgraph DataStorage ["Database & File Storage"]
        DB[(Database SQLite/MySQL)]
        FILES["storage/app/public/<br/>(products, proofs, shops, attendances)"]
    end

    subgraph OutputEngines ["Output Engines"]
        PDF["Barryvdh DomPDF Engine"]
        MEDIA_ROUTE["Dynamic Storage Route<br/>(/storage/{path})"]
    end

    ROUTER --> CONTROLLERS
    CONTROLLERS --> ELOQUENT
    ELOQUENT --> DB
    CONTROLLERS --> FILES
    CONTROLLERS --> PDF
    CONTROLLERS --> MEDIA_ROUTE
```

1. **Subsystem Penyimpanan Berkas Dinamis (*Dynamic Storage Server Route*):**
   - Berkas fisik disimpan aman di `storage/app/public/` di luar folder web root.
   - Disajikan secara dinamis via rute `GET /storage/{path}` dengan header `Cache-Control: public, max-age=31536000` tanpa memerlukan symlink fisik.

2. **Subsystem Cetak PDF Laporan Resmi (*Barryvdh DomPDF Engine*):**
   - Menerima data dari Eloquent ORM.
   - Rendition dilakukan menggunakan Blade Template (`pdf.layout`, `pdf.sales_summary`, `pdf.activity_attendance`, `pdf.kaders`, `pdf.products`) yang dilengkapi KOP Surat Resmi Penggerak PKK Desa.

---
*Dokumen Diagram Konteks ini disusun secara formal berdasarkan arsitektur sistem SI-PKK & Marketplace UP2K Desa Gorontalo.*
