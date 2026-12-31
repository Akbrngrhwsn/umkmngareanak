-- =====================================================================
-- Skema database Katalog UMKM Ngareanak
-- Cara pakai: Supabase Dashboard > SQL Editor > New query > tempel > Run
-- =====================================================================

-- ---------- TABEL ----------

create table public.umkm (
  id          uuid primary key default gen_random_uuid(),
  nama_umkm   varchar(120) not null,
  deskripsi   text,
  alamat      text,
  whatsapp    varchar(20) not null check (whatsapp ~ '^62[0-9]{8,13}$'),  -- format 62812xxxx, tanpa + atau 0 di depan
  foto_logo   text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.categories (
  id             uuid primary key default gen_random_uuid(),
  nama_kategori  varchar(80) not null unique,
  deskripsi      text
);

create table public.products (
  id           uuid primary key default gen_random_uuid(),
  umkm_id      uuid not null references public.umkm(id) on delete cascade,
  category_id  uuid references public.categories(id) on delete set null,
  nama_produk  varchar(150) not null,
  deskripsi    text,
  harga        numeric(12,0) check (harga is null or harga >= 0),  -- boleh kosong jika harga tidak tetap
  foto_produk  text,                                               -- lokasi file di Storage, mis. "umkm-id/nama.jpg"
  status       boolean not null default false,                     -- true = tayang di katalog publik
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index products_umkm_id_idx     on public.products (umkm_id);
create index products_category_id_idx on public.products (category_id);
create index products_status_idx      on public.products (status);

create table public.profiles (
  id    uuid primary key references auth.users(id) on delete cascade,
  nama  varchar(100),
  role  varchar(20) not null default 'admin' check (role in ('admin'))
);

-- ---------- updated_at otomatis ----------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger umkm_set_updated_at     before update on public.umkm     for each row execute function public.set_updated_at();
create trigger products_set_updated_at before update on public.products for each row execute function public.set_updated_at();

-- ---------- Fungsi pengecekan admin ----------

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- ---------- Hak akses dasar (RLS tetap menjadi penjaga utama) ----------

grant select on public.umkm, public.categories, public.products to anon, authenticated;
grant insert, update, delete on public.umkm, public.categories, public.products to authenticated;
grant select on public.profiles to authenticated;

-- ---------- Row Level Security ----------

alter table public.umkm       enable row level security;
alter table public.categories enable row level security;
alter table public.products   enable row level security;
alter table public.profiles   enable row level security;

-- Pengunjung: hanya boleh membaca
create policy "Publik membaca UMKM"      on public.umkm       for select using (true);
create policy "Publik membaca kategori"  on public.categories for select using (true);
create policy "Publik membaca produk tayang" on public.products for select using (status = true);

-- Admin: baca/tambah/ubah/hapus semua data (termasuk produk draf)
create policy "Admin kelola UMKM"     on public.umkm       for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin kelola kategori" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin kelola produk"   on public.products   for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Profil: pengguna hanya bisa membaca profilnya sendiri. Profil dibuat manual lewat SQL Editor.
create policy "Baca profil sendiri" on public.profiles for select to authenticated using (id = (select auth.uid()));

-- ---------- Storage untuk foto ----------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('produk', 'produk', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Bucket publik: foto bisa dilihat lewat URL tanpa policy. Policy di bawah hanya untuk admin.
create policy "Admin lihat file produk"  on storage.objects for select to authenticated using (bucket_id = 'produk' and public.is_admin());
create policy "Admin unggah file produk" on storage.objects for insert to authenticated with check (bucket_id = 'produk' and public.is_admin());
create policy "Admin ubah file produk"   on storage.objects for update to authenticated using (bucket_id = 'produk' and public.is_admin());
create policy "Admin hapus file produk"  on storage.objects for delete to authenticated using (bucket_id = 'produk' and public.is_admin());

-- ---------- Kategori awal ----------

insert into public.categories (nama_kategori) values
  ('Makanan dan minuman'),
  ('Kerajinan tangan'),
  ('Produk pertanian'),
  ('Fashion'),
  ('Lainnya');

-- =====================================================================
-- MEMBUAT AKUN ADMIN (lakukan setelah skema di atas berhasil dijalankan)
-- 1. Dashboard > Authentication > Users > Add user > isi email & kata sandi kuat.
-- 2. Dashboard > Authentication > Sign In / Providers: matikan "Allow new users to sign up".
-- 3. Salin UUID user tersebut, lalu jalankan:
--
--    insert into public.profiles (id, nama, role)
--    values ('UUID-USER-DI-SINI', 'Admin Ngareanak', 'admin');
-- =====================================================================
