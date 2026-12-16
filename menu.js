/*
    Menu « Le labo » de l'en-tête : un bouton qui déplie ses liens.
    - aria-expanded sur le bouton, la liste (aria-controls) porte hidden quand elle est repliée.
    - Échap referme et rend le focus au bouton ; un clic ou le focus hors du menu le referme.
    - Sans JavaScript, la liste reste repliée : les mêmes liens sont au pied de page.
*/
(function () {
    'use strict';
    document.querySelectorAll('.labo-bouton').forEach(function (bouton) {
        var liste = document.getElementById(bouton.getAttribute('aria-controls'));
        var bloc = bouton.parentNode;
        if (!liste) return;
        function ouvrir(oui) {
            bouton.setAttribute('aria-expanded', oui ? 'true' : 'false');
            liste.hidden = !oui;
        }
        bouton.addEventListener('click', function () {
            ouvrir(bouton.getAttribute('aria-expanded') !== 'true');
        });
        bloc.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && bouton.getAttribute('aria-expanded') === 'true') {
                ouvrir(false);
                bouton.focus();
            }
        });
        bloc.addEventListener('focusout', function (e) {
            if (e.relatedTarget && !bloc.contains(e.relatedTarget)) ouvrir(false);
        });
        document.addEventListener('click', function (e) {
            if (!bloc.contains(e.target)) ouvrir(false);
        });
    });
})();
