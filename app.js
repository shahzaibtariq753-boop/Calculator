var input = document.querySelector(".display.input");
var result = document.querySelector(".display-result");
var buttons = document.querySelectorAll(".button button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.innerText.trim();

        if (value === "AC") {
            expression = "";
            input.value = "";
            result.value = "";
        }

        else if (value === "=") {
            try {
                result.value = eval(expression);
            } catch {
                result.value = "Error";
            }
        }

        else if (value === "÷") {
            expression += "/";
            input.value = expression;
        }

        else if (value === "×") {
            expression += "*";
            input.value = expression;
        }

        else if (button.classList.contains("backspace")) {
            expression = expression.slice(0, -1);
            input.value = expression;
        }

        else {
            expression += value;   // (, ), numbers, +, -, %, .
            input.value = expression;
        }
    });
});
