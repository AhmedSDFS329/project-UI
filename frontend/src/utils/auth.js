import { KEYS } from './storageKeys'

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

export const registerUser = ({ name, email, password }) => {
  const existing = read(KEYS.user)
  if (existing && existing.email === email.toLowerCase()) {
    return { ok: false, error: 'An account with this email already exists.' }
  }
  localStorage.setItem(KEYS.user, JSON.stringify({ name, email: email.toLowerCase(), password }))
  return { ok: true }
}

export const loginUser = ({ email, password }) => {
  const user = read(KEYS.user)
  if (!user || user.email !== email.toLowerCase() || user.password !== password) {
    return { ok: false, error: 'Incorrect email or password.' }
  }
  localStorage.setItem(KEYS.session, JSON.stringify({ name: user.name, email: user.email }))
  return { ok: true }
}

export const getSession = () => read(KEYS.session)
export const logout = () => localStorage.removeItem(KEYS.session)