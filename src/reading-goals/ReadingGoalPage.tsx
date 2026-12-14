import { defaultAnnualGoalTarget } from './goal'
import { useAnnualReadingGoal } from './useAnnualReadingGoal'

function ReadingGoalPage() {
  const {
    year,
    draft,
    isDirty,
    storageError,
    validationError,
    feedback,
    updateDraft,
    save,
    discard,
  } = useAnnualReadingGoal()

  const target = Number(draft.target)
  const completedTitles = Number(draft.completedTitles)
  const previewTarget =
    Number.isSafeInteger(target) && target > 0
      ? target
      : defaultAnnualGoalTarget
  const previewCompleted =
    Number.isSafeInteger(completedTitles) && completedTitles >= 0
      ? completedTitles
      : 0
  const progressValue = Math.min(previewCompleted, previewTarget)
  const progressPercent = Math.min(
    Math.round((progressValue / previewTarget) * 100),
    100,
  )

  return (
    <main className="reading-goal-page">
      <header className="goal-header">
        <p className="goal-eyebrow">YOUR READING JOURNEY</p>
        <h1>Reading goal</h1>
        <p className="goal-intro">
          Set a yearly target and keep track of the titles you finish.
        </p>
      </header>

      <section className="goal-card" aria-labelledby="annual-goal-heading">
        <div className="goal-card-header">
          <div>
            <p className="goal-period">ANNUAL GOAL</p>
            <h2 id="annual-goal-heading">{year} completed titles</h2>
          </div>
          <span className="goal-year">{year}</span>
        </div>

        <div className="goal-progress-summary">
          <p>
            <strong>{previewCompleted}</strong> of{' '}
            <strong>{previewTarget}</strong> titles completed
          </p>
          <span>{progressPercent}%</span>
        </div>
        <progress
          className="goal-progress"
          value={progressValue}
          max={previewTarget}
          aria-label={`${year} completed titles`}
        />

        <form
          className="goal-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            save()
          }}
        >
          <fieldset>
            <legend>Update your annual goal</legend>
            <div className="goal-input-grid">
              <div className="goal-field">
                <label htmlFor="goal-target">Titles to complete this year</label>
                <input
                  id="goal-target"
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={draft.target}
                  aria-invalid={Boolean(validationError)}
                  aria-describedby="goal-target-help goal-feedback"
                  onChange={(event) =>
                    updateDraft('target', event.target.value)
                  }
                />
                <p id="goal-target-help" className="goal-help">
                  Your default target is 12 titles.
                </p>
              </div>
              <div className="goal-field">
                <label htmlFor="goal-completed">Titles completed so far</label>
                <input
                  id="goal-completed"
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={draft.completedTitles}
                  aria-invalid={Boolean(validationError)}
                  aria-describedby="goal-completed-help goal-feedback"
                  onChange={(event) =>
                    updateDraft('completedTitles', event.target.value)
                  }
                />
                <p id="goal-completed-help" className="goal-help">
                  Update this count as you finish titles.
                </p>
              </div>
            </div>
          </fieldset>

          <div
            id="goal-feedback"
            className="goal-feedback"
            aria-live="polite"
          >
            {storageError && <p className="goal-message">{storageError}</p>}
            {!storageError && validationError && (
              <p className="goal-message" role="alert">
                {validationError}
              </p>
            )}
            {!storageError && !validationError && feedback && (
              <p className="goal-message">
                {feedback}
              </p>
            )}
          </div>

          <div className="goal-actions">
            <button
              className="goal-button goal-button-secondary"
              type="button"
              disabled={!isDirty}
              onClick={discard}
            >
              Discard changes
            </button>
            <button
              className="goal-button goal-button-primary"
              type="submit"
              disabled={!isDirty}
            >
              Save goal
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default ReadingGoalPage
