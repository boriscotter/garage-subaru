/*
 * ============================================================================
 *  VOITURES D'OCCASION — FICHIER À MODIFIER POUR METTRE À JOUR LES ANNONCES
 * ============================================================================
 *  Pas besoin de savoir coder : copiez un bloc existant entre { },
 *  modifiez les valeurs entre guillemets, et respectez les virgules.
 *
 *  Champs :
 *    marque      : la marque du véhicule
 *    modele      : le modèle
 *    version     : motorisation / finition (texte libre)
 *    annee       : année de mise en circulation (nombre, ex : 2018)
 *    kilometrage : kilomètres affichés au compteur (nombre, ex : 86500)
 *    prix        : prix de vente en euros (nombre, ex : 19990)
 *    carburant   : "Essence", "Diesel", "Hybride", "Électrique"…
 *    transmission: "Manuelle" ou "Automatique"
 *    description : petit texte libre présenté sur l'annonce
 *    image       : chemin d'une photo (ex : "photos/impreza.jpg") ou "" pour
 *                  un visuel coloré automatique. Déposez la photo dans un
 *                  dossier "photos" à la racine du site.
 *
 *  Pour RETIRER une annonce : supprimez tout son bloc { ... }, virgule comprise.
 *  Les annonces ci-dessous sont des EXEMPLES FICTIFS : remplacez-les.
 * ============================================================================
 */

const VOITURES = [
  {
    marque: "Subaru",
    modele: "Impreza WRX",
    version: "2.5 turbo 265 ch — AWD",
    annee: 2008,
    kilometrage: 148000,
    prix: 13990,
    carburant: "Essence",
    transmission: "Manuelle",
    description: "La légende du rallye. Moteur Boxer turbo et transmission intégrale permanente. Révisée dans nos ateliers.",
    image: ""
  },
  {
    marque: "Subaru",
    modele: "Forester",
    version: "2.0 X — AWD",
    annee: 2015,
    kilometrage: 112000,
    prix: 17490,
    carburant: "Essence",
    transmission: "Manuelle",
    description: "Le SUV polyvalent par excellence, idéal famille et tous les terrains. Entretien suivi, factures disponibles.",
    image: ""
  },
  {
    marque: "Subaru",
    modele: "XV",
    version: "2.0i Lineartronic — AWD",
    annee: 2018,
    kilometrage: 86500,
    prix: 19990,
    carburant: "Essence",
    transmission: "Automatique",
    description: "Crossover compact, transmission intégrale et boîte automatique Lineartronic. Très bon état général.",
    image: ""
  },
  {
    marque: "Subaru",
    modele: "Outback",
    version: "2.5i premium — AWD",
    annee: 2013,
    kilometrage: 134000,
    prix: 15750,
    carburant: "Essence",
    transmission: "Automatique",
    description: "Grand break de voyage, confort et sécurité. Parfait pour tracter ou partir loin.",
    image: ""
  },
  {
    marque: "Renault",
    modele: "Clio V",
    version: "1.0 TCe 100 Intens",
    annee: 2020,
    kilometrage: 45000,
    prix: 13500,
    carburant: "Essence",
    transmission: "Manuelle",
    description: "Citadine récente, faible kilométrage, idéale pour la ville. Garantie 12 mois incluse.",
    image: ""
  },
  {
    marque: "Volkswagen",
    modele: "Golf VII",
    version: "1.6 TDI 115 Confortline",
    annee: 2017,
    kilometrage: 98000,
    prix: 14900,
    carburant: "Diesel",
    transmission: "Manuelle",
    description: "Berline compacte économique et agréable. Distribution récente, contrôle technique vierge.",
    image: ""
  }
];
