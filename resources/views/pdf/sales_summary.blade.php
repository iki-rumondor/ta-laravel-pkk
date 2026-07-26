@extends('pdf.layout')

@section('title', 'Laporan Omset & Penjualan Marketplace UP2K')

@section('content')
<div class="report-title">
    <h4>LAPORAN REKAPITULASI OMSET &amp; PENJUALAN MARKETPLACE UP2K-PKK</h4>
    <p>Periode: {{ $startDate ?? 'Awal' }} s.d {{ $endDate ?? 'Saat Ini' }}</p>
</div>

<table class="data-table">
    <thead>
        <tr>
            <th style="width: 5%; text-align: center;">No</th>
            <th style="width: 12%;">ID Trx</th>
            <th style="width: 18%;">Waktu Transaksi</th>
            <th style="width: 20%;">Toko UP2K Seller</th>
            <th style="width: 20%;">Nama Produk</th>
            <th style="width: 15%;">Pembeli</th>
            <th style="width: 10%; text-align: right;">Nominal (Rp)</th>
        </tr>
    </thead>
    <tbody>
        @forelse($transactions as $index => $trx)
        <tr>
            <td style="text-align: center;">{{ $index + 1 }}</td>
            <td><strong>#{{ $trx->id }}</strong></td>
            <td>{{ \Carbon\Carbon::parse($trx->created_at)->translatedFormat('d M Y H:i') }}</td>
            <td>{{ $trx->product->shop->name ?? '-' }}</td>
            <td>{{ $trx->product->name ?? '-' }}</td>
            <td>{{ $trx->user->name ?? 'Warga' }}</td>
            <td style="text-align: right; font-weight: bold;">Rp {{ number_format($trx->total_revenue, 0, ',', '.') }}</td>
        </tr>
        @empty
        <tr>
            <td colspan="7" style="text-align: center; color: #94a3b8;">Belum ada data transaksi penjualan pada periode ini.</td>
        </tr>
        @endforelse
    </tbody>
</table>
@endsection
