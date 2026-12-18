# MDI TACK — Action Plan Dashboard Suite

Aplikasi web statis untuk mengelola dan menampilkan **Action Plan** peserta training MDI. Terdiri dari beberapa halaman HTML mandiri (tanpa build step) dengan backend **Supabase**, di-deploy ke **Vercel**.

## Peta Halaman

| File | Peran |
|------|-------|
| `index.html` | Redirect otomatis ke `clientportal.html`. |
| `clientportal.html` | **Client Viewer Portal** — halaman utama yang dilihat klien. Login PIN, KPI cards, donut chart tracking, dan daftar action plan per peserta. |
| `dashboard.html` | **Admin Portal** — dashboard admin untuk mengelola action plan, filter, dan import/ekspor Excel (via `xlsx`). |
| `gateway.html` | **Gateway** — landing/pemilihan masuk ke portal admin atau client, serta manajemen klien. |
| `MDI_ActionPlan_Form.html` | **Form input** bergaya Google Forms untuk mengisi data action plan peserta. |

## Arsitektur

- **Tanpa build step.** Setiap halaman adalah HTML self-contained dengan CSS dan JS inline. Edit langsung file HTML-nya.
- **Backend Supabase.** Satu-satunya kode bersama antar halaman:
  - `db-config.js` — inisialisasi `window.supabaseClient` (URL + publishable key).
  - `db-sync.js` — engine sinkronisasi realtime. Meng-override `localStorage.setItem`/`removeItem` sehingga setiap penulisan berprefiks `mdi_` otomatis di-push ke tabel `actionplan_db` di Supabase, dan snapshot awal ditarik saat load.
  - Keempat halaman memuat urutan: Supabase CDN → `db-config.js` → `db-sync.js`, lalu memanggil `FirebaseSync.init()`.
  - **Catatan:** objek global masih bernama `window.FirebaseSync` (warisan Firebase), padahal isinya adapter Supabase.
- **Skema DB:** lihat `supabase_migration.sql` (tabel key–value `actionplan_db` + bucket storage `training_reports`).

## Menjalankan Secara Lokal

Karena murni statis, cukup serve folder ini dengan server statis apa pun, mis.:

```bash
npx serve .
# atau
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000/clientportal.html` (atau `dashboard.html`, dst).

## Testing

Menggunakan [Playwright](https://playwright.dev/). Test menstub Supabase & mengisi data dummy ke localStorage, jadi tidak menyentuh DB produksi.

```bash
npm install
npx playwright install chromium   # sekali saja
npm test                          # menjalankan playwright test
npm run test:report               # membuka laporan HTML terakhir
```

Spec saat ini: `tests/clientportal.spec.js` (alur login & navigasi client portal).

## Deploy

Di-deploy ke Vercel. Konfigurasi:

- `vercel.json` — `cleanUrls` + redirect `/` → `/clientportal`.
- `_redirects` — aturan redirect gaya Netlify (kompatibilitas).

## Struktur Repo

```
├── index.html                 # redirect
├── clientportal.html          # portal klien
├── dashboard.html             # portal admin
├── gateway.html               # gateway / manajemen klien
├── MDI_ActionPlan_Form.html   # form input
├── db-config.js               # koneksi Supabase
├── db-sync.js                 # sync realtime localStorage ↔ Supabase
├── supabase_migration.sql     # skema DB
├── vercel.json / _redirects   # konfigurasi deploy
├── playwright.config.js
└── tests/clientportal.spec.js
```
