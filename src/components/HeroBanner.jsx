import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductImage from './ProductImage'
import { fileUrl } from '../services/catalogService'
import { rupiah } from '../lib/format'

const MAX_SLIDES = 5
const INTERVAL_MS = 5000

function shuffle(list) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const ctrl =
  'grid h-9 w-9 place-items-center rounded-full border border-slate-300 bg-white text-ink transition-colors hover:border-ink'

// Banner hero: produk UMKM yang dipilih acak setiap halaman dimuat, berganti otomatis.
export default function HeroBanner({ products }) {
  // Jika cukup banyak produk punya foto, pilih dari yang berfoto saja supaya banner tidak kosong.
  const slides = useMemo(() => {
    const withPhoto = products.filter((p) => p.foto_produk)
    const pool = withPhoto.length >= 3 ? withPhoto : products
    return shuffle(pool).slice(0, MAX_SLIDES)
  }, [products])

  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const [index, setIndex] = useState(0)
  const [hold, setHold] = useState(false) // kursor/fokus sedang di atas banner
  const [userPaused, setUserPaused] = useState(reduceMotion)
  const count = slides.length
  const playing = count > 1 && !userPaused && !hold

  useEffect(() => {
    if (!playing) return undefined
    const id = setTimeout(() => setIndex((n) => (n + 1) % count), INTERVAL_MS)
    return () => clearTimeout(id)
  }, [playing, count, index])

  if (count === 0) return null
  const go = (n) => setIndex((n + count) % count)

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Produk pilihan acak"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-soft shadow-sm sm:aspect-[2/1] lg:aspect-[3/1]" aria-live={playing ? 'off' : 'polite'}>
        {slides.map((p, i) => (
          <div
            key={p.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} dari ${count}`}
            inert={i !== index}
            className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
          >
            <Link to={`/produk/${p.id}`} className="block h-full">
              <ProductImage
                src={fileUrl(p.foto_produk)}
                alt={p.nama_produk}
                seed={p.umkm_id}
                label={p.nama_produk}
                rounded="rounded-none"
                aspect="h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/40 to-transparent p-4 pt-14 text-white sm:p-5 sm:pt-16">
                <p className="text-xs font-semibold uppercase tracking-wide text-white/80">{p.umkm?.nama_umkm}</p>
                <h3 className="font-display text-xl sm:text-2xl">{p.nama_produk}</h3>
                <p className="mt-1 font-bold text-gold">{rupiah(p.harga)}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3">
          <button type="button" className={ctrl} aria-label="Produk sebelumnya" onClick={() => go(index - 1)}>
            ‹
          </button>
          <div className="flex items-center">
            {slides.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Tampilkan produk ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i)}
                className="grid h-6 w-6 place-items-center"
              >
                <span className={`block h-2.5 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-brand' : 'w-2.5 bg-slate-300'}`} />
              </button>
            ))}
          </div>
          <button type="button" className={ctrl} aria-label="Produk berikutnya" onClick={() => go(index + 1)}>
            ›
          </button>
          <button
            type="button"
            className={ctrl}
            aria-label={userPaused ? 'Putar otomatis' : 'Jeda putar otomatis'}
            onClick={() => setUserPaused((v) => !v)}
          >
            <span aria-hidden="true" className="text-xs">{userPaused ? '▶' : '❚❚'}</span>
          </button>
        </div>
      )}
    </section>
  )
}