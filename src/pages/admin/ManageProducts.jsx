import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAsync } from '../../hooks/useAsync'
import {
  listProducts, listUmkm, listCategories, saveProduct, setProductStatus, deleteProduct,
  uploadImage, removeFiles, errorMessage,
} from '../../services/adminService'
import { fileUrl } from '../../services/catalogService'
import { parseHarga } from '../../lib/validate'
import { rupiah } from '../../lib/format'
import { Loading } from '../../components/Status'
import ProductImage from '../../components/ProductImage'
import ImageUpload from '../../components/admin/ImageUpload'
import { Field, FormCard, Notice, PageHeader, inputCls, btnPrimary, btnGhost, btnDanger } from '../../components/admin/ui'

function ProductForm({ initial, umkm, categories, onDone, onCancel }) {
  const [v, setV] = useState({
    umkm_id: initial.umkm_id ?? '',
    category_id: initial.category_id ?? '',
    nama_produk: initial.nama_produk ?? '',
    deskripsi: initial.deskripsi ?? '',
    harga: initial.harga ?? '',
    status: initial.status ?? false,
  })
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    const nama = v.nama_produk.trim()
    if (!v.umkm_id) return setError('Pilih UMKM pemilik produk.')
    if (!nama) return setError('Nama produk wajib diisi.')
    const harga = parseHarga(v.harga)
    if (harga.error) return setError(harga.error)

    setBusy(true)
    setError('')
    let uploaded = null
    try {
      if (file) uploaded = await uploadImage(file, 'products')
      await saveProduct(
        {
          umkm_id: v.umkm_id,
          category_id: v.category_id || null,
          nama_produk: nama,
          deskripsi: v.deskripsi.trim() || null,
          harga: harga.value,
          status: v.status,
          ...(uploaded ? { foto_produk: uploaded } : {}),
        },
        initial.id,
      )
      if (uploaded && initial.foto_produk) await removeFiles([initial.foto_produk])
      onDone(`Produk "${nama}" disimpan.`)
    } catch (err) {
      if (uploaded) await removeFiles([uploaded])
      setError(errorMessage(err))
      setBusy(false)
    }
  }

  return (
    <FormCard title={initial.id ? 'Ubah produk' : 'Tambah produk'}>
      <form onSubmit={submit} className="grid gap-4 sm:max-w-xl">
        <Field label="UMKM" required>
          <select value={v.umkm_id} onChange={set('umkm_id')} className={inputCls}>
            <option value="">Pilih UMKM…</option>
            {umkm.map((u) => <option key={u.id} value={u.id}>{u.nama_umkm}</option>)}
          </select>
        </Field>
        <Field label="Nama produk" required>
          <input value={v.nama_produk} maxLength={150} onChange={set('nama_produk')} className={inputCls} />
        </Field>
        <Field label="Kategori">
          <select value={v.category_id} onChange={set('category_id')} className={inputCls}>
            <option value="">Tanpa kategori</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.nama_kategori}</option>)}
          </select>
        </Field>
        <Field label="Harga (Rp)" hint="Kosongkan jika harga tidak tetap. Pengunjung akan melihat “Hubungi penjual”.">
          <input value={v.harga} inputMode="numeric" onChange={set('harga')} className={inputCls} />
        </Field>
        <Field label="Deskripsi">
          <textarea value={v.deskripsi} rows={3} onChange={set('deskripsi')} className={inputCls} />
        </Field>
        <ImageUpload label="Foto produk" currentPath={initial.foto_produk} file={file} onChange={setFile} alt={v.nama_produk || 'Produk'} seed={v.umkm_id} />
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={v.status} onChange={(e) => setV((s) => ({ ...s, status: e.target.checked }))} className="h-4 w-4" />
          Tayangkan di katalog publik
        </label>
        {error && <Notice>{error}</Notice>}
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className={btnPrimary}>{busy ? 'Menyimpan…' : 'Simpan'}</button>
          <button type="button" disabled={busy} className={btnGhost} onClick={onCancel}>Batal</button>
        </div>
      </form>
    </FormCard>
  )
}

export default function ManageProducts() {
  const [tick, setTick] = useState(0)
  const { data, loading, error } = useAsync(async () => {
    const [products, umkm, categories] = await Promise.all([listProducts(), listUmkm(), listCategories()])
    return { products, umkm, categories }
  }, [tick])

  const [editing, setEditing] = useState(null)
  const [msg, setMsg] = useState(null)
  const [busyId, setBusyId] = useState(null)
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('semua')

  const shown = useMemo(() => {
    if (!data) return []
    const term = q.trim().toLowerCase()
    return data.products.filter((p) => {
      if (filter === 'tayang' && !p.status) return false
      if (filter === 'draf' && p.status) return false
      return !term || `${p.nama_produk} ${p.umkm?.nama_umkm ?? ''}`.toLowerCase().includes(term)
    })
  }, [data, q, filter])

  const reload = () => setTick((t) => t + 1)
  const done = (text) => {
    setEditing(null)
    setMsg({ kind: 'info', text })
    reload()
  }

  const toggle = async (p) => {
    setBusyId(p.id)
    try {
      await setProductStatus(p.id, !p.status)
      reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusyId(null)
    }
  }

  const remove = async (p) => {
    if (!window.confirm(`Hapus produk "${p.nama_produk}"? Tindakan ini tidak bisa dibatalkan.`)) return
    try {
      await deleteProduct(p)
      done(`Produk "${p.nama_produk}" dihapus.`)
    } catch (err) {
      setMsg({ kind: 'error', text: errorMessage(err) })
    }
  }

  const noUmkm = data && data.umkm.length === 0

  return (
    <>
      <PageHeader title="Produk" action={!editing && !noUmkm && <button type="button" className={btnPrimary} onClick={() => { setMsg(null); setEditing({}) }}>Tambah produk</button>} />
      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}
      {noUmkm && <div className="mb-4"><Notice kind="info">Tambahkan UMKM terlebih dahulu di menu <Link className="font-bold underline" to="/admin/umkm">UMKM</Link>, karena setiap produk harus dimiliki satu UMKM.</Notice></div>}
      {editing && data && (
        <ProductForm key={editing.id ?? 'baru'} initial={editing} umkm={data.umkm} categories={data.categories} onDone={done} onCancel={() => setEditing(null)} />
      )}

      {loading && <Loading />}
      {error && <Notice>{errorMessage(error)}</Notice>}
      {data && (
        <>
          <div className="mb-4 flex flex-wrap gap-3">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari produk atau UMKM" aria-label="Cari produk" className="w-full rounded-lg border border-slate-300 px-3 py-2 sm:w-72" />
            <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter status" className="rounded-lg border border-slate-300 px-3 py-2">
              <option value="semua">Semua status</option>
              <option value="tayang">Tayang</option>
              <option value="draf">Draf</option>
            </select>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left text-sm [&_td]:px-2 [&_th]:px-2 sm:[&_td]:px-4 sm:[&_th]:px-4">
              <thead className="bg-soft text-mute">
                <tr>
                  <th scope="col" className="hidden w-16 px-4 py-3 sm:table-cell"><span className="sr-only">Foto</span></th>
                  <th scope="col" className="px-4 py-3">Produk</th>
                  <th scope="col" className="hidden px-4 py-3 md:table-cell">UMKM</th>
                  <th scope="col" className="hidden px-4 py-3 sm:table-cell">Harga</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                  <th scope="col" className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {shown.length === 0 && <tr><td colSpan={6} className="px-4 py-6 text-mute">{data.products.length ? 'Tidak ada produk yang cocok.' : 'Belum ada produk.'}</td></tr>}
                {shown.map((p) => (
                  <tr key={p.id}>
                    <td className="hidden px-4 py-3 sm:table-cell"><div className="w-10"><ProductImage src={fileUrl(p.foto_produk)} alt={p.nama_produk} seed={p.umkm_id} label={p.nama_produk} rounded="rounded-lg" textSize="text-sm" /></div></td>
                    <td className="px-4 py-3">
                      <b>{p.nama_produk}</b>
                      <div className="text-xs text-mute">{p.categories?.nama_kategori ?? 'Tanpa kategori'}</div>
                      <div className="text-xs text-mute md:hidden">{p.umkm?.nama_umkm}</div>
                      <div className="mt-0.5 text-xs font-semibold text-brand sm:hidden">{rupiah(p.harga)}</div>
                    </td>
                    <td className="hidden px-4 py-3 md:table-cell">{p.umkm?.nama_umkm}</td>
                    <td className="hidden px-4 py-3 sm:table-cell">{rupiah(p.harga)}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={busyId === p.id}
                        onClick={() => toggle(p)}
                        aria-label={`${p.nama_produk}: ${p.status ? 'tayang, klik untuk jadikan draf' : 'draf, klik untuk tayangkan'}`}
                        className={`rounded-full px-3 py-1 text-xs font-bold ${p.status ? 'bg-brand-soft text-brand-dark' : 'bg-slate-200 text-slate-700'}`}
                      >
                        {p.status ? 'Tayang' : 'Draf'}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:justify-end">
                        <button type="button" className={btnGhost} onClick={() => { setMsg(null); setEditing(p) }}>Ubah</button>
                        <button type="button" className={btnDanger} onClick={() => remove(p)}>Hapus</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  )
}