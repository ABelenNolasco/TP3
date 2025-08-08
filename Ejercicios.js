//Has hecho una compra y sabes el precio del producto ($300) y su iva (21%). Haz//
// un script que te calcule el precio total que vas a pagar por tu compra.
//

function precioTotal(precio){
    const iva = 0.21;
    let total= precio + (precio * iva);
    console.log("Pagarás:" + total)
}

precioTotal(300);

//En una variable tienes el lado de un cuadrado, 
// debes escribir un programa que te calcule el área y el perímetro del cuadrado.//

//function areaPerimetro(lado){
  //  let area= lado * lado;
    //let perimetro= lado * 4
    //console.log("El área del cuadrado es" + area + " y su perimetro es " + perimetro);
//}
//areaPerimetro(parseFloat(prompt("Ingrese cuanto vale el lado del cuadrado")));

//Un poco de interactividad. En este ejercicio debes escribir un programa que lea
//el nombre del usuario y salude con un "Hola" seguido del nombre del usuario//

function saludar(nombre){
    console.log("Hola" + nombre);
}
let nombre= prompt("¿Cuál es tu nombre?");

//Pedir al usuario que teclee tres números enteros y el script mostrará como
//resultado el valor promedio de los tres.//

function promedio(n1, n2, n3){
    promedio=(n1+n2+n3)/3
    console.log("El promedio es:" + promedio);
}
let n1= parseInt(prompt("Ingrese el primer número"));
let n2= parseInt(prompt("Ingrese el segundo número"));
let n3= parseInt(prompt("Ingrese el tercer número"));      
promedio(n1, n2, n3);

//Escribe un programa que solicite al usuario ingresar el número de litros de nafta
//consumidos por su coche, luego le pide el número de kilómetros recorridos. El
//script debe mostrar el consumo de combustible por kilómetro.

function consumoCombustible(litros, kilometros){
    let consumo= litros / kilometros;
    console.log("Usted consume " + consumo + " litros por kilómetro.");
}   
let litros= parseFloat(prompt("Ingrese los liros consumidos"));
let kilometros= parseFloat(prompt("Ingrese los kilómetros recorridos"));
consumoCombustible(litros, kilometros);






