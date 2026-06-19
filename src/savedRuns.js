const SAVED_RUNS_STORAGE_KEY = 'pulsepath-saved-runs-v1'
const PERSONAL_BESTS_STORAGE_KEY = 'pulsepath-personal-bests-v1'
const MAX_SAVED_RUNS = 10

function compareRuns(firstRun, secondRun) {
  if (firstRun.highestLevelReached !== secondRun.highestLevelReached) {
    return firstRun.highestLevelReached - secondRun.highestLevelReached
  }

  return firstRun.longestSequenceRemembered - secondRun.longestSequenceRemembered
}

export function isBetterRun(run, personalBest) {
  if (!personalBest) {
    return true
  }

  return compareRuns(run, personalBest) > 0
}

export function getSavedRuns() {
  const storedRuns = window.localStorage.getItem(SAVED_RUNS_STORAGE_KEY)

  if (!storedRuns) {
    return []
  }

  try {
    return JSON.parse(storedRuns)
  } catch {
    return []
  }
}

export function getPersonalBests() {
  const storedPersonalBests = window.localStorage.getItem(PERSONAL_BESTS_STORAGE_KEY)

  if (!storedPersonalBests) {
    return {}
  }

  try {
    return JSON.parse(storedPersonalBests)
  } catch {
    return {}
  }
}

export function saveRun(run) {
  const savedRuns = getSavedRuns()
  const nextRuns = [run, ...savedRuns].slice(0, MAX_SAVED_RUNS)
  const personalBests = getPersonalBests()
  const currentBest = personalBests[run.difficultyId]

  window.localStorage.setItem(SAVED_RUNS_STORAGE_KEY, JSON.stringify(nextRuns))

  if (isBetterRun(run, currentBest)) {
    window.localStorage.setItem(
      PERSONAL_BESTS_STORAGE_KEY,
      JSON.stringify({
        ...personalBests,
        [run.difficultyId]: run,
      }),
    )
  }

  return nextRuns
}

export function getPersonalBest(difficultyId) {
  return getPersonalBests()[difficultyId] ?? null
}
