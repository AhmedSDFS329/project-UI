import { describe, expect, it } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import Login from '../frontend/src/pages/Login'
import { renderApp } from './utils'

const setup = () =>
  renderApp(
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<h1>Dashboard page</h1>} />
    </Routes>,
    { route: '/login' }
  )

describe('Login page (form validation + user interaction)', () => {
  it('shows field-level errors when the form is submitted empty', async () => {
    setup()
    await userEvent.click(screen.getByRole('button', { name: /log in/i }))
    expect(await screen.findByText('Please enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByText('Password is required.')).toBeInTheDocument()
  })

  it('shows an error for wrong credentials and stays on the page', async () => {
    setup()
    await userEvent.type(screen.getByLabelText(/email address/i), 'demo@fittrack.com')
    await userEvent.type(screen.getByLabelText(/password/i), 'wrong-password')
    await userEvent.click(screen.getByRole('button', { name: /log in/i }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect email or password.')
  })

  it('logs in with the demo account and redirects to the dashboard', async () => {
    setup()
    await userEvent.type(screen.getByLabelText(/email address/i), 'demo@fittrack.com')
    await userEvent.type(screen.getByLabelText(/password/i), 'Demo1234')
    await userEvent.click(screen.getByRole('button', { name: /log in/i }))
    await waitFor(() => expect(screen.getByText('Dashboard page')).toBeInTheDocument())
    expect(JSON.parse(localStorage.getItem('fittrack-session')).email).toBe('demo@fittrack.com')
  })
})
