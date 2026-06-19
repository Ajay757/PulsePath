function GameShell({
  activeTab = 'play',
  children,
  onShowPlay,
  onShowLeaderboard,
  onGoHome,
  theme,
  musicEnabled,
  onToggleMusic,
}) {
  return (
    <div
      className={`dungeon-shell ${theme?.className ?? ''}`}
      style={theme?.vars}
    >
      <header className="top-nav" aria-label="Primary navigation">
        <button
          className="brand-mark"
          type="button"
          onClick={onGoHome}
          aria-label="Return to PulsePath setup"
        >
          ◆ PulsePath
        </button>
        <nav className="main-tabs">
          <button
            className={`nav-tab ${activeTab === 'play' ? 'is-active' : ''}`}
            type="button"
            onClick={onShowPlay}
          >
            Play
          </button>
          <button
            className={`nav-tab ${
              activeTab === 'leaderboard' ? 'is-active' : ''
            }`}
            type="button"
            onClick={onShowLeaderboard}
          >
            Leaderboard
          </button>
        </nav>
        <button
          className={`music-toggle ${musicEnabled ? 'is-on' : ''}`}
          type="button"
          onClick={onToggleMusic}
          aria-label={musicEnabled ? 'Turn music off' : 'Turn music on'}
          aria-pressed={musicEnabled}
          title={musicEnabled ? 'Music On' : 'Music Off'}
        >
          {musicEnabled ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="music-icon"
            >
              <path d="M3 9v6h4l5 4V5L7 9H3Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18 6a8 8 0 0 1 0 12" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="music-icon"
            >
              <path d="M3 9v6h4l5 4V5L7 9H3Z" />
              <path d="m16 9 5 5" />
              <path d="m21 9-5 5" />
            </svg>
          )}
        </button>
      </header>

      <span className="torch torch-left" aria-hidden="true" />
      <span className="torch torch-right" aria-hidden="true" />

      {children}
    </div>
  )
}

export default GameShell
