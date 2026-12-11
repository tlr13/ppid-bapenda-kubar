# HANDOFF — ppid-bapenda-kubar

## Metadata

| Field | Value |
| --- | --- |
| **Project Name** | `ppid-bapenda-kubar` (Portal Web PPID Pelaksana Bapenda Kabupaten Kutai Barat) |
| **GitHub Remote** | `https://github.com/tlr13/ppid-bapenda-kubar` |
| **Last Updated (UTC)** | `2026-12-11T08:57:00Z` |
| **Active Branch** | `main` |
| **Latest Verified Commit SHA** | Base `beae89d` → diperbarui oleh commit indeks `00 - Pusat Peraturan & Pedoman Bapenda` (cek terbaru via `git rev-parse --short HEAD`) |
| **Live Trial URL (Vercel)** | `https://ppid-bapenda-kubar.vercel.app` (Vercel Hobby + Neon PostgreSQL) |
| **Google Drive Context Folder** | [Antigravity-Context/ppid-bapenda-kubar](https://drive.google.com/drive/folders/1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg) (`1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg`) |
| **Google Drive Pusat Peraturan (Pribadi)** | [00 - Pusat Peraturan & Pedoman Bapenda](https://drive.google.com/drive/folders/10FYbdSTT0rlxzxHUnyfDDA2JkOBwp8LP) (`10FYbdSTT0rlxzxHUnyfDDA2JkOBwp8LP` — 65 file milik pribadi, tanpa shortcut) |

---

## Ringkasan Project & Tujuan Saat Ini

Aplikasi *full-stack* **Portal Layanan Informasi Publik PPID Pelaksana Badan Pendapatan Daerah (Bapenda) Kabupaten Kutai Barat** yang diselaraskan penuh dengan:
- **Permendagri No. 2 Tahun 2026** *(berlaku 2 Feb 2026, mencabut Permendagri No. 3/2017)*
- **UU No. 14/2008 (KIP)**, **PerKI No. 1/2021 (SLIP)**, dan **UU No. 27/2022 (PDP)**
- **SK PPID Bapenda No. 800.1.1.3/494/BAPENDA/V/2026** *(plus Draft Revisi `SK_PPID_BAPENDA_KUBAR_2026_REVISI.docx`)*
- **Penetapan 7 DIK Final No. 500.12.1/643/Diskominfo-UMUM/VI/2026** & **BA Uji Konsekuensi No. 500.12.1/722/Diskominfo-UM/VI/2026**
- **Perbup Kutai Barat No. 14/2015 (PPID)**, **Perbup No. 31/2021 (SOTK Bapenda)**, dan **10–12 SOP Layanan Informasi Publik 2026** *(termasuk draft SOP-11 Ramah Disabilitas & SOP-12 FAQ di Google Drive)*

Portal versi uji coba sudah **online di `https://ppid-bapenda-kubar.vercel.app`** (Vercel Hobby + Neon PostgreSQL), dan seluruh berkas peraturan dasar, 12 Draft SOP 2026 (DOCX & PDF), serta Draft SK Revisi telah disalin penuh sebagai file milik pribadi di Google Drive akun ini.

---

## Status Terakhir & Fitur yang Sudah Selesai

- [x] **Migrasi & Sinkronisasi Penuh dari Google Drive ke GitHub:** Seluruh 130 file aplikasi berhasil ditarik tanpa error dan diverifikasi integritas byte-nya.
- [x] **15 Halaman Publik & Back-Office RBAC 9 Tab (`/admin`):** Lengkap sesuai Permendagri 2/2026, 10 SOP, DIP 39 dokumen + Open Data, 7 DIK Final, FAQ, permohonan/keberatan/sengketa, E-Monev export, SKM, dan CMS.
- [x] **Mesin SLA Hari Kerja Multi-Tahun (`src/lib/sla.ts`, `src/lib/holidays.ts`):** Penerusan 3 HK/1 HK, cek kelengkapan 3 HK, jawaban 10 HK + perpanjangan +7 HK, tanggapan keberatan 30 HK.
- [x] **Inklusivitas & Asisten Virtual:** Widget aksesibilitas disabilitas, tombol Read-Aloud Maklumat, dan chatbot lokal **Tanya PPID Bapenda**.
- [x] **Deploy Gratis Live di Vercel + Neon (2026-12-06):**
  - `prisma/seed.ts` non-destruktif (`update: {}`) + flag `SEED_DEMO_DATA`, guard `scripts/vercel-build.mjs`, fail-fast `JWT_SECRET` produksi di `src/lib/auth.ts`, singleton `PrismaClient` serverless di `src/lib/prisma.ts`, serta `/api/health`, `robots.ts`, `sitemap.ts`, dan `metadataBase`.
  - Deploy produksi sukses (`Ready`) di `https://ppid-bapenda-kubar.vercel.app`.
- [x] **Salinan Pribadi Pusat Peraturan, 12 Draft SOP 2026 & Draft SK (2026-12-11):**
  - Seluruh **65 file** (40 file regulasi/SOP 2025 + 24 file 12 Draft SOP PPID 2026 DOCX/PDF + 1 file `SK_PPID_BAPENDA_KUBAR_2026_REVISI.docx`) disalin penuh sebagai **file milik pribadi (`ownedByMe: true`, tanpa shortcut)** ke `Antigravity-Context/ppid-bapenda-kubar/00 - Pusat Peraturan & Pedoman Bapenda/` (`10FYbdSTT0rlxzxHUnyfDDA2JkOBwp8LP`).
- [x] **Verifikasi Build & Pengujian di Akun Ini:**
  - `npm test` (Vitest 3.2.7) — **17/17 test passed** (`src/lib/__tests__/ppid-core.test.ts`).
  - `npm run lint` (ESLint 9) — **0 errors** (9 warning minor `@next/next/no-img-element` non-blocking).
  - `npm run build` (Next.js 16.4.6 Turbopack + TypeScript) — **Berhasil** (`37/37` halaman statis + `/api/health`, `/robots.txt`, `/sitemap.xml`).
- [x] **Hybrid Backup & Dokumentasi Konteks:** `docs/CONTEXT_INDEX.md` (`88` file referensi terindeks termasuk `65` salinan pribadi pusat peraturan/draft SOP/SK), `docs/context/project-architecture-and-docs.md`, dan `.agent/rules/project-context.md` diperbarui.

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
