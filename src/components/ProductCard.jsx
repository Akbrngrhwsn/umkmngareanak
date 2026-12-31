import { Link } from 'react-router-dom'
import ProductImage from './ProductImage'
import { fileUrl } from '../services/catalogService'
import { rupiah } from '../lib/format'

export default function ProductCard({ product }) {
  const umkmName = product.umkm?.nama_umkm ?? ''
  return (
    <Link to={`/produk/${product.id}`} className="group flex flex-col gap-2.5">
      <div className="overflow-hidden rounded-xl">
        <div className="transition-transform duration-300 ease-out group-hover:scale-105">
          <ProductImage
            src={fileUrl(product.foto_produk)}
            alt={product.nama_produk}
            seed={product.umkm_id}
            label={product.nama_produk}
            rounded="rounded-none"
          />
        </div>
      </div>
      <div className="flex flex-col gap-0.5">
        <b className="group-hover:underline">{product.nama_produk}</b>
        <span className="text-sm text-mute">{umkmName}</span>
        <em className="mt-0.5 font-bold not-italic text-brand">{rupiah(product.harga)}</em>
      </div>
    </Link>
  )
}