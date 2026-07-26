<?php

namespace App\Enums;

enum PokjaTypeEnum: string {
    case POKJA_1 = 'pokja_1'; // Gotong Royong & Pancasila
    case POKJA_2 = 'pokja_2'; // Keterampilan & UP2K-PKK
    case POKJA_3 = 'pokja_3'; // Pangan, Sandang, Perumahan
    case POKJA_4 = 'pokja_4'; // Kesehatan (Posyandu) & Lingkungan
    case UMUM = 'umum';       // Kegiatan Umum PKK Desa
}
