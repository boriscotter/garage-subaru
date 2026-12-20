# Site vitrine — Garage Tâche SA (agence Subaru, Châtel-Saint-Denis)

Site vitrine statique (HTML/CSS/JavaScript, sans installation ni compilation) pour le
Garage Tâche SA : présentation, services, voitures neuves Subaru, voitures d'occasion
et contact.

## Voir le site

Ouvrez simplement `index.html` dans un navigateur (double-clic suffit, aucune installation).
Le site est aussi publié via GitHub Pages sur la branche `main`.

## Contenus réels et contenus à compléter

Intégrés : nom du garage, adresse (Rte de Montreux 147, 1618 Châtel-Saint-Denis), présentation,
services, présentation de la gamme neuve.

**Reste à compléter** (repérés par « À compléter » dans `index.html`) :

- horaires du samedi et du dimanche, le cas échéant
- annonces réelles dans `data/voitures.js` (les 6 annonces actuelles sont des exemples)
- tarifs et liste complète des modèles neufs (section Voitures neuves)

## Personnaliser

| Quoi | Où |
| --- | --- |
| Textes de présentation, services, modèles neufs | `index.html` |
| Coordonnées, horaires | `index.html`, section `Contact` |
| Couleurs, polices, mise en page | `assets/style.css` (variables en haut du fichier) |
| **Annonces de voitures d'occasion** | **`data/voitures.js`** |

### Modifier les annonces (sans savoir coder)

Ouvrez `data/voitures.js` avec un éditeur de texte. Chaque annonce est un bloc entre `{ }` :
copiez un bloc, changez les valeurs entre guillemets (et les nombres pour l'année, le
kilométrage et le prix), en gardant les virgules. Les commentaires en haut du fichier
détaillent chaque champ. Pour ajouter une photo, déposez-la dans `assets/images/voitures/`
et renseignez le champ `image` avec son chemin. Les photos actuelles sont des illustrations
libres de droits ; leurs auteurs et licences sont détaillés dans `credits.html`.

## Structure

```
index.html          Page unique du site
credits.html        Auteurs et licences des photographies
assets/style.css    Feuille de style (thème sombre, touches bleues)
assets/main.js      Affichage dynamique des annonces
assets/images/      Illustrations des services et photos des voitures
data/voitures.js    Liste des voitures d'occasion (fichier à éditer)
```
