@echo off
echo =========================================================
echo  SI PKK & UP2K DESA GORONTALO - SCRIPT PEMBERSIH STORAGE
echo =========================================================
echo.

php artisan storage:clean --seed

echo.
echo =========================================================
echo  PEMBERSIHAN STORAGE & SEEDING SELESAI!
echo =========================================================
pause
