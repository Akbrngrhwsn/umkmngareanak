import { Link } from 'react-router-dom'
import { tint } from '../lib/format'

export default function UmkmCard({ umkm, productCount }) {
  return (
    <Link
      to={`/umkm/${umkm.id}`}
      style={{ background: tint(umkm.id) }}
      className="flex flex-col gap-1 rounded-xl p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <b className="font-display text-lg">{umkm.nama_umkm}</b>
      <p className="text-sm text-mute">{umkm.alamat}</p>
      {productCount !== undefined && <p className="text-sm text-mute">{productCount} produk tayang</p>}
    </Link>
  )
}