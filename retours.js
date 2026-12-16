/*
    Questionnaire de retour (Notion) chargé au clic seulement.
    - [data-questionnaire] porte l'adresse d'intégration du formulaire.
    - [data-afficher] : bouton qui insère le formulaire ; avant le clic,
      la page ne charge rien de Notion et ne dépose aucun cookie.
    - Le lien « Ouvrir dans un nouvel onglet » est le repli (sans JavaScript,
      ou si le navigateur bloque le formulaire intégré).
*/
(function () {
    'use strict';
    document.querySelectorAll('[data-questionnaire]').forEach(function (bloc) {
        var bouton = bloc.querySelector('[data-afficher]');
        if (!bouton) { return; }
        bouton.addEventListener('click', function () {
            var cadre = document.createElement('iframe');
            cadre.src = bloc.getAttribute('data-questionnaire');
            cadre.title = 'Questionnaire de retour sur la séance';
            cadre.setAttribute('loading', 'eager');
            var rappel = bloc.querySelector('.rappel-cookies');
            (rappel || bouton.parentNode).after(cadre);
            bouton.remove();
            cadre.focus();
        });
    });
}());
