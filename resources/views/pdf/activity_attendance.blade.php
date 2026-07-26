@extends('pdf.layout')

@section('title', 'Laporan Rekapitulasi Presensi Kegiatan PKK')

@section('content')
<div class="report-title">
    <h4>LAPORAN REKAPITULASI PRESENSI KEGIATAN PKK</h4>
    <p>Periode: {{ $startDate ?? 'Awal' }} s.d {{ $endDate ?? 'Saat Ini' }}</p>
</div>

<table class="data-table">
    <thead>
        <tr>
            <th style="width: 5%; text-align: center;">No</th>
            <th style="width: 25%;">Nama Kegiatan</th>
            <th style="width: 20%;">Tanggal &amp; Waktu</th>
            <th style="width: 20%;">Lokasi</th>
            <th style="width: 15%; text-align: center;">Hadir / Total</th>
            <th style="width: 15%; text-align: center;">Status Verified</th>
        </tr>
    </thead>
    <tbody>
        @forelse($activities as $index => $item)
        <tr>
            <td style="text-align: center;">{{ $index + 1 }}</td>
            <td><strong>{{ $item->title }}</strong></td>
            <td>
                {{ \Carbon\Carbon::parse($item->activity_date)->translatedFormat('d M Y') }}<br>
                <small style="color: #64748b;">{{ substr($item->start_time, 0, 5) }} - {{ substr($item->end_time, 0, 5) }} WITA</small>
            </td>
            <td>{{ $item->location }}</td>
            <td style="text-align: center;">
                <strong>{{ $item->attendances_count }}</strong> / {{ $totalKadersCount }} Kader
            </td>
            <td style="text-align: center;">
                <span class="badge badge-success">{{ $item->verified_attendances_count }} Disetujui</span>
            </td>
        </tr>
        @empty
        <tr>
            <td colspan="6" style="text-align: center; color: #94a3b8;">Belum ada data kegiatan pada periode ini.</td>
        </tr>
        @endforelse
    </tbody>
</table>
@endsection
