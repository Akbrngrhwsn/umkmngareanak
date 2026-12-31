import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import CategoryChips from '../components/CategoryChips'
import ProductGrid from '../components/ProductGrid'
import { Loading, ErrorBox, Empty } from '../components/Status'
import { useAsync } from '../hooks/useAsync'
import { getProducts, getCategories } from '../services/catalogService'

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const kategori = params.get('kategori') ?? ''

  const { data, loading, error } = useAsync(async () => {
    const [products, categories] = await Promise.all([getProducts(), getCategories()])
    return { products, categories }
  }, [])

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    if (!data) return []
    const term = q.trim().toLowerCase()
    return data.products.filter((p) => {
      if (kategori && p.category_id !== kategori) return false
      if (!term) return true
      return `${p.nama_produk} ${p.umkm?.nama_umkm ?? ''} ${p.deskripsi ?? ''}`.toLowerCase().includes(term)
    })
  }, [data, q, kategori])

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <h1 className="mb-4 text-3xl">Katalog produk</h1>
      <div className="mb-4">
        <SearchBar value={q} onChange={(v) => update('q', v)} placeholder="Cari nama produk atau UMKM" />
      </div>
      {data && <CategoryChips categories={data.categories} active={kategori} onSelect={(id) => update('kategori', id)} />}
      {loading && <Loading />}
      {error && <ErrorBox error={error} />}
      {data &&
        (results.length ? (
          <ProductGrid products={results} />
        ) : (
          <Empty>Tidak ada produk yang cocok. Coba kata kunci lain atau pilih kategori Semua.</Empty>
        ))}
    </div>
  )
}