export default function CategoryChips({ categories, active = '', onSelect }) {
  const base = 'rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors'
  const on = 'border-ink bg-ink text-white'
  const off = 'border-slate-300 bg-white text-ink hover:border-ink'
  return (
    <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
      <button type="button" aria-pressed={!active} className={`${base} ${!active ? on : off}`} onClick={() => onSelect('')}>
        Semua
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-pressed={active === c.id}
          className={`${base} ${active === c.id ? on : off}`}
          onClick={() => onSelect(c.id)}
        >
          {c.nama_kategori}
        </button>
      ))}
    </div>
  )
}
