# CLAUDE.md

Panduan untuk Claude Code saat bekerja di repo ini. Lihat `README.md` untuk gambaran produk & cara run/test/deploy.

## Bentuk proyek

- **Statis, tanpa build step.** Setiap halaman (`clientportal.html`, `dashboard.html`, `gateway.html`, `MDI_ActionPlan_Form.html`) adalah HTML self-contained dengan **CSS dan JS inline**. Untuk mengubah tampilan/logika, edit langsung `<style>`/`<script>` di dalam file HTML yang bersangkutan — tidak ada bundler, transpiler, atau framework.
- Tidak ada `src/`, `css/`, atau `js/` — semua file di root.
- File HTML besar & monolitik (`dashboard.html` ~3100 baris). Gunakan Grep untuk menemukan bagian sebelum mengedit.

## Kode bersama (satu-satunya yang di-DRY-kan)

`db-config.js` dan `db-sync.js` di-load via `<script src>` oleh keempat halaman, urutan konsisten: **Supabase CDN → `db-config.js` → `db-sync.js`**, lalu tiap halaman memanggil `FirebaseSync.init()`.

- `db-config.js` — membuat `window.supabaseClient` dari URL + publishable key.
- `db-sync.js` — meng-**override** `localStorage.setItem`/`removeItem` global: setiap penulisan key berprefiks `mdi_` otomatis di-upsert ke tabel `actionplan_db` (key–value) di Supabase; snapshot awal ditarik saat load. Jadi *state aplikasi = localStorage `mdi_*` yang tersinkron ke cloud*.

### ⚠️ Gotcha penamaan
Objek global bernama **`window.FirebaseSync`** padahal isinya **adapter Supabase** (`db-sync.js:4`) — warisan dari arsitektur Firebase lama. Jangan bingung: tidak ada Firebase di runtime.

## Konvensi

- Bahasa UI: **Indonesia** (`<html lang="id">`). Komentar & label banyak dalam bahasa Indonesia.
- Palet warna via CSS custom properties `--mdi-*` (navy `#0f172a`, oranye `#f97316`). Blok `:root` ini di-copy antar halaman — jika mengubah warna, perbarui di tiap file (belum diekstrak ke CSS bersama).
- Font: Plus Jakarta Sans (+ IBM Plex Mono) via Google Fonts CDN.
- Status peserta biner: `getActualStatus(p)` hanya mengembalikan `"done"` atau `"prog"` — tidak ada kategori "belum mulai". Donut/KPI mengikuti ini.

## Testing

Playwright, satu spec: `tests/clientportal.spec.js`. Test **menstub** `window.supabase` (`createClient: () => null`) dan mengisi data dummy ke localStorage di `beforeEach`, jadi **tidak menyentuh Supabase produksi**. Jalankan `npm test`.

## Hal yang perlu diketahui (utang teknis)

- **Keamanan**: verifikasi PIN 100% client-side; RLS Supabase dimatikan (`supabase_migration.sql`); data user dirender via `innerHTML` tanpa escaping. Jika mengerjakan fitur di area ini, hati-hati — jangan menambah permukaan serang. Perbaikan keamanan menyeluruh butuh keputusan arsitektur (Supabase Auth + RLS).
- `replace.js` (migrasi warna sekali-pakai) dan `test-fb.js` (uji Firebase usang) adalah file scratch — jangan dijalankan; tidak dipakai halaman mana pun.

## Deploy

Vercel. `vercel.json` (`cleanUrls` + redirect `/` → `/clientportal`) dan `_redirects` (gaya Netlify). Tidak ada langkah build — Vercel menyajikan file apa adanya.
