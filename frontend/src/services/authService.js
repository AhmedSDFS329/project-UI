import { ApiError, respond } from './http'
import { read, write } from './storage'
import { KEYS } from '../utils/storageKeys'

const USERS = 'fittrack-users'

// Demo account documented in the README.
export const DEMO_USER = { name: 'Demo User', email: 'demo@fittrack.com', password: 'Demo1234' }

// Passwords are hashed (SHA-256) before being stored. This is still a simulation:
// a real app would hash on the server with a salt.
async function hash(text) {
  if (!globalThis.crypto?.subtle) return `plain:${text}`
  const bytes = new TextEncoder().encode(text)
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

async function users() {
  const saved = read(USERS, null)
  if (saved) return saved
  const seeded = [{ name: DEMO_USER.name, email: DEMO_USER.email, password: await hash(DEMO_USER.password) }]
  write(USERS, seeded)
  return seeded
}

const publicUser = (u) => ({ name: u.name, email: u.email })

export const authService = {
  async register({ name, email, password }, options) {
    const list = await users()
    const passwordHash = await hash(password)
    return respond(() => {
      const cleanEmail = email.trim().toLowerCase()
      if (list.some((u) => u.email === cleanEmail)) throw new ApiError('An account with this email already exists.', 409)
      const user = { name: name.trim(), email: cleanEmail, password: passwordHash }
      write(USERS, [...list, user])
      write(KEYS.session, publicUser(user))
      return publicUser(user)
    }, options)
  },

  async login({ email, password }, options) {
    const list = await users()
    const passwordHash = await hash(password)
    return respond(() => {
      const user = list.find((u) => u.email === email.trim().toLowerCase())
      if (!user || user.password !== passwordHash) throw new ApiError('Incorrect email or password.', 401)
      write(KEYS.session, publicUser(user))
      return publicUser(user)
    }, options)
  },

  getSession: () => read(KEYS.session, null),
  logout: () => localStorage.removeItem(KEYS.session),
}
