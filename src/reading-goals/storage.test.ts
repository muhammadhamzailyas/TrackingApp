import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  createDefaultAnnualGoal,
  type AnnualReadingGoal,
} from './goal'
import { loadAnnualReadingGoal, saveAnnualReadingGoal } from './storage'

const storageKey = 'trackingapp.annual-reading-goal'
const currentYear = new Date().getFullYear()

describe('annual reading goal storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('uses defaults for missing data without writing automatically', () => {
    expect(loadAnnualReadingGoal(currentYear)).toEqual({
      goal: createDefaultAnnualGoal(currentYear),
      error: null,
      requiresSave: false,
    })
    expect(localStorage.length).toBe(0)
  })

  it('recovers from malformed and invalid stored data without overwriting it', () => {
    localStorage.setItem(storageKey, '{broken')
    const malformedResult = loadAnnualReadingGoal(currentYear)
    expect(malformedResult.goal).toEqual(createDefaultAnnualGoal(currentYear))
    expect(malformedResult.error).toMatch(/could not be read/)
    expect(malformedResult.requiresSave).toBe(true)
    expect(localStorage.getItem(storageKey)).toBe('{broken')

    localStorage.setItem(
      storageKey,
      JSON.stringify({
        year: currentYear,
        target: 0,
        completedTitles: 4,
      }),
    )
    const invalidResult = loadAnnualReadingGoal(currentYear)
    expect(invalidResult.goal).toEqual(createDefaultAnnualGoal(currentYear))
    expect(invalidResult.error).toMatch(/invalid/)
    expect(invalidResult.requiresSave).toBe(true)
  })

  it('starts a new current-year goal without overwriting an older goal', () => {
    const previousGoal: AnnualReadingGoal = {
      year: currentYear - 1,
      target: 20,
      completedTitles: 12,
    }
    localStorage.setItem(storageKey, JSON.stringify(previousGoal))

    const result = loadAnnualReadingGoal(currentYear)

    expect(result.goal).toEqual(createDefaultAnnualGoal(currentYear))
    expect(result.error).toMatch(/older goal/)
    expect(result.requiresSave).toBe(true)
    expect(JSON.parse(localStorage.getItem(storageKey) ?? '{}')).toEqual(
      previousGoal,
    )
  })

  it('saves and reloads a valid goal', () => {
    const goal: AnnualReadingGoal = {
      year: currentYear,
      target: 18,
      completedTitles: 5,
    }

    expect(saveAnnualReadingGoal(goal)).toBeNull()
    expect(loadAnnualReadingGoal(currentYear)).toEqual({
      goal,
      error: null,
      requiresSave: false,
    })
  })

  it('reports unavailable storage and read/write failures', () => {
    expect(loadAnnualReadingGoal(currentYear, null).error).toMatch(
      /unavailable/,
    )
    expect(
      saveAnnualReadingGoal(createDefaultAnnualGoal(currentYear), null),
    ).toMatch(/could not be saved/)

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    expect(loadAnnualReadingGoal(currentYear).error).toMatch(/could not be read/)

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded')
    })
    expect(
      saveAnnualReadingGoal(createDefaultAnnualGoal(currentYear)),
    ).toMatch(/could not be saved/)
  })
})
