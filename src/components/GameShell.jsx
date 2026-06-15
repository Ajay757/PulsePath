function GameShell({
  activeTab = 'play',
  children,
  onShowPlay,
  onShowLeaderboard,
  theme,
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
          onClick={onShowPlay}
          aria-label="Return to PulsePath play screen"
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
      </header>

      <span className="torch torch-left" aria-hidden="true" />
      <span className="torch torch-right" aria-hidden="true" />

      {children}
    </div>
  )
}

export default GameShell
