import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ReadingGoalPage from './ReadingGoalPage'

const storageKey = 'trackingapp.annual-reading-goal'

describe('ReadingGoalPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders the annual title goal with labeled controls and default values', () => {
    render(<ReadingGoalPage />)

    expect(
      screen.getByRole('heading', { name: 'Reading goal' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Update your annual goal' }))
      .toBeInTheDocument()
    expect(screen.getByRole('spinbutton', { name: /titles to complete this year/i }))
      .toHaveValue(12)
    expect(screen.getByRole('spinbutton', { name: /titles completed so far/i }))
      .toHaveValue(0)
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '0')
    expect(screen.getByRole('button', { name: 'Save goal' })).toBeDisabled()
  })

  it('saves progress, announces success, and allows changes to be discarded', async () => {
    const user = userEvent.setup()
    render(<ReadingGoalPage />)

    const completedInput = screen.getByRole('spinbutton', {
      name: /titles completed so far/i,
    })
    await user.clear(completedInput)
    await user.type(completedInput, '4')
    await user.click(screen.getByRole('button', { name: 'Save goal' }))

    expect(screen.getByText('Annual reading goal saved.')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(storageKey) ?? '{}')).toMatchObject({
      target: 12,
      completedTitles: 4,
    })

    await user.clear(completedInput)
    await user.type(completedInput, '8')
    await user.click(screen.getByRole('button', { name: 'Discard changes' }))
    expect(completedInput).toHaveValue(4)
  })

  it('shows validation feedback and does not claim a failed save succeeded', async () => {
    const user = userEvent.setup()
    render(<ReadingGoalPage />)

    const targetInput = screen.getByRole('spinbutton', {
      name: /titles to complete this year/i,
    })
    await user.clear(targetInput)
    await user.type(targetInput, '0')
    await user.click(screen.getByRole('button', { name: 'Save goal' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      /greater than zero/,
    )
    expect(localStorage.length).toBe(0)

    await user.clear(targetInput)
    await user.type(targetInput, '20')
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded')
    })
    await user.click(screen.getByRole('button', { name: 'Save goal' }))

    expect(screen.getByText(/could not be saved/)).toBeInTheDocument()
    expect(screen.queryByText('Annual reading goal saved.')).not.toBeInTheDocument()
  })

  it('lets the user explicitly replace a previous-year goal with this year’s default', async () => {
    const user = userEvent.setup()
    const currentYear = new Date().getFullYear()
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        year: currentYear - 1,
        target: 20,
        completedTitles: 12,
      }),
    )
    render(<ReadingGoalPage />)

    expect(screen.getByRole('button', { name: 'Save goal' })).toBeEnabled()
    expect(screen.getByText(/older goal/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Save goal' }))

    expect(JSON.parse(localStorage.getItem(storageKey) ?? '{}')).toEqual({
      year: currentYear,
      target: 12,
      completedTitles: 0,
    })
  })
})
