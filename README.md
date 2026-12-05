# Portal Web PPID Pelaksana — Bapenda Kabupaten Kutai Barat

Aplikasi *full-stack* Portal Layanan Informasi Publik **PPID Pelaksana Badan Pendapatan Daerah (Bapenda) Kabupaten Kutai Barat** yang telah diselaraskan penuh dengan **Permendagri Nomor 2 Tahun 2026** *(berlaku 2 Februari 2026, mencabut Permendagri No. 3/2017)*, **UU No. 14/2008 (KIP)**, **PerKI No. 1/2021 (SLIP)**, **UU No. 27/2022 (PDP)**, **10 SOP Format Terbaru 2026**, **SK PPID No. 800.1.1.3/494/BAPENDA/V/2026**, dan **Penetapan 7 DIK Final No. 500.12.1/643/Diskominfo-UMUM/VI/2026**.

## Fitur Utama
- **15 Halaman Publik & Back-Office RBAC 9 Tab (`/admin`)**: Beranda, Profil & Rencana Layanan 2026 (Pasal 44–46), Katalog DIP (39 dokumen + Open Data CSV/JSON + PDF Permendagri 2/2026), 7 DIK Final, Pertanyaan Umum / FAQ (Pasal 13 ayat 5–6), Formulir Permohonan Daring (termasuk validasi Karya Tulis Ilmiah/Penelitian Pasal 9 ayat 7 & bukti cetak PDF), Pengajuan Keberatan (7 alasan Pasal 35 UU KIP), Cek Status Tiket, 10 SOP Siap Cetak, Alur Sengketa KI, Statistik & Monev 4 Aspek (Pasal 70–71) + SKM, Regulasi & Pajak Daerah, Berita, serta Dasbor Admin 9 Tab lengkap (termasuk CMS Berita/Lensa PPID, Pencatatan Desk Offline/Disabilitas, Edit/Hapus DIP, Update Status Sengketa KI, Ganti Sandi, Manajemen Rotasi ASN, Kalender Libur Nasional Multi-Tahun, & Editor Meta Laporan Tahunan).
- **Mesin SLA Hari Kerja Multi-Tahun Otomatis**: Penerusan ke PPID Pemda maks. **3 HK** (permohonan) & **1 HK** (keberatan), cek kelengkapan **3 HK**, jawaban **10 HK** + kunci perpanjangan tunggal **1x +7 HK**, serta tanggapan keberatan Atasan PPID **30 HK** dengan kalender hari libur nasional yang dapat dimutakhirkan langsung dari dasbor admin.
- **Ekspor E-Monev, Cloud Storage & Notifikasi Opsional**: Register Permintaan **17 unsur Pasal 14** (NIK tersamarkan), Register Keberatan **10 unsur Pasal 28 ayat (3)**, brankas berkas privat (mendukung disk lokal/VPS maupun **Supabase Storage** permanen di Vercel), notifikasi otomatis **Resend Email** & **Webhook WA/Telegram** (opsional via ENV), serta Log Akses DIK (SOP-07).
- **Inklusivitas & Asisten Virtual**: Widget Aksesibilitas Disabilitas (*Text-to-Speech* `id-ID`, ukuran huruf, kontras tinggi/negatif, *grayscale*) dan chatbot lokal **Tanya PPID Bapenda** (tanpa biaya API LLM).

## Deploy Cepat Gratis (`Rp 0`) ke Vercel + Neon/Supabase
1. Buat database PostgreSQL gratis di [Neon.tech](https://neon.tech) (atau Supabase) dan salin `DATABASE_URL`.
2. Import repository ini di [Vercel.com](https://vercel.com) → isi 3 *Environment Variables*:
   - `DATABASE_URL` = connection string PostgreSQL Anda
   - `JWT_SECRET` = string acak min. 32 karakter
   - `NEXT_PUBLIC_TRIAL_MODE` = `true` *(ubah ke `false` saat rilis resmi)*
3. Klik **Deploy**. `vercel.json` dan `scripts/vercel-build.mjs` akan otomatis mengaktifkan skema PostgreSQL, mendorong tabel, mengisi data awal Bapenda 2026, dan membangun aplikasi.

Panduan produksi permanen (Docker Compose + PostgreSQL 16 + Backup Harian untuk server Diskominfo / VPS Indonesia) tersedia lengkap di [`DEPLOYMENT.md`](./DEPLOYMENT.md).

## Akun Simulasi Admin (`/admin/login`)
Kata sandi awal seluruh akun demo: **`PpidKubar2026!`** *(wajib diganti sebelum digunakan publik)*.
- `admin@bapenda.kutaibaratkab.go.id` (`SUPER_ADMIN`)
- `kepala@bapenda.kutaibaratkab.go.id` (`ATASAN_PPID` / Penanggung Jawab)
- `ppid@bapenda.kutaibaratkab.go.id` (`PPID_PELAKSANA`)
- `pelayanan@bapenda.kutaibaratkab.go.id` (`BIDANG_PELAYANAN`)
- `pengolahan@bapenda.kutaibaratkab.go.id` (`BIDANG_PENGOLAHAN_DATA`)
- `pengaduan@bapenda.kutaibaratkab.go.id` (`BIDANG_PENGADUAN`)
- `sekretariat@bapenda.kutaibaratkab.go.id` (`SEKRETARIAT_PLID`)

## Pengembangan Lokal
```bash
npm install
npx prisma generate && npx prisma db push && npx tsx prisma/seed.ts
npm run dev
```
