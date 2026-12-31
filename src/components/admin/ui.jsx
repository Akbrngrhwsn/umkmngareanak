// Potongan UI kecil yang dipakai bersama oleh halaman admin.

export const inputCls =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base disabled:bg-soft'

export const btn = 'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-bold transition-colors disabled:opacity-50'
export const btnPrimary = `${btn} bg-brand text-white hover:bg-brand-dark`
export const btnGhost = `${btn} border border-slate-300 bg-white text-ink hover:border-ink`
export const btnDanger = `${btn} border border-red-300 bg-white text-red-700 hover:bg-red-50`

export function Field({ label, hint, required, children }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">
        {label}
        {required && <span className="text-red-700"> *</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-mute">{hint}</span>}
    </label>
  )
}

export function Notice({ kind = 'error', children }) {
  const style =
    kind === 'error'
      ? 'border-red-300 bg-red-50 text-red-900'
      : 'border-brand/30 bg-brand-soft text-brand-dark'
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className={`rounded-lg border px-4 py-3 text-sm ${style}`}>
      {children}
    </div>
  )
}

export function PageHeader({ title, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl">{title}</h1>
      {action}
    </div>
  )
}

export function FormCard({ title, children }) {
  return (
    <section className="mb-8 rounded-2xl border border-line bg-soft/60 p-5">
      <h2 className="mb-4 text-xl">{title}</h2>
      {children}
    </section>
  )
}