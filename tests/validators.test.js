import { describe, expect, it } from 'vitest'
import { firstError, isEmail, minLength, passwordsMatch, required } from '../frontend/src/utils/validators'

describe('form validators', () => {
  it('required rejects empty and whitespace-only values', () => {
    expect(required('', 'Name')).toBe('Name is required.')
    expect(required('   ', 'Name')).toBe('Name is required.')
    expect(required('Ahmed', 'Name')).toBe('')
  })

  it('isEmail accepts valid addresses and rejects invalid ones', () => {
    expect(isEmail('user@example.com')).toBe('')
    expect(isEmail('user@example')).not.toBe('')
    expect(isEmail('not-an-email')).not.toBe('')
  })

  it('minLength enforces the minimum length', () => {
    expect(minLength('1234567', 8, 'Password')).toMatch(/at least 8/)
    expect(minLength('12345678', 8, 'Password')).toBe('')
  })

  it('passwordsMatch compares both passwords', () => {
    expect(passwordsMatch('abc12345', 'abc12345')).toBe('')
    expect(passwordsMatch('abc12345', 'different')).toBe('Passwords do not match.')
  })

  it('firstError returns the first message only', () => {
    expect(firstError('', 'second', 'third')).toBe('second')
    expect(firstError('', '')).toBe('')
  })
})
