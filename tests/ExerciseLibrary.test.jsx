import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ExerciseLibrary from '../frontend/src/pages/ExerciseLibrary'
import { exerciseService } from '../frontend/src/services/exerciseService'
import { renderApp } from './utils'

const sample = [
  { id: 1, name: 'Push-Ups', muscle: 'Chest', equipment: 'Bodyweight', difficulty: 'Beginner', type: 'strength', description: 'Classic push.' },
  { id: 2, name: 'Barbell Back Squat', muscle: 'Legs', equipment: 'Barbell', difficulty: 'Advanced', type: 'strength', description: 'Heavy squat.' },
]

describe('ExerciseLibrary (mocked API states)', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('shows a loading placeholder, then the exercise cards', async () => {
    vi.spyOn(exerciseService, 'list').mockResolvedValue(sample)
    renderApp(<ExerciseLibrary />, { route: '/exercises' })
    expect(screen.getByRole('status', { name: /loading content/i })).toBeInTheDocument()
    expect(await screen.findByText('Push-Ups')).toBeInTheDocument()
    expect(screen.getByText('Showing 2 of 2 exercises')).toBeInTheDocument()
  })

  it('shows an error with a retry button when the API fails, then recovers', async () => {
    const list = vi
      .spyOn(exerciseService, 'list')
      .mockRejectedValueOnce(new Error('Network error. Please try again.'))
      .mockResolvedValueOnce(sample)
    renderApp(<ExerciseLibrary />, { route: '/exercises' })
    expect(await screen.findByRole('alert')).toHaveTextContent('Network error')
    await userEvent.click(screen.getByRole('button', { name: /try again/i }))
    expect(await screen.findByText('Barbell Back Squat')).toBeInTheDocument()
    expect(list).toHaveBeenCalledTimes(2)
  })

  it('shows the empty state when the search matches nothing', async () => {
    vi.spyOn(exerciseService, 'list').mockResolvedValue(sample)
    renderApp(<ExerciseLibrary />, { route: '/exercises?q=zzzz' })
    expect(await screen.findByText('Empty search')).toBeInTheDocument()
    expect(screen.getByText(/No results for 'zzzz'/)).toBeInTheDocument()
  })

  it('filters the list from the URL parameters (bookmarkable filters)', async () => {
    vi.spyOn(exerciseService, 'list').mockResolvedValue(sample)
    renderApp(<ExerciseLibrary />, { route: '/exercises?muscle=Legs' })
    expect(await screen.findByText('Barbell Back Squat')).toBeInTheDocument()
    expect(screen.queryByText('Push-Ups')).not.toBeInTheDocument()
  })
})
