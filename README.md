# Anti-Ennui — Générateur & Carnet de Défis

Projet de programmation web (IMAC1) réalisé en **HTML5, CSS3 et JavaScript natif (ES Modules)**, sans framework ni bibliothèque externe.

## Fonctionnalités
- **Générateur (`index.html`)** : Tirage d'une activité aléatoire ou filtrée par catégorie et nombre de participants.
- **Carnet de défis (`challenges.html`)** : Sauvegarde persistante des activités acceptées via `localStorage`, suivi de progression et suppression.
- **Explorer (`explore.html`)** : Jusqu'à 20 activités uniques récupérées aléatoirement par thématique (liste non exhaustive).

## Lancer le projet en local
Le projet utilisant des modules JavaScript (`<script type="module">`), il doit être ouvert via un serveur HTTP local (et non directement via `file://`) :
1. Cloner le dépôt : `git clone <url-du-repo>`
2. Ouvrir le dossier dans **VS Code**.
3. Lancer l'extension **Live Server** (clic droit sur `index.html` → *Open with Live Server*).

## API utilisée
- **Bored API** : `https://www.boredapi.com/api/activity`. Elle autorise les appels directs depuis le navigateur. Les filtres renvoient une activité aléatoire par appel; Explore effectue jusqu'à 20 appels pour afficher les résultats uniques trouvés, sans garantie d'exhaustivité.