import { fetchActivityByCriteria } from "./api.js";
import { addChallenge } from "./storage.js";

const themeButtons = document.querySelectorAll(".btn-theme");
const resultsContainer = document.getElementById("explore-results");

const TYPE_TRANSLATIONS = {
  education: "Éducation",
  recreational: "Loisirs",
  social: "Social",
  diy: "Bricolage (DIY)",
  charity: "Bénévolat",
  cooking: "Cuisine",
  relaxation: "Détente",
  music: "Musique",
  busywork: "Occupation"
};

/**
 * picks up to N random items from an array without duplicates
 * @param {Array} array 
 * @param {number} count 
 * @returns {Array}
 */

function pickRandomItems(array, count) {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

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

  // displays up to 4 random suggestions for the selected theme
  const selection = pickRandomItems(activities, 4);

  resultsContainer.innerHTML = selection
    .map((item) => {
      const categoryFr = TYPE_TRANSLATIONS[item.type] || item.type;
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
    const activities = await fetchActivityByCriteria(selectedType, "");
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