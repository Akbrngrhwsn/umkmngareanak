export function Loading({ text = 'Memuat data…' }) {
  return <p className="py-10 text-mute" role="status">{text}</p>
}

export function ErrorBox({ error }) {
  return (
    <div className="my-8 rounded-lg border border-red-300 bg-red-50 p-4 text-red-900" role="alert">
      <b>Data tidak dapat dimuat.</b>
      <p className="mt-1 text-sm">
        Periksa koneksi internet lalu muat ulang halaman. Jika tetap gagal, hubungi admin.
        {import.meta.env.DEV && error?.message ? ` (${error.message})` : ''}
      </p>
    </div>
  )
}

export function Empty({ children }) {
  return <p className="py-8 text-mute">{children}</p>
}
