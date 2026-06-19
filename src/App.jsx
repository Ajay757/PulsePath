import { useEffect, useRef, useState } from 'react'
import { DEFAULT_DIFFICULTY, DEFAULT_THEME, THEMES } from './gameConfig.js'
import {
  addLeaderboardEntry,
  getInitialLeaderboard,
  saveLeaderboard,
} from './leaderboard.js'
import {
  getPersonalBest,
  isBetterRun,
  saveRun,
} from './savedRuns.js'
import SetupScreen from './screens/SetupScreen.jsx'
import GameScreen from './screens/GameScreen.jsx'
import ResultsScreen from './screens/ResultsScreen.jsx'
import LeaderboardScreen from './screens/LeaderboardScreen.jsx'
import './App.css'

const PLAY_SCREENS = {
  SETUP: 'setup',
  GAME: 'game',
  RESULTS: 'results',
}

const TABS = {
  PLAY: 'play',
  LEADERBOARD: 'leaderboard',
}

function App() {
  const audioRef = useRef(null)
  const [activeTab, setActiveTab] = useState(TABS.PLAY)
  const [playScreen, setPlayScreen] = useState(PLAY_SCREENS.SETUP)
  const [gameSettings, setGameSettings] = useState({
    difficultyId: DEFAULT_DIFFICULTY,
    themeId: DEFAULT_THEME,
  })
  const [results, setResults] = useState(null)
  const [gameKey, setGameKey] = useState(0)
  const [leaderboard, setLeaderboard] = useState(getInitialLeaderboard)
  const [savedUsername, setSavedUsername] = useState('')
  const [musicEnabled, setMusicEnabled] = useState(false)
  const activeTheme = THEMES[gameSettings.themeId] ?? THEMES[DEFAULT_THEME]

  useEffect(() => {
    const audio = audioRef.current

    if (!audio) {
      return
    }

    const nextSource = new URL(activeTheme.musicSrc, window.location.origin).href

    audio.volume = 0.25
    audio.loop = true

    if (audio.src !== nextSource) {
      audio.pause()
      audio.src = nextSource
      audio.load()
    }

    if (!musicEnabled) {
      audio.pause()
      return
    }

    audio.play().catch(() => {
      setMusicEnabled(false)
    })
  }, [activeTheme.musicSrc, musicEnabled])

  const showPlay = () => {
    setActiveTab(TABS.PLAY)
  }

  const showLeaderboard = () => {
    setActiveTab(TABS.LEADERBOARD)
  }

  const startGame = (settings) => {
    setGameSettings(settings)
    setResults(null)
    setSavedUsername('')
    setGameKey((currentKey) => currentKey + 1)
    setPlayScreen(PLAY_SCREENS.GAME)
    setActiveTab(TABS.PLAY)
  }

  const updateSelectedTheme = (themeId) => {
    setGameSettings((currentSettings) => ({
      ...currentSettings,
      themeId,
    }))
  }

  const showResults = (gameResults) => {
    const finishedAt = new Date().toISOString()
    const localRun = {
      id: crypto.randomUUID(),
      difficultyId: gameResults.difficultyId,
      difficultyPlayed: gameResults.difficultyPlayed,
      themeId: gameResults.themeId,
      themeUsed: gameResults.themeUsed,
      highestLevelReached: gameResults.highestLevelReached,
      longestSequenceRemembered: gameResults.longestSequenceRemembered,
      savedAt: finishedAt,
    }
    const previousBest = getPersonalBest(localRun.difficultyId)
    const isNewPersonalBest = isBetterRun(localRun, previousBest)
    const recentRuns = saveRun(localRun)
    const personalBest = isNewPersonalBest
      ? localRun
      : getPersonalBest(localRun.difficultyId)

    setResults({
      ...gameResults,
      savedAt: finishedAt,
      personalBest,
      isNewPersonalBest,
      recentRuns,
    })
    setPlayScreen(PLAY_SCREENS.RESULTS)
    setActiveTab(TABS.PLAY)
  }

  const playAgain = () => {
    setResults(null)
    setSavedUsername('')
    setGameKey((currentKey) => currentKey + 1)
    setPlayScreen(PLAY_SCREENS.GAME)
    setActiveTab(TABS.PLAY)
  }

  const returnToSetup = () => {
    setResults(null)
    setPlayScreen(PLAY_SCREENS.SETUP)
    setActiveTab(TABS.PLAY)
  }

  const goHome = () => {
    setResults(null)
    setPlayScreen(PLAY_SCREENS.SETUP)
    setActiveTab(TABS.PLAY)
  }

  const toggleMusic = () => {
    setMusicEnabled((isEnabled) => !isEnabled)
  }

  const saveRunToLeaderboard = (username) => {
    if (!results) {
      return { madeTopTen: false, rank: 0 }
    }

    const leaderboardEntry = {
      id: crypto.randomUUID(),
      username: username.trim() || 'Player',
      difficultyId: results.difficultyId,
      difficultyPlayed: results.difficultyPlayed,
      themeUsed: results.themeUsed,
      highestLevelReached: results.highestLevelReached,
      longestSequenceRemembered: results.longestSequenceRemembered,
      savedAt: new Date().toISOString(),
    }

    const saveResult = addLeaderboardEntry(leaderboard, leaderboardEntry)

    setLeaderboard(saveResult.leaderboard)
    saveLeaderboard(saveResult.leaderboard)
    setSavedUsername(leaderboardEntry.username)

    return saveResult
  }

  const renderPlayScreen = () => {
    if (playScreen === PLAY_SCREENS.GAME) {
      return (
        <GameScreen
          key={gameKey}
          difficultyId={gameSettings.difficultyId}
          themeId={gameSettings.themeId}
          theme={activeTheme}
          onGameOver={showResults}
          onReturnToMenu={returnToSetup}
          onShowPlay={showPlay}
          onShowLeaderboard={showLeaderboard}
          onGoHome={goHome}
          musicEnabled={musicEnabled}
          onToggleMusic={toggleMusic}
        />
      )
    }

    if (playScreen === PLAY_SCREENS.RESULTS) {
      return (
        <ResultsScreen
          results={results}
          onPlayAgain={playAgain}
          onReturnToMenu={returnToSetup}
          onSaveRun={saveRunToLeaderboard}
          onShowPlay={showPlay}
          onShowLeaderboard={showLeaderboard}
          onGoHome={goHome}
          theme={activeTheme}
          musicEnabled={musicEnabled}
          onToggleMusic={toggleMusic}
        />
      )
    }

    return (
      <SetupScreen
        onStartGame={startGame}
        selectedThemeId={gameSettings.themeId}
        onThemeChange={updateSelectedTheme}
        onShowPlay={showPlay}
        onShowLeaderboard={showLeaderboard}
        onGoHome={goHome}
        theme={activeTheme}
        musicEnabled={musicEnabled}
        onToggleMusic={toggleMusic}
      />
    )
  }

  return (
    <>
      <div hidden={activeTab !== TABS.PLAY}>{renderPlayScreen()}</div>
      {activeTab === TABS.LEADERBOARD && (
        <LeaderboardScreen
          leaderboard={leaderboard}
          activeUsername={savedUsername}
          theme={activeTheme}
          onShowPlay={showPlay}
          onShowLeaderboard={showLeaderboard}
          onGoHome={goHome}
          musicEnabled={musicEnabled}
          onToggleMusic={toggleMusic}
        />
      )}
      <audio ref={audioRef} preload="auto" />
    </>
  )
}

export default App
