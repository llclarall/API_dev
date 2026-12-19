# Anti-Boredom

Petit projet web IMAC1 pour trouver des idées d'activités et suivre ses défis.

## Les pages

- **Generator** (`index.html`) : activité au hasard ou recherche par catégorie et nombre de participant·es.
- **Explore** (`explore.html`) : suggestions par thème. Jusqu'à 20 activités uniques sont récupérées, mais la liste n'est pas exhaustive.
- **My Challenges** (`challenges.html`) : enregistrer, terminer ou supprimer ses activités. Les données restent dans le `localStorage` du navigateur.

## Lancer le projet

Ouvrez le dossier dans VS Code, puis lancez `index.html` avec l'extension **Live Server**. Une connexion Internet est nécessaire pour récupérer les activités et charger les icônes. Pas d'installation de dépendances requise.

## Technologies et API

HTML, CSS et JavaScript natif (modules ES), avec [Bootstrap Icons](https://icons.getbootstrap.com/) pour les icônes. Les activités viennent de la [Bored API](https://www.boredapi.com/api/activity), qui renvoie une activité aléatoire par requête. Explore en demande jusqu'à 20 et retire les doublons car l'API ne permet pas de récupérer le catalogue complet d'une catégorie.

## Fichiers principaux

```text
index.html       Générateur
explore.html     Suggestions par thème
challenges.html  Carnet de défis
css/styles.css   Styles
js/api.js        Appels à l'API
js/home.js       Générateur
js/explore.js    Explore
js/challenges.js Carnet
js/storage.js    Sauvegarde locale
```
