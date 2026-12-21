// Réécrit dans mesure.html les valeurs et blocs marqués, depuis mesure-donnees.js, avec les fonctions de mesure.js :
// les chiffres écrits dans le HTML (lecture sans JavaScript, moteurs de recherche) restent ceux des données.
// Usage : node _outils/cuire-mesure.js <dossier du site>   (sans argument : le dossier parent de _outils)
// Dossier « _outils » : exclu par Jekyll, donc jamais publié par GitHub Pages.
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'mesure-donnees.js'), 'utf8'), ctx);
const d = ctx.window.MESURE;
const api = require(path.join(dir, 'mesure.js'));
const f = path.join(dir, 'mesure.html');
let h = fs.readFileSync(f, 'utf8');
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
// Les blocs d'abord (un bloc peut contenir des valeurs marquées), puis les valeurs.
// Un bloc ne contient jamais un élément de même nom que lui (fermeture non gourmande).
const blocs = { 'agents-periode': api.periodeAgents, 'mois-clos': api.moisClos, 'corrections': api.corrections, 'tete-titre': api.teteTitre, 'tete-jours': api.teteJours, 'prorata': api.prorata, 'abonnement': api.abonnement, 'jean': api.jean, 'par-mois': api.parMois, 'g-mois': x => api.graphique(x, 'mois'), 'g-jour': x => api.graphique(x, 'jour'), 'g-eau': x => api.graphique(x, 'eau') };
h = h.replace(/(<(tbody|div|span|p|h2)(?=[\s>])([^>]*) data-mesure-bloc="([^"]+)">)[\s\S]*?(<\/\2>)/g, (m, a, tag, attrs, nom, b) => {
  if (!blocs[nom]) throw new Error('bloc inconnu ' + nom); return a + blocs[nom](d) + b; });
h = h.replace(/(<span data-mesure="([^"]+)">)[^<]*(<\/span>)/g, (m, a, chemin, b) => {
  const v = api.valeur(d, chemin); if (v == null) throw new Error('chemin inconnu ' + chemin); return a + esc(v) + b; });
fs.writeFileSync(f, h);
console.log('cuit');
