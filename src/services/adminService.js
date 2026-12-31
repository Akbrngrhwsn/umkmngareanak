import { supabase } from './supabase'
import { BUCKET } from './catalogService'
import { compressImage } from '../lib/image'

function client() {
  if (!supabase) throw new Error('Supabase belum terhubung.')
  return supabase
}

function unwrap({ data, error }) {
  if (error) throw error
  return data
}

// ---------- Foto (Storage) ----------

// Mengunggah foto (sudah dikecilkan) dan mengembalikan lokasi filenya di bucket.
export async function uploadImage(file, folder) {
  const blob = await compressImage(file)
  const path = `${folder}/${crypto.randomUUID()}.jpg`
  const { error } = await client().storage.from(BUCKET).upload(path, blob, {
    contentType: 'image/jpeg',
    cacheControl: '31536000',
  })
  if (error) throw error
  return path
}

// Menghapus file lama. Kegagalan di sini tidak boleh menggagalkan operasi utama.
export async function removeFiles(paths) {
  const list = paths.filter((p) => p && !/^(https?:|data:)/.test(p))
  if (!list.length) return
  try {
    await client().storage.from(BUCKET).remove(list)
  } catch {
    /* abaikan */
  }
}

// ---------- UMKM ----------

export async function listUmkm() {
  return unwrap(await client().from('umkm').select('*').order('nama_umkm'))
}

export async function saveUmkm(values, id) {
  const q = id
    ? client().from('umkm').update(values).eq('id', id)
    : client().from('umkm').insert(values)
  return unwrap(await q.select().single())
}

// Menghapus UMKM ikut menghapus semua produknya (cascade di database), jadi foto-fotonya dibersihkan juga.
export async function deleteUmkm(umkm) {
  const products = unwrap(await client().from('products').select('foto_produk').eq('umkm_id', umkm.id))
  unwrap(await client().from('umkm').delete().eq('id', umkm.id))
  await removeFiles([umkm.foto_logo, ...products.map((p) => p.foto_produk)])
}

// ---------- Kategori ----------

export async function listCategories() {
  return unwrap(await client().from('categories').select('*').order('nama_kategori'))
}

export async function saveCategory(values, id) {
  const q = id
    ? client().from('categories').update(values).eq('id', id)
    : client().from('categories').insert(values)
  return unwrap(await q.select().single())
}

export async function deleteCategory(id) {
  unwrap(await client().from('categories').delete().eq('id', id))
}

// ---------- Produk (termasuk draf) ----------

export async function listProducts() {
  return unwrap(
    await client()
      .from('products')
      .select('*, umkm(id, nama_umkm), categories(id, nama_kategori)')
      .order('created_at', { ascending: false }),
  )
}

export async function saveProduct(values, id) {
  const q = id
    ? client().from('products').update(values).eq('id', id)
    : client().from('products').insert(values)
  return unwrap(await q.select().single())
}

export async function setProductStatus(id, status) {
  unwrap(await client().from('products').update({ status }).eq('id', id))
}

export async function deleteProduct(product) {
  unwrap(await client().from('products').delete().eq('id', product.id))
  await removeFiles([product.foto_produk])
}

// Pesan error yang ramah untuk ditampilkan ke admin.
export function errorMessage(err) {
  if (!err) return 'Terjadi kesalahan.'
  if (err.code === '23505') return 'Data dengan nama yang sama sudah ada.'
  if (err.code === '23514') return 'Ada isian yang tidak memenuhi aturan database (cek nomor WhatsApp dan harga).'
  if (err.code === '42501' || /row-level security/i.test(err.message ?? '')) {
    return 'Akses ditolak. Pastikan Anda login sebagai admin.'
  }
  return err.message || 'Terjadi kesalahan.'
}