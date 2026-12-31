import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import CategoryChips from '../components/CategoryChips'
import ProductGrid from '../components/ProductGrid'
import HeroBanner from '../components/HeroBanner'
import UmkmCard from '../components/UmkmCard'
import { Loading, ErrorBox } from '../components/Status'
import { useAsync } from '../hooks/useAsync'
import { getProducts, getUmkmList, getCategories } from '../services/catalogService'

export default function Home() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const { data, loading, error } = useAsync(async () => {
    const [products, umkm, categories] = await Promise.all([getProducts(), getUmkmList(), getCategories()])
    return { products, umkm, categories }
  }, [])

  const goSearch = () => navigate(q.trim() ? `/katalog?q=${encodeURIComponent(q.trim())}` : '/katalog')
  const goCategory = (id) => navigate(id ? `/katalog?kategori=${id}` : '/katalog')

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-6 pt-8 sm:pt-12 md:pb-10">
        <div className="anim-fade-up mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">
            Mengenal dan mendukung produk lokal Ngareanak.
          </h1>
          <p className="mx-auto mb-7 mt-4 max-w-[52ch] text-mute">
            Keripik, kopi, gula semut, anyaman bambu, dan batik dari para pelaku usaha dusun. Pilih produk, lalu pesan
            langsung lewat WhatsApp penjual.
          </p>
          <SearchBar value={q} onChange={setQ} onSubmit={goSearch} className="mx-auto max-w-xl" />
        </div>

        <div className="anim-fade-in mt-8 sm:mt-10">
          {loading && <div className="aspect-[16/9] animate-pulse rounded-2xl bg-soft sm:aspect-[2/1] lg:aspect-[3/1]" aria-hidden="true" />}
          {data && <HeroBanner products={data.products} />}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5">
        {loading && <Loading />}
        {error && <ErrorBox error={error} />}
        {data && (
          <div className="anim-fade-up">
            <section className="py-6">
              <h2 className="mb-4 text-2xl">Kategori</h2>
              <CategoryChips categories={data.categories} onSelect={goCategory} />
            </section>

            <section className="py-4">
              <h2 className="mb-4 text-2xl">Produk unggulan</h2>
              <ProductGrid products={data.products.slice(0, 4)} />
            </section>

            <section className="py-8">
              <h2 className="mb-4 text-2xl">Daftar UMKM</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {data.umkm.map((u) => (
                  <UmkmCard key={u.id} umkm={u} productCount={data.products.filter((p) => p.umkm_id === u.id).length} />
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </>
  )
}