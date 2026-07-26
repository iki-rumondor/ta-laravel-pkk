<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>@yield('title', 'Laporan Resmi PKK Desa')</title>
    <style>
        @page {
            margin: 20mm 15mm 20mm 15mm;
        }
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            font-size: 11px;
            color: #1e293b;
            line-height: 1.4;
        }
        .header {
            text-align: center;
            margin-bottom: 15px;
            position: relative;
        }
        .header h3 {
            margin: 0;
            font-size: 11px;
            font-weight: bold;
            letter-spacing: 1px;
            color: #475569;
            text-transform: uppercase;
        }
        .header h1 {
            margin: 2px 0;
            font-size: 16px;
            font-weight: 800;
            color: #0f172a;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .header h2 {
            margin: 0;
            font-size: 13px;
            font-weight: bold;
            color: #0000ee;
            text-transform: uppercase;
        }
        .header p {
            margin: 3px 0 0 0;
            font-size: 9px;
            color: #64748b;
        }
        .kop-line {
            border-bottom: 3px solid #0f172a;
            margin-top: 8px;
            margin-bottom: 2px;
        }
        .kop-line-thin {
            border-bottom: 1px solid #0f172a;
            margin-bottom: 15px;
        }
        .report-title {
            text-align: center;
            margin-bottom: 15px;
        }
        .report-title h4 {
            margin: 0;
            font-size: 13px;
            font-weight: bold;
            text-transform: uppercase;
            color: #0f172a;
            text-decoration: underline;
        }
        .report-title p {
            margin: 3px 0 0 0;
            font-size: 10px;
            color: #475569;
        }
        .summary-box {
            width: 100%;
            margin-bottom: 15px;
            border-collapse: collapse;
        }
        .summary-box td {
            background-color: #f8fafc;
            border: 1px solid #cbd5e1;
            padding: 8px 12px;
            text-align: center;
        }
        .summary-box .val {
            font-size: 14px;
            font-weight: bold;
            color: #0000ee;
            display: block;
        }
        .summary-box .lbl {
            font-size: 9px;
            color: #64748b;
            text-transform: uppercase;
            font-weight: bold;
        }
        table.data-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }
        table.data-table th {
            background-color: #0f172a;
            color: #ffffff;
            font-size: 10px;
            font-weight: bold;
            text-transform: uppercase;
            padding: 7px 8px;
            border: 1px solid #0f172a;
            text-align: left;
        }
        table.data-table td {
            padding: 6px 8px;
            border: 1px solid #cbd5e1;
            font-size: 10px;
            vertical-align: top;
        }
        table.data-table tr:nth-child(even) {
            background-color: #f8fafc;
        }
        .badge {
            display: inline-block;
            padding: 2px 6px;
            font-size: 8px;
            font-weight: bold;
            border-radius: 4px;
            text-transform: uppercase;
        }
        .badge-success { background-color: #dcfce7; color: #166534; }
        .badge-warning { background-color: #fef9c3; color: #854d0e; }
        .badge-danger { background-color: #fee2e2; color: #991b1b; }
        .badge-info { background-color: #dbeafe; color: #1e40af; }
        
        .signature-table {
            width: 100%;
            margin-top: 30px;
            page-break-inside: avoid;
        }
        .signature-table td {
            width: 50%;
            text-align: center;
            vertical-align: top;
            font-size: 10px;
        }
        .signature-space {
            height: 50px;
        }
        .footer {
            position: fixed;
            bottom: -10mm;
            left: 0;
            right: 0;
            font-size: 8px;
            color: #94a3b8;
            text-align: justify;
            border-top: 1px solid #e2e8f0;
            padding-top: 4px;
        }
    </style>
</head>
<body>

    <!-- Official Header / KOP Surat -->
    <div class="header">
        <h3>PEMBERDAYAAN KESEJAHTERAAN KELUARGA (PKK)</h3>
        <h1>TIM PENGGERAK PKK DESA</h1>
        <h2>SISTEM INFORMASI PKK &amp; MARKETPLACE UP2K</h2>
        <p>Alamat: Kantor Kepala Desa &bull; Website / Sistem Informasi Resmi PKK Desa</p>
    </div>
    <div class="kop-line"></div>
    <div class="kop-line-thin"></div>

    <!-- Main Content -->
    @yield('content')

    <!-- Signature Section -->
    <table class="signature-table">
        <tr>
            <td>
                <p>Mengetahui,<br><strong>Ketua TP PKK Desa</strong></p>
                <div class="signature-space"></div>
                <p><strong><u>( .................................................. )</u></strong></p>
            </td>
            <td>
                <p>Dicetak Pada: {{ now()->translatedFormat('d F Y H:i') }} WITA<br><strong>Administrator Sistem Desa</strong></p>
                <div class="signature-space"></div>
                <p><strong><u>( Admin Desa )</u></strong></p>
            </td>
        </tr>
    </table>

    <div class="footer">
        Dokumen ini dibuat secara otomatis oleh Sistem Informasi PKK Desa &amp; Marketplace UP2K-PKK. Berkas resmi &bull; Halaman 1
    </div>

</body>
</html>
