import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../services/supabase'

const AuthContext = createContext(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth harus dipakai di dalam AuthProvider')
  return ctx
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [sessionReady, setSessionReady] = useState(!supabase)
  const [pstate, setPstate] = useState({ userId: null, profile: null, error: null })

  // 1) Pantau sesi login
  useEffect(() => {
    if (!supabase) return undefined
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setSessionReady(true)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  // 2) Setelah login, periksa apakah pengguna ini admin (ada di tabel profiles)
  const userId = session?.user?.id ?? null
  useEffect(() => {
    if (!supabase || !userId) return undefined
    let ignore = false
    supabase
      .from('profiles')
      .select('id, nama, role')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!ignore) setPstate({ userId, profile: data, error })
      })
    return () => {
      ignore = true
    }
  }, [userId])

  const profileLoading = Boolean(userId) && pstate.userId !== userId
  const profile = pstate.userId === userId ? pstate.profile : null

  const value = useMemo(
    () => ({
      configured: Boolean(supabase),
      loading: !sessionReady || profileLoading,
      user: session?.user ?? null,
      profile,
      profileError: pstate.userId === userId ? pstate.error : null,
      isAdmin: profile?.role === 'admin',
      async signIn(email, password) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      },
      async signOut() {
        await supabase.auth.signOut()
      },
    }),
    [session, sessionReady, profileLoading, profile, pstate, userId],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}