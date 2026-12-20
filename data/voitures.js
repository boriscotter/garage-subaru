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
 *    image       : chemin d'une photo (ex : "assets/images/voitures/xv-2018.jpg")
 *                  ou "" pour un visuel coloré automatique. Déposez vos photos
 *                  dans le dossier "assets/images/voitures".
 *
 *  Pour RETIRER une annonce : supprimez tout son bloc { ... }, virgule comprise.
 *  Les annonces ci-dessous sont des EXEMPLES FICTIFS : remplacez-les.
 *  Les photos sont des illustrations libres de droits, pas les véhicules réels
 *  du stock. Leurs crédits sont dans la page credits.html.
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
    image: "assets/images/voitures/impreza-wrx-2008.jpg"
  },
  {
    marque: "Subaru",
    modele: "Forester",
    version: "2.0 XT turbo — AWD",
    annee: 2015,
    kilometrage: 112000,
    prix: 17490,
    carburant: "Essence",
    transmission: "Automatique",
    description: "Le SUV polyvalent par excellence, idéal famille et tous les terrains. Entretien suivi, factures disponibles.",
    image: "assets/images/voitures/forester-2015.jpg"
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
    image: "assets/images/voitures/xv-2018.jpg"
  },
  {
    marque: "Subaru",
    modele: "Outback",
    version: "2.0D — AWD",
    annee: 2013,
    kilometrage: 134000,
    prix: 15750,
    carburant: "Diesel",
    transmission: "Manuelle",
    description: "Grand break de voyage, confort et sécurité. Parfait pour tracter ou partir loin.",
    image: "assets/images/voitures/outback-2013.jpg"
  },
  {
    marque: "Renault",
    modele: "Clio V",
    version: "1.0 TCe 100 Experience",
    annee: 2020,
    kilometrage: 45000,
    prix: 13500,
    carburant: "Essence",
    transmission: "Manuelle",
    description: "Citadine récente, faible kilométrage, idéale pour la ville. Garantie 12 mois incluse.",
    image: "assets/images/voitures/clio-2020.jpg"
  },
  {
    marque: "Volkswagen",
    modele: "Golf VII",
    version: "VII facelift — TDI",
    annee: 2017,
    kilometrage: 98000,
    prix: 14900,
    carburant: "Diesel",
    transmission: "Manuelle",
    description: "Berline compacte économique et agréable. Distribution récente, contrôle technique vierge.",
    image: "assets/images/voitures/golf-2017.jpg"
  }
];
