import { fetchRandomActivity, fetchActivityByCriteria } from "./api.js";
import { addChallenge } from "./storage.js";

const btnRandom = document.getElementById("btn-random");
const zoneResults = document.getElementById("zone-results");
const formFilters = document.getElementById("form-filters");
const selectType = document.getElementById("select-type");
const inputParticipants = document.getElementById("input-participants");
const btnFilter = document.getElementById("btn-filter");
const filterHint = document.getElementById("filter-hint");

function updateFilterAvailability() {
  const hasFilters = Boolean(selectType.value || inputParticipants.value.trim());
  btnFilter.disabled = !hasFilters;
  filterHint.hidden = hasFilters;

  if (hasFilters) {
    btnFilter.removeAttribute("aria-describedby");
  } else {
    btnFilter.setAttribute("aria-describedby", "filter-hint");
  }
}

/**
 * generates the HTML to display an activity in the results area
 * @param {Object} activity
 */

export function showActivity(activity) {
  const categoryFr = activity.type || activity.type;
  const textPrice = activity.price === 0 ? "Free" : `Budget : ${Math.round(activity.price * 10)}/10`;

  zoneResults.innerHTML = `
    <article class="card-activity">
      <div class="badges">
        <span class="badge">${categoryFr}</span>
        <span class="badge">${activity.participants} participant(s)</span>
        <span class="badge">${textPrice}</span>
      </div>
      <h2>${activity.activity}</h2>
      <button type="button" id="btn-accept-challenge" class="icon-button" title="Accept challenge">
        <i class="bi bi-bookmark-plus"></i>
        <span class="visually-hidden">Accept challenge</span>
      </button>
    </article>
  `;

  // add event listener to the "Accept Challenge" button
  const btnAccept = document.getElementById("btn-accept-challenge");
  btnAccept.addEventListener("click", () => {
    const added = addChallenge(activity);
    const status = added ? "Challenge added to your journal!" : "Already in your journal";
    btnAccept.innerHTML = `<i class="bi bi-check-lg"></i><span class="visually-hidden">${status}</span>`;
    btnAccept.title = status;
    btnAccept.disabled = true;
  });
}



// handles the click event for the "Random Activity" button (request n1)
async function clickRandomManager() {
  zoneResults.innerHTML = `<p class="message-info">Searching for an idea...</p>`;

  try {
    const activity = await fetchRandomActivity();
    showActivity(activity);
  } catch (error) {
    zoneResults.innerHTML = `
      <p class="message-info">Impossible to contact the server. Check your connection and try again.</p>
    `;
  }
}

/**
 * handles the submission of the filter form (request n2)
 * @param {Event} event
 */

async function FilterSubmissionManager(event) {
  event.preventDefault();

  const chosenType = selectType.value;
  const chosenParticipants = inputParticipants.value.trim();

  if (!chosenType && !chosenParticipants) {
    updateFilterAvailability();
    zoneResults.innerHTML = `
      <p class="message-info">Choose a category or number of participants to search with filters.</p>
    `;
    return;
  }

  zoneResults.innerHTML = `<p class="message-info">Searching for activities...</p>`;

  try {
    const listeActivites = await fetchActivityByCriteria(chosenType, chosenParticipants);

    if (listeActivites.length === 0) {
      zoneResults.innerHTML = `
        <p class="message-info">No activities found for this combination. Try with other filters!</p>
      `;
      return;
    }

    const indexAleatoire = Math.floor(Math.random() * listeActivites.length);
    showActivity(listeActivites[indexAleatoire]);
  } catch (erreur) {
    zoneResults.innerHTML = `
      <p class="message-info">An error occurred while searching for activities.</p>
    `;
  }
}

// Event listeners for the buttons and form
btnRandom.addEventListener("click", clickRandomManager);
formFilters.addEventListener("submit", FilterSubmissionManager);
selectType.addEventListener("change", updateFilterAvailability);
inputParticipants.addEventListener("input", updateFilterAvailability);
updateFilterAvailability();