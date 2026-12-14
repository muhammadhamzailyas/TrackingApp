import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import AnimatedActionButton from './AnimatedActionButton'

describe('AnimatedActionButton', () => {
  it('prevents duplicate submissions while loading and announces success', async () => {
    const user = userEvent.setup()
    let resolveAction: (() => void) | undefined
    const onAction = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveAction = resolve
        }),
    )
    render(
      <AnimatedActionButton label="Save" onAction={onAction} />,
    )

    const button = screen.getByRole('button', { name: 'Save' })
    await user.click(button)

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status')).toHaveTextContent(
      'Loading. Please wait.',
    )

    await user.click(button)
    expect(onAction).toHaveBeenCalledTimes(1)

    await act(async () => {
      resolveAction?.()
    })

    expect(button).toBeEnabled()
    expect(screen.getByRole('status')).toHaveTextContent(
      'Action completed successfully.',
    )
  })

  it('announces an error and permits retry', async () => {
    const user = userEvent.setup()
    const onAction = vi
      .fn<() => Promise<void>>()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce()
    render(
      <AnimatedActionButton
        label="Submit"
        errorMessage="Could not submit. Try again."
        onAction={onAction}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Submit' }))
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Could not submit. Try again.',
    )

    await user.click(screen.getByRole('button', { name: 'Submit' }))
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Action completed successfully.',
    )
    expect(onAction).toHaveBeenCalledTimes(2)
  })

  it('activates with the keyboard and ignores completion after unmount', async () => {
    const user = userEvent.setup()
    let resolveAction: (() => void) | undefined
    const onAction = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveAction = resolve
        }),
    )
    const { unmount } = render(
      <AnimatedActionButton label="Run" onAction={onAction} />,
    )

    await user.tab()
    expect(screen.getByRole('button', { name: 'Run' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onAction).toHaveBeenCalledTimes(1)

    unmount()
    await act(async () => {
      resolveAction?.()
    })
  })
})
