/**
 * Chiffres de la page « J’utilise l’IA et j’en estime le coût » (mesure.html).
 * Une seule source : mesure.js en tire les chiffres, les tableaux et les graphiques de la page.
 * Régénéré chaque matin par un script hors du dépôt ; après « window.MESURE = », un objet JSON valide seulement.
 * Règle d'arrondi (Impact, 16 déc. 2026) : chaque mois arrondi vers le bas ; km = CO₂e affiché / facteur_km,
 * arrondi vers le bas à l'unité ; cumul = somme des cellules affichées.
 * agents : part du CO₂e portée par les agents spécialisés, sur la période debut-fin (le mois en cours, ou le dernier mois clos).
 * en_cours : le mois en cours (un seul, le dernier ; absent le 1er du mois) ; partiel : mois suivi sur une partie de ses jours.
 * ecologits : version des coefficients ; abonnement : montant du mois de tête (mois en cours, sinon dernier mois clos).
 * jean_l : litres d'eau consommée pour produire un jean, du coton à la vente (ACV Levi's 501, 2015) ; jean_pct = eau_l affichée × 100 / jean_l,
 * arrondi vers le bas à l'unité (mois et cumul ; la page montre le dernier mois clos et le cumul).
 * corrections : rubrique « Corrections » ; chemin « AAAA-MM.champ » ou « cumul.champ » ; un mois clos publié ne change que par une entrée ici.
 */
window.MESURE = {
 "maj": "2026-12-31",
 "methode": "bas EcoLogits, relus exclus, arrondi vers le bas",
 "ecologits": "0.11.3",
 "facteur_km": 0.142,
 "jean_l": 2922,
 "abonnement": {"mois": "2026-12", "eur": 90.00},
 "mois": [
  {"mois": "2026-10", "debut": "2026-10-17", "fin": "2026-10-31", "jours": 15, "partiel": true, "en_cours": false, "co2e_kg": 2.7, "km": 19, "eau_l": 22, "jean_pct": 0, "eur": 8.70, "co2e_kg_par_jour": 0.18, "eau_l_par_jour": 1.4},
  {"mois": "2026-11", "debut": "2026-11-01", "fin": "2026-11-30", "jours": 30, "partiel": false, "en_cours": false, "co2e_kg": 20.5, "km": 144, "eau_l": 164, "jean_pct": 5, "eur": 36.29, "co2e_kg_par_jour": 0.68, "eau_l_par_jour": 5.4},
  {"mois": "2026-12", "debut": "2026-12-01", "fin": "2026-12-31", "jours": 31, "partiel": false, "en_cours": false, "co2e_kg": 36.1, "km": 254, "eau_l": 290, "jean_pct": 9, "eur": 90.00, "co2e_kg_par_jour": 1.16, "eau_l_par_jour": 9.3}
 ],
 "agents": {"debut": "2026-12-01", "fin": "2026-12-31", "part_pct": 51},
 "cumul": {"debut": "2026-10-17", "fin": "2026-12-31", "jours": 76, "co2e_kg": 59.3, "km": 417, "eau_l": 476, "jean_pct": 16, "eur": 134.99},
 "corrections": [
  {"date": "2026-12-16", "changements": [
   {"chemin": "2026-10.eur", "libelle": "octobre 2026, part d’abonnement,", "ancien": 8.71, "nouveau": 8.70},
   {"chemin": "2026-11.eur", "libelle": "novembre 2026, part d’abonnement,", "ancien": 36.30, "nouveau": 36.29},
   {"chemin": "cumul.eur", "libelle": "cumul de la part d’abonnement,", "ancien": 91.46, "nouveau": 91.44}],
   "raison": "la règle d’arrondi vers le bas, adoptée le 16 décembre, n’avait pas été appliquée à ces mois."}
 ]
};
