@echo off
setlocal EnableExtensions
chcp 65001 >nul
cd /d "%~dp0"

title SI PKK ^& UP2K Desa - Setup ^& Launcher

echo ========================================================================
echo   SISTEM INFORMASI PKK DESA ^& MARKETPLACE UP2K-PKK
echo   Script Setup Otomatis ^& Menjalankan Aplikasi di Perangkat Baru
echo ========================================================================
echo.

:: Cek folder proyek Laravel
if not exist "artisan" (
    set "ERR_CODE=GAGAL-00"
    set "ERR_MSG=File proyek Laravel ^(artisan / composer.json^) tidak ditemukan di folder ini."
    set "ERR_HINT=Pastikan script start-app.bat berada di dalam folder utama proyek hasil git clone."
    goto :ERROR_EXIT
)
if not exist "composer.json" (
    set "ERR_CODE=GAGAL-00"
    set "ERR_MSG=File composer.json tidak ditemukan di folder ini."
    set "ERR_HINT=Pastikan Anda menjalankan script di dalam root folder proyek Laravel."
    goto :ERROR_EXIT
)

:: ========================================================================
:: LANGKAH 1/8: Cek Prasyarat Sistem (PHP, Ekstensi PHP, Composer)
:: ========================================================================
echo [LANGKAH 1/8] Memeriksa prasyarat sistem ^(PHP ^>= 8.3 dan Composer^)...

where php >nul 2>&1
if errorlevel 1 (
    set "ERR_CODE=GAGAL-01"
    set "ERR_MSG=PHP tidak ditemukan di PATH sistem Windows."
    set "ERR_HINT=Instal PHP 8.3+ atau XAMPP/Laragon lalu tambahkan folder php.exe ke Environment Variables PATH."
    goto :ERROR_EXIT
)

for /f "delims=" %%v in ('php -r "echo PHP_VERSION;"') do set "PHP_VER=%%v"
php -r "exit(version_compare(PHP_VERSION, '8.3.0', '>=') ? 0 : 1);"
if errorlevel 1 (
    set "ERR_CODE=GAGAL-02"
    set "ERR_MSG=Versi PHP Anda ^(%PHP_VER%^) tidak memenuhi syarat minimal ^(PHP 8.3+^)."
    set "ERR_HINT=Perbarui PHP Anda ke versi 8.3 atau lebih baru ^(disarankan Laragon/XAMPP PHP 8.3+^)."
    goto :ERROR_EXIT
)
echo   [OK] PHP %PHP_VER% terdeteksi.

php -r "$req=['mbstring','openssl','pdo','fileinfo','gd','curl','xml','zip','ctype','tokenizer']; $miss=array_filter($req, function($e){ return !extension_loaded($e); }); if(!empty($miss)){ echo '  Ekstensi PHP belum aktif: '.implode(', ', $miss).PHP_EOL; exit(1); }"
if errorlevel 1 (
    set "ERR_CODE=GAGAL-03"
    set "ERR_MSG=Satu atau lebih ekstensi PHP wajib belum aktif."
    set "ERR_HINT=Buka file php.ini ^(cek lokasi via 'php --ini'^), hapus tanda titik koma ^(;^) pada ekstensi yang kurang, lalu jalankan ulang."
    goto :ERROR_EXIT
)
echo   [OK] Seluruh ekstensi dasar PHP aktif.

where composer >nul 2>&1
if errorlevel 1 (
    set "ERR_CODE=GAGAL-04"
    set "ERR_MSG=Composer tidak ditemukan di PATH sistem."
    set "ERR_HINT=Unduh dan instal Composer dari https://getcomposer.org/ lalu buka ulang terminal."
    goto :ERROR_EXIT
)
echo   [OK] Composer terdeteksi.
echo.

:: ========================================================================
:: LANGKAH 2/8: Menyiapkan File Konfigurasi .env
:: ========================================================================
echo [LANGKAH 2/8] Memeriksa konfigurasi file .env...

if not exist ".env" (
    if not exist ".env.example" (
        set "ERR_CODE=GAGAL-05"
        set "ERR_MSG=File .env dan .env.example tidak ditemukan."
        set "ERR_HINT=Jalankan 'git checkout -- .env.example' untuk memulihkan template konfigurasi."
        goto :ERROR_EXIT
    )
    copy /Y ".env.example" ".env" >nul
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-05"
        set "ERR_MSG=Gagal menyalin .env.example menjadi .env."
        set "ERR_HINT=Pastikan folder proyek memiliki izin tulis ^(write permission^)."
        goto :ERROR_EXIT
    )
    php -r "$f='.env'; $q=chr(34); $c=file_get_contents($f); $c=preg_replace('/^APP_NAME=.*$/m', 'APP_NAME='.$q.'SI PKK & UP2K Desa'.$q, $c); $c=preg_replace('/^APP_URL=.*$/m', 'APP_URL=http://127.0.0.1:8000', $c); $c=preg_replace('/^DB_CONNECTION=.*$/m', 'DB_CONNECTION=sqlite', $c); $c=preg_replace('/^(DB_HOST|DB_PORT|DB_DATABASE|DB_USERNAME|DB_PASSWORD)=/m', '# $1=', $c); file_put_contents($f, $c);"
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-05"
        set "ERR_MSG=Gagal mengonfigurasi file .env secara otomatis."
        set "ERR_HINT=Periksa isi file .env dan pastikan dapat ditulis."
        goto :ERROR_EXIT
    )
    echo   [OK] File .env dibuat otomatis dengan database default SQLite ^(tanpa perlu XAMPP/MySQL^).
) else (
    echo   [OK] File .env sudah ada, menggunakan konfigurasi yang tersimpan.
)
echo.

:: ========================================================================
:: LANGKAH 3/8: Instalasi Dependensi Backend (Composer)
:: ========================================================================
echo [LANGKAH 3/8] Memeriksa dependensi PHP ^(folder vendor^)...

if not exist "vendor\autoload.php" (
    echo   Mengunduh paket PHP via Composer... ^(membutuhkan koneksi internet^)
    call composer install --no-interaction --prefer-dist
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-06"
        set "ERR_MSG=Proses 'composer install' gagal."
        set "ERR_HINT=Periksa koneksi internet, sertifikat SSL PHP ^(curl.cainfo^), dan pastikan ekstensi zip/curl aktif."
        goto :ERROR_EXIT
    )
    echo   [OK] Dependensi Composer berhasil diinstal.
) else (
    echo   [OK] Folder vendor sudah tersedia, melewati composer install.
)
echo.

:: ========================================================================
:: LANGKAH 4/8: Menyiapkan APP_KEY
:: ========================================================================
echo [LANGKAH 4/8] Memeriksa Application Key ^(APP_KEY^)...

php -r "$c=file_get_contents('.env'); exit(preg_match('/^APP_KEY=\S+/m', $c) ? 0 : 1);"
if errorlevel 1 (
    php artisan key:generate --force
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-07"
        set "ERR_MSG=Gagal membuat APP_KEY ^(php artisan key:generate^)."
        set "ERR_HINT=Pastikan file .env dapat ditulis dan tidak read-only."
        goto :ERROR_EXIT
    )
    echo   [OK] APP_KEY baru berhasil dibuat.
) else (
    echo   [OK] APP_KEY sudah terisi.
)
echo.

:: ========================================================================
:: LANGKAH 5/8: Menyiapkan Database, Migrasi & Data Awal
:: ========================================================================
echo [LANGKAH 5/8] Menyiapkan database dan menjalankan migrasi...

for /f "delims=" %%d in ('php -r "$c=file_get_contents('.env'); echo preg_match('/^DB_CONNECTION=(\S+)/m', $c, $m) ? trim($m[1]) : 'sqlite';"') do set "DB_CONN=%%d"
echo   Driver database terdeteksi: %DB_CONN%

if /i "%DB_CONN%"=="sqlite" (
    php -r "exit(extension_loaded('pdo_sqlite') ? 0 : 1);"
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-08"
        set "ERR_MSG=Ekstensi PHP 'pdo_sqlite' belum aktif di php.ini."
        set "ERR_HINT=Buka php.ini, aktifkan 'extension=pdo_sqlite' dan 'extension=sqlite3', lalu jalankan ulang script."
        goto :ERROR_EXIT
    )
    php -r "$c=file_get_contents('.env'); $db=preg_match('/^DB_DATABASE=(\S+)/m', $c, $m) ? trim(trim($m[1]), chr(34).chr(39)) : 'database/database.sqlite'; if($db===''){ $db='database/database.sqlite'; } if($db!==':memory:' && !file_exists($db)){ $dir=dirname($db); if($dir && $dir!=='.' && !is_dir($dir)) mkdir($dir, 0755, true); touch($db); }"
) else (
    php -r "exit(extension_loaded('pdo_mysql') ? 0 : 1);"
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-08B"
        set "ERR_MSG=Ekstensi PHP 'pdo_mysql' belum aktif di php.ini."
        set "ERR_HINT=Buka php.ini, aktifkan 'extension=pdo_mysql', atau ubah DB_CONNECTION=sqlite di file .env."
        goto :ERROR_EXIT
    )
)

php artisan migrate --force
if errorlevel 1 (
    set "ERR_CODE=GAGAL-09"
    set "ERR_MSG=Migrasi database ^(php artisan migrate^) gagal."
    set "ERR_HINT=Jika memakai MySQL pastikan service MySQL aktif dan database sudah dibuat. Jika SQLite pastikan folder database bisa ditulis."
    goto :ERROR_EXIT
)
echo   [OK] Struktur tabel database siap.

php -r "require 'vendor/autoload.php'; $app=require 'bootstrap/app.php'; $app->make('Illuminate\Contracts\Console\Kernel')->bootstrap(); try { exit(App\Models\User::count() > 0 ? 0 : 1); } catch (Throwable $e) { exit(1); }"
if errorlevel 1 (
    echo   Database masih kosong, mengisi data awal ^(db:seed^)...
    php artisan db:seed --force
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-10"
        set "ERR_MSG=Pengisian data awal ^(php artisan db:seed^) gagal."
        set "ERR_HINT=Coba jalankan 'php artisan migrate:fresh --seed' secara manual untuk mereset database."
        goto :ERROR_EXIT
    )
    echo   [OK] Data awal ^(akun admin, kader, warga, produk, kegiatan^) berhasil diisi.
) else (
    echo   [OK] Data pengguna sudah ada di database, melewati seeding.
)
echo.

:: ========================================================================
:: LANGKAH 6/8: Menyiapkan Storage Link
:: ========================================================================
echo [LANGKAH 6/8] Memeriksa storage link publik...

if not exist "public\storage" (
    php artisan storage:link >nul 2>&1
    if errorlevel 1 (
        echo   [PERINGATAN] Symlink public\storage gagal dibuat ^(umumnya perlu Run as Administrator^).
        echo                Aplikasi tetap aman karena tersedia route fallback /storage/{path}.
    ) else (
        echo   [OK] Symlink public\storage berhasil dibuat.
    )
) else (
    echo   [OK] Symlink public\storage sudah tersedia.
)
echo.

:: ========================================================================
:: LANGKAH 7/8: Menyiapkan Aset Frontend & Membersihkan Cache
:: ========================================================================
echo [LANGKAH 7/8] Memeriksa aset frontend ^(Vite^) dan membersihkan cache...

if exist "public\hot" (
    del /f /q "public\hot" >nul 2>&1
)

if not exist "public\build\manifest.json" (
    echo   Folder public\build belum tersedia, mencoba build via Node.js/NPM...
    where npm >nul 2>&1
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-11"
        set "ERR_MSG=Aset frontend ^(public\build\manifest.json^) tidak ditemukan dan Node.js/NPM tidak terpasang."
        set "ERR_HINT=Instal Node.js LTS dari https://nodejs.org/ atau pulihkan folder build via 'git checkout -- public/build'."
        goto :ERROR_EXIT
    )
    if not exist "node_modules" (
        echo   Menjalankan npm install --ignore-scripts...
        call npm install --ignore-scripts
        if errorlevel 1 (
            set "ERR_CODE=GAGAL-12"
            set "ERR_MSG=Proses 'npm install' gagal."
            set "ERR_HINT=Periksa koneksi internet, hapus folder node_modules jika korup, lalu ulangi."
            goto :ERROR_EXIT
        )
    )
    echo   Menjalankan npm run build...
    call npm run build
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-12"
        set "ERR_MSG=Proses 'npm run build' gagal."
        set "ERR_HINT=Periksa versi Node.js ^(disarankan v20+ / v22 LTS^) dan log error di atas."
        goto :ERROR_EXIT
    )
    echo   [OK] Aset frontend berhasil dibuild.
) else (
    echo   [OK] Aset frontend terkompilasi ^(public\build^) sudah siap digunakan.
)

php artisan optimize:clear >nul 2>&1
echo   [OK] Cache konfigurasi/route/view dibersihkan.
echo.

:: ========================================================================
:: LANGKAH 8/8: Menjalankan Server Aplikasi Laravel
:: ========================================================================
echo [LANGKAH 8/8] Menjalankan server lokal Laravel...

set "APP_PORT=8000"
php -r "$s=@fsockopen('127.0.0.1', 8000, $e, $s2, 1); if($s){ fclose($s); exit(1); } exit(0);"
if errorlevel 1 (
    echo   [INFO] Port 8000 sedang digunakan aplikasi lain, mencoba port 8080...
    set "APP_PORT=8080"
    php -r "$s=@fsockopen('127.0.0.1', 8080, $e, $s2, 1); if($s){ fclose($s); exit(1); } exit(0);"
    if errorlevel 1 (
        set "ERR_CODE=GAGAL-13"
        set "ERR_MSG=Port 8000 dan 8080 sama-sama sedang digunakan oleh aplikasi lain."
        set "ERR_HINT=Tutup aplikasi yang memakai port 8000/8080 atau jalankan manual: php artisan serve --port=8081"
        goto :ERROR_EXIT
    )
)

echo.
echo ========================================================================
echo   APLIKASI SIAP DIGUNAKAN!
echo ========================================================================
echo   URL Aplikasi  : http://127.0.0.1:%APP_PORT%
echo.
echo   Akun Demo Bawaan ^(Password semua akun: password123^):
echo     - Admin PKK      : adminpkk
echo     - Kader Mawar    : up2kmawar
echo     - Kader Melati   : up2kmelati
echo     - Kader Pokja IV : kaderrahma
echo     - Warga 1        : ahmads
echo     - Warga 2        : budiw
echo.
echo   Browser akan terbuka otomatis dalam beberapa detik...
echo   Tekan Ctrl + C di jendela ini untuk menghentikan server.
echo ========================================================================
echo.

start "" /b cmd /c "timeout /t 2 /nobreak >nul && start http://127.0.0.1:%APP_PORT%"
php artisan serve --host=127.0.0.1 --port=%APP_PORT%

if errorlevel 1 (
    set "ERR_CODE=GAGAL-13"
    set "ERR_MSG=Server Laravel berhenti dengan error."
    set "ERR_HINT=Periksa pesan error di atas atau jalankan 'php artisan serve --port=8081'."
    goto :ERROR_EXIT
)

goto :END

:ERROR_EXIT
echo.
echo ========================================================================
echo   [%ERR_CODE%] TERJADI KENDALA!
echo ========================================================================
echo   Masalah : %ERR_MSG%
echo   Solusi  : %ERR_HINT%
echo.
echo   Lihat dokumen PANDUAN_2_SOLUSI_ERROR.pdf untuk langkah perbaikan
echo   lengkap sesuai kode [%ERR_CODE%].
echo ========================================================================
echo.
pause
exit /b 1

:END
endlocal
exit /b 0
