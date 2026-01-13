let champTexte = document.getElementById('texte');
let champCouleur = document.getElementById('couleur');
let divResultat = document.getElementById('resultat');

champTexte.addEventListener('input', function() {
    let valeur = champTexte.value;
    divResultat.textContent = valeur;
});

champCouleur.addEventListener('input', function() {
    let valeur = champCouleur.value;
    divResultat.style.backgroundColor = valeur;
});
