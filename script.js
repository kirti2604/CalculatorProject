const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (value === "C") {
      expression = "";
    } else if (value === "DEL") {
      expression = expression.slice(0, -1);
    } else if (value === "=") {
      try {
        expression = eval(expression.replace(/%/g, "/100")).toString();
      } catch {
        expression = "Error";
      }
    } else {
      expression += value;
    }

    display.value = expression;
  });
});
