# TikTok Analytics & Affiliate — Versi GitHub Server

WebApp dashboard **TikTok Analytics & Affiliate** dengan tampilan persis seperti referensi desain, menggunakan **GitHub Pages** (frontend) dan **GitHub Actions** (server background otomatis setiap 1 jam + tombol Sinkron Sekarang).

## Struktur Proyek

- `index.html` — Halaman utama dashboard & modal input manual (Edit Produk, Edit GMV, Detail Akun & GitHub Server)
- `styles.css` — Tema Dark Mode (default) & Light Mode responsif
- `app.js` — Logika filter periode, sortir video, edit manual (`localStorage`), timer Auto-Sync, dan trigger GitHub Actions
- `data/analytics.json` — Basis data JSON yang dibaca frontend & diperbarui oleh server GitHub Actions
- `scripts/sync.mjs` — Worker Node.js untuk menarik data dari TikTok API v2 / Google Sheets JSON
- `.github/workflows/sync-tiktok.yml` — Workflow server GitHub Actions (cron 1 jam & `workflow_dispatch`)
- `assets/` — Aset gambar SVG lokal

## Cara Pemasangan ke GitHub (Dari Awal Sampai Online)

### 1. Buat Repository Baru di GitHub
1. Login ke [github.com](https://github.com) lalu klik **New repository**.
2. Beri nama repository (misal: `tiktok-analytics`), pilih **Public** (agar GitHub Pages gratis aktif) atau **Private** (jika akun GitHub Pro).
3. Klik **Create repository**.

### 2. Upload / Push Semua File ke GitHub
Jalankan perintah berikut di terminal/PowerShell di dalam folder proyek ini:

```bash
git init
git add index.html styles.css app.js data/ assets/ scripts/ .github/ README.md
git commit -m "feat: initial tiktok analytics github server"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/tiktok-analytics.git
git push -u origin main
```

*(Catatan: File `1.PNG`, `2.PNG`, `3.PNG`, dan `rules.md` bisa diabaikan atau tidak perlu di-push jika hanya untuk referensi lokal).*

### 3. Aktifkan GitHub Pages (Hosting WebApp)
1. Buka repository Anda di GitHub -> klik tab **Settings**.
2. Di menu kiri, pilih **Pages**.
3. Pada bagian **Build and deployment** -> **Source**, pilih **Deploy from a branch**.
4. Pada **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1-2 menit; link WebApp Anda akan muncul di atas: `https://USERNAME_ANDA.github.io/tiktok-analytics/`.

### 4. Aktifkan Server Sinkronisasi Otomatis (GitHub Actions)
1. Buka tab **Actions** di repository Anda -> jika diminta, klik **I understand my workflows, go ahead and enable them**.
2. Buka **Settings -> Actions -> General** -> pastikan **Workflow permissions** disetel ke **Read and write permissions** (agar workflow bisa meng-commit pembaruan ke `data/analytics.json`), lalu klik **Save**.

### 5. Pasang Kunci TikTok API di GitHub Secrets (Opsional untuk Data Live)
1. Buka **Settings -> Secrets and variables -> Actions** -> klik **New repository secret**.
2. Tambahkan secret berikut sesuai kebutuhan:
   - `TIKTOK_CLIENT_KEY` — Client Key dari TikTok Developer
   - `TIKTOK_CLIENT_SECRET` — Client Secret dari TikTok Developer
   - `TIKTOK_ACCESS_TOKEN` — Access Token TikTok API v2
   - `TIKTOK_REFRESH_TOKEN` — Refresh Token (opsional, untuk auto-refresh token)
   - `GOOGLE_SHEETS_JSON_URL` — URL Web App Google Apps Script JSON (opsional jika tetap ingin sinkron produk/GMV dari Google Sheets)

### 6. Hubungkan Tombol "Sinkron Sekarang" di WebApp (Opsional)
Agar tombol **Sinkron Sekarang** dan **Reset Trigger 1 Jam Cloud** di WebApp bisa langsung memicu server GitHub Actions:
1. Di GitHub, buka **Settings -> Developer settings -> Personal access tokens -> Fine-grained tokens** -> **Generate new token**.
2. Pilih repository `tiktok-analytics`, beri izin **Actions: Read and write**, lalu salin token-nya.
3. Di WebApp, klik tombol **Detail Akun** -> isi **GitHub Owner**, **Nama Repository**, dan **GitHub Personal Access Token**, lalu klik **Simpan Pengaturan**.
