# Ringkasan Arsitektur, Regulasi & Skema Data — PPID Bapenda Kutai Barat

Sumber utama: `README.md`, `DEPLOYMENT.md`, `prisma/schema.prisma`, `design-system/ppid-bapenda-kutai-barat/MASTER.md`, serta 20 dokumen PDF regulasi & SOP yang terindeks pada `docs/CONTEXT_INDEX.md`.

## 1. Landasan Hukum & Standar Operasional yang Diimplementasikan

- **Permendagri Nomor 2 Tahun 2026** *(berlaku 2 Feb 2026, mencabut Permendagri 3/2017)*:
  - Penerusan permohonan ke PPID Pemda maks. **3 HK** (`Pasal 9 ayat 2`) & keberatan maks. **1 HK** (`Pasal 23 ayat 3`).
  - Cek kelengkapan permohonan **3 HK** (`Pasal 15`), perbaikan **3 HK** (`Pasal 16`).
  - Jawaban permohonan **10 HK** (`Pasal 18`) + perpanjangan tunggal **1x +7 HK** (`Pasal 18 ayat 7`).
  - Tanggapan keberatan oleh Atasan PPID maks. **30 HK** (`Pasal 30`).
  - Validasi permohonan penelitian/karya tulis ilmiah (`Pasal 9 ayat 7`), nomor surat kuasa (`Pasal 14 huruf g`), Register Permintaan **17 unsur** (`Pasal 14`, NIK tersamarkan), Register Keberatan **10 unsur** (`Pasal 28 ayat 3`), FAQ (`Pasal 13 ayat 5–6`), Rencana Layanan 2026 (`Pasal 44–46`), Monev 4 Aspek (`Pasal 70–71`).
- **UU No. 14/2008 (KIP)** & **PerKI No. 1/2021 (SLIP)** & **UU No. 27/2022 (PDP)** (perlindungan berkas identitas pemohon di `storage/private/` atau Supabase Storage privat & masking NIK).
- **SK PPID Bapenda Kubar No. 800.1.1.3/494/BAPENDA/V/2026** — struktur 7 peran RBAC admin (`SUPER_ADMIN`, `ATASAN_PPID`, `PPID_PELAKSANA`, `SEKRETARIAT_PLID`, `BIDANG_PENGOLAHAN_DATA`, `BIDANG_PELAYANAN`, `BIDANG_PENGADUAN`, plus `BIDANG_TEKNIS`).
- **Penetapan 7 DIK Final No. 500.12.1/643/Diskominfo-UMUM/VI/2026** & **BA Uji Konsekuensi No. 500.12.1/722/Diskominfo-UM/VI/2026** — dicatat pada model `ExcludedInfo` & audit log akses (`DikAccessLog` per SOP-07).
- **Perbup Kubar No. 31/2021 (SOTK Bapenda)** — unit kerja `BapendaUnit`: `SEKRETARIAT`, `PPSI`, `NON_PBB`, `PBB_BPHTB`, `DALEV`.
- **10 SOP Format Terbaru 2026** (`storage/public/sop/01_...` s.d. `10_...`).

## 2. Model Data Utama (`prisma/schema.prisma` & `prisma/schema.postgres.prisma`)

- `BapendaUnit`, `User`, `AuditLog` — struktur organisasi, akun RBAC tim PPID, dan jejak audit.
- `PublicDocument` — katalog DIP (39 dokumen awal: Berkala, Setiap Saat, Serta Merta, Dikecualikan + tautan Open Data CSV/JSON & PDF).
- `ExcludedInfo` & `DikAccessLog` — 7 DIK final, pengingat jatuh tempo 30 HK, dan log akses dokumen dikecualikan.
- `InfoRequest` & `RequestStatusLog` — siklus tiket permohonan informasi (saluran web/desk/disabilitas/email, SLA otomatis, bukti status & unggahan privat).
- `Objection` & `DisputeCase` — pengajuan keberatan 7 alasan Pasal 35 UU KIP dan pelacakan sengketa Komisi Informasi Provinsi Kaltim.
- `SatisfactionSurvey` — Survei Kepuasan Masyarakat (skala IKM 1–4 KemenPAN-RB).
- `Article`, `MediaItem`, `FaqItem`, `SiteConfig` — CMS berita/lensa PPID/BISINDO, FAQ, kalender libur nasional multi-tahun, serta metadata laporan tahunan.

## 3. Design System (`design-system/ppid-bapenda-kutai-barat/MASTER.md`)

- **Identitas Pemkab Kutai Barat (Tanaa Purai Ngeriman):** Deep Emerald (`#0B5A32` / `--brand-800`), Accent Emerald (`#0F7642`), Kutai Gold CTA (`#BD8612` / `#DEA82A`), latar Alabaster (`#F5F7F6`), teks kontras tinggi (`#0E1F17`, WCAG AA/AAA).
- **Tipografi:** `Plus Jakarta Sans` (heading) + `Inter` (body, `tabular-nums`), mode ramah disabilitas (`Verdana`, TTS `id-ID`, kontras tinggi/negatif, grayscale, target sentuh min. 44px, focus ring 3px Kutai Gold).
- **Anti-pattern:** Tanpa emoji sebagai ikon (gunakan `lucide-react`), tanpa gradien ungu/pink AI, hormati `prefers-reduced-motion`.

## 4. Strategi Dual Database & Storage

- **Lokal Dev:** SQLite (`prisma/schema.prisma` + `DATABASE_URL="file:./dev.db"`) + penyimpanan lokal (`storage/public/` & `storage/private/`).
- **Vercel (`npm run build:vercel`):** `scripts/vercel-build.mjs` otomatis menyalin `prisma/schema.postgres.prisma` → `prisma/schema.prisma` bila `DATABASE_URL` diawali `postgres://` atau `postgresql://`, menjalankan `prisma generate`, `prisma db push`, `prisma/seed.ts`, lalu `next build`. Berkas privat mendukung Supabase Storage (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET`).
- **Docker / VPS Diskominfo:** `Dockerfile` (multi-stage `node:22-alpine`, `NEXT_OUTPUT_STANDALONE=true`, PostgreSQL 16 via `docker-compose.yml`, backup harian `scripts/backup-db.sh`).
