

let grados = prompt("Ingresa los grados Celsius:");

while (Number(grados) != entrada) {
    alert("Ingresa un numero.");
    entrada = prompt("Ingresa los grados Celsius:");
}

let celsius = Number(grados);

let kelvin = celsius + 273.15;
let fahrenheit = (celsius * 9/5) + 32;

console.log("Grados Kelvin: " + kelvin);
console.log("Grados Fahrenheit: " + fahrenheit);
