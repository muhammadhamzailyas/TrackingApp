import { describe, expect, it } from 'vitest'
import {
  defaultReadingPreferences,
  type ReadingPreferences,
} from './preferences'
import { isReadingPreferences } from './validation'

describe('isReadingPreferences', () => {
  it('accepts the default preference set', () => {
    expect(isReadingPreferences(defaultReadingPreferences)).toBe(true)
  })

  it('rejects invalid values and an empty or duplicate format selection', () => {
    const invalidPreferences: unknown[] = [
      null,
      { ...defaultReadingPreferences, defaultReadingStatus: 'Reading' },
      { ...defaultReadingPreferences, preferredReadingFormats: [] },
      {
        ...defaultReadingPreferences,
        preferredReadingFormats: ['Manga', 'Manga'],
      },
      {
        ...defaultReadingPreferences,
        preferredReadingFormats: ['Audio'],
      },
      { ...defaultReadingPreferences, ratingScale: '7-Point' },
      { ...defaultReadingPreferences, showMatureContent: 'yes' },
    ]

    for (const value of invalidPreferences) {
      expect(isReadingPreferences(value)).toBe(false)
    }
  })

  it('accepts a valid preference set with one selected format', () => {
    const preferences: ReadingPreferences = {
      ...defaultReadingPreferences,
      preferredReadingFormats: ['Books'],
    }

    expect(isReadingPreferences(preferences)).toBe(true)
  })
})
