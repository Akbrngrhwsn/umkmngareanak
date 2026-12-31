import { Link } from 'react-router-dom'
import { useAsync } from '../../hooks/useAsync'
import { listUmkm, listProducts, listCategories, errorMessage } from '../../services/adminService'
import { Loading } from '../../components/Status'
import { Notice, PageHeader } from '../../components/admin/ui'

function Stat({ label, value, to }) {
  return (
    <Link to={to} className="rounded-2xl border border-line p-5 hover:border-ink">
      <div className="font-display text-4xl font-bold text-brand">{value}</div>
      <div className="mt-1 text-sm text-mute">{label}</div>
    </Link>
  )
}

export default function Dashboard() {
  const { data, loading, error } = useAsync(async () => {
    const [umkm, products, categories] = await Promise.all([listUmkm(), listProducts(), listCategories()])
    return { umkm, products, categories }
  }, [])

  if (loading) return <Loading />
  if (error) return <Notice>{errorMessage(error)}</Notice>

  const { umkm, products, categories } = data
  const published = products.filter((p) => p.status)
  const drafts = products.filter((p) => !p.status)

  return (
    <>
      <PageHeader title="Ringkasan" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="UMKM" value={umkm.length} to="/admin/umkm" />
        <Stat label="Produk tayang" value={published.length} to="/admin/produk" />
        <Stat label="Produk draf" value={drafts.length} to="/admin/produk" />
        <Stat label="Kategori" value={categories.length} to="/admin/kategori" />
      </div>

      {umkm.length === 0 && (
        <div className="mt-8">
          <Notice kind="info">
            Belum ada UMKM. Mulai dengan <Link className="font-bold underline" to="/admin/umkm">menambah UMKM</Link>, lalu tambahkan produknya.
          </Notice>
        </div>
      )}

      {drafts.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-xl">Produk yang belum tayang</h2>
          <ul className="divide-y divide-line rounded-2xl border border-line">
            {drafts.slice(0, 5).map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <span><b>{p.nama_produk}</b> <span className="text-sm text-mute">· {p.umkm?.nama_umkm}</span></span>
                <Link to="/admin/produk" className="text-sm underline">Kelola</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}