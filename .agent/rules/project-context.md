# Project Context & Handoff Rules (`ppid-bapenda-kubar`)

Setiap sesi Antigravity baru yang bekerja pada repository ini **wajib** mengikuti alur berikut:

## 1. Baca Konteks Sebelum Bekerja

Sebelum mengusulkan perubahan arsitektur atau menulis kode, baca file berikut secara berurutan:
1. `HANDOFF.md` — status terbaru, keputusan arsitektur, WIP, langkah berikutnya, dan perintah build/test/deploy.
2. `docs/CONTEXT_INDEX.md` — tautan folder Google Drive (`Antigravity-Context/ppid-bapenda-kubar/`) dan daftar dokumen referensi PDF/Office/Open Data.
3. `docs/context/` — ringkasan teks ringan (Markdown/JSON) hasil ekstraksi dokumen referensi & arsitektur regulasi.
4. `docs/plans/` — rencana implementasi aktif yang menjadi acuan pekerjaan.
5. `AGENTS.md` & `design-system/ppid-bapenda-kutai-barat/MASTER.md` — aturan Next.js 16 (cek `node_modules/next/dist/docs/` jika ragu) dan standar Design System Pemkab Kutai Barat (Emerald/Gold, WCAG AA/AAA, tanpa emoji sebagai ikon).

## 2. Disiplin Hybrid Backup (GitHub + Google Drive)

- **Jangan pernah commit secret** (`.env`, `.env.*` selain template, `*.pem`, `*.key`, `*credentials*.json`, `*service-account*.json`, token, API key), database lokal (`prisma/dev.db`), maupun unggahan privat pemohon (`storage/private/*` kecuali `.gitkeep` — patuh UU PDP).
- **Dokumen publik runtime (`storage/public/`):** 20 PDF regulasi/SOP & 2 Open Data (`< 5 MB` masing-masing) dibutuhkan langsung oleh endpoint `/api/documents/[id]/download` (Vercel & Docker) sehingga di-track di Git sekaligus terindeks di Google Drive `Antigravity-Context/ppid-bapenda-kubar/` (ID: `1XTtOekV9vXKtGfJX9eO4RBjgxAsYX3tg`).
- **Jangan pernah commit file biner besar (`> 5 MB` / `> 25 MB`)** atau dokumen referensi non-runtime ke Git. Unggah ke Google Drive `Antigravity-Context/ppid-bapenda-kubar/`, catat di `docs/CONTEXT_INDEX.md`, simpan salinan lokal sementara hanya di `context-local/` (di-ignore Git), dan tulis ringkasan teksnya di `docs/context/`.
- Jangan membuka akses sharing Google Drive secara publik (`--type anyone`) kecuali diminta secara eksplisit oleh user.

## 3. Pembaruan Handoff Berkala

Sebelum menyelesaikan milestone penting, mengakhiri sesi panjang, atau saat user meminta backup/handoff:
- Perbarui `HANDOFF.md`, `docs/CONTEXT_INDEX.md`, ringkasan di `docs/context/`, dan rencana di `docs/plans/`.
- Pastikan `npm test`, `npm run lint`, dan `npm run build` lulus.
- Jalankan pemeriksaan kebersihan Git (`git status --short`) untuk memastikan tidak ada secret, `prisma/dev.db`, atau file biner besar yang ikut ter-stage.
- Commit dan push ke GitHub secara bersih.
