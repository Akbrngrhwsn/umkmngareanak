import { usingSupabase } from '../services/supabase'

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line py-6 text-sm text-mute">
      <div className="mx-auto max-w-6xl px-5">
        <p>Ngareanak UMKM. Mengenal dan mendukung produk lokal Ngareanak.</p>
        {!usingSupabase && (
          <p className="mt-2 rounded-lg bg-soft px-3 py-2">
            Mode data contoh: Supabase belum terhubung. Isi file .env untuk memakai database.
          </p>
        )}
      </div>
    </footer>
  )
}
