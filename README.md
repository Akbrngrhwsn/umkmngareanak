# umkmngareanak# Katalog UMKM Ngareanak

Katalog UMKM digital Dusun/Desa Ngareanak. Stack: React + Vite, Tailwind CSS, Supabase, Cloudflare Pages.

Status saat ini: **halaman publik selesai** (beranda, katalog + pencarian + kategori, detail produk, profil UMKM, tombol WhatsApp). Dashboard admin dikerjakan pada tahap berikutnya.

## Menjalankan di komputer

```bash
npm install
npm run dev
```

Tanpa file `.env`, aplikasi otomatis memakai data contoh (`src/data/mockData.js`), jadi tampilan bisa langsung dilihat.

## Menghubungkan Supabase

1. Buat project di https://supabase.com.
2. Buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu **Run**. Ini membuat 4 tabel, RLS, bucket foto, dan 5 kategori awal.
3. Salin `.env.example` menjadi `.env`, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY` dari **Project Settings > API**.
4. Jalankan ulang `npm run dev`. Footer tidak lagi menampilkan "Mode data contoh".
5. Buat akun admin dengan langkah di bagian bawah `supabase/schema.sql`.

Keamanan: hanya URL dan anon/publishable key yang boleh ada di frontend. Jangan pernah memasukkan `service_role` atau secret key ke `.env` proyek ini.

## Deploy ke Cloudflare Pages

- Hubungkan repository GitHub.
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variables: `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`

## Struktur

```
src/
  components/   Navbar, Footer, ProductCard, UmkmCard, SearchBar, CategoryChips, ...
  pages/        Home, Catalog, ProductDetail, UmkmDetail, NotFound, admin/ (tahap berikutnya)
  services/     supabase.js (klien), catalogService.js (semua query data)
  hooks/        useAsync.js
  lib/          format.js (rupiah, link WhatsApp)
  data/         mockData.js (data contoh)
supabase/
  schema.sql    tabel, RLS, storage policy
```
