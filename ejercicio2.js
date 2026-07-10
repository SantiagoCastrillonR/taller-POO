function Mascota(nombre, especie, edad, peso) {
  this.nombre = nombre;
  this.especie = especie;
  this.edad = edad;
  this.peso = peso;
 
  this.presentarse = function () {
    return `Soy ${this.nombre}, un ${this.especie} con ${this.edad} años y peso ${this.peso} kg.`;
  };
}
 
const mascota1 = new Mascota("Teito", "perro", 8, 8);
const mascota2 = new Mascota("Michi", "gato", 4, 4);
const mascota3 = new Mascota("Rocco", "perro", 10, 30);
 

console.log(mascota1.presentarse());
console.log(mascota2.presentarse());
console.log(mascota3.presentarse());
 