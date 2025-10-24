// Sélectionner les éléments du DOM
const numberButtons = document.querySelectorAll('[data-number]');
const display = document.getElementById('display');

// Variable pour le calcul
let currentValue = '0';

// Afficher les chiffres
function updateDisplay(value) {
    display.innerHTML = value;
}

// Ajout d'un event sur les bouttons 
numberButtons.forEach(button => {
    button.addEventListener('click', function() {
        const number = this.getAttribute('data-number');
        if (currentValue === '0') {
            currentValue = number;
        } else {
            currentValue = currentValue + number;
        }
        
        updateDisplay(currentValue);
    });
});
