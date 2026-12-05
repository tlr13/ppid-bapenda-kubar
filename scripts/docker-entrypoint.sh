#!/bin/sh
set -e

STORAGE_ROOT="${STORAGE_DIR:-/data/ppid-storage}"
mkdir -p \
  "$STORAGE_ROOT/public/dip" \
  "$STORAGE_ROOT/public/sop" \
  "$STORAGE_ROOT/public/regulasi" \
  "$STORAGE_ROOT/private/identities" \
  "$STORAGE_ROOT/private/responses" \
  "$STORAGE_ROOT/private/dik" 2>/dev/null || true

if [ -n "$DATABASE_URL" ]; then
  echo "[ppid-entrypoint] Menyinkronkan skema database PostgreSQL..."
  ATTEMPT=1
  until node ./node_modules/prisma/build/index.js db push --skip-generate; do
    if [ "$ATTEMPT" -ge 10 ]; then
      echo "[ppid-entrypoint] Gagal terhubung ke database setelah 10 percobaan."
      exit 1
    fi
    echo "[ppid-entrypoint] Menunggu PostgreSQL siap (percobaan $ATTEMPT/10)..."
    ATTEMPT=$((ATTEMPT + 1))
    sleep 2
  done

  USER_COUNT=$(node -e '
    const { PrismaClient } = require("@prisma/client");
    const prisma = new PrismaClient();
    prisma.user.count()
      .then((c) => { console.log(c); return prisma.$disconnect(); })
      .catch(() => { console.log(-1); process.exit(0); });
  ')

  if [ "$USER_COUNT" = "0" ]; then
    echo "[ppid-entrypoint] Database masih kosong — mengisi data awal (39 DIP, 7 DIK, 10 SOP, 7 akun Tim PPID)..."
    node ./prisma/seed.cjs
  else
    echo "[ppid-entrypoint] Database sudah berisi data ($USER_COUNT akun) — melewati seed awal."
  fi
fi

echo "[ppid-entrypoint] Menjalankan Portal Web PPID Bapenda Kutai Barat pada port ${PORT:-3000}..."
exec node server.js
