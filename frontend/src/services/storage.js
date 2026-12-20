// Tiny localStorage "database" helpers used by the services.
export const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

let counter = 0
export const nextId = () => Date.now() * 100 + (counter++ % 100)
