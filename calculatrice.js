const display = document.querySelector(".display");


let currentValue = '';

document.querySelectorAll("[data-number]").forEach(button => {

  button.addEventListener("click", () => {

    currentValue += button.textContent;

    display.textContent = currentValue;
    
  });
});

document.querySelectorAll("[data-operator]").forEach(button => {

  button.addEventListener("click", () => {

    currentValue += button.textContent;

    display.textContent = currentValue;
    
  });
});

display.textContent = "0";
