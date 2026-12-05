export const required = (v, label = 'This field') =>
  String(v ?? '').trim() ? '' : `${label} is required.`

export const minLength = (v, n, label = 'This field') =>
  String(v ?? '').trim().length >= n ? '' : `${label} must be at least ${n} characters.`

export const isEmail = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v ?? '').trim()) ? '' : 'Please enter a valid email address.'

export const passwordsMatch = (a, b) => (a === b ? '' : 'Passwords do not match.')

// يرجّع أول رسالة خطأ من مجموعة قواعد
export const firstError = (...errors) => errors.find((e) => e) || ''