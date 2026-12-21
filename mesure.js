/*
    Page « J’utilise l’IA et j’en estime le coût » (mesure.html) : chiffres, tableaux et graphiques
    tirés de mesure-donnees.js (window.MESURE).

    Le HTML garde les chiffres écrits (moteurs de recherche, page sans JavaScript) ; ce script les
    réécrit depuis les données au chargement : les blocs d'abord, puis les valeurs. Marqueurs du HTML :
    - [data-mesure="chemin"] : une valeur. Chemins : maj ; en_cours.<champ> (le mois marqué en_cours) ;
      tete.<champ> (le mois en cours, ou le dernier mois clos s'il n'y en a pas : le 1er du mois) ;
      cumul.<champ> ; agents.part_pct ; jean_l ; champs calculés : jours_du_mois. Format d'après le nom : *_kg 1 décimale,
      eur 2 décimales, co2e_kg_par_jour 2 décimales, eau_l_par_jour 1 décimale, km, eau_l, jean_l, jean_pct et jours entiers,
      debut, fin et maj en date.
    - [data-mesure-bloc="agents-periode"] (span), "mois-clos" (tbody), "par-mois" (tbody), "g-mois", "g-jour" et "g-eau" (graphiques SVG),
      "corrections" (div, une entrée par date), "tete-titre" (h2), "tete-jours" (span), "prorata" (p),
      "abonnement" (span), "jean" (p, l'équivalent eau du dernier mois clos et du cumul) :
      contenu remplacé en entier.
    Les mêmes fonctions tournent sous Node (module.exports) : _outils/cuire-mesure.js réécrit le HTML
    entre les marqueurs sans navigateur (dossier en « _ », non publié par GitHub Pages).
    Graphiques : barres verticales, axe à 0, valeur écrite sur chaque barre ; mois partiels hachurés
    et étiquetés. Jamais d'axe tronqué, de double échelle, de courbe entre les mois ni de barre min-max.
*/
(function (racine) {
    'use strict';

    var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    var NBSP = ' ';
    var AST = '<a class="ast" href="#au-moins">*<span class="sr"> (définition)</span></a>';

    function nombre(n, dec) {
        var s = Number(n).toFixed(dec).split('.');
        var ent = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
        return s[1] ? ent + ',' + s[1] : ent;
    }
    function date(iso) {
        var p = iso.split('-'), j = parseInt(p[2], 10);
        return (j === 1 ? '1er' : String(j)) + NBSP + MOIS[parseInt(p[1], 10) - 1] + ' ' + p[0];
    }
    // « 1<sup>er</sup> décembre 2026 » : la date en HTML, l'ordinal en exposant
    function dateSup(iso) { return date(iso).replace(/^1er/, '1<sup>er</sup>'); }
    function capitale(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    function nomDuMois(m) { var p = m.mois.split('-'); return capitale(MOIS[parseInt(p[1], 10) - 1]) + ' ' + p[0]; }
    function joursDuMois(m) { var p = m.mois.split('-'); return new Date(Date.UTC(+p[0], +p[1], 0)).getUTCDate(); }
    function echap(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

    function formater(champ, v) {
        if (champ === 'debut' || champ === 'fin' || champ === 'maj') return date(v);
        if (champ === 'co2e_kg_par_jour') return nombre(v, 2);
        if (champ === 'part_pct') return nombre(v, 0);
        if (champ === 'eau_l_par_jour') return nombre(v, 1);
        if (/_kg$/.test(champ)) return nombre(v, 1);
        if (champ === 'eur') return nombre(v, 2);
        return nombre(v, 0);
    }
    function enCours(d) { return d.mois.filter(function (m) { return m.en_cours; })[0]; }
    // bloc de tête : le mois en cours ; le 1er du mois (aucun jour écoulé), le dernier mois clos
    function tete(d) { return enCours(d) || d.mois[d.mois.length - 1]; }
    function valeur(d, chemin) {
        var p = chemin.split('.');
        if (p.length === 1) return formater(p[0], d[p[0]]);
        var objet = p[0] === 'cumul' ? d.cumul : p[0] === 'agents' ? d.agents : p[0] === 'tete' ? tete(d) : enCours(d);
        if (!objet) return null;
        if (p[1] === 'jours_du_mois') return String(joursDuMois(objet));
        return formater(p[1], objet[p[1]]);
    }

    // le dernier mois clos (le mois avant le mois en cours ; le 1er du mois, le dernier mois des données)
    function dernierClos(d) { var c = d.mois.filter(function (m) { return !m.en_cours; }); return c[c.length - 1]; }

    // équivalent eau (Journal du 18 déc. 2026) : part de l'eau consommée pour fabriquer un jean, dernier mois clos et cumul.
    // jean_pct est calculé par le script quotidien (arrondi vers le bas, sur les litres affichés) : la page ne fait que l'écrire.
    function jean(d) {
        var m = dernierClos(d), c = d.cumul;
        // données sans l'équivalent (fichier d'avant le 21 déc. 2026) : bloc vide, que le contrôle 8 du script refuse
        if (!m || m.jean_pct == null || c.jean_pct == null) return '';
        return 'En ' + MOIS[+m.mois.split('-')[1] - 1] + ', mon usage de l’IA a consommé au moins ' + nombre(m.eau_l, 0) + NBSP + 'L d’eau' + NBSP + ': ' +
            'au moins ' + nombre(m.jean_pct, 0) + NBSP + '% de l’eau consommée pour fabriquer un jean. ' +
            'Depuis ' + MOIS[+c.debut.split('-')[1] - 1] + ', au moins ' + nombre(c.eau_l, 0) + NBSP + 'L' + NBSP + ': au moins ' + nombre(c.jean_pct, 0) + NBSP + '% d’un jean.';
    }

    // mois clos : du plus récent au plus ancien
    function moisClos(d) {
        return d.mois.filter(function (m) { return !m.en_cours; }).slice().reverse().map(function (m) {
            var debutTardif = m.partiel && m.debut.slice(-2) !== '01';
            var nom = nomDuMois(m) + (debutTardif ? ' (à partir du ' + parseInt(m.debut.slice(-2), 10) + ')' : '');
            return '<tr role="row"><th scope="row" role="rowheader">' + nom + '</th>' +
                '<td role="cell" data-label="CO₂e">au moins' + AST + ' ' + nombre(m.co2e_kg, 1) + NBSP + 'kg (au moins ' + nombre(m.km, 0) + NBSP + 'km en voiture)</td>' +
                '<td role="cell" data-label="Eau">au moins' + AST + ' ' + nombre(m.eau_l, 0) + NBSP + 'L</td>' +
                '<td role="cell" data-label="Part d’abonnement">' + nombre(m.eur, 2) + NBSP + '€</td></tr>';
        }).join('');
    }

    function jours(n) { return n + NBSP + (n > 1 ? 'jours' : 'jour'); }
    function precision(m) {
        if (m.en_cours) return jours(m.jours) + ', mois en cours';
        if (m.partiel) return jours(m.jours);
        return '';
    }

    function teteTitre(d) {
        var m = enCours(d);
        if (m && m.debut === m.fin) return 'Le mois en cours (le ' + dateSup(m.fin) + ')';
        if (m) return 'Le mois en cours (du 1<sup>er</sup> au ' + date(m.fin) + ')';
        return 'Le dernier mois clos (' + nomDuMois(tete(d)).toLowerCase() + ')';
    }
    // « (16 jours sur 31) » pour un mois suivi en partie ; rien pour un mois clos entier
    function teteJours(d) {
        var m = tete(d), n = joursDuMois(m);
        return m.jours < n ? ' (' + jours(m.jours) + ' sur' + NBSP + n + ')' : '';
    }
    function prorata(d) {
        var m = enCours(d), premier = d.mois[0];
        var s = 'Pour le mois en cours, je ne compte l’abonnement que pour les jours écoulés' +
            (m ? ' (<span data-mesure="en_cours.jours">' + m.jours + '</span>' + NBSP + 'sur' + NBSP + '<span data-mesure="en_cours.jours_du_mois">' + joursDuMois(m) + '</span>)' : '') +
            '. Je compte les jours du calendrier, pas les jours travaillés' + NBSP + ': l’abonnement court aussi le week-end, même si je ne travaille pas. ' +
            'L’empreinte, elle, est celle de ces mêmes jours, sans prorata' + NBSP + ': c’est ce qui a été consommé.';
        if (premier.partiel && premier.debut.slice(-2) !== '01')
            s += ' ' + nomDuMois(premier) + ', premier mois suivi, est compté à partir du ' + parseInt(premier.debut.slice(-2), 10) + '.';
        return s;
    }
    // mois en cours : l'abonnement en vigueur (« 90 € par mois en décembre ») ;
    // dernier mois clos : sa facture réelle, toutes formules (« 37,20 € en novembre 2026 »)
    function abonnement(d) {
        var a = d.abonnement, p = a.mois.split('-'), montant = nombre(a.eur, a.eur % 1 ? 2 : 0) + ' €';
        return enCours(d) ? montant + ' par mois en ' + MOIS[+p[1] - 1] : montant + ' en ' + MOIS[+p[1] - 1] + ' ' + p[0];
    }

    // valeurs des deux graphiques, dans l'ordre du temps
    function parMois(d) {
        return d.mois.map(function (m) {
            var pr = precision(m);
            return '<tr role="row"><th scope="row" role="rowheader">' + nomDuMois(m) + (pr ? ' (' + pr + ')' : '') + '</th>' +
                '<td role="cell" data-label="Jours suivis">' + m.jours + '</td>' +
                '<td role="cell" data-label="CO₂e par mois">' + nombre(m.co2e_kg, 1) + NBSP + 'kg</td>' +
                '<td role="cell" data-label="CO₂e par jour, en moyenne">' + nombre(m.co2e_kg_par_jour, 2) + NBSP + 'kg</td>' +
                '<td role="cell" data-label="Eau par jour, en moyenne">' + nombre(m.eau_l_par_jour, 1) + NBSP + 'L</td></tr>';
        }).join('');
    }

    // période de la part des agents : « En novembre 2026 » pour un mois entier, « Le 1er décembre » pour un seul jour,
    // sinon « Du 1er au 16 décembre »
    function periodeAgents(d) {
        var a = d.agents, p = a.debut.split('-'), q = a.fin.split('-');
        var dj = parseInt(p[2], 10), fj = parseInt(q[2], 10);
        var finDuMois = new Date(Date.UTC(+q[0], +q[1], 0)).getUTCDate();
        if (dj === 1 && fj === finDuMois && p[1] === q[1] && p[0] === q[0]) return 'En ' + MOIS[+p[1] - 1] + ' ' + p[0];
        var j = function (n) { return n === 1 ? '1<sup>er</sup>' : String(n); };
        if (a.debut === a.fin) return 'Le ' + j(dj) + NBSP + MOIS[+q[1] - 1];
        var debut = j(dj) + (p[1] !== q[1] ? NBSP + MOIS[+p[1] - 1] : '');
        return 'Du ' + debut + ' au ' + j(fj) + NBSP + MOIS[+q[1] - 1];
    }

    // rubrique « Corrections » : une entrée par date, lue aussi par le script mensuel (mesure-donnees.js, « corrections »)
    function unite(chemin) {
        var c = chemin.split('.').pop();
        return c === 'eur' ? '€' : /_kg$/.test(c) ? 'kg' : c === 'eau_l' ? 'L' : c === 'km' ? 'km' : '';
    }
    function corrections(d) {
        var c = d.corrections || [];
        if (!c.length) return '<p>Aucune correction à ce jour.</p>';
        return c.map(function (e) {
            var ch = e.changements.map(function (x) {
                var champ = x.chemin.split('.').pop(), u = unite(x.chemin);
                return echap(x.libelle) + ' ' + formater(champ, x.ancien) + (u ? NBSP + u : '') + ' devient ' + formater(champ, x.nouveau) + (u ? NBSP + u : '');
            }).join(NBSP + '; ');
            return '<p class="correction"><time datetime="' + echap(e.date) + '">' + date(e.date) + '</time>' + NBSP + ': ' + ch + '. Raison' + NBSP + ': ' + echap(e.raison) + '</p>';
        }).join('');
    }

    function pas(max) {
        var choix = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
        for (var i = 0; i < choix.length; i++) if (max / choix[i] <= 4) return choix[i];
        return Math.pow(10, Math.ceil(Math.log10(max / 4)));
    }

    function graphique(d, sorte) {
        var R = {
            mois: { champ: 'co2e_kg', dec: 1, unite: 'kg', alt: 'Barres, CO₂e par mois, en kilos : ' },
            jour: { champ: 'co2e_kg_par_jour', dec: 2, unite: 'kg', alt: 'Barres, CO₂e par jour en moyenne, en kilos : ' },
            eau: { champ: 'eau_l_par_jour', dec: 1, unite: 'L', alt: 'Barres, eau par jour en moyenne, en litres : ' }
        }[sorte];
        var champ = R.champ, dec = R.dec;
        var id = 'g-' + sorte;
        var W = 360, H = 270, g = 38, dr = 6, h = 26, b = 70;
        var pw = W - g - dr, ph = H - h - b;
        var max = Math.max.apply(null, d.mois.map(function (m) { return m[champ]; }));
        var st = pas(max), haut = Math.ceil(max / st - 1e-9) * st;
        if (haut <= 0) haut = st;
        var y = function (v) { return h + ph - (v / haut) * ph; };
        var n = d.mois.length, fente = pw / n, lb = Math.min(58, fente * 0.6);
        var plusieursAnnees = d.mois[0].mois.slice(0, 4) !== d.mois[n - 1].mois.slice(0, 4);
        var alt = [];
        var s = '<defs><pattern id="' + id + '-h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
            '<rect width="7" height="7" class="g-fond"/><rect width="3" height="7" class="g-trait"/></pattern></defs>';
        // graduations
        for (var t = 0; t <= haut + 1e-9; t += st) {
            var yy = y(t).toFixed(1);
            s += '<line x1="' + g + '" x2="' + (W - dr) + '" y1="' + yy + '" y2="' + yy + '" class="' + (t === 0 ? 'g-axe' : 'g-grille') + '"/>';
            s += '<text x="' + (g - 6) + '" y="' + yy + '" dy=".35em" text-anchor="end" class="g-grad">' + nombre(t, st < 1 ? (st < 0.5 || st === 0.25 ? 2 : 1) : 0) + '</text>';
        }
        d.mois.forEach(function (m, i) {
            var v = m[champ], cx = g + fente * (i + 0.5), x = cx - lb / 2, yv = y(v);
            var p = m.mois.split('-'), nom = capitale(MOIS[+p[1] - 1]) + (plusieursAnnees ? ' ' + p[0] : '');
            var partiel = m.partiel || m.en_cours;
            s += '<rect x="' + x.toFixed(1) + '" y="' + yv.toFixed(1) + '" width="' + lb.toFixed(1) + '" height="' + (h + ph - yv).toFixed(1) + '" class="' + (partiel ? 'g-barre g-partiel' : 'g-barre') + '"' + (partiel ? ' style="fill:url(#' + id + '-h)"' : '') + '/>';
            s += '<text x="' + cx.toFixed(1) + '" y="' + (yv - 7).toFixed(1) + '" text-anchor="middle" class="g-val">' + nombre(v, dec) + '</text>';
            s += '<text x="' + cx.toFixed(1) + '" y="' + (h + ph + 20) + '" text-anchor="middle" class="g-mois">' + nom + '</text>';
            if (m.en_cours) {
                s += '<text x="' + cx.toFixed(1) + '" y="' + (h + ph + 38) + '" text-anchor="middle" class="g-note">' + jours(m.jours) + ',</text>';
                s += '<text x="' + cx.toFixed(1) + '" y="' + (h + ph + 54) + '" text-anchor="middle" class="g-note">mois en cours</text>';
            } else if (m.partiel) {
                s += '<text x="' + cx.toFixed(1) + '" y="' + (h + ph + 38) + '" text-anchor="middle" class="g-note">' + jours(m.jours) + '</text>';
            }
            var pr = precision(m);
            alt.push(MOIS[+p[1] - 1] + ' ' + p[0] + (pr ? ' (' + pr + ')' : '') + ' : au moins ' + nombre(v, dec) + ' ' + R.unite);
        });
        var titre = R.alt + alt.join(' ; ') + '. Mois partiels hachurés.';
        return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-labelledby="' + id + '-t" class="graphique-svg">' +
            '<title id="' + id + '-t">' + echap(titre) + '</title>' + s + '</svg>';
    }

    var api = { valeur: valeur, moisClos: moisClos, parMois: parMois, graphique: graphique, periodeAgents: periodeAgents, corrections: corrections,
        teteTitre: teteTitre, teteJours: teteJours, prorata: prorata, abonnement: abonnement, jean: jean };

    if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

    var d = racine.MESURE;
    if (!d) return; // sans données, la page garde les chiffres écrits dans le HTML
    var blocs = { 'agents-periode': periodeAgents, 'mois-clos': moisClos, 'corrections': corrections, 'tete-titre': teteTitre, 'tete-jours': teteJours, 'prorata': prorata, 'abonnement': abonnement, 'jean': jean, 'par-mois': parMois, 'g-mois': function (x) { return graphique(x, 'mois'); }, 'g-jour': function (x) { return graphique(x, 'jour'); }, 'g-eau': function (x) { return graphique(x, 'eau'); } };
    document.querySelectorAll('[data-mesure-bloc]').forEach(function (el) {
        var f = blocs[el.getAttribute('data-mesure-bloc')];
        if (f) el.innerHTML = f(d);
    });
    document.querySelectorAll('[data-mesure]').forEach(function (el) {
        var v = valeur(d, el.getAttribute('data-mesure'));
        if (v !== null && v !== undefined) el.textContent = v;
    });
})(typeof window !== 'undefined' ? window : this);
