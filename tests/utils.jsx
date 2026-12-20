import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../frontend/src/context/AuthContext'
import { ThemeProvider } from '../frontend/src/context/ThemeContext'
import { ToastProvider } from '../frontend/src/context/ToastContext'

/** Renders a component with the same providers as the real app. */
export function renderApp(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>{ui}</AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </MemoryRouter>
  )
}
