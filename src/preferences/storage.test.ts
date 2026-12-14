import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  defaultReadingPreferences,
  type ReadingPreferences,
} from './preferences'
import { loadPreferences, savePreferences } from './storage'

const storageKey = 'trackingapp.reading-preferences'

describe('preference storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns defaults for missing data without writing over storage', () => {
    const result = loadPreferences()

    expect(result.preferences).toEqual(defaultReadingPreferences)
    expect(result.error).toBeNull()
    expect(localStorage.length).toBe(0)
  })

  it('recovers from corrupted and invalid stored data without replacing it', () => {
    localStorage.setItem(storageKey, '{broken')
    const corruptResult = loadPreferences()
    expect(corruptResult.preferences).toEqual(defaultReadingPreferences)
    expect(corruptResult.error).toMatch(/could not be read/)
    expect(localStorage.getItem(storageKey)).toBe('{broken')

    localStorage.setItem(
      storageKey,
      JSON.stringify({
        ...defaultReadingPreferences,
        preferredReadingFormats: [],
      }),
    )
    const invalidResult = loadPreferences()
    expect(invalidResult.preferences).toEqual(defaultReadingPreferences)
    expect(invalidResult.error).toMatch(/invalid/)
    expect(JSON.parse(localStorage.getItem(storageKey) ?? '{}')).toEqual({
      ...defaultReadingPreferences,
      preferredReadingFormats: [],
    })
  })

  it('loads and saves valid preferences', () => {
    const preferences: ReadingPreferences = {
      ...defaultReadingPreferences,
      defaultReadingStatus: 'Currently Reading',
      preferredReadingFormats: ['Manga'],
      showMatureContent: true,
    }

    expect(savePreferences(preferences)).toBeNull()
    expect(loadPreferences()).toEqual({ preferences, error: null })
  })

  it('does not persist invalid preferences', () => {
    const invalidPreferences: ReadingPreferences = {
      ...defaultReadingPreferences,
      preferredReadingFormats: [],
    }

    expect(savePreferences(invalidPreferences)).toMatch(/invalid/)
    expect(localStorage.length).toBe(0)
  })

  it('reports read and write failures without pretending a save succeeded', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    expect(loadPreferences().error).toMatch(/could not be read/)

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded')
    })
    expect(savePreferences(defaultReadingPreferences)).toMatch(
      /could not be saved/,
    )
  })

  it('reports unavailable storage', () => {
    const result = loadPreferences(null)

    expect(result.preferences).toEqual(defaultReadingPreferences)
    expect(result.error).toMatch(/unavailable/)
    expect(savePreferences(defaultReadingPreferences, null)).toMatch(
      /could not be saved/,
    )
  })
})
