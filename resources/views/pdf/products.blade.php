@extends('pdf.layout')

@section('title', 'Laporan Katalog Produk & Inventaris UP2K')

@section('content')
<div class="report-title">
    <h4>LAPORAN KATALOG PRODUK &amp; INVENTARIS USAHA UP2K DESA</h4>
    <p>Dicetak Pada: {{ now()->translatedFormat('d F Y') }}</p>
</div>

<table class="data-table">
    <thead>
        <tr>
            <th style="width: 5%; text-align: center;">No</th>
            <th style="width: 25%;">Nama Produk</th>
            <th style="width: 15%;">Kategori</th>
            <th style="width: 20%;">Toko UP2K Pemilik</th>
            <th style="width: 15%; text-align: right;">Harga (Rp)</th>
            <th style="width: 10%; text-align: center;">Stok</th>
            <th style="width: 10%; text-align: center;">Status</th>
        </tr>
    </thead>
    <tbody>
        @forelse($products as $index => $prod)
        <tr>
            <td style="text-align: center;">{{ $index + 1 }}</td>
            <td><strong>{{ $prod->name }}</strong></td>
            <td>{{ $prod->category->name ?? '-' }}</td>
            <td>{{ $prod->shop->name ?? '-' }}</td>
            <td style="text-align: right; font-weight: bold;">Rp {{ number_format($prod->price, 0, ',', '.') }}</td>
            <td style="text-align: center;">{{ $prod->stock }}</td>
            <td style="text-align: center;">
                @if($prod->stock > 0)
                    <span class="badge badge-success">Tersedia</span>
                @else
                    <span class="badge badge-danger">Habis</span>
                @endif
            </td>
        </tr>
        @empty
        <tr>
            <td colspan="7" style="text-align: center; color: #94a3b8;">Belum ada data produk UP2K terdaftar.</td>
        </tr>
        @endforelse
    </tbody>
</table>
@endsection
