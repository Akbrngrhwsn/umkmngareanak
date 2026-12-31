import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Field, Notice, inputCls, btnPrimary, btnGhost } from '../../components/admin/ui'

export default function Login() {
  const { configured, loading, user, isAdmin, signIn, signOut } = useAuth()
  const location = useLocation()
  const from = location.state?.from || '/admin'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (isAdmin) return <Navigate to={from} replace />

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await signIn(email.trim(), password)
    } catch (err) {
      setError(
        /fetch|network/i.test(err?.message ?? '')
          ? 'Tidak dapat terhubung ke server. Periksa koneksi internet.'
          : 'Email atau kata sandi salah.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-brand">Admin Ngareanak</h1>
      <p className="mb-6 mt-1 text-mute">Masuk untuk mengelola UMKM dan produk.</p>

      {!configured && <Notice>Supabase belum terhubung. Isi file .env terlebih dahulu.</Notice>}

      {configured && user && !loading && !isAdmin && (
        <div className="space-y-3">
          <Notice>Akun {user.email} berhasil login tetapi belum terdaftar sebagai admin.</Notice>
          <button type="button" className={btnGhost} onClick={signOut}>Keluar</button>
        </div>
      )}

      {configured && !user && (
        <form onSubmit={submit} className="space-y-4">
          <Field label="Email" required>
            <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          </Field>
          <Field label="Kata sandi" required>
            <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
          </Field>
          {error && <Notice>{error}</Notice>}
          <button type="submit" disabled={busy} className={`${btnPrimary} w-full`}>
            {busy ? 'Memproses…' : 'Masuk'}
          </button>
        </form>
      )}
    </div>
  )
}