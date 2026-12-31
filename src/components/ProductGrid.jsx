import ProductCard from './ProductCard'

// Grid produk responsif: 2 kolom di HP, 3 di tablet, 4 di layar lebar. Kartu muncul bergantian.
export default function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
      {products.map((p, i) => (
        <div key={p.id} className="anim-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  )
}