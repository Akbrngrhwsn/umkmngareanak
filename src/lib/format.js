export const rupiah = (n) =>
  n === null || n === undefined ? 'Hubungi penjual' : 'Rp' + Number(n).toLocaleString('id-ID')

export const waLink = (number, text) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`

// Warna latar lembut yang konsisten untuk satu nama (dipakai saat belum ada foto).
export function tint(seed = '') {
  let h = 0
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) % 360
  return `hsl(${h} 45% 88%)`
}

export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}
