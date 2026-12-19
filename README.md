# Site vitrine — Garage Martin (exemple Subaru / multi-marques)

Site vitrine statique (HTML/CSS/JavaScript, sans installation ni compilation) pour un petit
garage automobile : présentation, services, voitures d'occasion et contact.

**Tout le contenu actuel est fictif** (nom, coordonnées, horaires, chiffres, annonces) :
il est là pour servir d'exemple et doit être remplacé par les informations réelles du garage.

## Voir le site

Ouvrez simplement `index.html` dans un navigateur (double-clic suffit, aucune installation).

Pour le mettre en ligne, déposez les fichiers chez n'importe quel hébergeur statique :
GitHub Pages (gratif dans les paramètres du dépôt), Netlify, OVH, etc.

## Personnaliser

| Quoi | Où |
| --- | --- |
| Nom du garage, textes de présentation, services | `index.html` |
| Coordonnées, horaires, e-mail, téléphone | `index.html`, section `Contact` |
| Couleurs, polices, mise en page | `assets/style.css` (variables en haut du fichier) |
| **Annonces de voitures d'occasion** | **`data/voitures.js`** |

### Modifier les annonces (sans savoir coder)

Ouvrez `data/voitures.js` avec un éditeur de texte. Chaque annonce est un bloc entre `{ }` :
copiez un bloc, changez les valeurs entre guillemets (et les nombres pour l'année, le
kilométrage et le prix), en gardant les virgules. Les commentaires en haut du fichier
détaillent chaque champ. Pour ajouter une photo, déposez-la dans un dossier `photos/` et
renseignez le champ `image`.

## Structure

```
index.html          Page unique du site
assets/style.css    Feuille de style (thème sombre, touches bleues)
assets/main.js      Affichage dynamique des annonces
data/voitures.js    Liste des voitures d'occasion (fichier à éditer)
```
