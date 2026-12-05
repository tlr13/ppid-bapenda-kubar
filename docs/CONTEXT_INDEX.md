# Context Index — ppid-bapenda-kubar

Indeks terpusat untuk semua dokumen referensi PDF, Open Data, dan arsip proyek yang tersimpan di Google Drive `Antigravity-Context/ppid-bapenda-kubar/`.

> **Catatan Arsitektur Runtime:** Seluruh 20 dokumen PDF regulasi & SOP serta 2 berkas Open Data di bawah berukuran `< 5 MB` (terbesar `2.73 MB`) dan **diperlukan langsung saat runtime** oleh endpoint `/api/documents/[id]/download` (dideklarasikan di `next.config.ts` → `outputFileTracingIncludes` dan `Dockerfile`). Karena itu berkas-berkas tersebut tersimpan baik di Google Drive maupun di `storage/public/` dalam repository. Untuk dokumen referensi baru yang berukuran besar (`> 5 MB`) atau tidak disajikan langsung oleh aplikasi, simpan hanya di Google Drive (dan salinan lokal sementara di `context-local/` yang di-ignore Git) lalu buat ringkasannya di `docs/context/`.

## Google Drive Storage

| Folder | Drive ID | URL | Akses |
| --- | --- | --- | --- |
| `Antigravity-Context` (Root) | `1EhXWBt35Zj_XA_t1HlVfU96jJbVlHBC-` | https://drive.google.com/drive/folders/1EhXWBt35Zj_XA_t1HlVfU96jJbVlHBC- | Private (Owner-only) |
| `Antigravity-Context/ppid-bapenda-kubar` (Project) | `1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg` | https://drive.google.com/drive/folders/1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg | Private (Owner-only) |
| `.../storage/public/regulasi` | `1-jW9AnUPZIkFPPjYG7JhO-BblBwRC3z_` | https://drive.google.com/drive/folders/1-jW9AnUPZIkFPPjYG7JhO-BblBwRC3z_ | Private (Owner-only) |
| `.../storage/public/sop` | `1qo3OvULfQOUNUkE9MgN2DsVZSk5EHTX3` | https://drive.google.com/drive/folders/1qo3OvULfQOUNUkE9MgN2DsVZSk5EHTX3 | Private (Owner-only) |
| `.../storage/public/opendata` | `1X0PTKoQkev248YPHebv_b9AexcIbLJdO` | https://drive.google.com/drive/folders/1X0PTKoQkev248YPHebv_b9AexcIbLJdO | Private (Owner-only) |

> **Catatan pindah akun:** Jika berpindah ke akun Antigravity/Google baru, bagikan folder root `Antigravity-Context` secara eksplisit ke email akun baru dengan role `writer` (jangan gunakan akses publik/`anyone`).

---

## Daftar Dokumen Referensi (PDF Regulasi, SK, DIP, DIK & 10 SOP 2026)

### A. Regulasi, SK PPID, DIP & Uji Konsekuensi DIK (`storage/public/regulasi/`)

| Nama File | Ukuran | Google Drive ID | Google Drive URL | Ringkasan Lokal | Peran / Ringkasan Singkat |
| --- | --- | --- | --- | --- | --- |
| `Permendagri_2_2026_PPID.pdf` | 2.73 MB | `1pkAuO5Ms5L1C9AFdYRE1VzaHAFlHZdGX` | https://drive.google.com/file/d/1pkAuO5Ms5L1C9AFdYRE1VzaHAFlHZdGX/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | Permendagri No. 2/2026 tentang PPID (berlaku 2 Feb 2026, mencabut Permendagri 3/2017); acuan utama SLA, register, FAQ, & monev |
| `SK_PPID_BAPENDA_KUBAR_2026.pdf` | 2.16 MB | `1mWeIhtqBAoqM_h8z7jaHYfNWYmoz27-8` | https://drive.google.com/file/d/1mWeIhtqBAoqM_h8z7jaHYfNWYmoz27-8/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SK PPID Bapenda Kutai Barat No. 800.1.1.3/494/BAPENDA/V/2026 (struktur Tim PPID & peran RBAC) |
| `DAFTAR_INFORMASI_PUBLIK_BAPENDA_20260520.pdf` | 1.68 MB | `1xmssvXxL4GdKyifApY5iaT2Ahck-UNit` | https://drive.google.com/file/d/1xmssvXxL4GdKyifApY5iaT2Ahck-UNit/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | Daftar Informasi Publik (DIP) Bapenda versi Mei 2026 |
| `PENETAPAN_PPID_BAPENDA_2026.pdf` | 1.02 MB | `1pXJyD6JTaYs3SI0k02p2bImrofw4-KWW` | https://drive.google.com/file/d/1pXJyD6JTaYs3SI0k02p2bImrofw4-KWW/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | Dokumen penetapan PPID Pelaksana Bapenda Kutai Barat 2026 |
| `PerKIP_1_2021_SLIP.pdf` | 642 KB | `1EIskzgJ5ju2HJefiEh9caBiR3tOGDjbX` | https://drive.google.com/file/d/1EIskzgJ5ju2HJefiEh9caBiR3tOGDjbX/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | PerKI No. 1/2021 tentang Standar Layanan Informasi Publik (SLIP) |
| `Perbup_14_2015_PPID_Kubar.pdf` | 346 KB | `1R59SPFRHOsFVEk1OR-Ik9tG_pvIOXdZh` | https://drive.google.com/file/d/1R59SPFRHOsFVEk1OR-Ik9tG_pvIOXdZh/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | Perbup Kutai Barat No. 14/2015 tentang Pedoman Pengelolaan PPID Kabupaten Kutai Barat |
| `Berita_Acara_Uji_Konsekuensi_DIK_2026.pdf` | 308 KB | `1m-E3PcAyNHdGUEmp3PPmZuT12ZhLtJuv` | https://drive.google.com/file/d/1m-E3PcAyNHdGUEmp3PPmZuT12ZhLtJuv/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | Berita Acara Uji Konsekuensi & Penetapan 7 DIK Final No. 500.12.1/643 & 722/Diskominfo/VI/2026 |
| `Perbup_31_2021_SOTK_Bapenda.pdf` | 295 KB | `18ESEY3rrYy6nhOoRV8zb4ry8jbHWft-o` | https://drive.google.com/file/d/18ESEY3rrYy6nhOoRV8zb4ry8jbHWft-o/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | Perbup Kutai Barat No. 31/2021 tentang SOTK Bapenda (acuan unit kerja `BapendaUnit`) |
| `Daftar_Informasi_Publik_Bapenda_20260921.pdf` | 292 KB | `1QDrmmis7iHFkql9Kui7Cwpi1zkK3j5RW` | https://drive.google.com/file/d/1QDrmmis7iHFkql9Kui7Cwpi1zkK3j5RW/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | Pemutakhiran Daftar Informasi Publik (DIP) Bapenda September 2026 |
| `UU_14_2008.pdf` | 180 KB | `1AY_ATZeJE8vMDGcv1Q_ZGmnrOabAxVN7` | https://drive.google.com/file/d/1AY_ATZeJE8vMDGcv1Q_ZGmnrOabAxVN7/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | UU No. 14/2008 tentang Keterbukaan Informasi Publik (KIP) |

### B. 10 SOP Layanan Informasi Publik 2026 (`storage/public/sop/`)

| Nama File | Ukuran | Google Drive ID | Google Drive URL | Ringkasan Lokal | Peran / Ringkasan Singkat |
| --- | --- | --- | --- | --- | --- |
| `01_SOP_Pelayanan_Permohonan_Informasi_Publik.pdf` | 494 KB | `1wnBMMZTd4SOydJk18ZfvXwnO9TKEs9X8` | https://drive.google.com/file/d/1wnBMMZTd4SOydJk18ZfvXwnO9TKEs9X8/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-01: Pelayanan permohonan informasi (cek kelengkapan 3 HK, jawaban 10 HK + 7 HK) |
| `02_SOP_Penanganan_Pengajuan_Keberatan_Informasi_Publik.pdf` | 378 KB | `1I9xWn8pNCMKbmMn17TQtNf3UVfQL9Sge` | https://drive.google.com/file/d/1I9xWn8pNCMKbmMn17TQtNf3UVfQL9Sge/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-02: Penanganan keberatan (penerusan 1 HK, tanggapan Atasan PPID 30 HK) |
| `03_SOP_Fasilitasi_Penyelesaian_Sengketa_Informasi_Publik.pdf` | 380 KB | `16GQ0nSNwU_wuBhUOrPwUhiBZE_ycihiy` | https://drive.google.com/file/d/16GQ0nSNwU_wuBhUOrPwUhiBZE_ycihiy/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-03: Fasilitasi sengketa informasi di Komisi Informasi Provinsi Kaltim |
| `04_SOP_Penetapan_dan_Pemutakhiran_Daftar_Informasi_Publik.pdf` | 375 KB | `1mwLCwVQHyTP7xUojXZxFIPVNDQ3KuC4j` | https://drive.google.com/file/d/1mwLCwVQHyTP7xUojXZxFIPVNDQ3KuC4j/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-04: Penetapan dan pemutakhiran berkala DIP |
| `05_SOP_Pendokumentasian_Informasi_Publik.pdf` | 366 KB | `1mSb7VlcTbVthUQIOL7ywxtdgWrwSgqfz` | https://drive.google.com/file/d/1mSb7VlcTbVthUQIOL7ywxtdgWrwSgqfz/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-05: Pendokumentasian informasi publik, interoperabilitas Open Data & backup harian |
| `06_SOP_Pengujian_Konsekuensi_Informasi_Publik.pdf` | 463 KB | `1GZXEre64-hcRz_-7MxZgibp5kzrQ1sh4` | https://drive.google.com/file/d/1GZXEre64-hcRz_-7MxZgibp5kzrQ1sh4/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-06: Pengujian konsekuensi & pengingat berakhirnya masa pengecualian |
| `07_SOP_Pendokumentasian_Informasi_yang_Dikecualikan.pdf` | 368 KB | `1FL4GgR1846wASlaRrDkQlO9P9wDOOLXG` | https://drive.google.com/file/d/1FL4GgR1846wASlaRrDkQlO9P9wDOOLXG/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-07: Pendokumentasian DIK & pencatatan Log Akses DIK (`DikAccessLog`) |
| `08_SOP_Pengumuman_Informasi_Publik.pdf` | 369 KB | `1oBR3uPPpyu--WEDXd8TTxyBrPvd7H3Mf` | https://drive.google.com/file/d/1oBR3uPPpyu--WEDXd8TTxyBrPvd7H3Mf/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-08: Pengumuman informasi publik (berkala, serta-merta, setiap saat) |
| `09_SOP_Penyusunan_dan_Pengumuman_Maklumat_Pelayanan.pdf` | 372 KB | `1RRV2f4an14BxKC-lCNHcujS-L51lkVpZ` | https://drive.google.com/file/d/1RRV2f4an14BxKC-lCNHcujS-L51lkVpZ/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-09: Penyusunan dan pengumuman Maklumat Pelayanan (termasuk Read-Aloud disabilitas) |
| `10_SOP_Penyusunan_Laporan_Layanan_Informasi_Publik.pdf` | 370 KB | `1mWj7BectBrlQIhPrkH3Kak0NASGAXf1J` | https://drive.google.com/file/d/1mWj7BectBrlQIhPrkH3Kak0NASGAXf1J/view?usp=drivesdk | `docs/context/project-architecture-and-docs.md` | SOP-10: Penyusunan laporan tahunan layanan informasi publik & E-Monev |

### C. Open Data & Design System (`storage/public/opendata/` & `design-system/`)

| Nama File | Ukuran | Google Drive ID | Google Drive URL | Peran / Ringkasan Singkat |
| --- | --- | --- | --- | --- |
| `dip-bapenda-kubar-2026.csv` | 1.9 KB | `1cU7f4oSLTn33qc7akJkjf8_Y0HWUWprC` | https://drive.google.com/file/d/1cU7f4oSLTn33qc7akJkjf8_Y0HWUWprC/view?usp=drivesdk | Dataset terbuka DIP Bapenda Kubar 2026 format CSV (SOP-05) |
| `dip-bapenda-kubar-2026.json` | 3.8 KB | `1h77CnMPtk6l11wz6tTj8fd2TZ10x6V9K` | https://drive.google.com/file/d/1h77CnMPtk6l11wz6tTj8fd2TZ10x6V9K/view?usp=drivesdk | Dataset terbuka DIP Bapenda Kubar 2026 format JSON (SOP-05) |
| `design-system/ppid-bapenda-kutai-barat/MASTER.md` | 7.5 KB | `1D0d12Zbi8HL7DZsRreDXy2W3TgiwpqKj` | https://drive.google.com/file/d/1D0d12Zbi8HL7DZsRreDXy2W3TgiwpqKj/view?usp=drivesdk | Panduan Design System resmi (Emerald/Gold Kutai Barat, tipografi, WCAG AA/AAA) |

**Total file referensi terindeks:** `23` file (`20` PDF regulasi/SOP + `2` Open Data + `1` Design System Master)

---

## Alur Menambahkan Dokumen Referensi Baru

1. Letakkan salinan kerja lokal (jika diperlukan) di folder `context-local/` (di-ignore `.gitignore`).
2. Unggah dokumen baru ke folder Google Drive `Antigravity-Context/ppid-bapenda-kubar/` (`1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg`) via `gdrive mutate upload`.
3. Ambil URL Drive file dengan `gdrive readonly url <FILE_ID>` dan tambahkan baris baru pada tabel di atas.
4. Simpan ringkasan teks ringan (aturan, skema, atau poin penting) ke `docs/context/`.
