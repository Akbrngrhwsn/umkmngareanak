// Mengubah input nomor WhatsApp apa pun (0812-xxx, +62 812 xxx, 62812xxx) menjadi 62812xxx.
export function normalizeWhatsapp(input = '') {
  let d = String(input).replace(/[^\d]/g, '')
  if (d.startsWith('0')) d = '62' + d.slice(1)
  else if (d.startsWith('8')) d = '62' + d
  return d
}

export const isValidWhatsapp = (n) => /^62\d{8,13}$/.test(n)

// Harga kosong = null (harga tidak tetap). Selain itu harus bilangan bulat >= 0.
export function parseHarga(input) {
  const s = String(input ?? '').trim()
  if (s === '') return { value: null }
  const n = Number(s.replace(/[.\s]/g, ''))
  if (!Number.isInteger(n) || n < 0 || n >= 1e12) return { error: 'Harga harus berupa angka bulat tanpa titik atau koma, minimal 0.' }
  return { value: n }
}