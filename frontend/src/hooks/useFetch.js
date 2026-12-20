import { useCallback, useEffect, useRef, useState } from 'react'

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Loads data from an async function with loading / error state.
 * - Aborts the request when the component unmounts or the deps change.
 * - Optionally retries failed requests.
 * - `mutate` applies an optimistic update and rolls it back if the request fails.
 *
 * @param {(options: { signal: AbortSignal }) => Promise<any>} fetcher
 * @param {Array} [deps] Re-fetch when these change.
 * @param {{ retries?: number, retryDelay?: number }} [config]
 * @returns {{ data: any, loading: boolean, error: Error|null, refetch: () => void,
 *   setData: (next: any) => void, mutate: (updater: (data:any)=>any, request: () => Promise<any>) => Promise<any> }}
 */
export default function useFetch(fetcher, deps = [], { retries = 0, retryDelay = 400 } = {}) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [attempt, setAttempt] = useState(0)
  const fetcherRef = useRef(fetcher)

  useEffect(() => {
    fetcherRef.current = fetcher
  })

  useEffect(() => {
    const controller = new AbortController()
    let alive = true

    const run = async () => {
      for (let tries = 0; ; tries++) {
        try {
          const data = await fetcherRef.current({ signal: controller.signal })
          if (alive) setState({ data, loading: false, error: null })
          return
        } catch (error) {
          if (error.name === 'AbortError' || !alive) return
          if (tries < retries) {
            await sleep(retryDelay * (tries + 1))
            continue
          }
          setState((s) => ({ ...s, loading: false, error }))
          return
        }
      }
    }

    setState((s) => (s.loading && !s.error ? s : { ...s, loading: true, error: null }))
    run()

    return () => {
      alive = false
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt, retries, retryDelay, ...deps])

  const refetch = useCallback(() => setAttempt((n) => n + 1), [])
  const setData = useCallback(
    (next) => setState((s) => ({ ...s, data: typeof next === 'function' ? next(s.data) : next })),
    []
  )

  const mutate = useCallback(async (updater, request) => {
    let snapshot
    setState((s) => {
      snapshot = s.data
      return { ...s, data: updater(s.data) }
    })
    try {
      return await request()
    } catch (error) {
      setState((s) => ({ ...s, data: snapshot }))
      throw error
    }
  }, [])

  return { ...state, refetch, setData, mutate }
}
