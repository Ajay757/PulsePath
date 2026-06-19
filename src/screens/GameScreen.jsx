import { useEffect, useRef, useState } from 'react'
import { DIFFICULTIES, STARTING_LIVES, THEMES } from '../gameConfig.js'
import GameShell from '../components/GameShell.jsx'

const PLAYBACK_STEP_MS = 600
const PLAYBACK_GAP_MS = 250
const FEEDBACK_DELAY_MS = 900

function getRandomButton(buttonCount) {
  return Math.floor(Math.random() * buttonCount)
}

function createSequence(length, buttonCount) {
  return Array.from({ length }, () => getRandomButton(buttonCount))
}

function GameScreen({
  difficultyId,
  themeId,
  onGameOver,
  onReturnToMenu,
  onShowPlay,
  onShowLeaderboard,
  onGoHome,
  theme: activeTheme,
  musicEnabled,
  onToggleMusic,
}) {
  const difficulty = DIFFICULTIES[difficultyId]
  const theme = THEMES[themeId]
  const feedbackTimeoutRef = useRef(null)

  const [level, setLevel] = useState(1)
  const [lives, setLives] = useState(STARTING_LIVES)
  const [sequence, setSequence] = useState(() =>
    createSequence(difficulty.startingSequenceLength, difficulty.buttonCount),
  )
  const [userInput, setUserInput] = useState([])
  const [activeButton, setActiveButton] = useState(null)
  const [phase, setPhase] = useState('playback')
  const [playbackKey, setPlaybackKey] = useState(0)
  const [statusMessage, setStatusMessage] = useState('Watch the sequence.')
  const [longestSequenceRemembered, setLongestSequenceRemembered] = useState(0)

  useEffect(() => {
    return () => {
      window.clearTimeout(feedbackTimeoutRef.current)
    }
  }, [])

  useEffect(() => {
    if (phase !== 'playback') {
      return undefined
    }

    let stepIndex = 0
    let showTimeoutId
    let hideTimeoutId

    const playStep = () => {
      if (stepIndex >= sequence.length) {
        setActiveButton(null)
        setPhase('input')
        setStatusMessage('Repeat the sequence.')
        return
      }

      setActiveButton(sequence[stepIndex])

      hideTimeoutId = window.setTimeout(() => {
        setActiveButton(null)
        stepIndex += 1
        showTimeoutId = window.setTimeout(playStep, PLAYBACK_GAP_MS)
      }, PLAYBACK_STEP_MS)
    }

    showTimeoutId = window.setTimeout(playStep, PLAYBACK_GAP_MS)

    return () => {
      window.clearTimeout(showTimeoutId)
      window.clearTimeout(hideTimeoutId)
    }
  }, [phase, playbackKey, sequence])

  const startPlayback = () => {
    window.clearTimeout(feedbackTimeoutRef.current)
    setUserInput([])
    setActiveButton(null)
    setPhase('playback')
    setStatusMessage('Watch the sequence.')
    setPlaybackKey((currentKey) => currentKey + 1)
  }

  const endGame = (finalLives) => {
    setPhase('gameOver')
    setStatusMessage('Game over.')
    onGameOver({
      difficultyId,
      themeId,
      highestLevelReached: level,
      longestSequenceRemembered,
      difficultyPlayed: difficulty.label,
      themeUsed: theme.label,
      livesRemaining: finalLives,
    })
  }

  const handleCorrectSequence = () => {
    const completedSequenceLength = sequence.length

    setPhase('feedback')
    setStatusMessage('Correct. Get ready for the next sequence.')
    setLongestSequenceRemembered((currentLongest) =>
      Math.max(currentLongest, completedSequenceLength),
    )

    feedbackTimeoutRef.current = window.setTimeout(() => {
      setLevel((currentLevel) => currentLevel + 1)
      setSequence((currentSequence) => [
        ...currentSequence,
        getRandomButton(difficulty.buttonCount),
      ])
      startPlayback()
    }, FEEDBACK_DELAY_MS)
  }

  const handleIncorrectInput = () => {
    const nextLives = lives - 1

    setLives(nextLives)
    setPhase('feedback')

    if (nextLives <= 0) {
      endGame(nextLives)
      return
    }

    setStatusMessage('Incorrect. Watch the same sequence again.')
    feedbackTimeoutRef.current = window.setTimeout(
      startPlayback,
      FEEDBACK_DELAY_MS,
    )
  }

  const handleButtonClick = (buttonIndex) => {
    if (phase !== 'input') {
      return
    }

    const expectedButton = sequence[userInput.length]

    if (buttonIndex !== expectedButton) {
      handleIncorrectInput()
      return
    }

    const nextUserInput = [...userInput, buttonIndex]
    setUserInput(nextUserInput)

    if (nextUserInput.length === sequence.length) {
      handleCorrectSequence()
    }
  }

  const livesDisplay = Array.from({ length: STARTING_LIVES }, (_, index) =>
    index < lives ? '❤️' : '♡',
  ).join(' ')

  return (
    <GameShell
      activeTab="play"
      onShowPlay={onShowPlay}
      onShowLeaderboard={onShowLeaderboard}
      onGoHome={onGoHome}
      theme={activeTheme}
      musicEnabled={musicEnabled}
      onToggleMusic={onToggleMusic}
    >
      <main className="screen gameplay-screen">
        <button
          className="game-back-button"
          type="button"
          aria-label="Return to setup"
          onClick={onReturnToMenu}
        >
          ←
        </button>

        <section className="game-hud" aria-label="Round status">
          <div className="hud-cell">
            <span>Lives</span>
            <strong aria-label={`${lives} lives remaining`}>{livesDisplay}</strong>
          </div>
          <div className="hud-cell level-cell">
            <span>Level</span>
            <strong>{String(level).padStart(2, '0')}</strong>
          </div>
          <div className="hud-cell">
            <span>Theme</span>
            <strong>{theme.label}</strong>
          </div>
        </section>

        <section className="sequence-panel">
          <p className="status-message">◂ {statusMessage} ▸</p>

          <div
            className={`game-board ${
              difficulty.id === 'advanced' ? 'advanced-board' : ''
            }`}
            aria-label={`${difficulty.label} game board`}
            style={{ '--board-columns': difficulty.columns }}
          >
            {Array.from({ length: difficulty.buttonCount }, (_, index) => (
              <button
                key={index}
                className={`sequence-button ${
                  activeButton === index ? 'is-active' : ''
                }`}
                type="button"
                aria-label={`Button ${index + 1}`}
                aria-pressed={activeButton === index}
                disabled={phase !== 'input'}
                onClick={() => handleButtonClick(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <div className="sequence-progress" aria-label="Sequence progress">
            <span>Sequence Progress</span>
            <div className="progress-pips" aria-hidden="true">
              {sequence.map((step, index) => (
                <i
                  key={`${step}-${index}`}
                  className={index < userInput.length ? 'is-complete' : ''}
                />
              ))}
            </div>
            <strong>
              Step {userInput.length} of {sequence.length}
            </strong>
          </div>
        </section>

        <section className="run-summary" aria-label="Current run summary">
          <div>
            <span>Difficulty</span>
            <strong>{difficulty.label}</strong>
          </div>
          <div>
            <span>Longest</span>
            <strong>{longestSequenceRemembered}</strong>
          </div>
          <div>
            <span>Length</span>
            <strong>{sequence.length}</strong>
          </div>
        </section>
      </main>
    </GameShell>
  )
}

export default GameScreen
