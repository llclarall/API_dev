import { loadChallenges, toggleChallengeStatus, removeChallenge } from "./storage.js";

const challengesListEl = document.getElementById("list-challenges");
const finishedCountEl = document.getElementById("finished-counter");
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
      <p class="message-info">You haven't accepted any challenges yet. Go to the generator!</p>
    `;
    return;
  }

  // generates the HTML for each challenge and displays it
  challengesListEl.innerHTML = challenges
    .map((challenge) => {
      const categorieFr = TRADUCTION_TYPES[challenge.type] || challenge.type;
      const styleTermine = challenge.finished ? 'style="opacity: 0.65; border-left: 5px solid var(--couleur-succes);"' : "";
      const btnTextStatus = challenge.finished ? "Mark as to-do" : "Mark as finished";

      return `
        <article class="card-activity" ${styleTermine}>
          <div class="badges">
            <span class="badge">${categorieFr}</span>
            <span class="badge">${challenge.participants} participant(s)</span>
            ${challenge.finished ? '<span class="badge" style="background:#dcfce7; color:#166534;">Finished</span>' : ""}
          </div>
          <h2>${challenge.activity}</h2>
          <div class="actions-form">
            <button type="button" class="btn-status icon-button" title="${btnTextStatus}" data-key="${challenge.key}">
              ${challenge.finished
                ? '<i class="bi bi-arrow-counterclockwise"></i>'
                : '<i class="bi bi-check-lg"></i>'}
              <span class="visually-hidden">${btnTextStatus}</span>
            </button>
            <button type="button" class="btn-delete icon-button" title="Delete" data-key="${challenge.key}" style="background-color: #ef4444;">
              <i class="bi bi-trash3"></i>
              <span class="visually-hidden">Delete</span>
            </button>
          </div>
        </article>
        <br>
      `;
    })
    .join("");
}

// handles the click events for the "Mark as Finished" and "Delete" buttons in the challenges list
challengesListEl.addEventListener("click", (event) => {
  const cible = event.target.closest("button[data-key]");
  if (!cible) return;

  const key = cible.dataset.key;

  if (cible.classList.contains("btn-status")) {
    toggleChallengeStatus(key);
    showChallenges();
  } else if (cible.classList.contains("btn-delete")) {
    removeChallenge(key);
    showChallenges();
  }
});


showChallenges();