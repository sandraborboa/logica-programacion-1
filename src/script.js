// Funcion que valida si el input del usuario es un numero
function validateInput(promptText){
    while(true) {
        const input = prompt(promptText);
        const num = Number(input);

        if (!Number.isNaN(num)) { // Verifica si el input del usuario es un numero.
            return num;
        } else {
            alert("Please enter a number.")
        }
    }
};

function analizeNumbers(num1, num2, num3){
    let ascendingOrder;
    let descendingOrder;
    
    // Revisa que los numberos sean iguales
    if (num1 == num2 && num1 == num3) {
        console.log(`The numbers are all equal.`)
    } else {
        // Ordena los numeros
        const numbers = [num1, num2, num3];
        ascendingOrder = [...numbers].sort((a, b) => a - b);
        descendingOrder = [...numbers].sort((a, b) => b - a);

        console.log(`Ascending order: ${ascendingOrder}\nDescending order ${descendingOrder}`);
    }
}


let num1 = validateInput("Enter the first number: ");
let num2 = validateInput("Enter the second number: ");
let num3 = validateInput("Enter the third number: ");

analizeNumbers(num1, num2, num3);
