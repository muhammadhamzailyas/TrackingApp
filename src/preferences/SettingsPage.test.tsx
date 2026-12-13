import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SettingsPage from './SettingsPage'

describe('SettingsPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders exactly four labeled preference categories with defaults', () => {
    render(<SettingsPage />)

    expect(
      screen.getByRole('heading', { name: 'Reading preferences' }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('group')).toHaveLength(4)

    const defaultStatus = screen.getByRole('radio', {
      name: 'Plan to Read',
    })
    const decimalRating = screen.getByRole('radio', {
      name: '10-Point Decimal',
    })
    expect(defaultStatus).toBeChecked()
    expect(decimalRating).toBeChecked()

    for (const format of [
      'Manga',
      'Manhwa',
      'Manhua',
      'Comics',
      'Novels',
      'Web Novels',
      'Books',
    ]) {
      expect(screen.getByRole('checkbox', { name: format })).toBeChecked()
    }

    expect(screen.getByRole('checkbox', { name: /show mature content/i }))
      .not.toBeChecked()
    expect(screen.getByRole('button', { name: 'Save preferences' }))
      .toBeDisabled()
  })

  it('supports changing, saving, and discarding preferences', async () => {
    const user = userEvent.setup()
    render(<SettingsPage />)

    await user.click(screen.getByRole('radio', { name: 'Completed' }))
    await user.click(screen.getByRole('checkbox', { name: /show mature content/i }))
    expect(
      screen.getByRole('button', { name: 'Save preferences' }),
    ).toBeEnabled()

    await user.click(screen.getByRole('button', { name: 'Discard changes' }))
    expect(screen.getByRole('radio', { name: 'Plan to Read' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: /show mature content/i }))
      .not.toBeChecked()
    expect(localStorage.length).toBe(0)

    await user.click(screen.getByRole('radio', { name: 'Completed' }))
    await user.click(screen.getByRole('button', { name: 'Save preferences' }))

    expect(screen.getByText('Preferences saved.')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('trackingapp.reading-preferences') ?? '{}'))
      .toMatchObject({
        defaultReadingStatus: 'Completed',
        showMatureContent: false,
      })
  })

  it('keeps one format selected and announces storage failures', async () => {
    const user = userEvent.setup()
    render(<SettingsPage />)

    for (const format of [
      'Manhwa',
      'Manhua',
      'Comics',
      'Novels',
      'Web Novels',
      'Books',
    ]) {
      await user.click(screen.getByRole('checkbox', { name: format }))
    }

    const manga = screen.getByRole('checkbox', { name: 'Manga' })
    expect(manga).toBeChecked()
    expect(manga).toBeDisabled()

    await user.click(screen.getByRole('radio', { name: '5-Star' }))
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded')
    })
    await user.click(screen.getByRole('button', { name: 'Save preferences' }))

    expect(screen.getByText(/could not be saved/)).toBeInTheDocument()
    expect(screen.queryByText('Preferences saved.')).not.toBeInTheDocument()
  })
})
