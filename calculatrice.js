// Sélectionner les éléments du DOM
const numberButtons = document.querySelectorAll('[data-number]');
const display = document.getElementById('display');
const operatorButtons = document.querySelectorAll('[data-operator]');
const clearButton = document.querySelector('.clear');
const equalsButton = document.querySelector('.equals');

// Variable pour le calcul
let currentValue = '0';
let previousValue = '';
let operator = '';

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

// Ajout d'un event sur les opérateurs
operatorButtons.forEach(button => {
    button.addEventListener('click', function() {
        const selectedOperator = this.getAttribute('data-operator');
        previousValue = currentValue;
        operator = selectedOperator;
        currentValue = '0';
        
        updateDisplay(`${previousValue} ${operator}` );
    });
});

        currentValue = result.toString();
        updateDisplay(currentValue);
        