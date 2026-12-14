import { useState } from 'react'
import type {
  ReadingFormat,
  ReadingPreferences,
} from './preferences'
import { loadPreferences, savePreferences } from './storage'

function arePreferencesEqual(
  left: ReadingPreferences,
  right: ReadingPreferences,
): boolean {
  return (
    left.defaultReadingStatus === right.defaultReadingStatus &&
    left.ratingScale === right.ratingScale &&
    left.showMatureContent === right.showMatureContent &&
    left.preferredReadingFormats.length ===
      right.preferredReadingFormats.length &&
    left.preferredReadingFormats.every((format) =>
      right.preferredReadingFormats.includes(format),
    )
  )
}

export function useReadingPreferences() {
  const [loaded] = useState(loadPreferences)
  const [savedPreferences, setSavedPreferences] = useState(loaded.preferences)
  const [preferences, setPreferences] = useState(loaded.preferences)
  const [storageError, setStorageError] = useState(loaded.error)
  const [feedback, setFeedback] = useState('')

  const isDirty = !arePreferencesEqual(preferences, savedPreferences)

  function updatePreferences(update: Partial<ReadingPreferences>) {
    setPreferences((current) => ({ ...current, ...update }))
    setFeedback('')
  }

  function toggleReadingFormat(format: ReadingFormat) {
    setPreferences((current) => {
      const isSelected = current.preferredReadingFormats.includes(format)
      if (isSelected && current.preferredReadingFormats.length === 1) {
        return current
      }

      const preferredReadingFormats = isSelected
        ? current.preferredReadingFormats.filter(
            (selectedFormat) => selectedFormat !== format,
          )
        : [...current.preferredReadingFormats, format]

      return { ...current, preferredReadingFormats }
    })
    setFeedback('')
  }

  function save() {
    const error = savePreferences(preferences)
    setStorageError(error)
    if (error) {
      setFeedback('')
      return false
    }

    setSavedPreferences(preferences)
    setFeedback('Preferences saved.')
    return true
  }

  function discard() {
    setPreferences(savedPreferences)
    setFeedback('Changes discarded.')
  }

  return {
    preferences,
    isDirty,
    storageError,
    feedback,
    updatePreferences,
    toggleReadingFormat,
    save,
    discard,
  }
}
