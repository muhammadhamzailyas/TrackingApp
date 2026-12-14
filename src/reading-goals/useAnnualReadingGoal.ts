import { useState } from 'react'
import type { AnnualReadingGoalDraft } from './goal'
import { loadAnnualReadingGoal, saveAnnualReadingGoal } from './storage'
import { validateAnnualReadingGoalDraft } from './validation'

export function useAnnualReadingGoal() {
  const [year] = useState(() => new Date().getFullYear())
  const [loaded] = useState(() => loadAnnualReadingGoal(year))
  const [savedGoal, setSavedGoal] = useState(loaded.goal)
  const [draft, setDraft] = useState<AnnualReadingGoalDraft>(() => ({
    target: String(loaded.goal.target),
    completedTitles: String(loaded.goal.completedTitles),
  }))
  const [requiresSave, setRequiresSave] = useState(loaded.requiresSave)
  const [storageError, setStorageError] = useState(loaded.error)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [feedback, setFeedback] = useState('')

  const isDirty =
    requiresSave ||
    draft.target !== String(savedGoal.target) ||
    draft.completedTitles !== String(savedGoal.completedTitles)

  function updateDraft(
    field: keyof AnnualReadingGoalDraft,
    value: string,
  ) {
    setDraft((current) => ({ ...current, [field]: value }))
    setValidationError(null)
    setFeedback('')
  }

  function save() {
    const result = validateAnnualReadingGoalDraft(draft, year)
    if (!result.valid) {
      setValidationError(result.error)
      setFeedback('')
      return false
    }

    const error = saveAnnualReadingGoal(result.goal)
    setStorageError(error)
    if (error) {
      setFeedback('')
      return false
    }

    setSavedGoal(result.goal)
    setRequiresSave(false)
    setDraft({
      target: String(result.goal.target),
      completedTitles: String(result.goal.completedTitles),
    })
    setValidationError(null)
    setFeedback('Annual reading goal saved.')
    return true
  }

  function discard() {
    setDraft({
      target: String(savedGoal.target),
      completedTitles: String(savedGoal.completedTitles),
    })
    setRequiresSave(false)
    setValidationError(null)
    setFeedback('Changes discarded.')
  }

  return {
    year,
    draft,
    isDirty,
    storageError,
    validationError,
    feedback,
    updateDraft,
    save,
    discard,
  }
}
