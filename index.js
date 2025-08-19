/* ejercicios TP1 */

/* alert("Hola compañeros de Rolling Code"); */


/* 1
 let usuario = prompt("Ingresa tu nombre:");
document.write("Hola, " + usuario);
 */


/* 2
 document.write(3 + 5); */


/* 3
let nombre = prompt("¿Cuál es tu nombre?");
document.write("Hola Mundo, " + nombre); */


/* 4
let nombre = prompt("¿Cuál es tu nombre?");
document.write("Hola Mundo, " + nombre); */


/* 5
let num1 = parseInt(prompt("Ingresa el primer número:"));
let num2 = parseInt(prompt("Ingresa el segundo número:"));
document.write("La suma es: " + (num1 + num2)); */

/* 6
let a = parseInt(prompt("Ingresa el primer número:"));
let b = parseInt(prompt("Ingresa el segundo número:"));
document.write("El mayor es: " + (a > b ? a : b)); */

/* 7 
let x = parseInt(prompt("Ingresa el primer número:"));
let y = parseInt(prompt("Ingresa el segundo número:"));
let z = parseInt(prompt("Ingresa el tercer número:"));
document.write("El mayor es: " + Math.max(x, y, z)); */

/* 8
 let n = parseInt(prompt("Ingresa un número:"));
document.write(n % 2 === 0 ? "Es divisible por 2" : "No es divisible por 2"); */

/* 9
 let frase = prompt("Escribe una frase:");
let vocales = "";
for (let i = 0; i < frase.length; i++) {
    let c = frase.charAt(i).toLowerCase();
    if ("aeiou".includes(c) && !vocales.includes(c)) {
        vocales += c + " ";
    }
}
document.write("Las vocales que aparecen son: " + vocales); */

/* 10 
let numero = parseInt(prompt("Ingresa un número:"));

if (numero % 2 === 0) {
    document.write("El " + numero + " es divisible por 2");
} else if (numero % 3 === 0) {
    document.write("El " + numero + " es divisible por 3");
} else if (numero % 5 === 0) {
    document.write("El " + numero + " es divisible por 5");
} else if (numero % 7 === 0) {
    document.write("El " + numero + " es divisible por 7");
} else {
    document.write("El " + numero + " no es divisible por 2, 3, 5 ni 7");
} */

/*  11

let num = parseInt(prompt("Ingresa un número:"));
let divisibles = [];

if (num % 2 === 0) divisibles.push(2);
if (num % 3 === 0) divisibles.push(3);
if (num % 5 === 0) divisibles.push(5);
if (num % 7 === 0) divisibles.push(7);

if (divisibles.length > 0) {
    document.write("El " + num + " es divisible por: " + divisibles.join(" y "));
} else {
    document.write("El " + num + " no es divisible por 2, 3, 5 ni 7");
} */