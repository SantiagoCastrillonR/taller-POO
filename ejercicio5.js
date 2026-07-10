const prompt = require("prompt-sync")();
 
function Vehiculo(marca, modelo, año, combustible, precio) {
  this.marca = marca;
  this.modelo = modelo;
  this.año = año;
  this.combustible = combustible;
  this.precio = precio;
 
  // metodo 1: solo muestra
  this.mostrarInfo = function () {
    console.log( `Marca: ${this.marca} | Modelo: ${this.modelo} | Año: ${this.año} | Combustible: ${this.combustible}% | Precio: $${this.precio}` );
  };
 
  // metodo 2: modifica combustible
  this.recargarCombustible = function (porcentaje) {
    this.combustible = this.combustible + porcentaje;
    console.log(`${this.marca} ${this.modelo} recargó combustible: ${this.combustible}%.`);
  };
 
  // metodo 3: aplica un descuento al precio.
  this.aplicarDescuento = function (porcentajeDescuento) {
    const descuento = this.precio * (porcentajeDescuento / 100);
    this.precio = this.precio - descuento;
    console.log(`${this.marca} ${this.modelo} tiene nuevo precio con descuento: $${this.precio}`);
  };
}
 
const vehiculos = []; // investigando, senti necesario crear el arrgledo de vehiculos para almacenar todos los vehiculos que se puedan ingresar 
 
const respuesta = prompt("¿Desea ingresar nuevos datos? (si/no): ");
 
if (respuesta === "si") {
  let seguirAgregando = true; 
  let contador = 1;
 
  while (seguirAgregando) {
    console.log(`\n-Datos del vehículo ${contador}-`);
    const marca = prompt("Marca: ");
    const modelo = prompt("Modelo: ");
    const año = prompt("Año: ");
    const combustible = Number(prompt("Nivel de combustible: "));
    const precio = Number(prompt("Precio: "));
 
    vehiculos.push(new Vehiculo(marca, modelo, año, combustible, precio));
    contador++;
 
    const otro = prompt("\n¿Desea ingresar otro vehículo? (si/no): ");
    if (otro !== "si") {
      seguirAgregando = false;
    }
  }
} else {
  console.log("\nNo se ingresaron nuevos datos."); 
}
 
// estado inicial.
console.log("\n-Información inicial-");
for (let i = 0; i < vehiculos.length; i++) {
  vehiculos[i].mostrarInfo();
}
 
// Para no crear otro prompt, puse que los pares se modifican en combustible por eso el "i % 2 === 0", y el resto tienen descuento 
console.log("\n-Acciones-");
for (let i = 0; i < vehiculos.length; i++) {
  if (i % 2 === 0) {
    vehiculos[i].recargarCombustible(30); 
  } else {
    vehiculos[i].aplicarDescuento(10);    
  }
}
 
// estado modificado 
console.log("\n-Estado modificado vehículos-");
for (let i = 0; i < vehiculos.length; i++) {
  vehiculos[i].mostrarInfo();
}