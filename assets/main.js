"use strict";

function formaterPrix(prix) {
  return new Intl.NumberFormat("fr-FR").format(prix) + " €";
}

function formaterKm(km) {
  return new Intl.NumberFormat("fr-FR").format(km) + " km";
}

function creerCarteVoiture(voiture) {
  const carte = document.createElement("article");
  carte.className = "carte-voiture";

  const visuel = document.createElement("div");
  visuel.className = "visuel";
  if (voiture.image) {
    visuel.classList.add("avec-image");
    const img = document.createElement("img");
    img.src = voiture.image;
    img.alt = voiture.marque + " " + voiture.modele;
    img.loading = "lazy";
    visuel.appendChild(img);
  } else {
    visuel.textContent = voiture.marque + " " + voiture.modele;
  }
  carte.appendChild(visuel);

  const corps = document.createElement("div");
  corps.className = "corps";

  const titre = document.createElement("h3");
  titre.textContent = voiture.marque + " " + voiture.modele;
  corps.appendChild(titre);

  const version = document.createElement("p");
  version.className = "version";
  version.textContent = voiture.version;
  corps.appendChild(version);

  const specs = document.createElement("ul");
  specs.className = "specs";
  [String(voiture.annee), formaterKm(voiture.kilometrage), voiture.carburant, voiture.transmission]
    .forEach(function (texte) {
      const li = document.createElement("li");
      li.textContent = texte;
      specs.appendChild(li);
    });
  corps.appendChild(specs);

  const description = document.createElement("p");
  description.className = "description";
  description.textContent = voiture.description;
  corps.appendChild(description);

  const prix = document.createElement("p");
  prix.className = "prix";
  prix.textContent = formaterPrix(voiture.prix);
  corps.appendChild(prix);

  carte.appendChild(corps);
  return carte;
}

document.addEventListener("DOMContentLoaded", function () {
  const conteneur = document.getElementById("liste-voitures");
  if (!conteneur) return;

  if (typeof VOITURES === "undefined" || !Array.isArray(VOITURES) || VOITURES.length === 0) {
    conteneur.innerHTML = "<p>Aucune annonce pour le moment. Revenez bientôt !</p>";
    return;
  }

  VOITURES.forEach(function (voiture) {
    conteneur.appendChild(creerCarteVoiture(voiture));
  });
});
