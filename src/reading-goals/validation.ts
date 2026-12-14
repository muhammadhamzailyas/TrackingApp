import type {
  AnnualReadingGoal,
  AnnualReadingGoalDraft,
} from './goal'

export type GoalValidationResult =
  | { valid: true; goal: AnnualReadingGoal }
  | { valid: false; error: string }

export function isAnnualReadingGoal(
  value: unknown,
): value is AnnualReadingGoal {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const goal = value as Record<string, unknown>

  return (
    typeof goal.year === 'number' &&
    Number.isInteger(goal.year) &&
    goal.year >= 1900 &&
    goal.year <= 9999 &&
    typeof goal.target === 'number' &&
    Number.isSafeInteger(goal.target) &&
    goal.target > 0 &&
    typeof goal.completedTitles === 'number' &&
    Number.isSafeInteger(goal.completedTitles) &&
    goal.completedTitles >= 0
  )
}

function parseWholeNumber(value: string): number | null {
  if (!/^\d+$/.test(value)) {
    return null
  }

  const number = Number(value)
  return Number.isSafeInteger(number) ? number : null
}

export function validateAnnualReadingGoalDraft(
  draft: AnnualReadingGoalDraft,
  year: number,
): GoalValidationResult {
  const target = parseWholeNumber(draft.target)
  if (target === null || target < 1) {
    return {
      valid: false,
      error: 'Enter a whole-number goal greater than zero.',
    }
  }

  const completedTitles = parseWholeNumber(draft.completedTitles)
  if (completedTitles === null) {
    return {
      valid: false,
      error: 'Enter completed titles as a whole number of zero or more.',
    }
  }

  const goal = { year, target, completedTitles }
  if (!isAnnualReadingGoal(goal)) {
    return { valid: false, error: 'The annual reading goal is invalid.' }
  }

  return { valid: true, goal }
}
