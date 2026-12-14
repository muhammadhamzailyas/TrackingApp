import { useEffect, useId, useRef, useState } from 'react'
import './AnimatedActionButton.css'

type ActionState = 'idle' | 'loading' | 'success' | 'error'

export interface AnimatedActionButtonProps {
  label: string
  onAction: () => Promise<void>
  successMessage?: string
  errorMessage?: string
  disabled?: boolean
}

function AnimatedActionButton({
  label,
  onAction,
  successMessage = 'Action completed successfully.',
  errorMessage = 'The action could not be completed. Please try again.',
  disabled = false,
}: AnimatedActionButtonProps) {
  const [state, setState] = useState<ActionState>('idle')
  const statusId = useId()
  const requestId = useRef(0)
  const inFlight = useRef(false)
  const mounted = useRef(false)

  useEffect(() => {
    mounted.current = true

    return () => {
      mounted.current = false
      requestId.current += 1
      inFlight.current = false
    }
  }, [])

  async function handleAction() {
    if (inFlight.current || disabled) {
      return
    }

    inFlight.current = true
    const currentRequestId = ++requestId.current
    setState('loading')

    try {
      await onAction()
      if (mounted.current && currentRequestId === requestId.current) {
        setState('success')
      }
    } catch {
      if (mounted.current && currentRequestId === requestId.current) {
        setState('error')
      }
    } finally {
      if (currentRequestId === requestId.current) {
        inFlight.current = false
      }
    }
  }

  const buttonLabel = {
    idle: label,
    loading: 'Working',
    success: 'Done',
    error: 'Try again',
  }[state]

  const statusMessage = {
    idle: 'Ready.',
    loading: 'Loading. Please wait.',
    success: successMessage,
    error: errorMessage,
  }[state]

  return (
    <div className="animated-action">
      <button
        className={`animated-action-button animated-action-button--${state}`}
        type="button"
        aria-label={label}
        aria-describedby={statusId}
        aria-busy={state === 'loading'}
        disabled={disabled || state === 'loading'}
        onClick={handleAction}
      >
        <span className="animated-action-indicator" aria-hidden="true">
          {state === 'loading' && (
            <span className="animated-action-spinner" />
          )}
          {state === 'success' && (
            <svg viewBox="0 0 20 20" focusable="false">
              <path d="m4 10 4 4 8-8" />
            </svg>
          )}
          {state === 'error' && (
            <svg viewBox="0 0 20 20" focusable="false">
              <path d="m5 5 10 10M15 5 5 15" />
            </svg>
          )}
        </span>
        <span
          className={`animated-action-label animated-action-label--${state}`}
          key={state}
        >
          {buttonLabel}
        </span>
      </button>
      <span className="animated-action-status" id={statusId} role="status">
        {statusMessage}
      </span>
    </div>
  )
}

export default AnimatedActionButton
