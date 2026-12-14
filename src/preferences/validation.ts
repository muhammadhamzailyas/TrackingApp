import {
  ratingScales,
  readingFormats,
  readingStatuses,
  type ReadingPreferences,
} from './preferences'

export function isReadingPreferences(
  value: unknown,
): value is ReadingPreferences {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const preferences = value as Record<string, unknown>

  return (
    readingStatuses.includes(
      preferences.defaultReadingStatus as (typeof readingStatuses)[number],
    ) &&
    Array.isArray(preferences.preferredReadingFormats) &&
    preferences.preferredReadingFormats.length > 0 &&
    preferences.preferredReadingFormats.every(
      (format) =>
        typeof format === 'string' &&
        readingFormats.includes(format as (typeof readingFormats)[number]),
    ) &&
    new Set(preferences.preferredReadingFormats).size ===
      preferences.preferredReadingFormats.length &&
    ratingScales.includes(
      preferences.ratingScale as (typeof ratingScales)[number],
    ) &&
    typeof preferences.showMatureContent === 'boolean'
  )
}
