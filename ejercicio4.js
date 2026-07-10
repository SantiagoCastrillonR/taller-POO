function Libro(titulo, autor, año, prestado = false) {
  this.titulo = titulo;
  this.autor = autor;
  this.año = año;
  this.prestado = prestado; // inicia en false desde antes, para que se puede pasar true al crear el objeto si ya está prestado.

  
/* this.prestar = function () {
    if (this.prestado === false) {
      this.prestado = true;
      console.log(`"${this.titulo}" ha sido prestado.`);
    } else {
      console.log(`ALERTA: "${this.titulo}" ya se encuentra prestado.`);
    }
  }; 
    Nota: manera de poner ingresar directamente si esta prestado o no*/


  this.prestar = function () {
    if (this.prestado === false) { 
      this.prestado = true; 
      console.log(`"${this.titulo}" ha sido prestado.`);
    } else {
      console.log(`ALERTA: "${this.titulo}" ya se encuentra prestado.`);
    }
  };
 
  this.devolver = function () {
    if (this.prestado === true) {
      this.prestado = false; 
      console.log(`"${this.titulo}" ha sido devuelto.`);
    } else {
      console.log(`ALERTA: "${this.titulo}" no estaba prestado. Inconsistencia detectada.`);
    }
  };
}
 
const libro1 = new Libro("SATANAS", "Mario Mendoza", 2002);
 
console.log("-Prueba con un mismo libro-");
libro1.prestar();   
libro1.prestar();  
libro1.devolver();  
libro1.devolver();  
