import { useState } from 'react'
import { useAsync } from '../../hooks/useAsync'
import { listUmkm, saveUmkm, deleteUmkm, uploadImage, removeFiles, errorMessage } from '../../services/adminService'
import { normalizeWhatsapp, isValidWhatsapp } from '../../lib/validate'
import { Loading } from '../../components/Status'
import ProductImage from '../../components/ProductImage'
import ImageUpload from '../../components/admin/ImageUpload'
import { fileUrl } from '../../services/catalogService'
import { Field, FormCard, Notice, PageHeader, inputCls, btnPrimary, btnGhost, btnDanger } from '../../components/admin/ui'

function UmkmForm({ initial, onDone, onCancel }) {
  const [v, setV] = useState({
    nama_umkm: initial.nama_umkm ?? '',
    deskripsi: initial.deskripsi ?? '',
    alamat: initial.alamat ?? '',
    whatsapp: initial.whatsapp ?? '',
  })
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    const nama = v.nama_umkm.trim()
    const wa = normalizeWhatsapp(v.whatsapp)
    if (!nama) return setError('Nama UMKM wajib diisi.')
    if (!isValidWhatsapp(wa)) return setError('Nomor WhatsApp tidak valid. Contoh: 081234567890')

    setBusy(true)
    setError('')
    let uploaded = null
    try {
      if (file) uploaded = await uploadImage(file, 'umkm')
      await saveUmkm(
        {
          nama_umkm: nama,
          deskripsi: v.deskripsi.trim() || null,
          alamat: v.alamat.trim() || null,
          whatsapp: wa,
          ...(uploaded ? { foto_logo: uploaded } : {}),
        },
        initial.id,
      )
      if (uploaded && initial.foto_logo) await removeFiles([initial.foto_logo])
      onDone(`UMKM "${nama}" disimpan.`)
    } catch (err) {
      if (uploaded) await removeFiles([uploaded])
      setError(errorMessage(err))
      setBusy(false)
    }
  }

  return (
    <FormCard title={initial.id ? 'Ubah UMKM' : 'Tambah UMKM'}>
      <form onSubmit={submit} className="grid gap-4 sm:max-w-xl">
        <Field label="Nama UMKM" required>
          <input value={v.nama_umkm} maxLength={120} onChange={set('nama_umkm')} className={inputCls} />
        </Field>
        <Field label="Nomor WhatsApp" required hint="Boleh ditulis 0812…, +62 812…, atau 62812…. Disimpan sebagai 62812….">
          <input value={v.whatsapp} inputMode="tel" onChange={set('whatsapp')} className={inputCls} />
        </Field>
        <Field label="Alamat">
          <input value={v.alamat} onChange={set('alamat')} className={inputCls} />
        </Field>
        <Field label="Deskripsi">
          <textarea value={v.deskripsi} rows={3} onChange={set('deskripsi')} className={inputCls} />
        </Field>
        <ImageUpload label="Logo / foto UMKM" currentPath={initial.foto_logo} file={file} onChange={setFile} alt={v.nama_umkm || 'UMKM'} seed={initial.id} />
        {error && <Notice>{error}</Notice>}
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className={btnPrimary}>{busy ? 'Menyimpan…' : 'Simpan'}</button>
          <button type="button" disabled={busy} className={btnGhost} onClick={onCancel}>Batal</button>
        </div>
      </form>
    </FormCard>
  )
}

export default function ManageUmkm() {
  const [tick, setTick] = useState(0)
  const { data, loading, error } = useAsync(listUmkm, [tick])
  const [editing, setEditing] = useState(null)
  const [msg, setMsg] = useState(null)

  const done = (text) => {
    setEditing(null)
    setMsg({ kind: 'info', text })
    setTick((t) => t + 1)
  }

  const remove = async (u) => {
    if (!window.confirm(`Hapus UMKM "${u.nama_umkm}"? Semua produk milik UMKM ini juga akan terhapus dan tidak bisa dikembalikan.`)) return
    try {
      await deleteUmkm(u)
      done(`UMKM "${u.nama_umkm}" dihapus.`)
    } catch (err) {
      setMsg({ kind: 'error', text: errorMessage(err) })
    }
  }

  return (
    <>
      <PageHeader title="UMKM" action={!editing && <button type="button" className={btnPrimary} onClick={() => setEditing({})}>Tambah UMKM</button>} />
      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}
      {editing && <UmkmForm key={editing.id ?? 'baru'} initial={editing} onDone={done} onCancel={() => setEditing(null)} />}

      {loading && <Loading />}
      {error && <Notice>{errorMessage(error)}</Notice>}
      {data && (
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm [&_td]:px-2 [&_th]:px-2 sm:[&_td]:px-4 sm:[&_th]:px-4">
            <thead className="bg-soft text-mute">
              <tr>
                <th scope="col" className="hidden w-16 px-4 py-3 sm:table-cell"><span className="sr-only">Foto</span></th>
                <th scope="col" className="px-4 py-3">Nama</th>
                <th scope="col" className="hidden px-4 py-3 md:table-cell">WhatsApp</th>
                <th scope="col" className="hidden px-4 py-3 md:table-cell">Alamat</th>
                <th scope="col" className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-mute">Belum ada UMKM. Klik "Tambah UMKM" untuk memulai.</td></tr>}
              {data.map((u) => (
                <tr key={u.id}>
                  <td className="hidden px-4 py-3 sm:table-cell"><div className="w-10"><ProductImage src={fileUrl(u.foto_logo)} alt={u.nama_umkm} seed={u.id} label={u.nama_umkm} rounded="rounded-lg" textSize="text-sm" /></div></td>
                  <td className="px-4 py-3 font-semibold">
                    {u.nama_umkm}
                    <div className="text-xs font-normal text-mute md:hidden">{u.whatsapp}</div>
                  </td>
                  <td className="hidden px-4 py-3 md:table-cell">{u.whatsapp}</td>
                  <td className="hidden px-4 py-3 text-mute md:table-cell">{u.alamat}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:justify-end">
                      <button type="button" className={btnGhost} onClick={() => { setMsg(null); setEditing(u) }}>Ubah</button>
                      <button type="button" className={btnDanger} onClick={() => remove(u)}>Hapus</button>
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