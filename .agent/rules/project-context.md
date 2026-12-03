# Project Context & Handoff Rules (`ppid-bapenda-kubar`)

Setiap sesi Antigravity baru yang bekerja pada repository ini **wajib** mengikuti alur berikut:

## 1. Baca Konteks Sebelum Bekerja

Sebelum mengusulkan perubahan arsitektur atau menulis kode, baca file berikut secara berurutan:
1. `HANDOFF.md` — status terbaru, keputusan arsitektur, WIP, langkah berikutnya, dan perintah build/test.
2. `docs/CONTEXT_INDEX.md` — tautan folder Google Drive (`Antigravity-Context/ppid-bapenda-kubar/`) dan daftar dokumen referensi PDF/Office.
3. `docs/context/` — ringkasan teks ringan (Markdown/JSON) hasil ekstraksi dokumen referensi.
4. `docs/plans/` — rencana implementasi aktif yang menjadi acuan pekerjaan.

## 2. Disiplin Hybrid Backup (GitHub + Google Drive)

- **Jangan pernah commit secret** (`.env`, `.env.*` selain template, `*.pem`, `*.key`, `*credentials*.json`, `*service-account*.json`, token, API key).
- **Jangan pernah commit file PDF/Office berukuran besar (> 5 MB) atau blob > 25 MB** ke Git. Unggah dokumen referensi biner ke Google Drive `Antigravity-Context/ppid-bapenda-kubar/` (ID: `1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg`), catat di `docs/CONTEXT_INDEX.md`, simpan salinan lokal sementara (jika perlu) hanya di `context-local/`, dan tulis ringkasan teks pentingnya di `docs/context/`.
- Jangan membuka akses sharing Google Drive secara publik (`--type anyone`) kecuali diminta secara eksplisit oleh user.

## 3. Pembaruan Handoff Berkala

Sebelum menyelesaikan milestone penting, mengakhiri sesi panjang, atau saat user meminta backup/handoff:
- Perbarui `HANDOFF.md`, `docs/CONTEXT_INDEX.md`, ringkasan di `docs/context/`, dan rencana di `docs/plans/`.
- Jalankan pemeriksaan kebersihan Git (`git status --short`) untuk memastikan tidak ada secret atau file biner besar yang ikut ter-stage.
- Commit dan push ke GitHub secara bersih.
