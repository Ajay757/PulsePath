const LEADERBOARD_STORAGE_KEY = 'pulsepath-leaderboard-v2'
const MAX_LEADERBOARD_ENTRIES = 10

export const SEEDED_LEADERBOARD = {
  beginner: [
    { username: 'Maya', highestLevelReached: 8, longestSequenceRemembered: 10, savedAt: '2026-06-01T12:00:00.000Z' },
    { username: 'Leo', highestLevelReached: 7, longestSequenceRemembered: 9, savedAt: '2026-06-02T12:00:00.000Z' },
    { username: 'Noah', highestLevelReached: 6, longestSequenceRemembered: 8, savedAt: '2026-06-03T12:00:00.000Z' },
    { username: 'Ava', highestLevelReached: 5, longestSequenceRemembered: 7, savedAt: '2026-06-04T12:00:00.000Z' },
    { username: 'Omar', highestLevelReached: 4, longestSequenceRemembered: 6, savedAt: '2026-06-05T12:00:00.000Z' },
    { username: 'Zoe', highestLevelReached: 3, longestSequenceRemembered: 5, savedAt: '2026-06-06T12:00:00.000Z' },
    { username: 'Ethan', highestLevelReached: 2, longestSequenceRemembered: 4, savedAt: '2026-06-07T12:00:00.000Z' },
    { username: 'Priya', highestLevelReached: 1, longestSequenceRemembered: 3, savedAt: '2026-06-08T12:00:00.000Z' },
  ],
  intermediate: [
    { username: 'Sofia', highestLevelReached: 9, longestSequenceRemembered: 12, savedAt: '2026-06-01T12:00:00.000Z' },
    { username: 'Marcus', highestLevelReached: 8, longestSequenceRemembered: 11, savedAt: '2026-06-02T12:00:00.000Z' },
    { username: 'Hana', highestLevelReached: 7, longestSequenceRemembered: 10, savedAt: '2026-06-03T12:00:00.000Z' },
    { username: 'Daniel', highestLevelReached: 6, longestSequenceRemembered: 9, savedAt: '2026-06-04T12:00:00.000Z' },
    { username: 'Nina', highestLevelReached: 5, longestSequenceRemembered: 8, savedAt: '2026-06-05T12:00:00.000Z' },
    { username: 'Arjun', highestLevelReached: 4, longestSequenceRemembered: 7, savedAt: '2026-06-06T12:00:00.000Z' },
    { username: 'Clara', highestLevelReached: 3, longestSequenceRemembered: 6, savedAt: '2026-06-07T12:00:00.000Z' },
    { username: 'Ben', highestLevelReached: 2, longestSequenceRemembered: 5, savedAt: '2026-06-08T12:00:00.000Z' },
  ],
  advanced: [
    { username: 'Iris', highestLevelReached: 7, longestSequenceRemembered: 11, savedAt: '2026-06-01T12:00:00.000Z' },
    { username: 'Mateo', highestLevelReached: 6, longestSequenceRemembered: 10, savedAt: '2026-06-02T12:00:00.000Z' },
    { username: 'Layla', highestLevelReached: 5, longestSequenceRemembered: 9, savedAt: '2026-06-03T12:00:00.000Z' },
    { username: 'Sam', highestLevelReached: 4, longestSequenceRemembered: 8, savedAt: '2026-06-04T12:00:00.000Z' },
    { username: 'Grace', highestLevelReached: 3, longestSequenceRemembered: 7, savedAt: '2026-06-05T12:00:00.000Z' },
    { username: 'Theo', highestLevelReached: 2, longestSequenceRemembered: 6, savedAt: '2026-06-06T12:00:00.000Z' },
    { username: 'Mila', highestLevelReached: 1, longestSequenceRemembered: 5, savedAt: '2026-06-07T12:00:00.000Z' },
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
