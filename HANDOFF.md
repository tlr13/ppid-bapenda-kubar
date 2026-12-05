# HANDOFF — ppid-bapenda-kubar

## Metadata

| Field | Value |
| --- | --- |
| **Project Name** | `ppid-bapenda-kubar` (Portal Web PPID Pelaksana Bapenda Kabupaten Kutai Barat) |
| **GitHub Remote** | `https://github.com/tlr13/ppid-bapenda-kubar` |
| **Last Updated (UTC)** | `2026-12-05T07:10:00Z` |
| **Active Branch** | `main` |
| **Latest Verified Commit SHA** | Base `902c458` → diperbarui oleh commit sinkronisasi aplikasi web dari Google Drive (cek terbaru via `git rev-parse --short HEAD`) |
| **Google Drive Context Folder** | [Antigravity-Context/ppid-bapenda-kubar](https://drive.google.com/drive/folders/1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg) (`1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg`) |

---

## Ringkasan Project & Tujuan Saat Ini

Aplikasi *full-stack* **Portal Layanan Informasi Publik PPID Pelaksana Badan Pendapatan Daerah (Bapenda) Kabupaten Kutai Barat** yang diselaraskan penuh dengan:
- **Permendagri No. 2 Tahun 2026** *(berlaku 2 Feb 2026, mencabut Permendagri No. 3/2017)*
- **UU No. 14/2008 (KIP)**, **PerKI No. 1/2021 (SLIP)**, dan **UU No. 27/2022 (PDP)**
- **SK PPID Bapenda No. 800.1.1.3/494/BAPENDA/V/2026**
- **Penetapan 7 DIK Final No. 500.12.1/643/Diskominfo-UMUM/VI/2026** & **BA Uji Konsekuensi No. 500.12.1/722/Diskominfo-UM/VI/2026**
- **Perbup Kutai Barat No. 14/2015 (PPID)**, **Perbup No. 31/2021 (SOTK Bapenda)**, dan **10 SOP Layanan Informasi Publik 2026**

Seluruh kode sumber aplikasi telah berhasil dimigrasikan dari akun Antigravity sebelumnya (melalui Google Drive `Antigravity-Context/ppid-bapenda-kubar`), diverifikasi end-to-end (`npm ci`, Prisma SQLite + seed, Vitest, ESLint, dan Next.js 16 production build), dan siap dilanjutkan pengembangan maupun deployment-nya dari akun ini.

---

## Status Terakhir & Fitur yang Sudah Selesai

- [x] **Migrasi & Sinkronisasi Penuh dari Google Drive ke GitHub:** Seluruh 130 file aplikasi (mengecualikan `tsconfig.tsbuildinfo`, menggabungkan `.gitignore`) berhasil ditarik tanpa error dan diverifikasi integritas byte-nya.
- [x] **15 Halaman Publik & Back-Office RBAC 9 Tab (`/admin`):**
  - Publik: Beranda (`/`), Profil & Rencana Layanan 2026 (`/profil`), Katalog DIP 39 dokumen + Open Data CSV/JSON (`/informasi-publik`), 7 DIK Final (`/informasi-publik/dikecualikan`), FAQ (`/layanan/faq`), Permohonan Informasi (`/layanan/permohonan`), Pengajuan Keberatan (`/layanan/keberatan`), Cek Status Tiket (`/layanan/cek-status`), 10 SOP 2026 (`/layanan/sop`), Alur Sengketa KI (`/layanan/alur-sengketa`), Statistik & Monev + SKM (`/layanan/statistik`), Regulasi (`/regulasi`), dan Berita (`/berita`).
  - Admin (`/admin`, `/admin/login`): RBAC 7 peran Tim PPID, CMS Berita/Lensa PPID/Media BISINDO, pencatatan desk offline/disabilitas, kelola DIP/DIK/FAQ/Permohonan/Keberatan/Sengketa KI, ekspor Register E-Monev (17 unsur Pasal 14 & 10 unsur Pasal 28 ayat 3), ganti sandi, rotasi ASN, kalender libur nasional multi-tahun, dan editor meta laporan tahunan.
- [x] **Mesin SLA Hari Kerja Multi-Tahun (`src/lib/sla.ts`, `src/lib/holidays.ts`):** Penerusan permohonan 3 HK, penerusan keberatan 1 HK, cek kelengkapan 3 HK, jawaban 10 HK + perpanjangan tunggal +7 HK, tanggapan keberatan Atasan PPID 30 HK.
- [x] **Inklusivitas & Asisten Virtual:** Widget aksesibilitas disabilitas (TTS `id-ID`, ukuran teks, kontras tinggi/negatif, grayscale, font `Verdana`), tombol Read-Aloud Maklumat, dan chatbot lokal **Tanya PPID Bapenda** (tanpa biaya API LLM).
- [x] **Verifikasi Build & Pengujian di Akun Ini (2026-12-05):**
  - `npm ci` — berhasil (428 packages, Node `v22.23.5`, npm `12.2.2`).
  - `npx prisma generate && npx prisma db push && npm run db:seed` — berhasil (SQLite lokal `prisma/dev.db`, data resmi Bapenda 2026 terisi).
  - `npm test` (Vitest 3.2.7) — **16/16 test passed** (`src/lib/__tests__/ppid-core.test.ts`).
  - `npm run lint` (ESLint 9) — **0 errors** (10 minor warnings: 9 `@next/next/no-img-element` & 1 `@next/next/no-location-assign-relative-destination`).
  - `npm run build` (Next.js 16.4.6 Turbopack + TypeScript) — **Compiled & TypeScript passed**, 35/35 static pages & 49 routes terbangun bersih.
- [x] **Hybrid Backup & Dokumentasi Konteks:** `docs/CONTEXT_INDEX.md` (23 file referensi terindeks termasuk 20 PDF regulasi/SOP), `docs/context/project-architecture-and-docs.md`, dan `.agent/rules/project-context.md` diperbarui.

---

## Keputusan Arsitektur & Konteks Penting

1. **Stack Utama:** Next.js `16.4.6` (App Router, Turbopack), React `19.3.0`, TypeScript `5`, Vanilla CSS (`src/app/globals.css` mengikuti `design-system/ppid-bapenda-kutai-barat/MASTER.md`), Prisma `6.19.3`, `bcryptjs`, `jose` (JWT HS256 cookie `ppid_bapenda_session`), `zod`, `lucide-react`, Vitest `3.2.7`.
2. **Dual Database Schema:**
   - Pengembangan lokal memakai SQLite (`prisma/schema.prisma`, `DATABASE_URL="file:./dev.db"`).
   - Deployment Vercel (`npm run build:vercel` via `scripts/vercel-build.mjs`) dan Docker (`Dockerfile`) otomatis menyalin `prisma/schema.postgres.prisma` → `prisma/schema.prisma` untuk PostgreSQL 16 (Neon/Supabase/Docker).
3. **Storage & UU PDP:**
   - 20 PDF regulasi & SOP serta 2 Open Data (`storage/public/`) berukuran `< 5 MB` dan diperlukan runtime oleh `/api/documents/[id]/download` (`next.config.ts` → `outputFileTracingIncludes`), sehingga di-track di Git sekaligus terindeks di Google Drive.
   - Berkas privat pemohon (`storage/private/*` kecuali `.gitkeep`) di-ignore Git (patuh UU PDP) dan di produksi mendukung **Supabase Storage** privat atau volume Docker `/data/ppid-storage`.
4. **Catatan Keamanan & Hygiene:**
   - Jangan pernah commit `.env`, `prisma/dev.db`, kunci privat, atau isi `storage/private/`.
   - Kata sandi demo seluruh akun seed adalah `PpidKubar2026!` — **wajib diganti** segera setelah deploy produksi/uji coba.
   - **Visibilitas GitHub:** Repository `tlr13/ppid-bapenda-kubar` saat ini berstatus **Public** (`isPrivate: false`). Pertimbangkan mengubah ke Private jika nanti ditambahkan dokumen atau konfigurasi internal.

---

## Pekerjaan Sedang Berjalan (WIP) & Masalah Terbuka

- **Warning minor ESLint (non-blocking):** 9 warning `@next/next/no-img-element` (meski `images.unoptimized: true` aktif di `next.config.ts`) dan 1 warning `@next/next/no-location-assign-relative-destination` pada `src/components/admin/AdminWorkspace.tsx:499`.
- **Audit dependensi npm:** `npm ci` melaporkan 9 vulnerabilities (1 low, 1 moderate, 4 high, 3 critical) pada dependency tree — perlu ditinjau dengan `npm audit` sebelum rilis produksi resmi.
- **Google Drive folder `Antigravity-Context/ppid-bapenda-kubar`:** Saat ini masih menyimpan salinan lengkap source code proyek yang diupload untuk migrasi; setelah seluruh tim yakin repo GitHub menjadi *source of truth*, folder Drive dapat dirapikan agar fokus pada dokumen referensi PDF/Office besar saja (opsional, menunggu instruksi user).

---

## Langkah Berikutnya (Next Steps)

1. Lanjutkan pengembangan fitur baru, penyesuaian konten/UI, atau uji coba interaktif lokal (`npm run dev`) sesuai kebutuhan terbaru PPID Bapenda Kutai Barat.
2. (Opsional) Bersihkan 10 warning ESLint (terutama `AdminWorkspace.tsx:499`) dan tinjau hasil `npm audit` untuk keamanan produksi.
3. Lakukan uji coba deployment gratis ke **Vercel + Neon/Supabase** mengikuti `DEPLOYMENT.md` (Opsi 1) atau deployment permanen Docker Compose + PostgreSQL 16 di server **Diskominfo Kutai Barat / VPS Indonesia** (Opsi 2).
4. Setelah deploy, segera ganti seluruh kata sandi default akun Tim PPID di `/admin` dan uji end-to-end formulir permohonan, keberatan, cek status, serta ekspor register E-Monev.

---

## Cara Menjalankan & Menguji

### Pengembangan Lokal (SQLite)

```bash
cp .env.example .env
npm ci
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

### Pengujian, Lint & Build Produksi

```bash
npm test          # Vitest (16/16 tests di src/lib/__tests__/ppid-core.test.ts)
npm run lint      # ESLint 9
npm run build     # Next.js 16 production build + TypeScript check
```

### Deployment

- **Vercel (PostgreSQL Neon/Supabase):** Gunakan build command `npm run build:vercel` (otomatis dikonfigurasi di `vercel.json`). Lihat panduan lengkap di `DEPLOYMENT.md`.
- **Docker Compose (VPS / Server Diskominfo):** Lihat `DEPLOYMENT.md` Opsi 2, `Dockerfile`, `docker-compose.yml`, dan `scripts/backup-db.sh`.

---

## Referensi File Kunci

| Path | Fungsi |
| --- | --- |
| `HANDOFF.md` | Ringkasan status terkini, arsitektur, hasil verifikasi, dan langkah lanjut sesi |
| `docs/CONTEXT_INDEX.md` | Indeks folder Google Drive & seluruh 23 file referensi (20 PDF regulasi/SOP, Open Data, Design System) |
| `docs/context/project-architecture-and-docs.md` | Ringkasan teks landasan hukum Permendagri 2/2026, skema Prisma, Design System, & strategi dual-DB |
| `docs/plans/` | Direktori rencana implementasi aktif proyek |
| `.agent/rules/project-context.md` | Aturan otomatis bagi sesi Antigravity berikutnya |
| `README.md` & `DEPLOYMENT.md` | Dokumentasi fitur lengkap, akun demo, dan panduan deploy Vercel/Docker |
| `AGENTS.md` | Catatan khusus Next.js 16 (baca `node_modules/next/dist/docs/` sebelum ubah API Next) |
| `design-system/ppid-bapenda-kutai-barat/MASTER.md` | Standar visual Pemkab Kutai Barat (Emerald/Gold, tipografi, WCAG AA/AAA) |
| `prisma/schema.prisma` & `prisma/schema.postgres.prisma` | Skema database SQLite (lokal) dan PostgreSQL 16 (produksi) |
| `prisma/seed.ts` | Data resmi awal Bapenda 2026 (39 DIP, 7 DIK Final, 8 FAQ, 7 akun Tim PPID) |
| `src/lib/__tests__/ppid-core.test.ts` | Suite unit test SLA hari kerja, validasi Zod, storage, CSV, masking NIK, & chatbot |
