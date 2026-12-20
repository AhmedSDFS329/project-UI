import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthShell from '../components/auth/AuthShell'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { required, isEmail, minLength, passwordsMatch } from '../utils/validators'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Register() {
  const navigate = useNavigate()
  const { user, register } = useAuth()
  const toast = useToast()
  const [submitting, setSubmitting] = useState(false)
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '', terms: false })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }

  const validate = () => ({
    name: required(values.name, 'Full name'),
    email: isEmail(values.email),
    password: minLength(values.password, 8, 'Password'),
    confirm: passwordsMatch(values.password, values.confirm),
    terms: values.terms ? '' : 'You must accept the terms to continue.',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    const found = validate()
    setErrors(found)
    if (Object.values(found).some(Boolean)) return

    setSubmitting(true)
    try {
      const created = await register(values)
      toast.success(`Account created. Welcome, ${created.name}!`)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (user) return <Navigate to="/dashboard" replace />

  return (
    <AuthShell
      eyebrow="CREATE YOUR ACCOUNT"
      title="Join FitTrack"
      subtitle="Create your profile and start building better workout habits."
      intro={{
        eyebrow: 'GET STARTED',
        title: 'Start building a stronger you.',
        text: 'Organize your routines, explore exercises, and keep your fitness goals in view.',
        cardTitle: 'One step at a time.',
        cardText: 'Build a routine around your schedule and progress at your own pace.',
      }}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input id="name" name="name" label="Full name" autoComplete="name" placeholder="Your full name"
          value={values.name} onChange={handleChange} error={errors.name} />
        <Input id="email" name="email" type="email" label="Email address" autoComplete="email"
          placeholder="you@example.com" value={values.email} onChange={handleChange} error={errors.email} />
        <Input id="password" name="password" type="password" label="Password" autoComplete="new-password"
          placeholder="At least 8 characters" value={values.password} onChange={handleChange} error={errors.password} />
        <Input id="confirm" name="confirm" type="password" label="Confirm password" autoComplete="new-password"
          placeholder="Re-enter your password" value={values.confirm} onChange={handleChange} error={errors.confirm} />

        <div className="mb-4">
          <div className="flex items-start gap-3">
            <input id="terms" name="terms" type="checkbox" checked={values.terms} onChange={handleChange}
              aria-invalid={!!errors.terms} aria-describedby={errors.terms ? 'terms-error' : undefined}
              className="mt-1 h-4 w-4 accent-cyan-400" />
            <label htmlFor="terms" className="text-sm leading-5 text-slate-400">
              I agree to the Terms of Service and Privacy Policy.
            </label>
          </div>
          {errors.terms && <p id="terms-error" role="alert" className="mt-1 text-sm text-red-400">{errors.terms}</p>}
        </div>

        {formError && (
          <p role="alert" className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
            {formError}
          </p>
        )}

        <Button type="submit" className="w-full py-3" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-cyan-300 hover:text-cyan-200">Log in</Link>
      </p>
    </AuthShell>
  )
}