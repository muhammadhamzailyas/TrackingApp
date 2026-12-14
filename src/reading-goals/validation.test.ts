import { describe, expect, it } from 'vitest'
import { isAnnualReadingGoal, validateAnnualReadingGoalDraft } from './validation'

describe('annual reading goal validation', () => {
  it('accepts a positive yearly target and non-negative completed count', () => {
    expect(
      validateAnnualReadingGoalDraft(
        { target: '12', completedTitles: '4' },
        2026,
      ),
    ).toEqual({
      valid: true,
      goal: { year: 2026, target: 12, completedTitles: 4 },
    })
  })

  it('rejects empty, fractional, negative, and unsafe numeric values', () => {
    for (const draft of [
      { target: '', completedTitles: '0' },
      { target: '0', completedTitles: '0' },
      { target: '2.5', completedTitles: '0' },
      { target: '12', completedTitles: '-1' },
      { target: '12', completedTitles: '9007199254740992' },
    ]) {
      expect(validateAnnualReadingGoalDraft(draft, 2026).valid).toBe(false)
    }
  })

  it('rejects malformed or out-of-range persisted goals', () => {
    expect(isAnnualReadingGoal(null)).toBe(false)
    expect(
      isAnnualReadingGoal({
        year: 2026,
        target: 12,
        completedTitles: -1,
      }),
    ).toBe(false)
  })
})
