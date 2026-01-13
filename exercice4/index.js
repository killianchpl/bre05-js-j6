let formulaire = document.getElementById('signup-form');
let champPassword = document.getElementById('password');
let champConfirm = document.getElementById('confirm_password');

formulaire.addEventListener('submit', function(e) {
    e.preventDefault();

    let password = champPassword.value;
    let confirmPassword = champConfirm.value;

    if (password === confirmPassword) {
        champPassword.classList.remove('invalid');
        champConfirm.classList.remove('invalid');
        champPassword.classList.add('valid');
        champConfirm.classList.add('valid');
    }
    else {
        champPassword.classList.remove('valid');
        champConfirm.classList.remove('valid');
        champPassword.classList.add('invalid');
        champConfirm.classList.add('invalid');
    }
});
