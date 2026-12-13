import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { defaultReadingPreferences } from './preferences'
import { useReadingPreferences } from './useReadingPreferences'

describe('useReadingPreferences', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('tracks dirty state and discards edits back to the saved preferences', () => {
    const { result } = renderHook(() => useReadingPreferences())

    expect(result.current.isDirty).toBe(false)
    act(() => {
      result.current.updatePreferences({ ratingScale: '5-Star' })
    })
    expect(result.current.isDirty).toBe(true)

    act(() => {
      result.current.discard()
    })
    expect(result.current.preferences).toEqual(defaultReadingPreferences)
    expect(result.current.isDirty).toBe(false)
    expect(localStorage.length).toBe(0)
  })

  it('only updates saved state after a successful save', () => {
    const { result } = renderHook(() => useReadingPreferences())

    act(() => {
      result.current.updatePreferences({ showMatureContent: true })
    })
    act(() => {
      expect(result.current.save()).toBe(true)
    })

    expect(result.current.isDirty).toBe(false)
    expect(result.current.feedback).toBe('Preferences saved.')

    act(() => {
      result.current.updatePreferences({ ratingScale: '5-Star' })
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded')
    })
    act(() => {
      expect(result.current.save()).toBe(false)
    })

    expect(result.current.isDirty).toBe(true)
    expect(result.current.storageError).toMatch(/could not be saved/)
    expect(localStorage.getItem('trackingapp.reading-preferences')).toEqual(
      JSON.stringify({
        ...defaultReadingPreferences,
        showMatureContent: true,
      }),
    )
  })

  it('does not allow the last preferred format to be removed', () => {
    const { result } = renderHook(() => useReadingPreferences())

    act(() => {
      result.current.updatePreferences({ preferredReadingFormats: ['Manga'] })
    })
    act(() => {
      result.current.toggleReadingFormat('Manga')
    })

    expect(result.current.preferences.preferredReadingFormats).toEqual([
      'Manga',
    ])
  })

  it('keeps storage recovery warnings visible when edits are discarded', () => {
    localStorage.setItem(
      'trackingapp.reading-preferences',
      JSON.stringify({
        ...defaultReadingPreferences,
        preferredReadingFormats: [],
      }),
    )
    const { result } = renderHook(() => useReadingPreferences())
    const loadWarning = result.current.storageError

    act(() => {
      result.current.updatePreferences({ ratingScale: '5-Star' })
      result.current.discard()
    })

    expect(result.current.storageError).toBe(loadWarning)
    expect(result.current.isDirty).toBe(false)
  })
})
