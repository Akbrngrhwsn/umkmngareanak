import { useState } from 'react'
import { useAsync } from '../../hooks/useAsync'
import { listCategories, saveCategory, deleteCategory, errorMessage } from '../../services/adminService'
import { Loading } from '../../components/Status'
import { Field, FormCard, Notice, PageHeader, inputCls, btnPrimary, btnGhost, btnDanger } from '../../components/admin/ui'

function CategoryForm({ initial, onDone, onCancel }) {
  const [nama, setNama] = useState(initial.nama_kategori ?? '')
  const [deskripsi, setDeskripsi] = useState(initial.deskripsi ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const n = nama.trim()
    if (!n) return setError('Nama kategori wajib diisi.')
    setBusy(true)
    setError('')
    try {
      await saveCategory({ nama_kategori: n, deskripsi: deskripsi.trim() || null }, initial.id)
      onDone(`Kategori "${n}" disimpan.`)
    } catch (err) {
      setError(errorMessage(err))
      setBusy(false)
    }
  }

  return (
    <FormCard title={initial.id ? 'Ubah kategori' : 'Tambah kategori'}>
      <form onSubmit={submit} className="grid gap-4 sm:max-w-lg">
        <Field label="Nama kategori" required>
          <input value={nama} maxLength={80} onChange={(e) => setNama(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Deskripsi">
          <textarea value={deskripsi} rows={2} onChange={(e) => setDeskripsi(e.target.value)} className={inputCls} />
        </Field>
        {error && <Notice>{error}</Notice>}
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className={btnPrimary}>{busy ? 'Menyimpan…' : 'Simpan'}</button>
          <button type="button" disabled={busy} className={btnGhost} onClick={onCancel}>Batal</button>
        </div>
      </form>
    </FormCard>
  )
}

export default function ManageCategories() {
  const [tick, setTick] = useState(0)
  const { data, loading, error } = useAsync(listCategories, [tick])
  const [editing, setEditing] = useState(null)
  const [msg, setMsg] = useState(null)

  const done = (text) => {
    setEditing(null)
    setMsg({ kind: 'info', text })
    setTick((t) => t + 1)
  }

  const remove = async (c) => {
    if (!window.confirm(`Hapus kategori "${c.nama_kategori}"? Produk di kategori ini akan menjadi tanpa kategori.`)) return
    try {
      await deleteCategory(c.id)
      done(`Kategori "${c.nama_kategori}" dihapus.`)
    } catch (err) {
      setMsg({ kind: 'error', text: errorMessage(err) })
    }
  }

  return (
    <>
      <PageHeader title="Kategori" action={!editing && <button type="button" className={btnPrimary} onClick={() => setEditing({})}>Tambah kategori</button>} />
      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}
      {editing && <CategoryForm key={editing.id ?? 'baru'} initial={editing} onDone={done} onCancel={() => setEditing(null)} />}

      {loading && <Loading />}
      {error && <Notice>{errorMessage(error)}</Notice>}
      {data && (
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-soft text-mute">
              <tr><th scope="col" className="px-4 py-3">Nama</th><th scope="col" className="hidden px-4 py-3 sm:table-cell">Deskripsi</th><th scope="col" className="px-4 py-3 text-right">Aksi</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.length === 0 && <tr><td colSpan={3} className="px-4 py-6 text-mute">Belum ada kategori.</td></tr>}
              {data.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 font-semibold">{c.nama_kategori}</td>
                  <td className="hidden px-4 py-3 text-mute sm:table-cell">{c.deskripsi}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:justify-end">
                      <button type="button" className={btnGhost} onClick={() => setEditing(c)}>Ubah</button>
                      <button type="button" className={btnDanger} onClick={() => remove(c)}>Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}