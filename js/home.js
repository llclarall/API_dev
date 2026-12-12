import { fetchRandomActivity, fetchActivityByCriteria } from "./api.js";
import { addChallenge } from "./storage.js";

const btnRandom = document.getElementById("btn-random");
const zoneResults = document.getElementById("zone-results");
const formFilters = document.getElementById("form-filters");
const selectType = document.getElementById("select-type");
const inputParticipants = document.getElementById("input-participants");

// dictionary to translate activity types from English to French
export const TRADUCTION_TYPES = {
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
 * generates the HTML to display an activity in the results area
 * @param {Object} activity
 */

export function showActivity(activity) {
  const categoryFr = TRADUCTION_TYPES[activity.type] || activity.type;
  const textPrice = activity.price === 0 ? "Gratuit" : `Budget : ${Math.round(activity.price * 10)}/10`;

  zoneResults.innerHTML = `
    <article class="carte-activite">
      <div class="badges">
        <span class="badge">${categoryFr}</span>
        <span class="badge">${activity.participants} participant(s)</span>
        <span class="badge">${textPrice}</span>
      </div>
      <h2>${activity.activity}</h2>
      <button type="button" id="btn-accept-challenge">Relever ce défi</button>
    </article>
  `;

  // add event listener to the "Accept Challenge" button
  const btnAccept = document.getElementById("btn-accept-challenge");
  btnAccept.addEventListener("click", () => {
    const added = addChallenge(activity);
    btnAccept.textContent = added ? "Défi ajouté à ton carnet !" : "Déjà dans ton carnet";
    btnAccept.disabled = true;
  });
}



// handles the click event for the "Random Activity" button (request n1)
async function clickRandomManager() {
  zoneResults.innerHTML = `<p class="message-info">Recherche d'une idée en cours...</p>`;

  try {
    const activity = await fetchRandomActivity();
    showActivity(activity);
  } catch (error) {
    zoneResults.innerHTML = `
      <p class="message-info">Impossible de contacter le serveur. Vérifie ta connexion et réessaie.</p>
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

  zoneResults.innerHTML = `<p class="message-info">Recherche selon tes critères...</p>`;

  try {
    const listeActivites = await fetchActivityByCriteria(chosenType, chosenParticipants);

    if (listeActivites.length === 0) {
      zoneResults.innerHTML = `
        <p class="message-info">Aucune activité trouvée pour cette combinaison. Essaie avec d'autres filtres !</p>
      `;
      return;
    }

    const indexAleatoire = Math.floor(Math.random() * listeActivites.length);
    showActivity(listeActivites[indexAleatoire]);
  } catch (erreur) {
    zoneResults.innerHTML = `
      <p class="message-info">Une erreur est survenue lors de la recherche filtrée.</p>
    `;
  }
}

// Event listeners for the buttons and form
btnRandom.addEventListener("click", clickRandomManager);
formFilters.addEventListener("submit", FilterSubmissionManager);