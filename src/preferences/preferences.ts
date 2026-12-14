export const readingStatuses = [
  'Plan to Read',
  'Currently Reading',
  'Completed',
  'On Hold',
  'Dropped',
] as const

export const readingFormats = [
  'Manga',
  'Manhwa',
  'Manhua',
  'Comics',
  'Novels',
  'Web Novels',
  'Books',
] as const

export const ratingScales = [
  '5-Star',
  '10-Point Decimal',
  '100-Point',
] as const

export type ReadingStatus = (typeof readingStatuses)[number]
export type ReadingFormat = (typeof readingFormats)[number]
export type RatingScale = (typeof ratingScales)[number]

export interface ReadingPreferences {
  defaultReadingStatus: ReadingStatus
  preferredReadingFormats: ReadingFormat[]
  ratingScale: RatingScale
  showMatureContent: boolean
}

export const defaultReadingPreferences: ReadingPreferences = {
  defaultReadingStatus: 'Plan to Read',
  preferredReadingFormats: [...readingFormats],
  ratingScale: '10-Point Decimal',
  showMatureContent: false,
}
