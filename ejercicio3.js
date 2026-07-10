function Estudiante(nombre, curso, promedio) {
  this.nombre = nombre;
  this.curso = curso;
  this.promedio = promedio;

  this.aprobado = this.promedio >= 3.0; // Propiedad calculada, segun entiendo seria para que el valor quede guardado en la propiedad y no toque hacer siempre la misma condicion 

  this.resultado = function () {
    if (this.aprobado) {
      return `El estudiante ${this.nombre}, del curso ${this.curso} con un promedio de ${this.promedio}: Aprobó.`;
    } else {
      return `El estudiante ${this.nombre}, del curso ${this.curso} con un promedio de ${this.promedio}: Reprobó.`;
    }
  };
}

const estudiante1 = new Estudiante("Gera", "Matemáticas", 4.5);
const estudiante2 = new Estudiante("Juan", "Física", 2.8);
const estudiante3 = new Estudiante("Manu", "Química", 3.9);
const estudiante4 = new Estudiante("Oscar", "Tecnología", 2.5);

console.log(estudiante1.resultado());
console.log(estudiante2.resultado());
console.log(estudiante3.resultado());
console.log(estudiante4.resultado());