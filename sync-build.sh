#!/usr/bin/env bash

# ==============================================================================
# Script Manual: Sync Build Assets ke Folder Addons Domain
# ==============================================================================

set -e

TARGET_DIR="$HOME/addons/pkk.weebs-project.web.id"

echo "=================================================="
echo "📦 Sinkronisasi Folder Build ke Addons Domain"
echo "=================================================="

# 1. Cek apakah folder addons target ada
if [ ! -d "$TARGET_DIR" ]; then
    echo "ℹ️  Folder target '$TARGET_DIR' tidak ditemukan di lingkungan ini."
    echo "    Proses selesai (tidak ada yang disinkronkan)."
    exit 0
fi

echo "✅ Folder target ditemukan: $TARGET_DIR"

# 2. Tentukan letak repo dan folder build sumber
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC_BUILD=""

if [ -d "$REPO_DIR/public/build" ]; then
    SRC_BUILD="$REPO_DIR/public/build"
elif [ -d "$REPO_DIR/build" ]; then
    SRC_BUILD="$REPO_DIR/build"
fi

# Jika folder build belum ada di repo, tawarkan/beri tahu untuk build
if [ -z "$SRC_BUILD" ]; then
    echo "⚠️  Folder build tidak ditemukan di repo ($REPO_DIR/public/build)."
    echo "    Menjalankan 'npm run build' terlebih dahulu..."
    (cd "$REPO_DIR" && npm run build)
    SRC_BUILD="$REPO_DIR/public/build"
fi

# 3. Hapus folder build lama di direktori target jika ada
if [ -d "$TARGET_DIR/build" ]; then
    echo "🗑️  Menghapus folder build lama di: $TARGET_DIR/build"
    rm -rf "$TARGET_DIR/build"
fi

# 4. Salin folder build terbaru dari repo ke direktori target
echo "📋 Menyalin aset build dari: $SRC_BUILD"
echo "                      ke  : $TARGET_DIR/build"
cp -r "$SRC_BUILD" "$TARGET_DIR/build"

echo "--------------------------------------------------"
echo "✨ Sinkronisasi selesai! Folder build berhasil diperbarui di:"
echo "   $TARGET_DIR/build"
echo "=================================================="
exit 0
