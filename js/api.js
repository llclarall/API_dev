const API_BASE_URL = "https://www.boredapi.com/api";

/**
 * fetches data from the Bored API
 * @param {string} endpoint
 * @returns {Promise<any>}
 */

async function fetchApi(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return await response.json();
}

/**
 * fetches a random activity from the Bored API (request #1)
 * @returns {Promise<Object>}
 */

export async function fetchRandomActivity() {
  try {
    const data = await fetchApi("/activity");

    if (!data || data.error) {
      throw new Error("Invalid response from /activity");
    }

    return data;
  } catch (error) {
    console.error("Error calling /activity:", error);
    throw error;
  }
}

/**
 * fetches activities from the Bored API matching specific criteria (request #2)
 * @param {string} type
 * @param {string} participants
 * @param {number} requestCount
 * @returns {Promise<Array<Object>>}
 */

export async function fetchActivityByCriteria(type = "", participants = "", requestCount = 4) {
  const params = new URLSearchParams();
  if (type) params.append("type", type);
  if (participants) params.append("participants", participants);

  // if no filter is provided, fall back to a single random activity
  if (params.toString() === "") {
    const singleActivity = await fetchRandomActivity();
    return [singleActivity];
  }

  try {
    const results = [];
    const batchSize = 4;

    for (let offset = 0; offset < requestCount; offset += batchSize) {
      const currentBatchSize = Math.min(batchSize, requestCount - offset);
      const batch = await Promise.all(
        Array.from({ length: currentBatchSize }, () => fetchApi(`/activity?${params.toString()}`))
      );
      results.push(...batch);
    }

    const activities = results.filter((activity) => activity && !activity.error);
    return [...new Map(activities.map((activity) => [activity.key, activity])).values()];
  } catch (error) {
    console.error("Error fetching filtered activities:", error);
    throw error;
  }
}