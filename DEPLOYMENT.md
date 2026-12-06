# Panduan Deployment Portal PPID Bapenda Kabupaten Kutai Barat
*(Jalur Gratis Rp 0: Vercel + Neon/Supabase → Migrasi Permanen Server Diskominfo / VPS Indonesia)*

---

## Opsi 1 — Deploy Versi Gratis (`Rp 0` — Vercel Hobby + Neon PostgreSQL)

Cocok untuk presentasi ke Pimpinan, simulasi 10 SOP & Permendagri 2/2026 bersama Tim PPID (SK 494/2026), hingga operasional awal dengan domain `*.vercel.app` (otomatis HTTPS gratis):

### Langkah 1 — Siapkan Database PostgreSQL Gratis di Neon.tech (2 Menit)
1. Daftar gratis di [Neon.tech](https://neon.tech) (direkomendasikan karena 1 connection string langsung bekerja untuk `prisma db push` & runtime, tanpa perlu konfigurasi pooler terpisah).
2. Klik **Create Project** → pilih region terdekat (**AWS Asia Pacific — Singapore / `ap-southeast-1`**) → beri nama `ppid-bapenda-kubar`.
3. Pada dashboard Neon, klik **Connect** → salin connection string `DATABASE_URL` (format `postgresql://...@ep-xxxx...neon.tech/neondb?sslmode=require`).
   > *Alternatif jika memakai **Supabase Database**:* pastikan memakai connection string **Session Pooler (port `5432`)**, bukan Transaction Pooler (port `6543`), agar `prisma db push` saat build Vercel berhasil.

### Langkah 2 — Import & Deploy di Vercel (3 Menit)
1. Daftar/login di [Vercel.com](https://vercel.com) (Hobby Plan — **Gratis**) menggunakan akun GitHub `tlr13`.
2. Klik **Add New… → Project** → pilih repository `tlr13/ppid-bapenda-kubar` → klik **Import**.
3. Biarkan *Framework Preset* = `Next.js` dan *Build Command* default (otomatis membaca `vercel.json` → `npm run build:vercel`).
4. Buka bagian **Environment Variables** lalu tambahkan **3 variabel wajib**:
   - `DATABASE_URL` = connection string PostgreSQL dari Langkah 1
   - `JWT_SECRET` = string acak kuat minimal 32 karakter *(jangan gunakan contoh default; bisa buat dengan `openssl rand -base64 48`)*
   - `NEXT_PUBLIC_TRIAL_MODE` = `true` *(otomatis `noindex` di mesin pencari & `robots.txt` saat simulasi; ubah ke `false` saat rilis resmi)*
5. *(Disarankan setelah mendapat domain `*.vercel.app`)* tambahkan:
   - `NEXT_PUBLIC_SITE_URL` = `https://<nama-project-anda>.vercel.app` *(dipakai pada tautan email & sitemap)*
6. Klik **Deploy**!
   - `scripts/vercel-build.mjs` secara otomatis menyalin `prisma/schema.postgres.prisma` → `prisma/schema.prisma`, membuat seluruh tabel (`prisma db push`), dan mengisi data resmi Bapenda 2026 (39 dokumen DIP/Regulasi/10 SOP, 7 DIK Final, 8 FAQ, 7 akun Tim PPID).
   - **Aman untuk re-deploy:** `prisma/seed.ts` bersifat *non-destruktif* (`update: {}`), sehingga perubahan admin (rotasi ASN, edit DIP, edit berita, data anggaran laporan tahunan, ganti sandi) **tidak akan tertimpa** saat Anda deploy ulang pembaruan kode.

### Langkah 3 — Verifikasi Otomatis Pasca-Deploy (1 Menit)
1. Buka `https://<domain-anda>.vercel.app/api/health` — pastikan respons JSON menunjukkan:
   `"status": "ok"`, `"database": "connected"`, `"seeded": true`.
2. Buka beranda (`/`), katalog DIP (`/informasi-publik`), unduh salah satu PDF SOP/Regulasi, dan login ke `/admin/login`.
3. **Wajib ganti seluruh kata sandi default** (`PpidKubar2026!`) melalui `/admin` → Tab Pengaturan / Ganti Sandi.

### Langkah 4 — Tambahan Gratis Opsional agar Siap Operasional Penuh di Vercel
Tambahkan variabel berikut di Vercel → **Settings → Environment Variables** lalu klik **Redeploy**:
- **Supabase Storage Permanen (Gratis 1 GB)** — *sangat disarankan jika mulai menerima unggahan nyata KTP pemohon, surat jawaban, atau upload PDF DIP baru agar berkas tidak hilang saat serverless container Vercel restart:*
  1. Buat project gratis di [Supabase.com](https://supabase.com) → menu **Storage** → buat 1 bucket **Private** bernama `ppid-bapenda-storage`.
  2. Ambil `Project URL` dan `service_role` key (Settings → API), lalu isi di Vercel:
     - `SUPABASE_URL` = `https://xxxx.supabase.co`
     - `SUPABASE_SERVICE_ROLE_KEY` = *service role key*
     - `SUPABASE_STORAGE_BUCKET` = `ppid-bapenda-storage`
- **Notifikasi Email Otomatis (Resend Free Tier — 3.000 email/bulan) & Webhook WA/Telegram:**
  - `RESEND_API_KEY` = API key dari [Resend.com](https://resend.com)
  - `MAIL_FROM` = `PPID Bapenda Kubar <onboarding@resend.dev>` *(atau domain resmi setelah verifikasi DNS di Resend)*
  - `PPID_ALERT_EMAIL` = email petugas penerima notifikasi tiket masuk baru
  - `NOTIFY_WEBHOOK_URL` = endpoint webhook Fonnte/Wablas/n8n/Telegram/Slack *(opsional)*

### Checklist Saat Beralih dari Uji Coba ke Resmi Live Publik
1. Ubah `NEXT_PUBLIC_TRIAL_MODE` menjadi `false` (otomatis mengaktifkan indeksasi Google + `sitemap.xml`, menyembunyikan kotak akun demo di `/admin/login`, mengaktifkan header `X-Frame-Options: SAMEORIGIN`, dan mewajibkan `JWT_SECRET` minimal 32 karakter).
2. Jika ingin database bersih tanpa 3 tiket permohonan & 4 survei sampel fiktif, pastikan `NEXT_PUBLIC_TRIAL_MODE="false"` (atau set `SEED_DEMO_DATA="false"`) sebelum seed pertama, atau hapus data sampel di database.
3. Cek kartu **Status Kesiapan Infrastruktur Produksi** di `/admin` → Tab Pengaturan.

---

## Opsi 2 — Tahap Permanen / Produksi Resmi (Server Diskominfo Kubar atau VPS Indonesia)

Ketika siap digunakan secara resmi pada subdomain `ppid-bapenda.kutaibaratkab.go.id` (patuh SPBE & UU PDP):

1. Salin seluruh kode proyek ke server Linux (Ubuntu 24.04) milik **Diskominfo Kabupaten Kutai Barat** atau VPS Cloud Indonesia.
2. Aktifkan skema PostgreSQL & siapkan `.env`:
   ```bash
   cp prisma/schema.postgres.prisma prisma/schema.prisma
   cp .env.example .env
   # Edit .env: isi POSTGRES_PASSWORD, JWT_SECRET acak kuat (min. 32 karakter), dan set NEXT_PUBLIC_TRIAL_MODE="false"
   ```
3. Jalankan container produksi (Next.js + PostgreSQL 16):
   ```bash
   docker compose up -d --build
   ```
   *(Entrypoint container `scripts/docker-entrypoint.sh` otomatis menjalankan `prisma db push` dan mengisi data awal jika database masih kosong.)*
4. Verifikasi kesehatan aplikasi melalui `http://localhost:3000/api/health`.
5. Pasang Reverse Proxy (Nginx / Caddy) dengan sertifikat HTTPS (Let's Encrypt) dan arahkan DNS subdomain resmi `ppid-bapenda.kutaibaratkab.go.id` ke IP server.
6. Jadwalkan backup otomatis harian sesuai **SOP-05** melalui `crontab -e`:
   ```cron
   0 2 * * * /path/ke/ppid-bapenda-kubar/scripts/backup-db.sh >> /var/log/ppid-backup.log 2>&1
   ```
