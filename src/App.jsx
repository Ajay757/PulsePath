import { useState } from 'react'
import { DEFAULT_DIFFICULTY, DEFAULT_THEME, THEMES } from './gameConfig.js'
import {
  addLeaderboardEntry,
  getInitialLeaderboard,
  saveLeaderboard,
} from './leaderboard.js'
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
  const activeTheme = THEMES[gameSettings.themeId]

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
    setResults(gameResults)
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
          theme={activeTheme}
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
        theme={activeTheme}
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
        />
      )}
    </>
  )
}

export default App
