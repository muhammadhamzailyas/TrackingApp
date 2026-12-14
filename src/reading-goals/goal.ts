export const defaultAnnualGoalTarget = 12

export interface AnnualReadingGoal {
  year: number
  target: number
  completedTitles: number
}

export interface AnnualReadingGoalDraft {
  target: string
  completedTitles: string
}

export function createDefaultAnnualGoal(
  year = new Date().getFullYear(),
): AnnualReadingGoal {
  return {
    year,
    target: defaultAnnualGoalTarget,
    completedTitles: 0,
  }
}

export function toAnnualReadingGoalDraft(
  goal: AnnualReadingGoal,
): AnnualReadingGoalDraft {
  return {
    target: String(goal.target),
    completedTitles: String(goal.completedTitles),
  }
}
