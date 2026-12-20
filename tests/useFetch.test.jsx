import { describe, expect, it, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import useFetch from '../frontend/src/hooks/useFetch'

describe('useFetch hook', () => {
  it('goes from loading to data', async () => {
    const { result } = renderHook(() => useFetch(() => Promise.resolve([1, 2, 3])))
    expect(result.current.loading).toBe(true)
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.data).toEqual([1, 2, 3])
    expect(result.current.error).toBeNull()
  })

  it('exposes the error and can refetch successfully', async () => {
    const fetcher = vi
      .fn()
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce('ok')
    const { result } = renderHook(() => useFetch(fetcher))
    await waitFor(() => expect(result.current.error?.message).toBe('Network down'))
    act(() => result.current.refetch())
    await waitFor(() => expect(result.current.data).toBe('ok'))
    expect(result.current.error).toBeNull()
  })

  it('retries failed requests when retries is set', async () => {
    const fetcher = vi.fn().mockRejectedValueOnce(new Error('flaky')).mockResolvedValueOnce('done')
    const { result } = renderHook(() => useFetch(fetcher, [], { retries: 1, retryDelay: 1 }))
    await waitFor(() => expect(result.current.data).toBe('done'))
    expect(fetcher).toHaveBeenCalledTimes(2)
  })

  it('mutate updates optimistically and rolls back when the request fails', async () => {
    const { result } = renderHook(() => useFetch(() => Promise.resolve(['a', 'b'])))
    await waitFor(() => expect(result.current.data).toEqual(['a', 'b']))

    let rejection
    await act(async () => {
      rejection = result.current
        .mutate((list) => list.filter((x) => x !== 'a'), () => Promise.reject(new Error('server error')))
        .catch((e) => e)
      await Promise.resolve()
    })
    expect(await rejection).toHaveProperty('message', 'server error')
    expect(result.current.data).toEqual(['a', 'b'])
  })
})
