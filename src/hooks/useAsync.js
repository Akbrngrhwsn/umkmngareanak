import { useEffect, useState } from 'react'

// Menjalankan fungsi async dan mengembalikan { data, loading, error }.
export function useAsync(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    let ignore = false
    setState((s) => ({ ...s, loading: true, error: null }))
    fn()
      .then((data) => !ignore && setState({ data, loading: false, error: null }))
      .catch((error) => !ignore && setState({ data: null, loading: false, error }))
    return () => {
      ignore = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
