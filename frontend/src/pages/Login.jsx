import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/auth/AuthShell'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { isEmail, required } from '../utils/validators'
import { loginUser } from '../utils/auth'

export default function Login() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  const validate = () => ({
    email: isEmail(values.email),
    password: required(values.password, 'Password'),
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormError('')
    const found = validate()
    setErrors(found)
    if (Object.values(found).some(Boolean)) return

    const result = loginUser(values)
    if (!result.ok) {
      setFormError(result.error)
      return
    }
    navigate('/dashboard')
  }

  return (
    <AuthShell
      eyebrow="WELCOME BACK"
      title="Log in to your account"
      subtitle="Enter your details to continue your fitness journey."
      intro={{
        eyebrow: 'YOUR FITNESS JOURNEY',
        title: 'Build habits. Get stronger. Keep moving.',
        text: 'Plan workouts, track your progress, and celebrate every step forward.',
        cardTitle: 'Your goals are waiting.',
        cardText: 'Log in and continue where you left off.',
      }}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input id="email" name="email" type="email" label="Email address" autoComplete="email"
          placeholder="you@example.com" value={values.email} onChange={handleChange} error={errors.email} />
        <Input id="password" name="password" type="password" label="Password" autoComplete="current-password"
          placeholder="Enter your password" value={values.password} onChange={handleChange} error={errors.password} />

        {formError && (
          <p role="alert" className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
            {formError}
          </p>
        )}

        <Button type="submit" className="w-full py-3">Log in</Button>
      </form>

      <p className="mt-7 text-center text-sm text-slate-400">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-cyan-300 hover:text-cyan-200">Create account</Link>
      </p>
      <p className="mt-6 text-center text-xs text-slate-500">
        Prototype only. Authentication is simulated in your browser.
      </p>
    </AuthShell>
  )
}