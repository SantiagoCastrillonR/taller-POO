function Computador(marca, procesador, ram, precio) {
  this.marca = marca;           
  this.procesador = procesador; 
  this.ram = ram;                
  this.precio = precio;          
}

const computador1 = new Computador("HP", "Intel i5", 8, 1600000);
const computador2 = new Computador("Dell", "Intel i7", 16, 2200000);
const computador3 = new Computador("Asus", "AMD Ryzen 7", 12, 1840000);
 
console.log("-Inventario de Computadores-");
console.log(computador1);
console.log(computador2);
console.log(computador3);
 
