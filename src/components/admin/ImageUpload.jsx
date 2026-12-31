import { useEffect, useState } from 'react'
import ProductImage from '../ProductImage'
import { fileUrl } from '../../services/catalogService'
import { MAX_RAW_BYTES } from '../../lib/image'
import { btnGhost } from './ui'

// Pemilih foto dengan pratinjau. File yang dipilih disimpan di state induk lewat onChange;
// pengunggahan baru terjadi saat formulir disimpan.
export default function ImageUpload({ label, currentPath, file, onChange, alt, seed }) {
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!file) {
      setPreview(null)
      return undefined
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const pick = (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    if (!f.type.startsWith('image/')) return setError('File harus berupa gambar (JPG, PNG, atau WebP).')
    if (f.size > MAX_RAW_BYTES) return setError('Ukuran foto terlalu besar (maksimal 15 MB).')
    setError('')
    onChange(f)
  }

  return (
    <div>
      <span className="text-sm font-semibold">{label}</span>
      <div className="mt-1 flex items-center gap-4">
        <div className="w-24 shrink-0">
          <ProductImage src={preview || fileUrl(currentPath)} alt={alt || label} seed={seed} label={alt} />
        </div>
        <div className="space-y-2">
          <label className={`${btnGhost} cursor-pointer`}>
            {preview || currentPath ? 'Ganti foto' : 'Pilih foto'}
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={pick} />
          </label>
          {file && (
            <button type="button" className="block text-sm text-mute underline" onClick={() => onChange(null)}>
              Batalkan foto baru
            </button>
          )}
          <p className="text-xs text-mute">JPG, PNG, atau WebP. Foto otomatis dikecilkan sebelum diunggah.</p>
          {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
        </div>
      </div>
    </div>
  )
}