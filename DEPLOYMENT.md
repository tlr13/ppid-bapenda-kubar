# Panduan Deployment Portal PPID Bapenda Kabupaten Kutai Barat
*(Jalur Gratis Uji Coba Rp 0 → Migrasi Permanen Server Diskominfo / VPS Indonesia)*

---

## Opsi 1 — Tahap Percobaan / Uji Coba Online (GRATIS / Rp 0 — 1-Klik Vercel)

Cocok untuk presentasi ke Pimpinan, simulasi 10 SOP & Permendagri 2/2026 bersama Tim PPID (SK 494/2026), serta demo portofolio ke Pemda:

1. **Siapkan Database PostgreSQL Gratis (1 Menit)**:
   - Daftar gratis di [Neon.tech](https://neon.tech) (direkomendasikan) atau [Supabase.com](https://supabase.com) → buat 1 project baru.
   - Salin connection string `DATABASE_URL` (`postgresql://...`).
2. **Import & Deploy di [Vercel.com](https://vercel.com)** (Hobby Plan — Gratis, otomatis HTTPS `*.vercel.app`):
   - Login Vercel dengan akun GitHub Anda → klik **Add New Project** → pilih repository `ppid-bapenda-kubar`.
   - Tambahkan **3 Environment Variables** berikut:
     - `DATABASE_URL` = connection string PostgreSQL dari Neon/Supabase
     - `JWT_SECRET` = teks acak minimal 32 karakter (contoh: `ppid-bapenda-kubar-2026-rahasia-kuat-9981`)
     - `NEXT_PUBLIC_TRIAL_MODE` = `true` *(otomatis `noindex` agar tidak terindeks Google saat simulasi; ubah ke `false` saat rilis resmi)*
   - **Variabel Opsional untuk Operasional Jangka Panjang di Vercel** *(aktifkan jika ingin unggahan file permanen lintas deploy & notifikasi otomatis)*:
     - **Supabase Storage Permanen** *(agar unggahan PDF DIP baru, KTP pemohon, & surat jawaban tidak hilang saat container Vercel restart)*:
       - `SUPABASE_URL` = URL project Supabase (misal `https://xxxx.supabase.co`)
       - `SUPABASE_SERVICE_ROLE_KEY` = *service role key* (simpan hanya di server/Vercel Env)
       - `SUPABASE_STORAGE_BUCKET` = nama bucket privat (misal `ppid-bapenda-storage`)
     - **Notifikasi Email Otomatis (Resend)** & **Webhook WhatsApp/Telegram**:
       - `RESEND_API_KEY` = API key dari [Resend.com](https://resend.com) (gratis 3.000 email/bulan)
       - `MAIL_FROM` = pengirim email resmi (misal `PPID Bapenda Kubar <noreply@bapenda.kutaibaratkab.go.id>`)
       - `PPID_ALERT_EMAIL` = email petugas penerima notifikasi tiket masuk baru
       - `NOTIFY_WEBHOOK_URL` = endpoint webhook Fonnte/Wablas/n8n/Telegram/Slack *(opsional)*
   - Klik **Deploy**!
   - Berkas `vercel.json` dan `scripts/vercel-build.mjs` secara **otomatis** mengaktifkan `prisma/schema.postgres.prisma`, membuat seluruh tabel database (`prisma db push`), mengisi data resmi Bapenda 2026 (39 dokumen DIP/Regulasi/10 SOP termasuk PDF Permendagri 2/2026, 7 DIK Final, 8 FAQ, 7 akun Tim PPID), dan membangun aplikasi Next.js — **tanpa perlu menjalankan perintah terminal apa pun**.
3. **Checklist Hari Pertama Pasca-Deploy (`/admin` → Tab Tim PPID & Pengaturan)**:
   - Login di `/admin/login` lalu segera **ganti kata sandi default** seluruh akun Tim PPID.
   - Cek kartu **Status Kesiapan Infrastruktur Produksi** (Supabase Storage, Resend Email, Webhook).
   - Mutakhirkan **Kalender Hari Libur Nasional Multi-Tahun** saat SKB 3 Menteri tahun 2027/2028 terbit, serta perbarui **Data Anggaran & Sarpras Laporan Tahunan** setiap akhir tahun.

---

## Opsi 2 — Tahap Permanen / Produksi Resmi (Server Diskominfo Kubar atau VPS Indonesia)

Ketika siap digunakan secara resmi pada subdomain `ppid-bapenda.kutaibaratkab.go.id` (patuh SPBE & UU PDP):

1. Salin seluruh kode proyek ke server Linux (Ubuntu 24.04) milik **Diskominfo Kabupaten Kutai Barat** atau VPS Cloud Indonesia.
2. Aktifkan skema PostgreSQL & siapkan `.env`:
   ```bash
   cp prisma/schema.postgres.prisma prisma/schema.prisma
   cp .env.example .env
   # Edit .env: isi POSTGRES_PASSWORD, JWT_SECRET acak kuat, dan set NEXT_PUBLIC_TRIAL_MODE="false"
   ```
3. Jalankan container produksi (Next.js + PostgreSQL 16):
   ```bash
   docker compose up -d --build
   docker exec ppid_bapenda_web npx prisma db push
   docker exec ppid_bapenda_web npx tsx prisma/seed.ts
   ```
4. Pasang Reverse Proxy (Nginx / Caddy) dengan sertifikat HTTPS (Let's Encrypt) dan arahkan DNS subdomain resmi `ppid-bapenda.kutaibaratkab.go.id` ke IP server.
5. Jadwalkan backup otomatis harian sesuai **SOP-05** melalui `crontab -e`:
   ```cron
   0 2 * * * /path/ke/ppid-bapenda-kubar/scripts/backup-db.sh >> /var/log/ppid-backup.log 2>&1
   ```
