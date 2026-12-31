import { Link, NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `border-b-2 py-1 font-semibold transition-colors ${
    isActive ? 'border-brand text-ink' : 'border-transparent text-mute hover:text-ink'
  }`

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-x-3 px-5 py-3.5 sm:gap-x-6">
        <Link to="/" className="mr-auto whitespace-nowrap font-display text-base font-bold text-brand sm:text-xl">
          Ngareanak UMKM
        </Link>
        <nav className="flex gap-4 sm:gap-6" aria-label="Menu utama">
          <NavLink to="/" end className={linkClass}>
            Beranda
          </NavLink>
          <NavLink to="/katalog" className={linkClass}>
            Katalog
          </NavLink>
        </nav>
      </div>
    </header>
  )
}