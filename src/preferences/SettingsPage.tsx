import {
  ratingScales,
  readingFormats,
  readingStatuses,
} from './preferences'
import { useReadingPreferences } from './useReadingPreferences'
import './SettingsPage.css'

function SettingsPage() {
  const {
    preferences,
    isDirty,
    storageError,
    feedback,
    updatePreferences,
    toggleReadingFormat,
    save,
    discard,
  } = useReadingPreferences()

  return (
    <main className="settings-page">
      <header className="settings-header">
        <p className="eyebrow">YOUR ACCOUNT</p>
        <h1>Reading preferences</h1>
        <p className="settings-intro">
          Make your library feel like yours. You can change these preferences
          any time.
        </p>
      </header>

      <form
        className="settings-form"
        onSubmit={(event) => {
          event.preventDefault()
          save()
        }}
      >
        <fieldset className="preference-card">
          <legend>Default reading status</legend>
          <p className="preference-description">
            Choose the status applied when you add a title to your library.
          </p>
          <div className="choice-list">
            {readingStatuses.map((status) => (
              <label className="choice-row" key={status}>
                <input
                  type="radio"
                  name="default-reading-status"
                  value={status}
                  checked={preferences.defaultReadingStatus === status}
                  onChange={() =>
                    updatePreferences({ defaultReadingStatus: status })
                  }
                />
                <span>{status}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset
          className="preference-card"
          aria-describedby="formats-description formats-error"
        >
          <legend>Preferred reading formats</legend>
          <p id="formats-description" className="preference-description">
            Choose the formats you want to see in your library.
          </p>
          <div className="format-grid">
            {readingFormats.map((format) => {
              const isSelected =
                preferences.preferredReadingFormats.includes(format)
              const isLastSelected =
                isSelected && preferences.preferredReadingFormats.length === 1

              return (
                <label className="choice-row" key={format}>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    disabled={isLastSelected}
                    onChange={() => toggleReadingFormat(format)}
                  />
                  <span>{format}</span>
                </label>
              )
            })}
          </div>
          <p id="formats-error" className="field-hint">
            Keep at least one format selected.
          </p>
        </fieldset>

        <fieldset className="preference-card">
          <legend>Rating scale</legend>
          <p className="preference-description">
            Select how you want to rate the titles you read.
          </p>
          <div className="choice-list">
            {ratingScales.map((scale) => (
              <label className="choice-row" key={scale}>
                <input
                  type="radio"
                  name="rating-scale"
                  value={scale}
                  checked={preferences.ratingScale === scale}
                  onChange={() => updatePreferences({ ratingScale: scale })}
                />
                <span>{scale}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="preference-card mature-card">
          <legend>Mature content visibility</legend>
          <p className="preference-description">
            Control whether mature titles are shown in your library.
          </p>
          <label className="toggle-row">
            <span className="toggle-copy">
              <span className="toggle-title">Show mature content</span>
              <span className="toggle-description">
                Mature titles will be visible when enabled.
              </span>
            </span>
            <input
              className="toggle-input"
              type="checkbox"
              checked={preferences.showMatureContent}
              onChange={(event) =>
                updatePreferences({ showMatureContent: event.target.checked })
              }
            />
          </label>
        </fieldset>

        <div className="form-footer">
          <div className="form-feedback" aria-live="polite">
            {storageError && <p className="error-message">{storageError}</p>}
            {!storageError && feedback && (
              <p className="success-message">{feedback}</p>
            )}
          </div>
          <div className="form-actions">
            <button
              className="button button-secondary"
              type="button"
              disabled={!isDirty}
              onClick={discard}
            >
              Discard changes
            </button>
            <button
              className="button button-primary"
              type="submit"
              disabled={!isDirty}
            >
              Save preferences
            </button>
          </div>
        </div>
      </form>
    </main>
  )
}

export default SettingsPage
