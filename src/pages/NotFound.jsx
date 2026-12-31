import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 text-center">
      <h1 className="text-3xl">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-mute">Alamat yang Anda buka tidak ada atau sudah dipindahkan.</p>
      <Link to="/" className="mt-6 inline-block rounded-lg bg-brand px-5 py-2.5 font-bold text-white">
        Kembali ke beranda
      </Link>
    </div>
  )
}
