import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createDefaultAnnualGoal } from './goal'
import { useAnnualReadingGoal } from './useAnnualReadingGoal'

describe('useAnnualReadingGoal', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('tracks edits and discards them without persisting', () => {
    const { result } = renderHook(() => useAnnualReadingGoal())

    expect(result.current.draft).toEqual({
      target: '12',
      completedTitles: '0',
    })
    act(() => {
      result.current.updateDraft('completedTitles', '3')
    })
    expect(result.current.isDirty).toBe(true)

    act(() => {
      result.current.discard()
    })
    expect(result.current.draft.completedTitles).toBe('0')
    expect(result.current.isDirty).toBe(false)
    expect(localStorage.length).toBe(0)
  })

  it('does not advance the saved baseline after a failed write', () => {
    const { result } = renderHook(() => useAnnualReadingGoal())
    act(() => {
      result.current.updateDraft('completedTitles', '2')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded')
    })

    act(() => {
      expect(result.current.save()).toBe(false)
    })

    expect(result.current.isDirty).toBe(true)
    expect(result.current.storageError).toMatch(/could not be saved/)
    expect(localStorage.length).toBe(0)
  })

  it('does not report success for invalid drafts', () => {
    const { result } = renderHook(() => useAnnualReadingGoal())
    act(() => {
      result.current.updateDraft('target', '0')
    })

    act(() => {
      expect(result.current.save()).toBe(false)
    })

    expect(result.current.validationError).toMatch(/greater than zero/)
    expect(result.current.feedback).toBe('')
    expect(localStorage.length).toBe(0)
  })

  it('uses the current calendar year for the default goal', () => {
    const { result } = renderHook(() => useAnnualReadingGoal())

    expect(result.current.year).toBe(new Date().getFullYear())
    expect(createDefaultAnnualGoal(result.current.year).target).toBe(12)
  })
})
