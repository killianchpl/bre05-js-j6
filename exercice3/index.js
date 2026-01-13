let champTexte = document.getElementById('texte');
let champSelect = document.getElementById('choix');
let champTextarea = document.getElementById('message');

champTexte.addEventListener('change', function() {
    let valeur = champTexte.value;
    console.log('Texte :', valeur);
});

champSelect.addEventListener('change', function() {
    let valeur = champSelect.value;
    console.log('Choix :', valeur);
});

champTextarea.addEventListener('change', function() {
    let valeur = champTextarea.value;
    console.log('Message :', valeur);
});
