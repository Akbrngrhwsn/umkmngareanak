// Kolom pencarian. Dengan onSubmit: tampil tombol "Cari produk". Tanpa onSubmit: mencari saat mengetik.
export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Cari produk, misalnya kopi',
  className = 'mx-auto max-w-xl',
}) {
  const field = (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label="Cari produk"
      className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5"
    />
  )
  if (!onSubmit) return field
  return (
    <form
      className={`flex gap-2 ${className}`}
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      {field}
      <button type="submit" className="shrink-0 rounded-lg bg-brand px-4 font-bold text-white transition-colors hover:bg-brand-dark sm:px-5">
        Cari
        <span className="hidden sm:inline"> produk</span>
      </button>
    </form>
  )
}