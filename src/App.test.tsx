import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('App routes', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/')
    localStorage.clear()
  })

  it('shows the homepage and links to the implemented sections', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /a little more focus/i }),
    ).toBeInTheDocument()
    expect(
      within(screen.getByRole('navigation')).getByRole('link', {
        name: 'Reading goals',
      }),
    ).toHaveAttribute('href', '/reading-goal')
    expect(
      screen.getByRole('link', { name: /reading preferences/i }),
    ).toHaveAttribute('href', '/settings/preferences')
  })

  it('keeps the existing Reading Goals page accessible', () => {
    window.history.replaceState({}, '', '/reading-goal')
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Reading goal' }),
    ).toBeInTheDocument()
  })

  it('serves Reading Preferences from its direct path', () => {
    window.history.replaceState({}, '', '/settings/preferences')
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Reading preferences' }),
    ).toBeInTheDocument()
  })

  it('serves the animated action button demo from its direct path', () => {
    window.history.replaceState({}, '', '/demos/animated-action-button')
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Animated action button' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Simulate success' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Simulate failure' }),
    ).toBeInTheDocument()
  })
})
