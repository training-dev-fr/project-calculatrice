const display = document.querySelector(".display");


let currentValue = '';

document.querySelectorAll("[data-number]").forEach(button => {

  button.addEventListener("click", () => {

    currentValue += button.textContent;

    display.textContent = currentValue;
    
  });
});


// mettre les opérateurs dans le display

document.querySelectorAll("[data-operator]").forEach(button => {
    `
    `
  button.addEventListener("click", () => {

    if (!currentValue || currentValue.includes("+") || currentValue.includes("-") || currentValue.includes("*") || currentValue.includes("/")) {
      return;
    }

 
    currentValue += button.textContent;
    display.textContent = currentValue;

  });
});

display.textContent = "0";
