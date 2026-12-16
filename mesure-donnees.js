/**
 * Chiffres de la page « J’utilise l’IA et j’en estime le coût » (mesure.html).
 * Une seule source : mesure.js en tire les chiffres, les tableaux et les graphiques de la page.
 * Régénéré par le script mensuel (le 1er) ; ne garder sur la ligne « window.MESURE = » qu'un objet JSON valide.
 * Règle d'arrondi (Impact, 16 déc. 2026) : chaque mois arrondi vers le bas ; km = CO₂e affiché / facteur_km,
 * arrondi vers le bas à l'unité ; cumul = somme des cellules affichées.
 * agents : part du CO₂e portée par les agents spécialisés, sur la période debut-fin (le mois en cours, ou le dernier mois clos).
 * en_cours : le mois en cours (un seul, le dernier) ; partiel : mois suivi sur une partie de ses jours.
 */
window.MESURE = {
 "maj": "2026-12-16",
 "methode": "bas EcoLogits, relus exclus, arrondi vers le bas",
 "facteur_km": 0.142,
 "mois": [
  {"mois": "2026-10", "debut": "2026-10-17", "fin": "2026-10-31", "jours": 15, "partiel": true, "en_cours": false, "co2e_kg": 2.7, "km": 19, "eau_l": 22, "eur": 8.71, "co2e_kg_par_jour": 0.18, "eau_l_par_jour": 1.4},
  {"mois": "2026-11", "debut": "2026-11-01", "fin": "2026-11-30", "jours": 30, "partiel": false, "en_cours": false, "co2e_kg": 20.5, "km": 144, "eau_l": 164, "eur": 36.30, "co2e_kg_par_jour": 0.68, "eau_l_par_jour": 5.4},
  {"mois": "2026-12", "debut": "2026-12-01", "fin": "2026-12-16", "jours": 16, "partiel": true, "en_cours": true, "co2e_kg": 26.9, "km": 189, "eau_l": 216, "eur": 46.45, "co2e_kg_par_jour": 1.68, "eau_l_par_jour": 13.5}
 ],
 "agents": {"debut": "2026-12-01", "fin": "2026-12-16", "part_pct": 53},
 "cumul": {"debut": "2026-10-17", "fin": "2026-12-16", "jours": 61, "co2e_kg": 50.1, "km": 352, "eau_l": 402, "eur": 91.46}
};
