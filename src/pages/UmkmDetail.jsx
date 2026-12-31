import { Link, useParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import { Loading, ErrorBox, Empty } from '../components/Status'
import { useAsync } from '../hooks/useAsync'
import { getUmkm, getProducts } from '../services/catalogService'
import { tint, waLink } from '../lib/format'

export default function UmkmDetail() {
  const { id } = useParams()
  const { data, loading, error } = useAsync(async () => {
    const [umkm, products] = await Promise.all([getUmkm(id), getProducts({ umkmId: id })])
    return { umkm, products }
  }, [id])

  if (loading) return <div className="mx-auto max-w-6xl px-5"><Loading /></div>
  if (error) return <div className="mx-auto max-w-6xl px-5"><ErrorBox error={error} /></div>
  if (!data.umkm) {
    return (
      <p className="mx-auto max-w-6xl px-5 py-10 text-mute">
        UMKM tidak ditemukan. <Link className="underline" to="/">Kembali ke beranda</Link>
      </p>
    )
  }

  const { umkm: u, products } = data
  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <div className="rounded-2xl px-7 py-10" style={{ background: tint(u.id) }}>
        <h1 className="text-3xl sm:text-4xl">{u.nama_umkm}</h1>
      </div>
      <p className="mt-3 text-mute">{u.alamat}</p>
      {u.deskripsi && <p className="my-3 max-w-[60ch]">{u.deskripsi}</p>}
      <a
        href={waLink(u.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block w-full rounded-lg bg-wa px-5 py-2.5 text-center font-bold text-white transition hover:brightness-110 sm:w-auto"
      >
        Hubungi lewat WhatsApp
      </a>

      <h2 className="mb-4 mt-10 text-2xl">Produk {u.nama_umkm}</h2>
      {products.length ? (
        <ProductGrid products={products} />
      ) : (
        <Empty>Belum ada produk yang tayang.</Empty>
      )}
    </div>
  )
}