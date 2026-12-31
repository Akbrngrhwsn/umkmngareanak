import { useRef, useState } from 'react'
import { btnGhost, btnPrimary } from './ui'

const STEPS = [
  {
    judul: 'Selamat datang',
    isi: [
      'Panduan singkat ini menjelaskan cara mengelola katalog UMKM.',
      'Urutan kerjanya: tambah UMKM, tambah produk, lalu tayangkan.',
      'Tombol ? di pojok kanan bawah selalu bisa dibuka lagi kapan saja.',
    ],
  },
  {
    judul: '1. Tambah UMKM',
    isi: [
      'Buka menu UMKM, lalu klik Tambah UMKM.',
      'Isi nama dan nomor WhatsApp. Boleh ditulis 0812…, otomatis diubah ke format 62812….',
      'Alamat, deskripsi, dan logo boleh diisi untuk melengkapi profil.',
      'Klik Simpan.',
    ],
  },
  {
    judul: '2. Tambah produk',
    isi: [
      'Buka menu Produk, lalu klik Tambah produk.',
      'Pilih UMKM pemilik, isi nama produk dan harga. Kosongkan harga jika harganya tidak tetap.',
      'Unggah foto produk. Foto dari HP boleh langsung dipakai, ukurannya dikecilkan otomatis.',
      'Klik Simpan.',
    ],
  },
  {
    judul: '3. Tayangkan produk',
    isi: [
      'Produk baru berstatus Draf, sehingga belum terlihat oleh pengunjung.',
      'Centang "Tayangkan di katalog publik" saat menyimpan, atau klik tombol Draf di daftar produk sampai berubah menjadi Tayang.',
      'Klik Lihat situs di bagian atas untuk memeriksa hasilnya.',
    ],
  },
  {
    judul: '4. Ubah, hapus, dan kategori',
    isi: [
      'Gunakan tombol Ubah atau Hapus di setiap baris.',
      'Menghapus UMKM juga menghapus semua produk dan fotonya. Tindakan ini tidak bisa dibatalkan.',
      'Kategori sudah tersedia. Tambah atau ubah lewat menu Kategori.',
    ],
  },
  {
    judul: 'Tips foto dan keamanan',
    isi: [
      'Foto yang terang, berlatar polos, dengan produk di tengah dan berbentuk persegi paling rapi di katalog.',
      'Jangan membagikan kata sandi admin. Klik Keluar setelah selesai, terutama di perangkat bersama.',
    ],
  },
]

// Tombol "?" melayang di pojok kanan bawah yang membuka tutorial singkat (pop up bertahap).
export default function AdminHelp() {
  const dialogRef = useRef(null)
  const [step, setStep] = useState(0)
  const last = STEPS.length - 1
  const s = STEPS[step]

  const open = () => {
    setStep(0)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Buka panduan admin"
        aria-haspopup="dialog"
        title="Panduan admin"
        className="fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-brand font-display text-2xl font-bold text-white shadow-lg transition duration-200 hover:scale-105 hover:bg-brand-dark active:scale-95 sm:bottom-6 sm:right-6"
      >
        ?
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="admin-help-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) close() // klik di luar kotak menutup
        }}
        className="anim-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl p-0 shadow-2xl backdrop:bg-black/40"
      >
        <div className="p-5 sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 id="admin-help-title" className="text-xl">Panduan admin</h2>
              <p className="text-sm text-mute">Langkah {step + 1} dari {STEPS.length}</p>
            </div>
            <button type="button" onClick={close} aria-label="Tutup panduan" className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xl text-mute hover:bg-soft hover:text-ink">
              ×
            </button>
          </div>

          <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-soft" aria-hidden="true">
            <div className="h-full rounded-full bg-brand transition-all duration-300" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
          </div>

          <div key={step} className="anim-fade-in min-h-44">
            <h3 className="mb-2 text-lg">{s.judul}</h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {s.isi.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button type="button" className={btnGhost} disabled={step === 0} onClick={() => setStep((n) => n - 1)}>
              Kembali
            </button>
            {step < last ? (
              <button type="button" className={btnPrimary} onClick={() => setStep((n) => n + 1)}>
                Berikutnya
              </button>
            ) : (
              <button type="button" className={btnPrimary} onClick={close}>
                Selesai
              </button>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}