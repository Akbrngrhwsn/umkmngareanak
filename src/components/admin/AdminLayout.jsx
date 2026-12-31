import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import AdminHelp from './AdminHelp'
import { btnGhost } from './ui'

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${isActive ? 'bg-brand text-white' : 'text-ink hover:bg-soft'}`

export default function AdminLayout() {
  const { user, profile, signOut } = useAuth()
  const { pathname } = useLocation()
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
          <b className="font-display text-lg text-brand">Admin Ngareanak</b>
          <nav className="order-last flex w-full flex-wrap gap-1 sm:order-none sm:w-auto" aria-label="Menu admin">
            <NavLink to="/admin" end className={linkClass}>Ringkasan</NavLink>
            <NavLink to="/admin/umkm" className={linkClass}>UMKM</NavLink>
            <NavLink to="/admin/produk" className={linkClass}>Produk</NavLink>
            <NavLink to="/admin/kategori" className={linkClass}>Kategori</NavLink>
            <Link to="/" target="_blank" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-mute underline hover:text-ink sm:hidden">Lihat situs</Link>
          </nav>
          <div className="ml-auto flex items-center gap-3 text-sm">
            <Link to="/" target="_blank" className="hidden underline sm:inline">Lihat situs</Link>
            <span className="hidden text-mute sm:inline">{profile?.nama || user?.email}</span>
            <button type="button" className={btnGhost} onClick={signOut}>Keluar</button>
          </div>
        </div>
      </header>
      <main key={pathname} className="anim-fade-in mx-auto max-w-6xl px-5 pb-24 pt-8">
        <Outlet />
      </main>
      <AdminHelp />
    </div>
  )
}