/**
 * Mock "network" layer.
 * Every service call goes through respond(), which waits a random delay (like a
 * real server) and can fail on purpose so the loading / error UI can be tested.
 */
export class ApiError extends Error {
  constructor(message, status = 500) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export const FAILURE_KEY = 'fittrack-simulate-failure'

const isTest = import.meta.env?.MODE === 'test'
export const apiConfig = { minDelay: isTest ? 0 : 250, maxDelay: isTest ? 0 : 650 }

const shouldFail = () => {
  try {
    return localStorage.getItem(FAILURE_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * @template T
 * @param {() => T} handler  Runs after the delay; may throw ApiError.
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<T>}
 */
export function respond(handler, { signal } = {}) {
  return new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer)
      reject(new DOMException('Request aborted', 'AbortError'))
    }
    if (signal?.aborted) return abort()

    const delay = apiConfig.minDelay + Math.random() * (apiConfig.maxDelay - apiConfig.minDelay)
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort)
      if (shouldFail()) {
        reject(new ApiError('Network error. Please check your connection and try again.', 503))
        return
      }
      try {
        resolve(handler())
      } catch (err) {
        reject(err)
      }
    }, delay)
    signal?.addEventListener('abort', abort, { once: true })
  })
}
