import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../frontend/src/components/layout/ProtectedRoute'
import { renderApp } from './utils'

const tree = (
  <Routes>
    <Route path="/login" element={<h1>Login screen</h1>} />
    <Route element={<ProtectedRoute />}>
      <Route path="/dashboard" element={<h1>Private dashboard</h1>} />
    </Route>
  </Routes>
)

describe('ProtectedRoute (conditional rendering)', () => {
  it('redirects visitors who are not logged in to /login', () => {
    renderApp(tree, { route: '/dashboard' })
    expect(screen.getByText('Login screen')).toBeInTheDocument()
    expect(screen.queryByText('Private dashboard')).not.toBeInTheDocument()
  })

  it('renders the private page when a session exists', () => {
    localStorage.setItem('fittrack-session', JSON.stringify({ name: 'Test', email: 't@t.com' }))
    renderApp(tree, { route: '/dashboard' })
    expect(screen.getByText('Private dashboard')).toBeInTheDocument()
  })
})
