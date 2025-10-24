// Sélectionner les éléments du DOM
const numberButtons = document.querySelectorAll('[data-number]');
const display = document.getElementById('display');
const operatorButtons = document.querySelectorAll('[data-operator]');
// const clearButton = document.querySelector('.clear');
// const equalsButton = document.querySelector('.equals');

// Variable pour le calcul
let number1 = '0';
let number2 = '';
let operator = '';

// Afficher les chiffres
function showDisplay(value) {
    display.innerHTML = value;
}

// Ajout d'un event sur les bouttons 
numberButtons.forEach(button => {
    button.addEventListener('click', function() {
        const number = this.getAttribute('data-number');
        if (number1 === '0') {
            number1 = number;
        } else {
            number1 = number1 + number;
        }
        
        showDisplay(number1);
    });
});

// Ajout d'un event sur les opérateurs
operatorButtons.forEach(button => {
    button.addEventListener('click', function() {
        const selectedOperator = this.getAttribute('data-operator');
        number2 = number1;
        operator = selectedOperator;
        number1 = '0';
        
        showDisplay(`${number1} ${operator}`);
    });
});

    showDisplay(number1);
