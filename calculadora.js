const display = document.getElementById("display");
const buttons = document.querySelectorAll("#calculator button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const btnValue = button.textContent;

        if (button.id === "ac") {
            display.value = "";
        } 
        else if (button.id === "de") {
            display.value = display.value.slice(0, -1);
        } 
        else if (button.id === "=") {
            try {
                display.value = eval(display.value);
            } catch {
                display.value = "Error";
            }
        } 
        else {
            display.value += btnValue;
        }
    });
});
