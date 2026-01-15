// Funcion que valida si el input del usuario es un numero
function validateInput(promptText){
    let isValid = false;

    while(!isValid) {
        const input = prompt(promptText);
        const num = Number(input);

        if (!Number.isNaN(num)) { // Verifica si el input del usuario es un numero.
            isValid = true;
        } else {
            alert("Input incorrecto :( Ingresa un número.")
        }

        return num;
    }
};


let num1 = validateInput("Introduce el primer número: ");
let num2 = validateInput("Introduce el segundo número: ");
let num3 = validateInput("Introduce el tercer número: ");

console.log(num1);