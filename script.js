const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;

        if (value === "C") {
            expression = "";
            screen.value = "";
            return;
        }

        if (value === "=") {
            try {
                expression = eval(expression);
                screen.value = expression;
            } catch {
                screen.value = "Erro";
                expression = "";
            }
            return;
        }

        expression += value;
        screen.value = expression;
    });
});