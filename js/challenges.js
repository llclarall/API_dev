import { loadChallenges, toggleChallengeStatus, removeChallenges } from "./stockage.js";

const challengesListEl = document.getElementById("challenges-list");
const finishedCountEl = document.getElementById("compteur-termines");
const totalCountEl = document.getElementById("total-counter");

const TRADUCTION_TYPES = {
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

// shows the list of challenges in the "My Challenges" page
function showChallenges() {
  const challenges = loadChallenges();
  
  // updates the counters for finished and total challenges
  const nbTermines = challenges.filter((c) => c.finished).length;
  finishedCountEl.textContent = nbTermines;
  totalCountEl.textContent = challenges.length;

  if (challenges.length === 0) {
    challengesListEl.innerHTML = `
      <p class="message-info">Tu n'as pas encore accepté de défi. Rends-toi sur le générateur !</p>
    `;
    return;
  }

  // generates the HTML for each challenge and displays it
  challengesListEl.innerHTML = challenges
    .map((challenge) => {
      const categorieFr = TRADUCTION_TYPES[challenge.type] || challenge.type;
      const styleTermine = challenge.finished ? 'style="opacity: 0.65; border-left: 5px solid var(--couleur-succes);"' : "";
      const btnTextStatus = challenge.finished ? "Marquer comme à faire" : "Marquer comme terminé";

      return `
        <article class="card-activity" ${styleTermine}>
          <div class="badges">
            <span class="badge">${categorieFr}</span>
            <span class="badge">${challenge.participants} participant(s)</span>
            ${challenge.finished ? '<span class="badge" style="background:#dcfce7; color:#166534;">Terminé</span>' : ""}
          </div>
          <h2>${challenge.activity}</h2>
          <div class="actions-form">
            <button type="button" class="btn-status" data-key="${challenge.key}">
              ${btnTextStatus}
            </button>
            <button type="button" class="btn-delete" data-key="${challenge.key}" style="background-color: #ef4444;">
              Supprimer
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

// handles the click events for the "Mark as Finished" and "Delete" buttons in the challenges list
challengesListEl.addEventListener("click", (event) => {
  const cible = event.target;
  const key = cible.dataset.key;

  if (!key) return;

  if (cible.classList.contains("btn-status")) {
    toggleChallengeStatus(key);
    showChallenges();
  } else if (cible.classList.contains("btn-delete")) {
    removeChallenges(key);
    showChallenges();
  }
});


showChallenges();