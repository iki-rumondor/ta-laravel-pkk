<?php

namespace App\Enums;

enum RoleEnum: string {
    case ADMIN = 'admin';   // Admin Desa & Pengurus PKK Utama
    case KADER = 'kader';   // Kader PKK Desa (Presensi & Pemasaran Produk UP2K)
    case WARGA = 'warga';   // Warga Desa / Normal User (Pembeli & Order Management)
}
