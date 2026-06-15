import GameShell from '../components/GameShell.jsx'
import { DIFFICULTIES } from '../gameConfig.js'

function LeaderboardScreen({
  leaderboard,
  onShowPlay,
  onShowLeaderboard,
  activeUsername,
  theme,
}) {
  return (
    <GameShell
      activeTab="leaderboard"
      onShowPlay={onShowPlay}
      onShowLeaderboard={onShowLeaderboard}
      theme={theme}
    >
      <main className="screen leaderboard-screen">
        <section className="hero-block">
          <h1 className="pixel-title">Leaderboard</h1>
          <p className="subtitle">Top 10 Runs by Difficulty</p>
        </section>

        <div className="leaderboard-stack">
          {Object.values(DIFFICULTIES).map((difficulty) => (
            <section
              key={difficulty.id}
              className="leaderboard leaderboard-panel"
              aria-label={`${difficulty.label} leaderboard`}
            >
              <h2>{difficulty.label}</h2>
              <div className="leaderboard-row leaderboard-head">
                <span>#</span>
                <span>Player</span>
                <span>Level</span>
                <span>Steps</span>
                <span>Theme</span>
              </div>

              {(leaderboard[difficulty.id] ?? []).map((entry, index) => (
                <div
                  key={entry.id ?? `${entry.username}-${entry.savedAt}`}
                  className={`leaderboard-row ${
                    activeUsername &&
                    entry.username.toLowerCase() === activeUsername.toLowerCase()
                      ? 'you-row'
                      : ''
                  }`}
                >
                  <span>{index + 1}.</span>
                  <span>{entry.username}</span>
                  <span>LVL {entry.highestLevelReached}</span>
                  <span>{entry.longestSequenceRemembered}</span>
                  <span>{entry.themeUsed}</span>
                </div>
              ))}
            </section>
          ))}
        </div>
      </main>
    </GameShell>
  )
}

export default LeaderboardScreen
