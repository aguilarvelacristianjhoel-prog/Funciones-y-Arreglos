//1. Calcular un programa en JS, que solicite nombre del vendedor y el monto de una venta
var nombre = prompt("Nombre del vendedor:");
var venta = prompt("Monto de la venta:");

alert("Vendedor: " + nombre + "\nVenta: " + venta);


//2. Crear una funcion tradicional para calcular el 5%  de comicion.
function comision(venta) {
    return venta * 5 / 100;
}
var venta = prompt("Ingrese la venta:");
alert("La comisión es: " + comision(venta));


//3. Crear una funcion flecha para calcular el total recibido
var venta = parseFloat(prompt("Ingrese la venta:"));
const total = (venta) => venta * 1.05;
alert("Total recibido: " + total(venta));


//4. Crear una funcion que para que reciba un collbac, que reciba venta y el calculo de la comision 
function calcular(venta, callback) {
    return callback(venta);
}
function comision(venta) {
    return venta * 5 / 100;
}
var venta = prompt("Ingrese la venta:");
alert("La comisión es: " + calcular(venta, comision));


//5. Mostrar el resultadocon alert y console.log 
function comision(venta) {
    return venta * 5 / 100;
}
var venta = prompt("Ingrese la venta:");
var resultado = comision(venta);
alert("La comisión es: " + resultado);
console.log("La comisión es: " + resultado);