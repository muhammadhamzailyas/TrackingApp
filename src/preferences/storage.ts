import {
  defaultReadingPreferences,
  type ReadingPreferences,
} from './preferences'
import { isReadingPreferences } from './validation'

const storageKey = 'trackingapp.reading-preferences'

export interface PreferenceLoadResult {
  preferences: ReadingPreferences
  error: string | null
}

function getLocalStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export function loadPreferences(
  storage: Storage | null = getLocalStorage(),
): PreferenceLoadResult {
  if (!storage) {
    return {
      preferences: structuredClone(defaultReadingPreferences),
      error:
        'Browser storage is unavailable. Changes will only last this session.',
    }
  }

  try {
    const storedValue = storage.getItem(storageKey)
    if (storedValue === null) {
      return {
        preferences: structuredClone(defaultReadingPreferences),
        error: null,
      }
    }

    const parsed: unknown = JSON.parse(storedValue)
    if (!isReadingPreferences(parsed)) {
      return {
        preferences: structuredClone(defaultReadingPreferences),
        error:
          'Saved preferences were invalid. Defaults are being used until you save.',
      }
    }

    return { preferences: parsed, error: null }
  } catch {
    return {
      preferences: structuredClone(defaultReadingPreferences),
      error:
        'Saved preferences could not be read. Defaults are being used until you save.',
    }
  }
}

export function savePreferences(
  preferences: ReadingPreferences,
  storage: Storage | null = getLocalStorage(),
): string | null {
  if (!isReadingPreferences(preferences)) {
    return 'Preferences are invalid and could not be saved.'
  }

  if (!storage) {
    return 'Browser storage is unavailable. Your changes could not be saved.'
  }

  try {
    storage.setItem(storageKey, JSON.stringify(preferences))
    return null
  } catch {
    return 'Your changes could not be saved to browser storage.'
  }
}
