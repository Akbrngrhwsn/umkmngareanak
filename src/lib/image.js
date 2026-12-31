export const MAX_RAW_BYTES = 15 * 1024 * 1024 // foto asli dari HP boleh sampai 15 MB
export const MAX_UPLOAD_BYTES = 2 * 1024 * 1024 // batas bucket di Supabase (2 MB)

// Mengecilkan foto (maks 1280 px) dan mengubahnya ke JPEG supaya ringan dan pasti di bawah 2 MB.
export async function compressImage(file, maxSide = 1280, quality = 0.82) {
  if (!file.type.startsWith('image/')) throw new Error('File harus berupa gambar (JPG, PNG, atau WebP).')
  if (file.size > MAX_RAW_BYTES) throw new Error('Ukuran foto terlalu besar (maksimal 15 MB).')

  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('Foto tidak dapat dibaca. Gunakan format JPG, PNG, atau WebP.')
  }

  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
  const w = Math.max(1, Math.round(bitmap.width * scale))
  const h = Math.max(1, Math.round(bitmap.height * scale))

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#ffffff' // PNG transparan diberi latar putih
  ctx.fillRect(0, 0, w, h)
  ctx.drawImage(bitmap, 0, 0, w, h)
  bitmap.close?.()

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
  if (!blob) throw new Error('Gagal memproses foto.')
  if (blob.size > MAX_UPLOAD_BYTES) throw new Error('Foto masih terlalu besar setelah dikecilkan. Coba foto lain.')
  return blob
}