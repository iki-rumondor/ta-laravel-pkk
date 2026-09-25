# DOKUMENTASI DIAGRAM HIERARKI, DFD LEVEL 0, DAN DFD LEVEL 1
> **Sistem Informasi Manajemen PKK Desa dan Marketplace UP2K-PKK Desa Gorontalo**

Dokumen ini berisi rancangan analisis dan desain sistem (*Systems Analysis and Design*) formal untuk **Sistem Informasi PKK Desa & Marketplace UP2K**, yang meliputi:
1. **Diagram Hierarki Fungsi (*Functional Hierarchy Diagram / FHD / HIPO Chart*)**
2. **Diagram Alur Data Level 0 (*Data Flow Diagram / DFD Level 0*)**
3. **Diagram Alur Data Level 1 (*Data Flow Diagram / DFD Level 1*)**

---

## 1. DIAGRAM HIERARKI FUNGSI (FUNCTIONAL HIERARCHY DIAGRAM - FHD)

Diagram Hierarki Fungsi menggambarkan struktur hirarkis pembagian fungsi dan subsistem aplikasi dari level utama (*root*) hingga ke sub-fungsi terkecil.

### Visualisasi Diagram Hierarki Fungsi:

![Diagram Hierarki Fungsi SI-PKK & Marketplace UP2K](C:\Users\ikiru\.gemini\antigravity-ide\brain\051a93b7-2609-444a-8359-e1658defb55c\hierarchy_diagram_1785076069710.png)

```mermaid
graph TD
    classDef root fill:#0000ee,stroke:#0000aa,stroke-width:2.5px,color:#ffffff,font-weight:bold;
    classDef sub1 fill:#ffffff,stroke:#000000,stroke-width:1.5px,color:#000000,font-weight:bold;
    classDef sub2 fill:#f8fafc,stroke:#313131,stroke-width:1px,color:#313131;

    ROOT["0. SI-PKK Desa & Marketplace UP2K"]:::root

    %% Main Subsystems
    SYS1["1.0 Subsystem Otentikasi & User"]:::sub1
    SYS2["2.0 Subsystem Tata Kelola PKK & Agenda"]:::sub1
    SYS3["3.0 Subsystem Marketplace UP2K & Produk"]:::sub1
    SYS4["4.0 Subsystem Rekber Transaksi Desa"]:::sub1
    SYS5["5.0 Subsystem Pelaporan & Notifikasi"]:::sub1

    ROOT --> SYS1
    ROOT --> SYS2
    ROOT --> SYS3
    ROOT --> SYS4
    ROOT --> SYS5

    %% Sub-functions 1.0
    SYS1 --> F11["1.1 Login System"]:::sub2
    SYS1 --> F12["1.2 Registrasi Warga"]:::sub2
    SYS1 --> F13["1.3 Manajemen Profil User"]:::sub2

    %% Sub-functions 2.0
    SYS2 --> F21["2.1 Manajemen Pokja & Kader"]:::sub2
    SYS2 --> F22["2.2 Agenda 10 Program PKK"]:::sub2
    SYS2 --> F23["2.3 Presensi Attendance Kader"]:::sub2
    SYS2 --> F24["2.4 Warta & Artikel Publik"]:::sub2

    %% Sub-functions 3.0
    SYS3 --> F31["3.1 Manajemen Toko UP2K"]:::sub3
    SYS3 --> F32["3.2 Katalog Produk & Soft Delete"]:::sub2
    SYS3 --> F33["3.3 Pencarian & Filter Produk"]:::sub2
    SYS3 --> F34["3.4 Algoritma Rekomendasi Cerdas"]:::sub2

    %% Sub-functions 4.0
    SYS4 --> F41["4.1 Checkout Order PO (15m)"]:::sub2
    SYS4 --> F42["4.2 Verifikasi Struk Transfer"]:::sub2
    SYS4 --> F43["4.3 Pengantaran Barang (2h SLA)"]:::sub2
    SYS4 --> F44["4.4 Pencairan Kas & Refund Admin"]:::sub2

    %% Sub-functions 5.0
    SYS5 --> F51["5.1 Cetak PDF Presensi Kegiatan"]:::sub2
    SYS5 --> F52["5.2 Cetak PDF Omset Penjualan"]:::sub2
    SYS5 --> F53["5.3 Cetak PDF Profil Kader"]:::sub2
    SYS5 --> F54["5.4 Cetak PDF Katalog Produk"]:::sub2
    SYS5 --> F55["5.5 Pusat Notifikasi Real-time"]:::sub2
```

---

## 2. DIAGRAM ALUR DATA LEVEL 0 (DATA FLOW DIAGRAM - DFD LEVEL 0)

DFD Level 0 menggambarkan aliran data secara keseluruhan yang menghubungkan 4 Entitas Eksternal (*Admin, Kader/Penjual, Warga/Pembeli, Pengunjung*) dengan 5 Proses Utama dan 7 Data Store (*Tabel Database*).

### Visualisasi DFD Level 0:

![DFD Level 0 SI-PKK & Marketplace UP2K](C:\Users\ikiru\.gemini\antigravity-ide\brain\051a93b7-2609-444a-8359-e1658defb55c\dfd_level_0_1785076081383.png)

```mermaid
graph TD
    classDef process fill:#ffffff,stroke:#000000,stroke-width:2px,color:#000000,font-weight:bold;
    classDef actor fill:#ffffff,stroke:#000000,stroke-width:1.5px,color:#000000,font-weight:bold;
    classDef store fill:#f1f5f9,stroke:#000000,stroke-width:1px,color:#000000;

    %% External Entities
    ADMIN["Admin PKK Desa"]:::actor
    KADER["Kader / Penjual UP2K"]:::actor
    WARGA["Warga / Pembeli"]:::actor
    PUBLIK["Pengunjung Publik"]:::actor

    %% Processes
    P1(("1.0 Otentikasi & User")):::process
    P2(("2.0 Agenda & Presensi PKK")):::process
    P3(("3.0 Marketplace & Produk")):::process
    P4(("4.0 Rekber Transaksi Desa")):::process
    P5(("5.0 Pelaporan & PDF")):::process

    %% Data Stores
    D1[("D1: Data Users")]:::store
    D2[("D2: Data Toko UP2K")]:::store
    D3[("D3: Data Produk")]:::store
    D4[("D4: Data Agenda PKK")]:::store
    D5[("D5: Data Presensi")]:::store
    D6[("D6: Data Transaksi Rekber")]:::store
    D7[("D7: Data Kategori")]:::store

    %% Interconnections Process <-> Data Store
    P1 <--> D1
    P2 <--> D4
    P2 <--> D5
    P3 <--> D2
    P3 <--> D3
    P3 <--> D7
    P4 <--> D6
    P4 <--> D3
    P5 <--> D4
    P5 <--> D5
    P5 <--> D6
    P5 <--> D3

    %% Data Flows
    ADMIN -- "- Data Akun Kader<br/>- Data Kategori" --> P1
    ADMIN -- "- Data Agenda PKK" --> P2
    ADMIN -- "- Verifikasi Pembayaran<br/>- Struk Disbursement & Refund" --> P4
    P5 -- "- Stream PDF Laporan Resmi" --> ADMIN

    KADER -- "- Profil Toko & Sampul<br/>- Data Produk (Soft Delete)" --> P3
    KADER -- "- Bukti Serah Terima" --> P4
    KADER -- "- Bukti Swafoto Presensi" --> P2

    WARGA -- "- Registrasi & Login" --> P1
    WARGA -- "- Order PO & Struk Bayar" --> P4
    P3 -- "- Feed Katalog & Rekomendasi" --> WARGA

    PUBLIK -- "- Kueri Search" --> P3
    P2 -- "- Warta Kegiatan Publik" --> PUBLIK
```

### Kamus Data Store (Database Tables):
- **D1: Data Users** (Tabel `users`) — Menyimpan data akun Admin, Kader, dan Warga.
- **D2: Data Toko UP2K** (Tabel `shops`) — Menyimpan profil toko UP2K Kader (`shop_image`, `is_online`).
- **D3: Data Produk** (Tabel `products`) — Menyimpan katalog produk olahan UP2K (dengan `deleted_at` *Soft Delete*).
- **D4: Data Agenda PKK** (Tabel `pkk_activities`) — Menyimpan agenda 10 Program Pokok PKK desa.
- **D5: Data Presensi** (Tabel `pkk_activity_attendances`) — Menyimpan log kehadiran & swafoto Kader.
- **D6: Data Transaksi Rekber** (Tabel `product_transactions`) — Menyimpan alur transaksi PO dan bukti transfer.
- **D7: Data Kategori** (Tabel `categories`) — Menyimpan pengelompokan taksonomi produk UP2K.

---

## 3. DIAGRAM ALUR DATA LEVEL 1 (DATA FLOW DIAGRAM - DFD LEVEL 1)
### *Rincian Proses 4.0: Manajemen Rekber Transaksi Desa*

DFD Level 1 menguraikan secara mendalam sub-proses di dalam **Proses 4.0 (Rekber Transaksi Desa)** yang menangani alur pembayaran aman, verifikasi admin, pengantaran penjual, dan pencairan dana kas/refund.

### Visualisasi DFD Level 1 (Proses 4.0):

![DFD Level 1 Rekber Transaksi SI-PKK & Marketplace UP2K](C:\Users\ikiru\.gemini\antigravity-ide\brain\051a93b7-2609-444a-8359-e1658defb55c\dfd_level_1_1785076093327.png)

```mermaid
graph TD
    classDef process fill:#ffffff,stroke:#000000,stroke-width:2px,color:#000000,font-weight:bold;
    classDef actor fill:#ffffff,stroke:#000000,stroke-width:1.5px,color:#000000,font-weight:bold;
    classDef store fill:#f1f5f9,stroke:#000000,stroke-width:1px,color:#000000;

    %% External Entities
    WARGA["Warga / Pembeli"]:::actor
    ADMIN["Admin PKK Desa"]:::actor
    KADER["Kader / Penjual UP2K"]:::actor

    %% Sub-Processes Process 4.0
    P41(("4.1 Checkout Order PO<br/>(Timer 15m)")):::process
    P42(("4.2 Verifikasi Struk<br/>Bayar Admin")):::process
    P43(("4.3 Pengantaran Barang<br/>(2h SLA & Foto Receipt)")):::process
    P44(("4.4 Pencairan Kas<br/>& Refund Admin")):::process

    %% Data Stores
    D3[("D3: Data Produk")]:::store
    D6[("D6: Data Transaksi Rekber")]:::store

    %% Flows 4.1
    WARGA -- "1. Submit Order PO & Struk Bayar (proof_file)" --> P41
    P41 --> |Potong Stok Sementara| D3
    P41 --> |Status: pending_payment -> payment_submitted| D6

    %% Flows 4.2
    D6 --> |Cek Struk Transfer| P42
    ADMIN -- "2. Verifikasi Struk Valid" --> P42
    P42 --> |Status: payment_verified| D6
    P42 -- "3. Alert Order Siap Diantar" --> KADER

    %% Flows 4.3
    KADER -- "4. Upload Foto Serah Terima (delivery_proof)" --> P43
    P43 --> |Status: delivered| D6
    WARGA -- "5. Konfirmasi Terima Barang" --> P43

    %% Flows 4.4
    D6 --> |Cek Status Delivered / Cancel| P44
    ADMIN -- "6. Upload Struk Cair (disbursement_proof) / Refund" --> P44
    P44 --> |Status: completed / refunded| D6
    P44 -- "7. Transfer Uang Kas Cair" --> KADER
    P44 -- "8. Refund Uang Batal" --> WARGA
```

### Rincian Sub-Proses DFD Level 1 (Proses 4.0):
1. **Sub-Proses 4.1 (Checkout Order PO - Timer 15m):**
   - Warga memilih produk UP2K dan melakukan checkout.
   - Sistem memotong stok produk di **D3: Data Produk** dan membuat baris transaksi baru di **D6: Data Transaksi Rekber** dengan status `pending_payment` dan timer 15 menit (`expires_at`). Warga mengunggah `proof_file`.
2. **Sub-Proses 4.2 (Verifikasi Struk Bayar Admin):**
   - Admin memeriksa keabsahan struk transfer Warga di kas Rekber Desa.
   - Admin mengonfirmasi pembayaran -> Status transaksi di **D6** berubah menjadi `payment_verified`. Sistem mengirimkan alert ke Penjual.
3. **Sub-Proses 4.3 (Pengantaran Barang - SLA 2 Jam & Foto Receipt):**
   - Penjual mengantarkan pesanan ke rumah Warga dalam batas waktu SLA 2 jam.
   - Penjual mengunggah foto bukti serah terima (`delivery_proof`) -> Status di **D6** berubah menjadi `delivered`.
4. **Sub-Proses 4.4 (Pencairan Kas & Refund Admin):**
   - Admin mentransfer uang kas hasil penjualan ke rekening/dompet Kader Toko UP2K dan mengunggah `disbursement_proof` -> Status di **D6** menjadi `completed`.
   - Jika transaksi dibatalkan, Admin mentransfer kembali uang ke Warga dan mengunggah `refund_proof` -> Status di **D6** menjadi `refunded`.

---
*Dokumen ini merupakan spesifikasi lengkap Diagram Hierarki, DFD Level 0, dan DFD Level 1 resmi untuk Sistem Informasi PKK Desa & Marketplace UP2K.*
