import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Loading } from '../Status'
import { btnGhost } from './ui'

function Centered({ children }) {
  return <div className="mx-auto max-w-md px-5 py-16 text-center">{children}</div>
}

// Pembungkus halaman admin: hanya pengguna yang login DAN terdaftar sebagai admin yang boleh lewat.
// Catatan: ini hanya pengatur tampilan. Pengaman sebenarnya adalah RLS di database.
export default function RequireAdmin({ children }) {
  const { configured, loading, user, isAdmin, profileError, signOut } = useAuth()
  const location = useLocation()

  if (!configured) {
    return (
      <Centered>
        <h1 className="text-2xl">Supabase belum terhubung</h1>
        <p className="mt-2 text-mute">Isi file .env dengan URL dan publishable key Supabase, lalu jalankan ulang aplikasi.</p>
      </Centered>
    )
  }
  if (loading) return <Centered><Loading text="Memeriksa akses…" /></Centered>
  if (!user) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  if (!isAdmin) {
    return (
      <Centered>
        <h1 className="text-2xl">{profileError ? 'Gagal memeriksa hak akses' : 'Akun ini bukan admin'}</h1>
        <p className="mb-5 mt-2 text-mute">
          {profileError
            ? 'Periksa koneksi internet lalu muat ulang halaman.'
            : 'Akun Anda berhasil login tetapi belum terdaftar sebagai admin. Hubungi pengelola sistem.'}
        </p>
        <button type="button" className={btnGhost} onClick={signOut}>
          Keluar
        </button>
      </Centered>
    )
  }
  return children
}