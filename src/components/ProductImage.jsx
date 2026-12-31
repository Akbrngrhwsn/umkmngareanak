import { tint, initials } from '../lib/format'

// Menampilkan foto produk. Jika belum ada foto, tampil kotak berwarna dengan inisial.
// `aspect` bisa diganti, misalnya 'aspect-[4/3]' atau 'h-full' (mengisi wadah induk).
// `textSize` mengatur ukuran inisial pada kotak tanpa foto (kecilkan untuk thumbnail).
export default function ProductImage({ src, alt, seed, label, rounded = 'rounded-xl', aspect = 'aspect-square', textSize = 'text-4xl' }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`${aspect} w-full object-cover ${rounded}`} />
  }
  return (
    <div
      role="img"
      aria-label={`${alt} (belum ada foto)`}
      style={{ background: tint(seed || label) }}
      className={`grid ${aspect} w-full place-items-center font-display ${textSize} font-bold text-ink/55 ${rounded}`}
    >
      {initials(label || alt)}
    </div>
  )
}