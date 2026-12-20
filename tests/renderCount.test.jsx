import { describe, expect, it } from 'vitest'
import { memo, useState } from 'react'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ExerciseCard from '../frontend/src/components/exercises/ExerciseCard'
import exercises from '../frontend/src/data/exercises.json'

// Performance evidence (bonus track 1): how many times do the 8 cards on a
// page re-render when the parent re-renders 5 times for an unrelated reason
// (for example opening a modal)? Compared: plain component vs React.memo.
const page = exercises.slice(0, 8)

function measure(Card) {
  const counter = { renders: 0 }
  const Counted = (props) => {
    counter.renders++
    return <Card {...props} />
  }
  const Item = Card === ExerciseCard ? memo(Counted) : Counted
  const noop = () => {}

  function Grid() {
    const [clicks, setClicks] = useState(0)
    return (
      <>
        <button onClick={() => setClicks(clicks + 1)}>parent update {clicks}</button>
        {page.map((e) => (
          <Item key={e.id} exercise={e} onEdit={noop} onDelete={noop} />
        ))}
      </>
    )
  }
  return { counter, Grid }
}

describe('render counts: 8 cards, 5 unrelated parent updates', () => {
  it('without memo every card re-renders on every parent update', async () => {
    const { counter, Grid } = measure(ExerciseCard.type)
    render(<MemoryRouter><Grid /></MemoryRouter>)
    for (let i = 0; i < 5; i++) await act(async () => userEvent.click(screen.getByRole('button', { name: /parent update/ })))
    console.log(`RENDER_COUNT without React.memo: ${counter.renders}`)
    expect(counter.renders).toBe(8 * 6)
  })

  it('with React.memo the cards render only once', async () => {
    const { counter, Grid } = measure(ExerciseCard)
    render(<MemoryRouter><Grid /></MemoryRouter>)
    for (let i = 0; i < 5; i++) await act(async () => userEvent.click(screen.getByRole('button', { name: /parent update/ })))
    console.log(`RENDER_COUNT with React.memo: ${counter.renders}`)
    expect(counter.renders).toBe(8)
  })
})
