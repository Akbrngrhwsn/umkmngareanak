import { supabase } from './supabase'
import { MOCK_CATEGORIES, MOCK_UMKM, MOCK_PRODUCTS } from '../data/mockData'

export const BUCKET = 'produk'

// Kolom foto_* menyimpan lokasi file di Storage. Fungsi ini mengubahnya menjadi URL publik.
export function fileUrl(path) {
  if (!path) return null
  if (/^(https?:|data:)/.test(path)) return path
  if (!supabase) return null
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}

const PRODUCT_SELECT =
  '*, umkm(id, nama_umkm, alamat, whatsapp), categories(id, nama_kategori)'

function unwrap({ data, error }) {
  if (error) throw error
  return data
}

export async function getCategories() {
  if (!supabase) return MOCK_CATEGORIES
  return unwrap(await supabase.from('categories').select('*').order('nama_kategori'))
}

export async function getUmkmList() {
  if (!supabase) return MOCK_UMKM
  return unwrap(await supabase.from('umkm').select('*').order('nama_umkm'))
}

export async function getUmkm(id) {
  if (!supabase) return MOCK_UMKM.find((u) => u.id === id) ?? null
  return unwrap(await supabase.from('umkm').select('*').eq('id', id).maybeSingle())
}

// Hanya produk berstatus tayang (RLS juga membatasi hal yang sama di sisi database).
export async function getProducts({ umkmId } = {}) {
  if (!supabase) {
    return MOCK_PRODUCTS.filter((p) => p.status && (!umkmId || p.umkm_id === umkmId))
  }
  let query = supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('status', true)
    .order('created_at', { ascending: false })
  if (umkmId) query = query.eq('umkm_id', umkmId)
  return unwrap(await query)
}

export async function getProduct(id) {
  if (!supabase) return MOCK_PRODUCTS.find((p) => p.id === id && p.status) ?? null
  return unwrap(
    await supabase.from('products').select(PRODUCT_SELECT).eq('id', id).eq('status', true).maybeSingle(),
  )
}
