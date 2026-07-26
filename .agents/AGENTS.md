# PROJECT AGENT RULES & ENGINEERING DIRECTIVES

## Refactor Sistem Informasi PKK Desa & Marketplace UP2K-PKK

Seluruh AI Agent yang bekerja di repository `laravel-p3k` **WAJIB MENGIKUTI DAN MEMATUHI ATURAN INI WITHOUT EXCEPTION**.

---

### 1. PROTOKOL CONTEXT7 & SINGLE SOURCE OF TRUTH

- **Wajib Verifikasi MCP Context7:** Sebelum menggunakan API, library, paket Composer, atau NPM package baru, agent **WAJIB** melakukan query melalui MCP `context7` (`resolve-library-id` & `query-docs`) untuk membaca dokumentasi dan panduan versi resmi terbaru.
- **Tidak Mengandalkan Memori Internal:** Jangan pernah berasumsi mengenai fungsi API yang sudah usang (_deprecated_). Selalu gunakan sintaks dan best practice terkini dari Context7.

---

### 2. STANDAR UI & ANTI "AI LOOKS" AESTHETICS (`.agents/skills/`)

Seluruh pengembangan antarmuka (Frontend React / Inertia / Shadcn UI) **WAJIB** berpedoman pada:

1. `@[.agents/skills/design.md]` (Gusto Design System: `#0000ee` accent, `#313131` high contrast text, `#d9d9d9` border, `system-ui` typography, 8px base grid).
2. `@[.agents/skills/taste-SKILL.md]` (Anti-Slop Frontend Skill: Dials `VARIANCE: 6`, `MOTION: 4`, `DENSITY: 5`, 44px min touch target, 2px focus ring).

#### LARANGAN KERAS "AI LOOKS" (ANTI-SLOP RULES):

- ❌ **Dilarang Badge Berlebihan:** Badges **HANYA** diperbolehkan untuk menampilkan status data yang valid (misal: Status Enum Transaksi `PAYMENT_SUBMITTED`, Status Enum PO `VERIFIED`). Dilarang memakai badge acak sebagai hiasan visual/dekorasi.
- ❌ **Dilarang Gradient Color Mencolok:** Dilarang keras menggunakan _AI-purple gradients_, glowing neon blobs, atau kombinasi gradasi warna yang mencolok. Gunakan background netral yang bersih (`#ffffff` / `#f8fafc`) dengan aksen warna tunggal `#0000ee`.
- ❌ **Dilarang Duplicate CTA Intent:** Maksimal 1 CTA utama per section (misal: tidak ada tombol "Beli" dan "Pesan" bersamaan di 1 halaman yang membuat bingung).
- ❌ **Viewport Stability:** Selalu gunakan `min-h-[100dvh]` pada full page view (dilarang `h-screen` murni) agar tidak jumping di browser HP.

---

### 3. STANDAR BACKEND, PERFORMA QUERY, & LAZY LOADING

Aplikasi lambat hampir selalu disebabkan oleh query database yang buruk dan N+1 problem. Seluruh pengembangan backend Laravel **WAJIB** menerapkan:

- ⚡ **Pencegahan N+1 Query (Wajib Eager Loading):**
    - Dilarang memanggil relasi Eloquent di dalam loop. Selalu gunakan `with(['shop', 'category'])` pada Controller / Repository.
    - Gunakan `select()` spesifik untuk kolom yang dibutuhkan saja (dilarang `SELECT *` untuk query tabel besar).
- ⚡ **Wajib Lazy Loading & Pagination:**
    - Seluruh query daftar data yang ditampilkan ke user (Katalog Produk, List Agenda Kegiatan, Log Absensi, History Pesanan, Rekonsiliasi Cash) **WAJIB MENGGUNAKAN PAGINATION** (`Inertia::render()` dengan Laravel LengthAwarePagination atau CursorPagination).
    - Default per-page awal **sedikit (misal: 10 - 15 item)** agar _load awal cepat_.
    - Di sisi Frontend, gunakan **Lazy Loading / Infinite Scroll / Progressive Loading** via Inertia `router.reload({ only: [...] })` atau pagination bar saat user menavigasi/scroll lebih lanjut.
- ⚡ **Transactional Data Integrity:**
    - Setiap mutasi bertahap (potong stok, rotasi pengadaan konsumsi, pembatalan PO) wajib dibungkus dalam `DB::transaction()`.

---

### 4. WORKFLOW EXECUTION & TESTING

- Setiap perubahan backend wajib diverifikasi dengan **Pest PHP** (`vendor/bin/pest`).
- Setiap kompilasi frontend wajib teruji via `npm run build` tanpa error kompilasi Tailwind v4 atau Inertia React JSX.
