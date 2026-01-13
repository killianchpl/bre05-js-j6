let formulaire = document.getElementById('loginForm');

formulaire.addEventListener('submit', function(e) {
    e.preventDefault();

    let champUsername = document.getElementById('username');
    let champPassword = document.getElementById('password');

    let valeurUsername = champUsername.value;
    let valeurPassword = champPassword.value;

    console.log('Nom d\'utilisateur :', valeurUsername);
    console.log('Mot de passe :', valeurPassword);

    formulaire.submit();
});
