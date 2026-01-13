let checkbox = document.getElementById('cgu');
let bouton = document.getElementById('btnSubmit');

checkbox.addEventListener('change', function() {
    let cguCheck = checkbox.checked;

    if (cguCheck) {
        bouton.disabled = false;
    }
    else {
        bouton.disabled = true;
    }
});
