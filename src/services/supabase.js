import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY

// Jika .env belum diisi, supabase bernilai null dan aplikasi memakai data contoh.
export const supabase = url && key ? createClient(url, key) : null
export const usingSupabase = Boolean(supabase)
