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
| `.../00 - Pusat Peraturan & Pedoman Bapenda` *(Milik Pribadi, Tanpa Shortcut)* | `10FYbdSTT0rlxzxHUnyfDDA2JkOBwp8LP` | https://drive.google.com/drive/folders/10FYbdSTT0rlxzxHUnyfDDA2JkOBwp8LP | Private (Owner-only) |
| `.../07 - SK, Renstra & Dokumen Internal` *(termasuk Draft SK PPID 2026 Revisi)* | `13PbkaNDKQq4BBY5tXvbkbXcQLECc5DST` | https://drive.google.com/drive/folders/13PbkaNDKQq4BBY5tXvbkbXcQLECc5DST | Private (Owner-only) |
| `.../08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` *(12 SOP DOCX & PDF)* | `1gxUsjU51Pxqr1C20zlCBdc-oYcaf_OHp` | https://drive.google.com/drive/folders/1gxUsjU51Pxqr1C20zlCBdc-oYcaf_OHp | Private (Owner-only) |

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


### D. Pusat Peraturan & Pedoman Bapenda — Salinan Milik Pribadi (`00 - Pusat Peraturan & Pedoman Bapenda/`)

Disalin penuh sebagai file milik pribadi (bukan shortcut, `ownedByMe: true`) pada `2026-12-11` dari sumber regulasi, 12 Draft SOP PPID 2026 (DOCX & PDF), dan Draft SK PPID 2026 Revisi agar mudah diubah/dikelola langsung dari akun ini.

| Subfolder | Nama File | Ukuran | Google Drive ID | Google Drive URL |
| --- | --- | --- | --- | --- |
| `01 - Undang-Undang` | `UU Nomor 1 Tahun 2022.pdf` | 8.29 MB | `1nm84NUSNq4IFGXbdCc04kQOZg0zWx5hZ` | https://drive.google.com/file/d/1nm84NUSNq4IFGXbdCc04kQOZg0zWx5hZ/view?usp=drivesdk |
| `01 - Undang-Undang` | `UU_Nomor_14_Tahun_2008.pdf` | 180 KB | `19Pz84mTlWIV8YBHgypwTJyemnsefQo8O` | https://drive.google.com/file/d/19Pz84mTlWIV8YBHgypwTJyemnsefQo8O/view?usp=drivesdk |
| `02 - Peraturan Pemerintah` | `PP Nomor 35 Tahun 2023.pdf` | 9.46 MB | `15OXXic0MXZmkrFw_ZlveM12nlHjLJSl1` | https://drive.google.com/file/d/15OXXic0MXZmkrFw_ZlveM12nlHjLJSl1/view?usp=drivesdk |
| `04 - Peraturan Menteri & Lembaga` | `16_2025_KEPMENPANRB-TENTANG-PEGAWAI-PEMERINTAH-DENGAN-PERJANJIAN-KERJA-PARUH-WAKTU.pdf` | 2.76 MB | `1Z6shJcilJcVilNKXOm2DgygMp8EJ5Rkb` | https://drive.google.com/file/d/1Z6shJcilJcVilNKXOm2DgygMp8EJ5Rkb/view?usp=drivesdk |
| `04 - Peraturan Menteri & Lembaga` | `PMK 7 2025 Pedoman Pemeriksaan dan Penagihan Pajak Daerah.pdf` | 967 KB | `18n_HM66WTx5_NdC-rDkTJc3V71HUD8yZ` | https://drive.google.com/file/d/18n_HM66WTx5_NdC-rDkTJc3V71HUD8yZ/view?usp=drivesdk |
| `04 - Peraturan Menteri & Lembaga` | `PerKIP-1-FINAL-2021-Standar-Layanan-Informasi-Publik.pdf` | 642 KB | `1izdy6Hmyw1a6XhtQukclCHSJSbTpjSob` | https://drive.google.com/file/d/1izdy6Hmyw1a6XhtQukclCHSJSbTpjSob/view?usp=drivesdk |
| `04 - Peraturan Menteri & Lembaga` | `Permen ESDM No. 11 Tahun 2021 new (1).pdf` | 3.08 MB | `1_qghpLlnCpDrBEkMULhS8xiAOv-1x3yP` | https://drive.google.com/file/d/1_qghpLlnCpDrBEkMULhS8xiAOv-1x3yP/view?usp=drivesdk |
| `04 - Peraturan Menteri & Lembaga` | `Permendagri_Nomor_2_Tahun_2026_Pengelolaan_Layanan_Informasi_Publik.pdf` | 1.61 MB | `1yIpwh4R7EVI6tSd9DXym3_6SYtXkTo26` | https://drive.google.com/file/d/1yIpwh4R7EVI6tSd9DXym3_6SYtXkTo26/view?usp=drivesdk |
| `05 - Peraturan Daerah (Perda)` | `PERDA KUBAR 1 TAHUN 2024 PDF (1).pdf` | 2.01 MB | `1V1JhD6tajkOFM3lDk5El26ok75OQqvOU` | https://drive.google.com/file/d/1V1JhD6tajkOFM3lDk5El26ok75OQqvOU/view?usp=drivesdk |
| `05 - Peraturan Daerah (Perda)` | `PERDA_1_2024_PAJAK_DAERAH_DAN_RETRIBUSI_DAERAH.pdf` | 4.23 MB | `17dxoMFwUSrlMw9YPEF6udoR6TSt7Ms91` | https://drive.google.com/file/d/17dxoMFwUSrlMw9YPEF6udoR6TSt7Ms91/view?usp=drivesdk |
| `05 - Peraturan Daerah (Perda)` | `Pemungutan_final (1).pdf` | 988 KB | `1eH8h4Emrb4w6QQ6BUD8BKZthoLECQ_o2` | https://drive.google.com/file/d/1eH8h4Emrb4w6QQ6BUD8BKZthoLECQ_o2/view?usp=drivesdk |
| `05 - Peraturan Daerah (Perda)` | `Perda Kubar Nomor 3 Tahun 2025 Tentang Perubahan Perda Nomor 1 tahun 2024.pdf` | 16.04 MB | `1m7a3irSj0uc9WYQm1O-xYdhhbADXB6yq` | https://drive.google.com/file/d/1m7a3irSj0uc9WYQm1O-xYdhhbADXB6yq/view?usp=drivesdk |
| `05 - Peraturan Daerah (Perda)` | `perda Kubar Nomor 3 tahun 2025 tentang perubahan perda no 1 tahun 2024.pdf` | 50.33 MB | `1csrDCAo90JkPtkSFt6zYfIrGubAGG9u_` | https://drive.google.com/file/d/1csrDCAo90JkPtkSFt6zYfIrGubAGG9u_/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `PERBUP KUBAR NO 6 TAHUN 2025 - TENTANG PEMUNGUTAN REKLAME_095610.pdf` | 16.63 MB | `1iumFPrU_0pTTGyyrD4WHVm2o4JTUIFQv` | https://drive.google.com/file/d/1iumFPrU_0pTTGyyrD4WHVm2o4JTUIFQv/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `PERBUP KUBAR NO 7 TAHUN 2025 TENTANG PBB &  BPHTB.pdf` | 31.16 MB | `1dOMZAQCxSOeqHbHCTWoj0ZSJ_Bw6ghgL` | https://drive.google.com/file/d/1dOMZAQCxSOeqHbHCTWoj0ZSJ_Bw6ghgL/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `PERBUP NO 34 TAHUN 2024 PETUNJUK PEIAKSANAAN PEMUNGUTAN PBJT PAJAK SARANG BURUNG WALET DAN PAJAK AIR TA.pdf` | 23.30 MB | `1cPvXIcvcxJncgsi1LjFw-tBL_tWzAc1W` | https://drive.google.com/file/d/1cPvXIcvcxJncgsi1LjFw-tBL_tWzAc1W/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `PERBUP NO 35 TAHUN 2024 TENTANG MBLB_101720.pdf` | 11.34 MB | `1MHvcvDmLw3i61OgUNWzZwLm_oaDXG7az` | https://drive.google.com/file/d/1MHvcvDmLw3i61OgUNWzZwLm_oaDXG7az/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `Peraturan Bupati (Perbup) Kabupaten Kutai Barat Nomor 3 Tahun 2024 tentang Tata Naskah Dinas di Lingkungan Pemerintah Kabupaten Kutai Barat.pdf` | 3.07 MB | `122RLnGOe-NiiZxoIqH-ouoix2vSV-g6f` | https://drive.google.com/file/d/122RLnGOe-NiiZxoIqH-ouoix2vSV-g6f/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `Peraturan Bupati Nomor  37 Tahun 2025 ttg Bagi Hasil PDRD Untuk Kampung.pdf` | 2.06 MB | `1byv-aJvqWqhswDHJl7QGzLzeq9V9DxJ5` | https://drive.google.com/file/d/1byv-aJvqWqhswDHJl7QGzLzeq9V9DxJ5/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `Peraturan Bupati tentang Petunjuk Pelaksanaan Pemungutan Pajak Mineral Bukan Logam Dan Batuan dan Opsen.pdf` | 3.91 MB | `1lYhtr1D2Sv5tgx4Ok-7fdNh78dJ-XzY1` | https://drive.google.com/file/d/1lYhtr1D2Sv5tgx4Ok-7fdNh78dJ-XzY1/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `Perbup_Nomor_14_Tahun_2015_ttg_Pedoman_pelayanan_informasi_dan_dokumentasi_pemerintah_Kubar.pdf` | 346 KB | `1UjjoZ1ktqfij5QWbazX1TnwJvyyKMFVx` | https://drive.google.com/file/d/1UjjoZ1ktqfij5QWbazX1TnwJvyyKMFVx/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `SE KEWAJIBAN MENYUSUN PERATURAN BUPATI TENTANG PETUNJUK PELAKSANAAN PEMUNGUTAN RETRIBUSI DAERAH.pdf` | 1.05 MB | `1Gf2L6bOzfHDQYS6qqbMvRFbn7lYGx56F` | https://drive.google.com/file/d/1Gf2L6bOzfHDQYS6qqbMvRFbn7lYGx56F/view?usp=drivesdk |
| `06 - Peraturan Bupati (Perbup) & Surat Edaran` | `SE TATA NASKAH DINAS 2024.pdf` | 8.55 MB | `1yu2KPLY32wBhXcoveXSBnpLRrT_KTzBH` | https://drive.google.com/file/d/1yu2KPLY32wBhXcoveXSBnpLRrT_KTzBH/view?usp=drivesdk |
| `07 - SK, Renstra & Dokumen Internal` | `Berita Acara Uji Konsekuensi DIK 2026.pdf` | 308 KB | `11KySSR5-rLewBzLpt4HNrRZk7aMgo-ST` | https://drive.google.com/file/d/11KySSR5-rLewBzLpt4HNrRZk7aMgo-ST/view?usp=drivesdk |
| `07 - SK, Renstra & Dokumen Internal` | `DAFTAR INFORMASI PUBLIK BAPENDA20260520_13425368.pdf` | 1.68 MB | `1dOh808yzdRPL8KY3YR3Imhe1r1mI4kZI` | https://drive.google.com/file/d/1dOh808yzdRPL8KY3YR3Imhe1r1mI4kZI/view?usp=drivesdk |
| `07 - SK, Renstra & Dokumen Internal` | `Daftar_Informasi_Publik_Bapenda20260921_08513260.pdf` | 292 KB | `1VRCCmn9YtETQznFEZ2B0sI8cDpRgWez_` | https://drive.google.com/file/d/1VRCCmn9YtETQznFEZ2B0sI8cDpRgWez_/view?usp=drivesdk |
| `07 - SK, Renstra & Dokumen Internal` | `PENETAPAN PEJABAT PENGELOLA INFORMASI & DOKUMENTASI BAPENDA 2026.pdf` | 1.02 MB | `1rdxktqpO8q2BJgk5Breftp_8548w6CeM` | https://drive.google.com/file/d/1rdxktqpO8q2BJgk5Breftp_8548w6CeM/view?usp=drivesdk |
| `07 - SK, Renstra & Dokumen Internal` | `Renstra Bapenda 2025-2029.pdf` | 39.57 MB | `1ogHDgsGopuD3bGjbo-uDD0fF4oDJb6vY` | https://drive.google.com/file/d/1ogHDgsGopuD3bGjbo-uDD0fF4oDJb6vY/view?usp=drivesdk |
| `07 - SK, Renstra & Dokumen Internal` | `SK BUPATI STEMPEL TIM TERPADU OPTIMALISASI PAJAK DAERAH & RETRIBUSI DAERAH (1).pdf` | 1.44 MB | `1j_ZVnokLKahB0LtAdxDfy9wW1QvMgysl` | https://drive.google.com/file/d/1j_ZVnokLKahB0LtAdxDfy9wW1QvMgysl/view?usp=drivesdk |
| `07 - SK, Renstra & Dokumen Internal` | `SK PPID BAPENDA KUBAR 2026.pdf` | 2.16 MB | `1vJgnqlEmCQUWAJPYvBms6uWQpjmnSbL9` | https://drive.google.com/file/d/1vJgnqlEmCQUWAJPYvBms6uWQpjmnSbL9/view?usp=drivesdk |
| `07 - SK, Renstra & Dokumen Internal` | `SK_PPID_BAPENDA_KUBAR_2026_REVISI.docx` | 303 KB | `1pbY8y_PuDRY77peusnc_T9HHbfL1SDdw` | https://drive.google.com/file/d/1pbY8y_PuDRY77peusnc_T9HHbfL1SDdw/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/01 - Sub Bagian Umum & Kepegawaian` | `SOP 2025 - Sub Bagian Umum & Kepegawaian.pdf` | 15.42 MB | `17U96bXPlkLG0eVYGrz11o-mysflokYOA` | https://drive.google.com/file/d/17U96bXPlkLG0eVYGrz11o-mysflokYOA/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/02 - Sub Bagian Perencanaan & Program` | `SOP 2025 - Sub Bagian Perencanaan & Program.pdf` | 5.95 MB | `1ZTpjW5D6Z2QhQrLzPdBXKS3c8mxVwLqf` | https://drive.google.com/file/d/1ZTpjW5D6Z2QhQrLzPdBXKS3c8mxVwLqf/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/03 - Sub Bagian Keuangan` | `SOP 2025 - Sub Bagian Keuangan.pdf` | 14.26 MB | `1ut8sEWiQH43JEhJXYUx6Scf5c8L71nlX` | https://drive.google.com/file/d/1ut8sEWiQH43JEhJXYUx6Scf5c8L71nlX/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/04 - Bidang PPSIPD` | `SOP 2025 - Bidang PPSIPD.pdf` | 9.58 MB | `1N2RzFlO7l2HQf657EQpj42cHGy9LDWg_` | https://drive.google.com/file/d/1N2RzFlO7l2HQf657EQpj42cHGy9LDWg_/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/05 - Bidang PPD` | `SOP 2025 - Bidang PPD (Subbag Retribusi - Opsen MBLB).pdf` | 738 KB | `1_ha_Ye5JJr_INwIw849UOQUEs0AABiPA` | https://drive.google.com/file/d/1_ha_Ye5JJr_INwIw849UOQUEs0AABiPA/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/05 - Bidang PPD` | `SOP 2025 - Bidang PPD.pdf` | 18.32 MB | `1BLRvBC9-WnGkqQX1QI4_9NOYzxlaifOF` | https://drive.google.com/file/d/1BLRvBC9-WnGkqQX1QI4_9NOYzxlaifOF/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/06 - Bidang Pengelolaan PBB-P2 & BPHTB` | `SOP 2025 - Bidang Pengelolaan PBB-P2 & BPHTB.pdf` | 6.68 MB | `1_6udnzHEXJlf_MThmTWKJsBGMtH77m6S` | https://drive.google.com/file/d/1_6udnzHEXJlf_MThmTWKJsBGMtH77m6S/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/07 - Bidang PEPD` | `SOP 2025 - Bidang PEPD.pdf` | 14.98 MB | `1OO1njLlX3XEPmHvqMlcIaZu2NchpP5hC` | https://drive.google.com/file/d/1OO1njLlX3XEPmHvqMlcIaZu2NchpP5hC/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)` | `SK SOP BAPENDA 2025 (Editable).docx` | 57 KB | `1rbnN_tm6ZLwsZ36-U-0yn97RxKOooWS8` | https://drive.google.com/file/d/1rbnN_tm6ZLwsZ36-U-0yn97RxKOooWS8/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)` | `SK SOP Bapenda 2025 (No. 800.I.II-1363-UM-TU-VII-2025).pdf` | 1.44 MB | `16gTg9a6c0EA7PzgaTUECQyVYkWohJRhv` | https://drive.google.com/file/d/16gTg9a6c0EA7PzgaTUECQyVYkWohJRhv/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `01_SOP_Pelayanan_Permohonan_Informasi_Publik.docx` | 543 KB | `1DM-UVeT2Q-jP0yWg5j9sJ26bOJ2YTk3L` | https://drive.google.com/file/d/1DM-UVeT2Q-jP0yWg5j9sJ26bOJ2YTk3L/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `02_SOP_Penanganan_Pengajuan_Keberatan_Informasi_Publik.docx` | 466 KB | `17LHoeuRum9cGaufSw4z2tIaXeoO1sNuA` | https://drive.google.com/file/d/17LHoeuRum9cGaufSw4z2tIaXeoO1sNuA/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `03_SOP_Fasilitasi_Penyelesaian_Sengketa_Informasi_Publik.docx` | 464 KB | `16e2GYaL4sbkT0v15Qf7KxJM9wQrn_kWw` | https://drive.google.com/file/d/16e2GYaL4sbkT0v15Qf7KxJM9wQrn_kWw/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `04_SOP_Penetapan_dan_Pemutakhiran_Daftar_Informasi_Publik.docx` | 477 KB | `1AuoRCBFO6Nhnc_m9fTbLvOtC55GKCZIA` | https://drive.google.com/file/d/1AuoRCBFO6Nhnc_m9fTbLvOtC55GKCZIA/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `05_SOP_Pendokumentasian_Informasi_Publik.docx` | 463 KB | `1hOxDNtHiPaR3m4TyivlCbYsrQ7q20pYJ` | https://drive.google.com/file/d/1hOxDNtHiPaR3m4TyivlCbYsrQ7q20pYJ/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `06_SOP_Pengujian_Konsekuensi_Informasi_Publik.docx` | 523 KB | `1z8qeXQK5eaOApKSsLAbWWw01KjUNVjYp` | https://drive.google.com/file/d/1z8qeXQK5eaOApKSsLAbWWw01KjUNVjYp/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `07_SOP_Pendokumentasian_Informasi_yang_Dikecualikan.docx` | 464 KB | `12PqwKVLAJkEujptIlxy2iKBAvpxhqiiG` | https://drive.google.com/file/d/12PqwKVLAJkEujptIlxy2iKBAvpxhqiiG/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `08_SOP_Pengumuman_Informasi_Publik.docx` | 475 KB | `1MClNcTNwrytP7SQtSD0kEcdgj3nU4uRy` | https://drive.google.com/file/d/1MClNcTNwrytP7SQtSD0kEcdgj3nU4uRy/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `09_SOP_Penyusunan_dan_Pengumuman_Maklumat_Pelayanan.docx` | 477 KB | `1fAUFAjYXlPUQMmSAYPen-BUhJ-Fu39w5` | https://drive.google.com/file/d/1fAUFAjYXlPUQMmSAYPen-BUhJ-Fu39w5/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `10_SOP_Penyusunan_Laporan_Layanan_Informasi_Publik.docx` | 476 KB | `1i1q8DT82XXd-NuPyuOONulGf5QPSTKan` | https://drive.google.com/file/d/1i1q8DT82XXd-NuPyuOONulGf5QPSTKan/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `11_SOP_Pelayanan_Informasi_Publik_Ramah_Penyandang_Disabilitas.docx` | 466 KB | `1U1bkgBuHZMv6HGSNeSq7iFxJls4QDPJb` | https://drive.google.com/file/d/1U1bkgBuHZMv6HGSNeSq7iFxJls4QDPJb/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026` | `12_SOP_Penyusunan_dan_Pemutakhiran_Pertanyaan_Umum_FAQ.docx` | 477 KB | `1xiMFVroueU4NKoBN5CsTv2nPzYeWzXDk` | https://drive.google.com/file/d/1xiMFVroueU4NKoBN5CsTv2nPzYeWzXDk/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `01_SOP_Pelayanan_Permohonan_Informasi_Publik.pdf` | 503 KB | `1r7_apOSxzVlDpjKfmclAf5BZr2kIOBFu` | https://drive.google.com/file/d/1r7_apOSxzVlDpjKfmclAf5BZr2kIOBFu/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `02_SOP_Penanganan_Pengajuan_Keberatan_Informasi_Publik.pdf` | 380 KB | `1kCVhRQ39Yy0o851NhNouD23XF0kZRz_j` | https://drive.google.com/file/d/1kCVhRQ39Yy0o851NhNouD23XF0kZRz_j/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `03_SOP_Fasilitasi_Penyelesaian_Sengketa_Informasi_Publik.pdf` | 376 KB | `1i4864uacFytW8vuJVGgdrBKD7QNb2vVh` | https://drive.google.com/file/d/1i4864uacFytW8vuJVGgdrBKD7QNb2vVh/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `04_SOP_Penetapan_dan_Pemutakhiran_Daftar_Informasi_Publik.pdf` | 377 KB | `1J6R9-SHtjN1RNet_-cc5LkiZHDFz6ro7` | https://drive.google.com/file/d/1J6R9-SHtjN1RNet_-cc5LkiZHDFz6ro7/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `05_SOP_Pendokumentasian_Informasi_Publik.pdf` | 364 KB | `1-r4iAZe55T2gwUANW2gHwY3P3iECGkfJ` | https://drive.google.com/file/d/1-r4iAZe55T2gwUANW2gHwY3P3iECGkfJ/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `06_SOP_Pengujian_Konsekuensi_Informasi_Publik.pdf` | 474 KB | `1nvVYie4QorXvrZJpeskYcY3mTPAOaANs` | https://drive.google.com/file/d/1nvVYie4QorXvrZJpeskYcY3mTPAOaANs/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `07_SOP_Pendokumentasian_Informasi_yang_Dikecualikan.pdf` | 364 KB | `114ul7tJQhejTzfq3YmZtpYpM6T52l0vv` | https://drive.google.com/file/d/114ul7tJQhejTzfq3YmZtpYpM6T52l0vv/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `08_SOP_Pengumuman_Informasi_Publik.pdf` | 368 KB | `18dYAFB1o4FNt63e6ADSs9UP73SMG0TQV` | https://drive.google.com/file/d/18dYAFB1o4FNt63e6ADSs9UP73SMG0TQV/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `09_SOP_Penyusunan_dan_Pengumuman_Maklumat_Pelayanan.pdf` | 372 KB | `1Cx_lkOu99mwcs478I-RiUcRzyktsW6GZ` | https://drive.google.com/file/d/1Cx_lkOu99mwcs478I-RiUcRzyktsW6GZ/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `10_SOP_Penyusunan_Laporan_Layanan_Informasi_Publik.pdf` | 372 KB | `12jOAtWwT5RXOZi0LuYM-D-G5pazooews` | https://drive.google.com/file/d/12jOAtWwT5RXOZi0LuYM-D-G5pazooews/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `11_SOP_Pelayanan_Informasi_Publik_Ramah_Penyandang_Disabilitas.pdf` | 370 KB | `1mbe3U0u0dznFmrccMGmyP8Za5UIWdPSO` | https://drive.google.com/file/d/1mbe3U0u0dznFmrccMGmyP8Za5UIWdPSO/view?usp=drivesdk |
| `08 - Standar Operasional Prosedur (SOP)/SOP PPID Format Terbaru 2026/Versi PDF Siap Cetak` | `12_SOP_Penyusunan_dan_Pemutakhiran_Pertanyaan_Umum_FAQ.pdf` | 369 KB | `1EaftEh9WoefvcbuYqLXHU0EDJGlBMvfc` | https://drive.google.com/file/d/1EaftEh9WoefvcbuYqLXHU0EDJGlBMvfc/view?usp=drivesdk |

**Total file referensi terindeks:** `88` file (`23` file runtime/Design System + `65` file salinan pribadi di `00 - Pusat Peraturan & Pedoman Bapenda/`)

---

## Alur Menambahkan Dokumen Referensi Baru

1. Letakkan salinan kerja lokal (jika diperlukan) di folder `context-local/` (di-ignore `.gitignore`).
2. Unggah dokumen baru ke folder Google Drive `Antigravity-Context/ppid-bapenda-kubar/` (`1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg`) via `gdrive mutate upload`.
3. Ambil URL Drive file dengan `gdrive readonly url <FILE_ID>` dan tambahkan baris baru pada tabel di atas.
4. Simpan ringkasan teks ringan (aturan, skema, atau poin penting) ke `docs/context/`.
