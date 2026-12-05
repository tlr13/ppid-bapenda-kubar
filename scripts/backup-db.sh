#!/usr/bin/env bash
# Skrip Backup Harian Database & Arsip Publik/Privat PPID Bapenda Kutai Barat (SOP-05)
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-/var/backups/ppid-bapenda-kubar}"
STAMP="$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

echo "[1/2] Mencadangkan database PostgreSQL..."
docker exec ppid_bapenda_db pg_dump -U ppid_user ppid_bapenda_kubar | gzip > "$BACKUP_DIR/db_${STAMP}.sql.gz"

echo "[2/2] Mencadangkan folder storage (DIP, SOP, lampiran privat)..."
tar -czf "$BACKUP_DIR/storage_${STAMP}.tar.gz" -C "$(dirname "$0")/.." storage

# Hapus cadangan lebih lama dari 30 hari
find "$BACKUP_DIR" -type f -mtime +30 -delete
echo "Backup selesai di $BACKUP_DIR (*_${STAMP}.*)"
