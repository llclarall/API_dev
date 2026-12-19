import { fetchActivityByCriteria } from "./api.js";
import { addChallenge } from "./storage.js";

const themeButtons = document.querySelectorAll(".btn-theme");
const resultsContainer = document.getElementById("explore-results");
const EXPLORE_REQUEST_COUNT = 20;

/**
 * renders a list of activity cards into the results container
 * @param {Array<Object>} activities 
 */

function renderActivityList(activities) {
  if (activities.length === 0) {
    resultsContainer.innerHTML = `
      <p class="message-info">Aucune activité trouvée pour ce thème.</p>
    `;
    return;
  }

  resultsContainer.innerHTML = activities
    .map((item) => {
      const categoryFr = item.type || item.type;
      const priceLabel = item.price === 0 ? "Free" : `Budget : ${Math.round(item.price * 10)}/10`;

      return `
        <article class="card-activity">
          <div class="badges">
            <span class="badge">${categoryFr}</span>
            <span class="badge">${item.participants} participant(s)</span>
            <span class="badge">${priceLabel}</span>
          </div>
          <h2>${item.activity}</h2>
          <button type="button" class="btn-save-explore icon-button" title="Save this challenge" data-activity='${JSON.stringify(item).replace(/'/g, "&apos;")}'>
            <i class="bi bi-bookmark-plus"></i>
            <span class="visually-hidden">Save this challenge</span>
          </button>
        </article>
      `;
    })
    .join("");
}

/**
 * handles clicks on theme filter buttons
 * @param {Event} event
 */
async function handleThemeClick(event) {
  const selectedType = event.currentTarget.dataset.type;

  resultsContainer.innerHTML = `<p class="message-info">Loading suggestions...</p>`;

  try {
    const activities = await fetchActivityByCriteria(selectedType, "", EXPLORE_REQUEST_COUNT);
    renderActivityList(activities);
  } catch (error) {
    resultsContainer.innerHTML = `
      <p class="message-info">Error occurred while fetching activities. Please try again later.</p>
    `;
  }
}

// attaches click listeners to each theme button
themeButtons.forEach((button) => {
  button.addEventListener("click", handleThemeClick);
});

// event delegation for "Save this challenge" buttons inside generated cards
resultsContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".btn-save-explore");
  if (!button) return;

  const activityData = JSON.parse(button.dataset.activity);
  const isAdded = addChallenge(activityData);

  const status = isAdded ? "Added to your journal!" : "Already in your journal";
  button.innerHTML = `<i class="bi bi-check-lg"></i><span class="visually-hidden">${status}</span>`;
  button.title = status;
  button.disabled = true;
});