@extends('pdf.layout')

@section('title', 'Laporan Pendataan & Profil Kader PKK Desa')

@section('content')
<div class="report-title">
    <h4>LAPORAN PENDATAAN &amp; PROFIL KADER PKK DESA</h4>
    <p>Dicetak Pada: {{ now()->translatedFormat('d F Y') }}</p>
</div>

<table class="data-table">
    <thead>
        <tr>
            <th style="width: 5%; text-align: center;">No</th>
            <th style="width: 25%;">Nama Lengkap</th>
            <th style="width: 15%;">Username / NIK</th>
            <th style="width: 18%;">No. HP / WhatsApp</th>
            <th style="width: 25%;">Alamat Lengkap</th>
            <th style="width: 12%; text-align: center;">Total Presensi</th>
        </tr>
    </thead>
    <tbody>
        @forelse($kaders as $index => $kader)
        <tr>
            <td style="text-align: center;">{{ $index + 1 }}</td>
            <td><strong>{{ $kader->name }}</strong></td>
            <td>{{ $kader->username }}</td>
            <td>{{ $kader->phone_number ?? '-' }}</td>
            <td>{{ $kader->address ?? '-' }}</td>
            <td style="text-align: center; font-weight: bold; color: #0000ee;">
                {{ $kader->attendances_count }} Presensi
            </td>
        </tr>
        @empty
        <tr>
            <td colspan="6" style="text-align: center; color: #94a3b8;">Belum ada data kader PKK terdaftar.</td>
        </tr>
        @endforelse
    </tbody>
</table>
@endsection
