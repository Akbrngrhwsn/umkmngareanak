import { Link, useParams } from 'react-router-dom'
import ProductImage from '../components/ProductImage'
import { Loading, ErrorBox } from '../components/Status'
import { useAsync } from '../hooks/useAsync'
import { getProduct, fileUrl } from '../services/catalogService'
import { rupiah, waLink } from '../lib/format'

export default function ProductDetail() {
  const { id } = useParams()
  const { data: p, loading, error } = useAsync(() => getProduct(id), [id])

  if (loading) return <div className="mx-auto max-w-6xl px-5"><Loading /></div>
  if (error) return <div className="mx-auto max-w-6xl px-5"><ErrorBox error={error} /></div>
  if (!p) {
    return (
      <p className="mx-auto max-w-6xl px-5 py-10 text-mute">
        Produk tidak ditemukan atau belum ditayangkan. <Link className="underline" to="/katalog">Kembali ke katalog</Link>
      </p>
    )
  }

  const u = p.umkm
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-5 py-6 sm:py-9 md:grid-cols-2 md:gap-10">
      <ProductImage src={fileUrl(p.foto_produk)} alt={p.nama_produk} seed={p.umkm_id} label={p.nama_produk} rounded="rounded-2xl" />
      <div>
        <p className="mb-3 text-mute">{p.categories?.nama_kategori ?? 'Tanpa kategori'}</p>
        <h1 className="text-3xl sm:text-4xl">{p.nama_produk}</h1>
        <div className="my-3 font-display text-3xl font-bold text-brand">{rupiah(p.harga)}</div>
        {p.deskripsi && <p className="max-w-[60ch]">{p.deskripsi}</p>}
        {u && (
          <>
            <p className="my-4 text-mute">
              Dijual oleh <Link className="underline" to={`/umkm/${u.id}`}>{u.nama_umkm}</Link>, {u.alamat}
            </p>
            <a
              href={waLink(u.whatsapp, `Halo, saya tertarik dengan ${p.nama_produk}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full rounded-lg bg-wa px-5 py-2.5 text-center font-bold text-white transition hover:brightness-110 sm:w-auto"
            >
              Hubungi penjual di WhatsApp
            </a>
          </>
        )}
      </div>
    </div>
  )
}