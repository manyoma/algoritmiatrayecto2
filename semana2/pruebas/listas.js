const ListaEnlazada = require("../src/ListasEnlazada")


const historial = new ListaEnlazada();

historial.agregarAlFinal("Consulta 1");
historial.agregarAlInicio("Consulta 2");
console.log(historial.aArreglo());

console.log(historial.estaVacia());
console.log(historial.obtenertamanio());