/*
    Prise de rendez-vous avec Cal.com.
    - [data-rdv] : bouton qui ouvre le calendrier par-dessus la page.
    - Le script de Cal.com n'est chargé qu'au premier clic.
    - Le href du bouton pointe vers la page de réservation : c'est le repli
      si le JavaScript ne tourne pas. Il porte les paramètres utm_* qui disent
      d'où vient le clic ; la fenêtre intégrée reçoit les mêmes.
*/
(function () {
    'use strict';
    var CAL_LINK = 'bonimpact/appel-decouverte';
    var ORIGIN = 'https://app.cal.com';
    var ready = false;

    function charger() {
        if (ready) { return; }
        ready = true;
        (function (C, A, L) {
            var p = function (a, ar) { a.q.push(ar); };
            var d = C.document;
            C.Cal = C.Cal || function () {
                var cal = C.Cal;
                var ar = arguments;
                if (!cal.loaded) {
                    cal.ns = {};
                    cal.q = cal.q || [];
                    d.head.appendChild(d.createElement('script')).src = A;
                    cal.loaded = true;
                }
                if (ar[0] === L) {
                    var api = function () { p(api, arguments); };
                    var namespace = ar[1];
                    api.q = api.q || [];
                    if (typeof namespace === 'string') {
                        cal.ns[namespace] = cal.ns[namespace] || api;
                        p(cal.ns[namespace], ar);
                        p(cal, ['initNamespace', namespace]);
                    } else { p(cal, ar); }
                    return;
                }
                p(cal, ar);
            };
        })(window, ORIGIN + '/embed/embed.js', 'init');
        window.Cal('init', 'rdv', { origin: ORIGIN });
        window.Cal.ns.rdv('ui', {
            theme: 'light',
            // Couleurs de la charte (style.css) : mauve profond pour la marque,
            // encre et bleu foncé pour le texte, teintes pâles pour les fonds.
            cssVarsPerTheme: {
                light: {
                    'cal-brand': '#8A4C76',
                    'cal-brand-emphasis': '#7A4268',
                    'cal-brand-text': '#FFFFFF',
                    'cal-bg': '#FAFAF7',
                    'cal-bg-emphasis': '#EAEFDF',
                    'cal-bg-subtle': '#E3EDF5',
                    'cal-bg-muted': '#E3EDF5',
                    'cal-border': '#C9D7E5',
                    'cal-border-subtle': '#E3EDF5',
                    'cal-border-booker': '#C9D7E5',
                    'cal-text': '#1F3B4B',
                    'cal-text-emphasis': '#1F3B4B',
                    'cal-text-subtle': '#2E5368',
                    'cal-text-muted': '#2E5368'
                }
            },
            hideEventTypeDetails: false
        });
    }

    // Origine du clic : les paramètres utm_* du href du bouton (page et
    // emplacement, ex. utm_content=offres-offre-2) sont repris dans la
    // configuration de la fenêtre, que Cal.com enregistre avec la réservation
    // (https://cal.com/help/embedding/utm-tracking-embed). Rien d'autre n'est
    // transmis : ni l'adresse de la page, ni ses propres paramètres.
    function config(el) {
        var c = { layout: 'month_view' };
        var params = new URL(el.href, document.baseURI).searchParams;
        params.forEach(function (valeur, cle) {
            if (cle.indexOf('utm_') === 0) { c[cle] = valeur; }
        });
        return c;
    }

    document.querySelectorAll('[data-rdv]').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            charger();
            window.Cal.ns.rdv('modal', { calLink: CAL_LINK, config: config(el) });
        });
    });
})();
