const LEADERBOARD_STORAGE_KEY = 'pulsepath-leaderboard'
const MAX_LEADERBOARD_ENTRIES = 10

export const SEEDED_LEADERBOARD = {
  beginner: [
    { username: 'NovaByte', highestLevelReached: 18, longestSequenceRemembered: 20, themeUsed: 'Dungeon', savedAt: '2026-01-10T12:00:00.000Z' },
    { username: 'EchoRune', highestLevelReached: 16, longestSequenceRemembered: 18, themeUsed: 'Space Station', savedAt: '2026-01-11T12:00:00.000Z' },
    { username: 'PixelMage', highestLevelReached: 14, longestSequenceRemembered: 16, themeUsed: 'Forest Adventure', savedAt: '2026-01-12T12:00:00.000Z' },
    { username: 'DungeonAce', highestLevelReached: 12, longestSequenceRemembered: 14, themeUsed: 'Dungeon', savedAt: '2026-01-13T12:00:00.000Z' },
    { username: 'CyanSpark', highestLevelReached: 10, longestSequenceRemembered: 12, themeUsed: 'Space Station', savedAt: '2026-01-14T12:00:00.000Z' },
    { username: 'ForestFox', highestLevelReached: 9, longestSequenceRemembered: 11, themeUsed: 'Forest Adventure', savedAt: '2026-01-15T12:00:00.000Z' },
    { username: 'RuneKid', highestLevelReached: 8, longestSequenceRemembered: 10, themeUsed: 'Dungeon', savedAt: '2026-01-16T12:00:00.000Z' },
    { username: 'GlowTap', highestLevelReached: 7, longestSequenceRemembered: 9, themeUsed: 'Space Station', savedAt: '2026-01-17T12:00:00.000Z' },
    { username: 'MiniBoss', highestLevelReached: 6, longestSequenceRemembered: 8, themeUsed: 'Dungeon', savedAt: '2026-01-18T12:00:00.000Z' },
    { username: 'StartLine', highestLevelReached: 5, longestSequenceRemembered: 7, themeUsed: 'Forest Adventure', savedAt: '2026-01-19T12:00:00.000Z' },
  ],
  intermediate: [
    { username: 'DragonSlyr', highestLevelReached: 24, longestSequenceRemembered: 27, themeUsed: 'Dungeon', savedAt: '2026-01-10T12:00:00.000Z' },
    { username: 'NightOwl99', highestLevelReached: 21, longestSequenceRemembered: 24, themeUsed: 'Space Station', savedAt: '2026-01-11T12:00:00.000Z' },
    { username: 'CyberKnight', highestLevelReached: 18, longestSequenceRemembered: 21, themeUsed: 'Dungeon', savedAt: '2026-01-12T12:00:00.000Z' },
    { username: 'EmmaChen', highestLevelReached: 15, longestSequenceRemembered: 18, themeUsed: 'Dungeon', savedAt: '2026-01-13T12:00:00.000Z' },
    { username: 'PixelRogue', highestLevelReached: 12, longestSequenceRemembered: 15, themeUsed: 'Forest Adventure', savedAt: '2026-01-14T12:00:00.000Z' },
    { username: 'SignalRun', highestLevelReached: 11, longestSequenceRemembered: 14, themeUsed: 'Space Station', savedAt: '2026-01-15T12:00:00.000Z' },
    { username: 'QuartzRay', highestLevelReached: 10, longestSequenceRemembered: 13, themeUsed: 'Dungeon', savedAt: '2026-01-16T12:00:00.000Z' },
    { username: 'MoonGate', highestLevelReached: 9, longestSequenceRemembered: 12, themeUsed: 'Space Station', savedAt: '2026-01-17T12:00:00.000Z' },
    { username: 'VioletVox', highestLevelReached: 8, longestSequenceRemembered: 11, themeUsed: 'Dungeon', savedAt: '2026-01-18T12:00:00.000Z' },
    { username: 'NeonNora', highestLevelReached: 7, longestSequenceRemembered: 10, themeUsed: 'Forest Adventure', savedAt: '2026-01-19T12:00:00.000Z' },
  ],
  advanced: [
    { username: 'GridWarden', highestLevelReached: 17, longestSequenceRemembered: 21, themeUsed: 'Dungeon', savedAt: '2026-01-10T12:00:00.000Z' },
    { username: 'OrbitMind', highestLevelReached: 15, longestSequenceRemembered: 19, themeUsed: 'Space Station', savedAt: '2026-01-11T12:00:00.000Z' },
    { username: 'MemoryHex', highestLevelReached: 13, longestSequenceRemembered: 17, themeUsed: 'Dungeon', savedAt: '2026-01-12T12:00:00.000Z' },
    { username: 'ForestGrid', highestLevelReached: 12, longestSequenceRemembered: 16, themeUsed: 'Forest Adventure', savedAt: '2026-01-13T12:00:00.000Z' },
    { username: 'PulsePilot', highestLevelReached: 10, longestSequenceRemembered: 14, themeUsed: 'Space Station', savedAt: '2026-01-14T12:00:00.000Z' },
    { username: 'DarkArray', highestLevelReached: 9, longestSequenceRemembered: 13, themeUsed: 'Dungeon', savedAt: '2026-01-15T12:00:00.000Z' },
    { username: 'CaveSignal', highestLevelReached: 8, longestSequenceRemembered: 12, themeUsed: 'Dungeon', savedAt: '2026-01-16T12:00:00.000Z' },
    { username: 'LumenStack', highestLevelReached: 7, longestSequenceRemembered: 11, themeUsed: 'Space Station', savedAt: '2026-01-17T12:00:00.000Z' },
    { username: 'RootRunner', highestLevelReached: 6, longestSequenceRemembered: 10, themeUsed: 'Forest Adventure', savedAt: '2026-01-18T12:00:00.000Z' },
    { username: 'TileShift', highestLevelReached: 5, longestSequenceRemembered: 9, themeUsed: 'Dungeon', savedAt: '2026-01-19T12:00:00.000Z' },
  ],
}

function compareEntries(firstEntry, secondEntry) {
  if (secondEntry.highestLevelReached !== firstEntry.highestLevelReached) {
    return secondEntry.highestLevelReached - firstEntry.highestLevelReached
  }

  if (secondEntry.longestSequenceRemembered !== firstEntry.longestSequenceRemembered) {
    return secondEntry.longestSequenceRemembered - firstEntry.longestSequenceRemembered
  }

  return new Date(firstEntry.savedAt) - new Date(secondEntry.savedAt)
}

export function getInitialLeaderboard() {
  const storedLeaderboard = window.localStorage.getItem(LEADERBOARD_STORAGE_KEY)

  if (!storedLeaderboard) {
    return SEEDED_LEADERBOARD
  }

  try {
    return {
      ...SEEDED_LEADERBOARD,
      ...JSON.parse(storedLeaderboard),
    }
  } catch {
    return SEEDED_LEADERBOARD
  }
}

export function saveLeaderboard(leaderboard) {
  window.localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(leaderboard))
}

export function addLeaderboardEntry(leaderboard, entry) {
  const difficultyEntries = leaderboard[entry.difficultyId] ?? []
  const rankedEntries = [...difficultyEntries, entry].sort(compareEntries)
  const rank = rankedEntries.findIndex((rankedEntry) => rankedEntry.id === entry.id) + 1
  const nextLeaderboard = {
    ...leaderboard,
    [entry.difficultyId]: rankedEntries.slice(0, MAX_LEADERBOARD_ENTRIES),
  }

  return {
    leaderboard: nextLeaderboard,
    rank,
    madeTopTen: rank > 0 && rank <= MAX_LEADERBOARD_ENTRIES,
  }
}
