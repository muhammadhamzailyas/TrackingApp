import {
  createDefaultAnnualGoal,
  type AnnualReadingGoal,
} from './goal'
import { isAnnualReadingGoal } from './validation'

const storageKey = 'trackingapp.annual-reading-goal'

export interface AnnualGoalLoadResult {
  goal: AnnualReadingGoal
  error: string | null
  requiresSave: boolean
}

function getLocalStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export function loadAnnualReadingGoal(
  year: number,
  storage: Storage | null = getLocalStorage(),
): AnnualGoalLoadResult {
  const defaultGoal = createDefaultAnnualGoal(year)
  if (!storage) {
    return {
      goal: defaultGoal,
      error:
        'Browser storage is unavailable. You can edit your goal for this session, but it cannot be saved.',
      requiresSave: false,
    }
  }

  try {
    const storedValue = storage.getItem(storageKey)
    if (storedValue === null) {
      return { goal: defaultGoal, error: null, requiresSave: false }
    }

    const parsed: unknown = JSON.parse(storedValue)
    if (!isAnnualReadingGoal(parsed)) {
      return {
        goal: defaultGoal,
        error:
          'Saved goal data was invalid. A default goal is ready; save it to replace the invalid data.',
        requiresSave: true,
      }
    }

    if (parsed.year !== year) {
      return {
        goal: defaultGoal,
        error: `Your saved goal is for ${parsed.year}. A goal for ${year} is ready; save it to replace the older goal.`,
        requiresSave: true,
      }
    }

    return { goal: parsed, error: null, requiresSave: false }
  } catch {
    return {
      goal: defaultGoal,
      error:
        'Saved goal data could not be read. A default goal is ready; save it to replace the unreadable data.',
      requiresSave: true,
    }
  }
}

export function saveAnnualReadingGoal(
  goal: AnnualReadingGoal,
  storage: Storage | null = getLocalStorage(),
): string | null {
  if (!isAnnualReadingGoal(goal)) {
    return 'The annual reading goal is invalid and could not be saved.'
  }
  if (!storage) {
    return 'Browser storage is unavailable. Your goal could not be saved.'
  }

  try {
    storage.setItem(storageKey, JSON.stringify(goal))
    return null
  } catch {
    return 'Your goal could not be saved to browser storage.'
  }
}
