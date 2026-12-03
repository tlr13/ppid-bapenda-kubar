# Context Index — ppid-bapenda-kubar

Indeks terpusat untuk semua dokumen referensi biner (PDF, DOCX, XLSX, PPTX, dll.) yang disimpan di Google Drive agar repository Git tetap ringan dan bersih.

## Google Drive Storage

| Folder | Drive ID | URL | Akses |
| --- | --- | --- | --- |
| `Antigravity-Context` (Root) | `1EhXWBt35Zj_XA_t1HlVfU96jJbVlHBC-` | https://drive.google.com/drive/folders/1EhXWBt35Zj_XA_t1HlVfU96jJbVlHBC- | Private (Owner-only) |
| `Antigravity-Context/ppid-bapenda-kubar` (Project) | `1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg` | https://drive.google.com/drive/folders/1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg | Private (Owner-only) |

> **Catatan pindah akun:** Jika berpindah ke akun Antigravity/Google baru, bagikan folder root `Antigravity-Context` secara eksplisit ke email akun baru dengan role `writer` (jangan gunakan akses publik/`anyone`).

---

## Daftar Dokumen Referensi (PDF / Office)

| Nama File | Tipe | Google Drive ID | Google Drive URL | Ringkasan Lokal (`docs/context/`) | Peran / Ringkasan Singkat |
| --- | --- | --- | --- | --- | --- |
| *(Belum ada dokumen yang diunggah)* | — | — | — | — | Unggah PDF/Office referensi ke folder Drive di atas, lalu catat di tabel ini |

**Total file terindeks:** `0`

---

## Alur Menambahkan Dokumen Referensi Baru

1. Letakkan salinan kerja lokal (jika diperlukan) di folder `context-local/` (sudah di-ignore oleh `.gitignore` — jangan pernah commit file PDF besar ke Git).
2. Unggah file ke folder Google Drive `Antigravity-Context/ppid-bapenda-kubar/` (`1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg`) menggunakan `gdrive mutate upload`.
3. Ambil URL Drive file dengan `gdrive readonly url <FILE_ID>` dan tambahkan baris baru pada tabel di atas.
4. Ekstrak aturan, skema, atau poin penting dokumen ke file Markdown/JSON ringkas di `docs/context/` agar sesi AI berikutnya dapat membacanya langsung dari Git tanpa mengunduh ulang PDF besar.
