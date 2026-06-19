import { useState } from 'react'
import GameShell from '../components/GameShell.jsx'

function ResultsScreen({
  results,
  onPlayAgain,
  onReturnToMenu,
  onSaveRun,
  onShowPlay,
  onShowLeaderboard,
  onGoHome,
  theme,
  musicEnabled,
  onToggleMusic,
}) {
  const [username, setUsername] = useState('')
  const [saveMessage, setSaveMessage] = useState('')
  const [hasSaved, setHasSaved] = useState(false)

  const gameResults = results ?? {
    highestLevelReached: 0,
    longestSequenceRemembered: 0,
    difficultyPlayed: 'Not available',
    themeUsed: 'Not available',
  }

  const handleSaveRun = (event) => {
    event.preventDefault()

    const saveResult = onSaveRun(username)
    setHasSaved(true)

    if (saveResult.madeTopTen) {
      setSaveMessage(`Saved! Your run is rank #${saveResult.rank}.`)
      return
    }

    setSaveMessage('Saved, but this run did not crack the top 10 yet.')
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
      <main className="screen results-screen">
        <h1 className="game-over-title">Game Over</h1>

        <section className="results-grid" aria-label="Game summary">
          <article className="result-card cyan-card">
            <span>Highest Level</span>
            <strong>⬆ {gameResults.highestLevelReached}</strong>
          </article>
          <article className="result-card green-card">
            <span>Longest Sequence</span>
            <strong>{gameResults.longestSequenceRemembered} Steps</strong>
          </article>
          <article className="result-card gold-card">
            <span>Difficulty Played</span>
            <strong>{gameResults.difficultyPlayed}</strong>
          </article>
          <article className="result-card purple-card">
            <span>Theme Used</span>
            <strong>{gameResults.themeUsed}</strong>
          </article>
        </section>

        <form className="save-run-panel" onSubmit={handleSaveRun}>
          <label htmlFor="leaderboard-name">Save Run to Leaderboard</label>
          <div className="save-run-controls">
            <input
              id="leaderboard-name"
              type="text"
              maxLength="18"
              placeholder="Enter username"
              value={username}
              disabled={hasSaved}
              onChange={(event) => setUsername(event.target.value)}
            />
            <button className="primary-action compact-action" type="submit" disabled={hasSaved}>
              Save Run
            </button>
          </div>
          {saveMessage && <p className="save-message">{saveMessage}</p>}
        </form>

        <section className="result-actions" aria-label="Result actions">
          <button className="primary-action" type="button" onClick={onPlayAgain}>
            ▶ Play Again
          </button>
          <button
            className="secondary-action"
            type="button"
            onClick={onReturnToMenu}
          >
            ← Return to Menu
          </button>
          <button
            className="secondary-action"
            type="button"
            onClick={onShowLeaderboard}
          >
            View Leaderboard
          </button>
        </section>
      </main>
    </GameShell>
  )
}

export default ResultsScreen
