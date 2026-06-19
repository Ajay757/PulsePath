import { useState } from 'react'
import {
  DEFAULT_DIFFICULTY,
  DEFAULT_THEME,
  DIFFICULTIES,
  THEMES,
} from '../gameConfig.js'
import GameShell from '../components/GameShell.jsx'

const DIFFICULTY_DETAILS = {
  beginner: ['5 buttons', 'Starts at 3 steps'],
  intermediate: ['8 buttons', 'Starts at 4 steps'],
  advanced: ['5 x 5 grid', 'Starts at 5 steps'],
}

function SetupScreen({
  selectedThemeId,
  onStartGame,
  onThemeChange,
  onShowPlay,
  onShowLeaderboard,
  onGoHome,
  theme,
  musicEnabled,
  onToggleMusic,
}) {
  const [selectedDifficulty, setSelectedDifficulty] = useState(DEFAULT_DIFFICULTY)
  const selectedTheme = selectedThemeId ?? DEFAULT_THEME

  const handleSubmit = (event) => {
    event.preventDefault()
    onStartGame({
      difficultyId: selectedDifficulty,
      themeId: selectedTheme,
    })
  }

  return (
    <GameShell
      activeTab="play"
      onShowPlay={onShowPlay}
      onShowLeaderboard={onShowLeaderboard}
      onGoHome={onGoHome}
      theme={theme}
      musicEnabled={musicEnabled}
      onToggleMusic={onToggleMusic}
    >
      <main className="screen setup-screen">
        <section className="hero-block" aria-labelledby="game-title">
          <h1 id="game-title" className="pixel-title">
            PulsePath
          </h1>
          <p className="subtitle">Sequence Memory Challenge</p>
        </section>

        <form className="setup-form" onSubmit={handleSubmit}>
          <fieldset className="choice-section">
            <legend>Select Difficulty</legend>
            <div className="card-grid">
              {Object.values(DIFFICULTIES).map((difficulty) => {
                const isSelected = selectedDifficulty === difficulty.id

                return (
                  <label
                    key={difficulty.id}
                    className={`choice-card ${isSelected ? 'is-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="difficulty"
                      value={difficulty.id}
                      checked={isSelected}
                      onChange={(event) =>
                        setSelectedDifficulty(event.target.value)
                      }
                    />
                    {isSelected && <span className="selected-ribbon">Selected</span>}
                    <span className="pixel-gem" aria-hidden="true" />
                    <strong>{difficulty.label}</strong>
                    {DIFFICULTY_DETAILS[difficulty.id].map((detail) => (
                      <span key={detail}>{detail}</span>
                    ))}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <fieldset className="choice-section">
            <legend>Select Theme</legend>
            <div className="card-grid theme-grid">
              {Object.values(THEMES).map((theme) => {
                const isSelected = selectedTheme === theme.id

                return (
                  <label
                    key={theme.id}
                    className={`choice-card theme-card ${
                      isSelected ? 'is-selected cyan-selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="theme"
                      value={theme.id}
                      checked={isSelected}
                      onChange={(event) => onThemeChange(event.target.value)}
                    />
                    <span className="swatches" aria-hidden="true">
                      {theme.swatches.map((swatch) => (
                        <span
                          key={swatch}
                          style={{ backgroundColor: swatch }}
                        />
                      ))}
                    </span>
                    <span className="theme-icon" aria-hidden="true">
                      {theme.icon}
                    </span>
                    <strong>{theme.label}</strong>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <button className="primary-action" type="submit">
            ▶ Start Game
          </button>
        </form>
      </main>
    </GameShell>
  )
}

export default SetupScreen
