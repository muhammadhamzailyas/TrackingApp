import React, { useState } from 'react';
import './Settings.css';

export type ScoringSystem = '10-point' | '5-star' | '100-percent';
export type ReadingStatus = 'Plan to Read' | 'Reading' | 'Completed' | 'On Hold' | 'Dropped';

export interface ReadingPreferences {
  defaultStatus: ReadingStatus;
  preferredFormats: string[];
  scoringSystem: ScoringSystem;
  showMatureContent: boolean;
}

const DEFAULT_SETTINGS: ReadingPreferences = {
  defaultStatus: 'Plan to Read',
  preferredFormats: ['Manga', 'Novel'],
  scoringSystem: '10-point',
  showMatureContent: false,
};

const FORMAT_OPTIONS = ['Manga', 'Manhwa', 'Manhua', 'Comics', 'Novels', 'Web Novels', 'Books'];
const STATUS_OPTIONS: ReadingStatus[] = ['Plan to Read', 'Reading', 'Completed', 'On Hold', 'Dropped'];
const SCORING_OPTIONS: { label: string; value: ScoringSystem }[] = [
  { label: '10-Point (1-10)', value: '10-point' },
  { label: '5-Star (1-5)', value: '5-star' },
  { label: '100-Percent (1-100%)', value: '100-percent' },
];

interface SettingsProps {
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ onBack }) => {
  const [settings, setSettings] = useState<ReadingPreferences>(() => {
    const savedSettings = localStorage.getItem('readingPreferences');
    if (savedSettings) {
      try {
        return JSON.parse(savedSettings);
      } catch (e) {
        console.error('Failed to load settings', e);
      }
    }
    return DEFAULT_SETTINGS;
  });

  const handleSave = () => {
    localStorage.setItem('readingPreferences', JSON.stringify(settings));
    alert('Settings saved successfully!');
    onBack();
  };

  const toggleFormat = (format: string) => {
    setSettings((prev) => ({
      ...prev,
      preferredFormats: prev.preferredFormats.includes(format)
        ? prev.preferredFormats.filter((f) => f !== format)
        : [...prev.preferredFormats, format],
    }));
  };

  return (
    <div className="settings-container">
      <header className="settings-header">
        <h1>Reading Preferences</h1>
        <button className="back-button" onClick={onBack}>
          &larr; Back to Library
        </button>
      </header>

      <div className="settings-form">
        <section className="settings-section">
          <h2>General</h2>
          <div className="form-group">
            <label htmlFor="defaultStatus">Default Reading Status</label>
            <select
              id="defaultStatus"
              value={settings.defaultStatus}
              onChange={(e) =>
                setSettings({ ...settings, defaultStatus: e.target.value as ReadingStatus })
              }
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <p className="help-text">The status assigned to new titles added to your library.</p>
          </div>
        </section>

        <section className="settings-section">
          <h2>Formats</h2>
          <div className="format-grid">
            {FORMAT_OPTIONS.map((format) => (
              <label key={format} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.preferredFormats.includes(format)}
                  onChange={() => toggleFormat(format)}
                />
                {format}
              </label>
            ))}
          </div>
          <p className="help-text">Select the formats you primarily read.</p>
        </section>

        <section className="settings-section">
          <h2>Scoring</h2>
          <div className="form-group">
            <label htmlFor="scoringSystem">Scoring System</label>
            <select
              id="scoringSystem"
              value={settings.scoringSystem}
              onChange={(e) =>
                setSettings({ ...settings, scoringSystem: e.target.value as ScoringSystem })
              }
            >
              {SCORING_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="settings-section">
          <h2>Content</h2>
          <label className="checkbox-label toggle">
            <input
              type="checkbox"
              checked={settings.showMatureContent}
              onChange={(e) =>
                setSettings({ ...settings, showMatureContent: e.target.checked })
              }
            />
            Show Mature / NSFW Content
          </label>
        </section>

        <footer className="settings-footer">
          <button className="save-button" onClick={handleSave}>
            Save Changes
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Settings;
