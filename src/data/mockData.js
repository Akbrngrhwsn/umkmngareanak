// Data contoh. Dipakai otomatis saat file .env belum diisi (Supabase belum terhubung).
// Bentuknya sengaja sama dengan hasil query Supabase supaya halaman tidak perlu tahu sumber datanya.

export const MOCK_CATEGORIES = [
  { id: 'c1', nama_kategori: 'Makanan dan minuman', deskripsi: null },
  { id: 'c2', nama_kategori: 'Kerajinan tangan', deskripsi: null },
  { id: 'c3', nama_kategori: 'Produk pertanian', deskripsi: null },
  { id: 'c4', nama_kategori: 'Fashion', deskripsi: null },
  { id: 'c5', nama_kategori: 'Lainnya', deskripsi: null },
]

export const MOCK_UMKM = [
  { id: 'u1', nama_umkm: 'Keripik Bu Sri', deskripsi: 'Usaha rumahan keripik singkong dan pisang, digoreng setiap pagi dengan minyak baru.', alamat: 'Dusun Ngareanak RT 02', whatsapp: '6281200000001', foto_logo: null },
  { id: 'u2', nama_umkm: 'Kopi Lereng Ngareanak', deskripsi: 'Kopi robusta petani lereng, disangrai sendiri dalam batch kecil.', alamat: 'Dusun Ngareanak RT 04', whatsapp: '6281200000002', foto_logo: null },
  { id: 'u3', nama_umkm: 'Anyaman Bambu Pak Joko', deskripsi: 'Besek, tampah, dan keranjang anyaman bambu buatan tangan.', alamat: 'Dusun Ngareanak RT 01', whatsapp: '6281200000003', foto_logo: null },
  { id: 'u4', nama_umkm: 'Gula Semut Mbah Rah', deskripsi: 'Gula semut dari nira kelapa, tanpa pengawet dan pemanis tambahan.', alamat: 'Dusun Ngareanak RT 03', whatsapp: '6281200000004', foto_logo: null },
  { id: 'u5', nama_umkm: 'Batik Tulis Sekar', deskripsi: 'Batik tulis motif flora lereng dengan pewarna alami.', alamat: 'Dusun Ngareanak RT 05', whatsapp: '6281200000005', foto_logo: null },
]

// [id, umkm_id, category_id, nama_produk, deskripsi, harga, status]
const RAW_PRODUCTS = [
  ['p1', 'u1', 'c1', 'Keripik Singkong Balado', 'Renyah dan pedas manis, kemasan 250 gram.', 15000, true],
  ['p2', 'u1', 'c1', 'Keripik Pisang Madu', 'Pisang kepok irisan tipis berlapis madu, 200 gram.', 18000, true],
  ['p3', 'u2', 'c1', 'Kopi Robusta Bubuk', 'Sangrai medium, kemasan 200 gram.', 35000, true],
  ['p4', 'u2', 'c3', 'Biji Kopi Green Bean', 'Biji kopi mentah pilihan, 500 gram.', 42000, true],
  ['p5', 'u3', 'c2', 'Besek Bambu Set 5', 'Lima besek ukuran sedang untuk hantaran dan kemasan makanan.', 30000, true],
  ['p6', 'u3', 'c2', 'Tampah Anyaman', 'Tampah diameter 60 cm, kuat dan rapi.', 45000, true],
  ['p7', 'u4', 'c1', 'Gula Semut Kelapa', 'Kemasan 500 gram, larut mudah untuk minuman dan kue.', 28000, true],
  ['p8', 'u4', 'c3', 'Nira Kelapa Segar', 'Dijual pagi hari, pesan sehari sebelumnya.', null, true],
  ['p9', 'u5', 'c4', 'Kain Batik Tulis 2 m', 'Motif flora lereng, pewarna alami, katun primisima.', 275000, true],
  ['p10', 'u5', 'c4', 'Selendang Batik', 'Selendang batik tulis ukuran 50 x 180 cm.', 120000, false],
]

export const MOCK_PRODUCTS = RAW_PRODUCTS.map(([id, umkm_id, category_id, nama_produk, deskripsi, harga, status]) => ({
  id,
  umkm_id,
  category_id,
  nama_produk,
  deskripsi,
  harga,
  foto_produk: null,
  status,
  umkm: MOCK_UMKM.find((u) => u.id === umkm_id),
  categories: MOCK_CATEGORIES.find((c) => c.id === category_id),
}))
