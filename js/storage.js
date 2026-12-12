const STORAGE_KEY = "challenges-list";

/**
 * fetches the list of challenges from localStorage
 * @returns {Array<Object>}
 */

export function loadChallenges() {
  const rawDatas = localStorage.getItem(STORAGE_KEY);
  return rawDatas ? JSON.parse(rawDatas) : [];
}

/**
 * saves the complete list of challenges in localStorage
 * @param {Array<Object>} challenges    
 */

function saveChallenges(challenges) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(challenges));
}

/**
 * adds a new challenge if it's not already registered
 * @param {Object} activity 
 * @returns {boolean}
 */

export function addChallenge(activity) {
  const challenges = loadChallenges();
    
  // checks if the activity is already present in the list
  const alreadyPresent = challenges.some((challenge) => challenge.key === activity.key);
  if (alreadyPresent) {
    return false;
  }

  challenges.push({
    ...activity,
    finished: false
  });

  saveChallenges(challenges);
  return true;
}

/**
 * reverses the finished status of a challenge in the list
 * @param {string} key 
 */

export function toggleChallengeStatus(key) {
  const challenges = loadChallenges().map((challenge) => {
    if (challenge.key === key) {
      return { ...challenge, finished: !challenge.finished };
    }
    return challenge;
  });
  saveChallenges(challenges);
}

/**
 * removes a challenge from the list
 * @param {string} key
 */

export function removeChallenge(key) {
  const challenges = loadChallenges().filter((challenge) => challenge.key !== key);
  saveChallenges(challenges);
}